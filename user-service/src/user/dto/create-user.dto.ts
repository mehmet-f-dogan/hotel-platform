import { z } from 'zod';
import { Role } from '@app/common/constants/role.enum';

export const CreateUserSchema = z.object({
  username: z.string().min(1, 'Username is required'),
  password: z.string().min(1, 'Password is required'),
  role: z.nativeEnum(Role),
});

export type CreateUserDto = z.infer<typeof CreateUserSchema>;
