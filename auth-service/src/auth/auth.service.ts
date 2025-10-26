import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import * as jwt from 'jsonwebtoken';
import { CreateUserDto } from './dto/create-user.dto';
import { LoginDto } from './dto/login.dto';
import { LoginResponseDto } from './dto/login-response.dto';
import { ConsulService } from '@app/common/consul/consul.service';
import axios from 'axios';
import { UserDto } from './dto/user.dto';

@Injectable()
export class AuthService {
  private readonly jwtSecret = process.env.JWT_SECRET || 'supersecret';

  constructor(private readonly consulService: ConsulService) {}

  private async getUserServiceUrl(): Promise<string> {
    const service = await this.consulService.getService('user-service');
    if (!service) {
      throw new HttpException(
        'User service not available',
        HttpStatus.SERVICE_UNAVAILABLE,
      );
    }
    return `http://${service.address}:${service.port}`;
  }

  async login(dto: LoginDto): Promise<LoginResponseDto> {
    try {
      const userServiceUrl = await this.getUserServiceUrl();
      const { data: user } = await axios.get<UserDto>(
        `${userServiceUrl}/users/${dto.username}`,
      );

      if (!user || !bcrypt.compareSync(dto.password, user.password)) {
        throw new HttpException('Invalid credentials', HttpStatus.UNAUTHORIZED);
      }

      const payload = {
        userid: user.id,
        role: user.role,
        username: user.username,
      };
      const accessToken = jwt.sign(payload, this.jwtSecret, {
        expiresIn: '1h',
      });
      const refreshToken = jwt.sign(payload, this.jwtSecret, {
        expiresIn: '7d',
      });

      return { accessToken, refreshToken, role: user.role };
    } catch (err) {
      throw new HttpException('Invalid credentials', HttpStatus.UNAUTHORIZED);
    }
  }

  async refresh(refreshToken: string): Promise<LoginResponseDto> {
    try {
      const payload: any = jwt.verify(refreshToken, this.jwtSecret);
      const newAccessToken = jwt.sign(
        {
          userid: payload.userid,
          role: payload.role,
          username: payload.username,
        },
        this.jwtSecret,
        { expiresIn: '1h' },
      );
      return { accessToken: newAccessToken, refreshToken, role: payload.role };
    } catch {
      throw new HttpException('Unauthorized', HttpStatus.UNAUTHORIZED);
    }
  }

  async createUser(dto: CreateUserDto) {
    try {
      const userServiceUrl = await this.getUserServiceUrl();
      await axios.post(`${userServiceUrl}/users`, dto);
    } catch {
      throw new HttpException('Failed to create user', HttpStatus.BAD_REQUEST);
    }
  }
}
