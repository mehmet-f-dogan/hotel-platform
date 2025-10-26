import { Role } from '@app/common/constants/role.enum';

export interface UserDto {
  id: number;
  username: string;
  password: string;
  role: Role;
}
