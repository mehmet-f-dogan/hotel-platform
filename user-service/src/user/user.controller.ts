import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  BadRequestException,
} from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto, CreateUserSchema } from './dto/create-user.dto';

@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post()
  async createUser(@Body() body: any) {
    const parseResult = CreateUserSchema.safeParse(body);
    if (!parseResult.success) {
      const messages = Object.values(parseResult.error.flatten().fieldErrors)
        .flat()
        .join(', ');
      throw new BadRequestException(messages);
    }
    const dto: CreateUserDto = parseResult.data;
    return this.userService.create(dto);
  }

  @Get(':username')
  async getUser(@Param('username') username: string) {
    return this.userService.findByUsername(username);
  }
}
