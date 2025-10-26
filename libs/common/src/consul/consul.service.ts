import {
  Injectable,
  Logger,
  OnModuleInit,
  OnModuleDestroy,
} from '@nestjs/common';
import Consul from 'consul';

@Injectable()
export class ConsulService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(ConsulService.name);
  private readonly consul: Consul;
  private serviceId: string;

  constructor() {
    const port = process.env.CONSUL_PORT
      ? Number(process.env.CONSUL_PORT)
      : 8500;
    this.consul = new Consul({
      host: process.env.CONSUL_HOST || 'localhost',
      port: port,
    });
    this.serviceId = `${process.env.SERVICE_NAME}-${process.pid}`;
  }

  async onModuleInit() {
    await this.registerService();
  }

  async onModuleDestroy() {
    await this.deregisterService();
  }

  private async registerService() {
    const serviceName = process.env.SERVICE_NAME ?? 'unknown-service'; // kesin string
    const servicePort = parseInt(process.env.SERVICE_PORT ?? '3000');
    const serviceHost = process.env.SERVICE_HOST ?? 'localhost';
    const service = {
      id: `${serviceName}-${process.pid}`,
      name: serviceName,
      address: serviceHost,
      port: servicePort,
      check: {
        name: '' + Math.random(),
        timeout: '30s',
        http: `http://${serviceHost}:${servicePort}/health`,
        interval: '10s',
      },
    };
    try {
      await this.consul.agent.service.register(service);
      this.logger.log(`${process.env.SERVICE_NAME} registered in Consul`);
    } catch (err) {
      this.logger.error('Failed to register service in Consul', err);
    }
  }

  private async deregisterService() {
    try {
      await this.consul.agent.service.deregister(this.serviceId);
      this.logger.log(`${process.env.SERVICE_NAME} deregistered from Consul`);
    } catch (err) {
      this.logger.error('Failed to deregister service', err);
    }
  }

  async getService(serviceName: string) {
    try {
      const nodes = await this.consul.catalog.service.nodes(serviceName);
      if (nodes.length === 0) return null;
      const node = nodes[Math.floor(Math.random() * nodes.length)];
      return { address: node.Address, port: node.ServicePort };
    } catch (err) {
      this.logger.error(`Failed to discover service ${serviceName}`, err);
      return null;
    }
  }
}
