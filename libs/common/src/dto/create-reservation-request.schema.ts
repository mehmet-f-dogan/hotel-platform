import { z } from 'zod';

export const CreateReservationSchema = z.object({
  hotelId: z.number(),
  roomId: z.number(),
  guestName: z.string().nonempty(),
  checkIn: z.string().refine((date) => !isNaN(Date.parse(date)), {
    message: 'checkIn must be a valid date string',
  }),
  checkOut: z.string().refine((date) => !isNaN(Date.parse(date)), {
    message: 'checkOut must be a valid date string',
  }),
});

export type CreateReservationRequest = z.infer<typeof CreateReservationSchema>;
