import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { ReservationRepository } from './reservation.repository';
import { LockService } from './lock.service';
import { ReservationEventProducer } from './reservation-event.producer';
import { Reservation } from './reservation.entity';
import { CreateReservationDto, UpdateReservationDto } from './reservation.dto';
import { RequestContextHolder } from '@app/common/context/request-context-holder';

@Injectable()
export class ReservationService {
  constructor(
    private readonly repo: ReservationRepository,
    private readonly lockService: LockService,
    private readonly eventProducer: ReservationEventProducer,
  ) {}

  private getUsername(): string {
    const ctx = RequestContextHolder.safeGet(0);
    return ctx.username || 'system';
  }

  private validateDates(checkIn: Date, checkOut: Date) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (checkIn < today || checkOut < today)
      throw new Error('Dates cannot be in the past');
    if (checkOut <= checkIn)
      throw new Error('Check-out must be after check-in');
  }

  async createReservation(dto: CreateReservationDto): Promise<Reservation> {
    this.validateDates(dto.checkIn, dto.checkOut);
    const lockKey = `room-${dto.roomId}`;
    let saved: Reservation | null = null;

    await this.lockService.executeWithLock(lockKey, async () => {
      const conflicts = await this.repo.findOverlappingReservations(
        dto.roomId,
        dto.checkIn,
        dto.checkOut,
      );
      if (conflicts.length > 0) throw new Error('Room already reserved');

      const username = this.getUsername();
      const res = this.repo.create({ ...dto, accountUsername: username });
      saved = await this.repo.save(res);
      await this.eventProducer.sendReservationEvent({
        reservationId: saved.id,
        hotelId: saved.hotelId,
        roomId: saved.roomId,
        guestName: saved.guestName,
        accountUsername: username,
        checkInDate: saved.checkInDate.toISOString(),
        checkOutDate: saved.checkOutDate.toISOString(),
      });
    });

    if (!saved) throw new Error('Could not create reservation');
    return saved;
  }

  async updateReservation(
    id: number,
    dto: UpdateReservationDto,
  ): Promise<Reservation> {
    const reservation = await this.repo.findOneBy({ id });
    if (!reservation) throw new NotFoundException('Reservation not found');
    const username = this.getUsername();
    if (reservation.accountUsername !== username)
      throw new ForbiddenException();

    this.validateDates(dto.checkIn, dto.checkOut);
    const lockKey = `room-${reservation.roomId}`;

    await this.lockService.executeWithLock(lockKey, async () => {
      const conflicts = (
        await this.repo.findOverlappingReservations(
          reservation.roomId,
          dto.checkIn,
          dto.checkOut,
        )
      ).filter((r) => r.id !== id);
      if (conflicts.length > 0) throw new Error('Room already reserved');

      reservation.checkInDate = dto.checkIn;
      reservation.checkOutDate = dto.checkOut;
      reservation.guestName = dto.guestName;
      await this.repo.save(reservation);
    });

    return reservation;
  }

  async deleteReservation(id: number) {
    const reservation = await this.repo.findOneBy({ id });
    if (!reservation) throw new NotFoundException('Reservation not found');
    if (reservation.accountUsername !== this.getUsername())
      throw new ForbiddenException();

    const lockKey = `room-${reservation.roomId}`;
    await this.lockService.executeWithLock(lockKey, async () => {
      await this.repo.delete(id);
      await this.eventProducer.sendReservationDeleteEvent(id);
    });
  }

  async getReservation(id: number): Promise<Reservation> {
    const reservation = await this.repo.findOneBy({ id });
    if (!reservation) throw new NotFoundException('Reservation not found');
    if (reservation.accountUsername !== this.getUsername())
      throw new ForbiddenException();
    return reservation;
  }

  async getAllReservations(): Promise<Reservation[]> {
    return this.repo.find();
  }

  async deleteRoomReservations(roomId: number) {
    const reservations = await this.repo.findBy({ roomId });
    for (const r of reservations) {
      await this.repo.delete(r.id);
      await this.eventProducer.sendReservationDeleteEvent(r.id);
    }
  }
}
