import { Body, Controller, Post, Headers } from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateUserDto, CreateUserSchema } from './dto/create-user.dto';
import { LoginDto, LoginSchema } from './dto/login.dto';
import { z } from 'zod';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  async login(@Body() body: any) {
    const parsed = LoginSchema.safeParse(body);
    if (!parsed.success) throw new Error(parsed.error.message);
    return this.authService.login(parsed.data);
  }

  @Post('refresh')
  async refresh(@Headers('Authorization') authHeader: string) {
    if (!authHeader?.startsWith('Bearer ')) throw new Error('Unauthorized');
    const token = authHeader.substring(7);
    return this.authService.refresh(token);
  }

  @Post('create')
  async createUser(@Body() body: any) {
    const parsed = CreateUserSchema.safeParse(body);
    if (!parsed.success) throw new Error(parsed.error.message);
    return this.authService.createUser(parsed.data);
  }
}
