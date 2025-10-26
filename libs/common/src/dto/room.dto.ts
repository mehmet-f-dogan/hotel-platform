export interface RoomDto {
  id: number;
  hotelId: number;
  roomNumber: string;
  capacity: number;
  pricePerNight: number; // BigDecimal yerine number
  createdBy: string;
  createdAt: string; // LocalDateTime yerine ISO string
  updatedAt: string;
}
