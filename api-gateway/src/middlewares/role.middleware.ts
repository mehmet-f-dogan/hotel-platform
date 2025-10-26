import { Injectable, NestMiddleware, ForbiddenException } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { Role } from '@app/common/constants/role.enum';

const adminMethods = ['POST', 'PUT', 'DELETE'];

@Injectable()
export class RoleMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    const roleHeader = req.headers['x-user-role'] as string;
    const role = roleHeader ? Role[roleHeader as keyof typeof Role] : null;

    if (
      (req.path.startsWith('/api/hotels') ||
        req.path.startsWith('/api/rooms')) &&
      adminMethods.includes(req.method)
    ) {
      if (role === Role.ADMIN) {
        return next();
      } else {
        throw new ForbiddenException();
      }
    }

    next();
  }
}
