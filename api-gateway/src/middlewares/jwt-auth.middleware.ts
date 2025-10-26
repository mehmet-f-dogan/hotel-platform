import {
  Injectable,
  NestMiddleware,
  UnauthorizedException,
} from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import * as jwt from 'jsonwebtoken';

@Injectable()
export class JwtAuthMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    if (req.path.startsWith('/api/auth')) {
      return next(); // auth route’larını bypass et
    }

    const authHeader = req.headers['authorization'];
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new UnauthorizedException();
    }

    try {
      const token = authHeader.substring(7);
      const secret =
        process.env.JWT_SECRET ||
        'QmCTh1o5dV6TQzL9vG7g2c3Lx8zF4pN0sUwE1rYtZjXoKbHd5S2aQ9fM3nVwR8tY';
      const payload = jwt.verify(token, secret) as any;

      req.headers['x-user-id'] = payload.userid;
      req.headers['x-username'] = payload.username;
      req.headers['x-user-role'] = payload.role;
    } catch (err) {
      throw new UnauthorizedException();
    }

    next();
  }
}
