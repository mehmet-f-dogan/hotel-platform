import { Module, MiddlewareConsumer } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ConsulModule } from '@app/common/consul/consule.module';
import { HealthModule } from '@app/common/health/health.module';
import { GatewayMiddleware } from './middlewares/gateway.middleware';
import { JwtAuthMiddleware } from './middlewares/jwt-auth.middleware';
import { RoleMiddleware } from './middlewares/role.middleware';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ConsulModule,
    HealthModule,
  ],
})
export class AppModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(JwtAuthMiddleware, RoleMiddleware, GatewayMiddleware)
      .forRoutes('*');
  }
}
