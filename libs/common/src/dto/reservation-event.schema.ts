import { z } from 'zod';

export const ReservationEventSchema = z.object({
  reservationId: z.number(),
  hotelId: z.number(),
  roomId: z.number(),
  guestName: z.string(),
  accountUsername: z.string(),
  checkInDate: z.string().refine((d) => !isNaN(Date.parse(d))),
  checkOutDate: z.string().refine((d) => !isNaN(Date.parse(d))),
});

export type ReservationEvent = z.infer<typeof ReservationEventSchema>;
