import { Repository } from 'typeorm';
import { Reservation } from './reservation.entity';
import { Injectable } from '@nestjs/common';

@Injectable()
export class ReservationRepository extends Repository<Reservation> {
  async findOverlappingReservations(
    roomId: number,
    checkIn: Date,
    checkOut: Date,
  ): Promise<Reservation[]> {
    return this.createQueryBuilder('r')
      .where('r.roomId = :roomId', { roomId })
      .andWhere('r.checkInDate < :checkOut', { checkOut })
      .andWhere('r.checkOutDate > :checkIn', { checkIn })
      .getMany();
  }

  async deleteAllByRoomId(roomId: number) {
    await this.createQueryBuilder()
      .delete()
      .from(Reservation)
      .where('roomId = :roomId', { roomId })
      .execute();
  }
}
