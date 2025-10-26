// lock.service.ts
import { Injectable } from '@nestjs/common';
import Redis from 'ioredis';

@Injectable()
export class LockService {
  private redis = new Redis({
    host: process.env.REDIS_HOST || 'redis',
    port: parseInt(process.env.REDIS_PORT ?? '6379'),
  });

  async tryLock(key: string): Promise<boolean> {
    const ttlSeconds = 10;
    const result = await this.redis.set(key, 1, 'EX', ttlSeconds);
    return result === 'OK';
  }

  async unlock(key: string) {
    await this.redis.del(key);
  }

  async executeWithLock(key: string, action: () => Promise<void>) {
    const locked = await this.tryLock(key);
    if (!locked) throw new Error('Please try later');

    try {
      await action();
    } finally {
      await this.unlock(key);
    }
  }
}
