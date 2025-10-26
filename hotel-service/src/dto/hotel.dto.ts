import { z } from 'zod';

export const HotelRequestSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  address: z.string().min(1, 'Address is required'),
  starRating: z.number().min(1).max(5),
});

export type HotelRequest = z.infer<typeof HotelRequestSchema>;
