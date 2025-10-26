import { z } from 'zod';

export const RoomRequestSchema = z.object({
  hotelId: z.number().min(1, 'Hotel ID is required'),
  roomNumber: z.string().min(1, 'Room number is required'),
  capacity: z.number().min(1, 'Capacity must be at least 1'),
  pricePerNight: z.number().min(0.01, 'Price must be greater than 0'),
});

export type RoomRequest = z.infer<typeof RoomRequestSchema>;

export interface RoomDto {
  id: number;
  hotelId: number;
  roomNumber: string;
  capacity: number;
  pricePerNight: number;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}
