import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { Role } from '../constants/role.enum';
import { RequestContextHolder } from './request-context-holder';
import { RequestContext } from './request-context';

@Injectable()
export class RequestContextMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    const userId = req.header('X-USER-ID') || null;
    const username = req.header('X-USERNAME') || null;
    const roleHeader = req.header('X-USER-ROLE') || null;

    const role = roleHeader
      ? Role[roleHeader as keyof typeof Role] || null
      : null;
    const ctx: RequestContext = { userId, username, role };

    const contextId = RequestContextHolder.set(ctx);

    res.on('finish', () => {
      RequestContextHolder.clear(contextId);
    });

    next();
  }
}
