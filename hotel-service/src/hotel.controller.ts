import { Controller, Get, Post, Delete, Body, Param } from '@nestjs/common';
import { HotelService } from './hotel.service';
import { HotelRequest } from './dto/hotel.dto';
import { RoomRequest } from './dto/room.dto';

@Controller()
export class HotelController {
  constructor(private readonly service: HotelService) {}

  @Post('hotels')
  createHotel(@Body() body: HotelRequest) {
    return this.service.createHotel(body);
  }

  @Get('hotels/:id')
  getHotel(@Param('id') id: number) {
    return this.service.getHotel(id);
  }

  @Get('hotels')
  getAllHotels() {
    return this.service.getAllHotels();
  }

  @Post('rooms')
  createRoom(@Body() body: RoomRequest) {
    return this.service.createRoom(body);
  }

  @Get('rooms/:id')
  getRoom(@Param('id') id: number) {
    return this.service.getRoom(id);
  }

  @Delete('rooms/:roomId/:hotelId')
  deleteRoom(@Param('roomId') roomId: number) {
    return this.service.deleteRoom(roomId);
  }
}
