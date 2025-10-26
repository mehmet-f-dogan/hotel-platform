import { z } from 'zod';

export const UpdateReservationSchema = z.object({
  checkIn: z.string().refine((d) => !isNaN(Date.parse(d)), {
    message: 'checkIn must be a valid date',
  }),
  checkOut: z.string().refine((d) => !isNaN(Date.parse(d)), {
    message: 'checkOut must be a valid date',
  }),
  guestName: z.string().nonempty({ message: 'guestName cannot be empty' }),
});

export type UpdateReservationRequest = z.infer<typeof UpdateReservationSchema>;
