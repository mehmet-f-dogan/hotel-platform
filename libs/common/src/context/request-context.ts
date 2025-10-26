import { Role } from '../constants/role.enum';

export interface RequestContext {
  userId: string | null;
  username: string | null;
  role: Role | null;
}
