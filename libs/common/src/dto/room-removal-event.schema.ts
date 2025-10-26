import { z } from 'zod';

export const RoomRemovalEventSchema = z.object({
  roomId: z.number(),
});

export type RoomRemovalEvent = z.infer<typeof RoomRemovalEventSchema>;
