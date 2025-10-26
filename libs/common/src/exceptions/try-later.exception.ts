import { ServiceUnavailableException } from '@nestjs/common';

export class TryLaterException extends ServiceUnavailableException {
  constructor() {
    super('Service temporarily unavailable. Please try again later.');
  }
}
