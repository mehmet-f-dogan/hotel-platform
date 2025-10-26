export class CreateReservationDto {
  hotelId!: number;
  roomId!: number;
  guestName!: string;
  checkIn!: Date;
  checkOut!: Date;
}

export class UpdateReservationDto {
  guestName!: string;
  checkIn!: Date;
  checkOut!: Date;
}
