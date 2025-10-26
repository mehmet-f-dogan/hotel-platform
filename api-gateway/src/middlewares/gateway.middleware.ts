import { Injectable, NestMiddleware, Logger } from '@nestjs/common';
import { Request, Response } from 'express';
import { ConsulService } from '@app/common/consul/consul.service';
import axios from 'axios';

@Injectable()
export class GatewayMiddleware implements NestMiddleware {
  private readonly logger = new Logger(GatewayMiddleware.name);

  constructor(private readonly consulService: ConsulService) {}

  async use(req: Request, res: Response, next: Function) {
    try {
      // /api/auth/** -> auth-service
      // /api/hotels/** -> hotel-service
      // /api/reservations/** -> reservation-service
      let serviceName = '';
      if (req.path.startsWith('/api/auth')) serviceName = 'auth-service';
      else if (
        req.path.startsWith('/api/hotels') ||
        req.path.startsWith('/api/rooms')
      )
        serviceName = 'hotel-service';
      else if (req.path.startsWith('/api/reservations'))
        serviceName = 'reservation-service';
      else return next(); // diğer yolları bypass et

      const service = await this.consulService.getService(serviceName);
      if (!service) return res.status(503).send(`${serviceName} not available`);

      const url = `http://${service.address}:${service.port}${req.originalUrl}`;

      const response = await axios({
        method: req.method as any,
        url,
        headers: req.headers,
        data: req.body,
      });

      res.status(response.status).send(response.data);
    } catch (err) {
      this.logger.error(err);
      res.status(500).send('Internal gateway error');
    }
  }
}
