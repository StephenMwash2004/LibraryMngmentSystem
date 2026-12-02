import {Body,Controller,ParseIntPipe,Post,Param} from '@nestjs/common';
import { BookingsService } from './bookings.service.js';
import { CreateBookingDto } from './dto/create-booking.dto.js';

@Controller('bookings')
export class BookingsController {
  constructor(private readonly service: BookingsService) {}

  @Post()
  create(@Param('id', ParseIntPipe) id:number, @Body() dto: CreateBookingDto) {
    return this.service.create(id, dto);
  }
}