// room-removal.listener.ts
import { Injectable } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { ReservationService } from './reservation.service';
import { RoomRemovalEvent } from '@app/common/dto/room-removal-event.schema';

@Injectable()
export class RoomRemovalEventListener {
  constructor(private readonly reservationService: ReservationService) {}

  @OnEvent('room.removal')
  async handleRoomRemoval(event: RoomRemovalEvent) {
    await this.reservationService.deleteRoomReservations(event.roomId);
  }
}
