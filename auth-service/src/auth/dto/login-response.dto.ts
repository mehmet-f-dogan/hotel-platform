import { Role } from '@app/common/constants/role.enum';

export interface LoginResponseDto {
  accessToken: string;
  refreshToken: string;
  role: Role;
}
