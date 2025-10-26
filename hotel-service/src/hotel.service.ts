import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Hotel } from './entities/hotel.entity';
import { Room } from './entities/room.entity';
import { HotelRequest } from './dto/hotel.dto';
import { RoomRequest } from './dto/room.dto';
import { RequestContextHolder } from '@app/common/context/request-context-holder';
import { RoomRemovalEventProducer } from './events/room-removal.producer';

@Injectable()
export class HotelService {
  constructor(
    @InjectRepository(Hotel)
    private readonly hotelRepository: Repository<Hotel>,
    @InjectRepository(Room)
    private readonly roomRepository: Repository<Room>,
    private readonly roomRemovalEventProducer: RoomRemovalEventProducer,
  ) {}

  private getUsername(): string {
    const ctx = RequestContextHolder.safeGet(0);
    return ctx.username || 'system';
  }

  // =====================
  // HOTELS
  // =====================
  async createHotel(request: HotelRequest): Promise<Hotel> {
    const username = this.getUsername();
    const hotel = this.hotelRepository.create({
      ...request,
      createdBy: username,
    });
    return this.hotelRepository.save(hotel);
  }

  async getHotel(id: number): Promise<Hotel> {
    const hotel = await this.hotelRepository.findOne({
      where: { id },
      relations: ['rooms'],
    });
    if (!hotel) throw new NotFoundException('Hotel not found');
    return hotel;
  }

  async getAllHotels(): Promise<Hotel[]> {
    return this.hotelRepository.find({ relations: ['rooms'] });
  }

  async updateHotel(id: number, request: HotelRequest): Promise<Hotel> {
    const hotel = await this.getHotel(id);
    hotel.name = request.name;
    hotel.address = request.address;
    hotel.starRating = request.starRating;
    return this.hotelRepository.save(hotel);
  }

  async deleteHotel(id: number) {
    const hotel = await this.getHotel(id);
    await this.deleteHotelRooms(id);
    await this.hotelRepository.remove(hotel);
  }

  // =====================
  // ROOMS
  // =====================
  async createRoom(request: RoomRequest): Promise<Room> {
    const hotel = await this.hotelRepository.findOneBy({ id: request.hotelId });
    if (!hotel) throw new NotFoundException('Hotel not found');

    const roomExists = await this.roomRepository.exist({
      where: { hotelId: request.hotelId, roomNumber: request.roomNumber },
    });
    if (roomExists) throw new BadRequestException('Room number already exists');

    const username = this.getUsername();
    const room = this.roomRepository.create({
      ...request,
      createdBy: username,
    });
    return this.roomRepository.save(room);
  }

  async getRoom(id: number): Promise<Room> {
    const room = await this.roomRepository.findOne({
      where: { id },
      relations: ['hotel'],
    });
    if (!room) throw new NotFoundException('Room not found');
    return room;
  }

  async getAllRooms(): Promise<Room[]> {
    return this.roomRepository.find({ relations: ['hotel'] });
  }

  async updateRoom(id: number, request: RoomRequest): Promise<Room> {
    const room = await this.getRoom(id);

    const hotelExists = await this.hotelRepository.exist({
      where: { id: request.hotelId },
    });
    if (!hotelExists) throw new NotFoundException('Hotel not found');

    room.capacity = request.capacity;
    room.pricePerNight = request.pricePerNight;
    return this.roomRepository.save(room);
  }

  async deleteRoom(id: number) {
    const room = await this.getRoom(id);
    await this.roomRepository.remove(room);
    await this.roomRemovalEventProducer.sendRoomRemovalEvent({ roomId: id });
  }

  async deleteHotelRooms(hotelId: number) {
    const rooms = await this.roomRepository.find({ where: { hotelId } });
    await this.roomRepository.delete({ hotelId });
    rooms.forEach((r) =>
      this.roomRemovalEventProducer.sendRoomRemovalEvent({ roomId: r.id }),
    );
  }
}
