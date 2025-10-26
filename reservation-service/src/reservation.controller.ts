import {
  Controller,
  Post,
  Get,
  Put,
  Delete,
  Param,
  Body,
} from '@nestjs/common';
import { ReservationService } from './reservation.service';
import { CreateReservationDto, UpdateReservationDto } from './reservation.dto';
import { Reservation } from './reservation.entity';

@Controller('reservations')
export class ReservationController {
  constructor(private readonly service: ReservationService) {}

  @Post()
  create(@Body() dto: CreateReservationDto): Promise<Reservation> {
    return this.service.createReservation(dto);
  }

  @Get(':id')
  get(@Param('id') id: number): Promise<Reservation> {
    return this.service.getReservation(id);
  }

  @Put(':id')
  update(
    @Param('id') id: number,
    @Body() dto: UpdateReservationDto,
  ): Promise<Reservation> {
    return this.service.updateReservation(id, dto);
  }

  @Delete(':id')
  delete(@Param('id') id: number): Promise<{ message: string }> {
    return this.service
      .deleteReservation(id)
      .then(() => ({ message: 'Deleted successfully' }));
  }
}
