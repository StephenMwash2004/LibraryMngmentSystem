import {ConflictException,Injectable} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateBookingDto } from './dto/create-booking.dto.js';

@Injectable()
export class BookingsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: number, dto: CreateBookingDto) {
    const conflict =await this.prisma.booking.findFirst({
        where: {
          spaceId: dto.spaceId,

          startTime: {
            lt: new Date(dto.endTime),
          },

          endTime: {
            gt: new Date(dto.startTime),
          },
        },
      });

    if (conflict) {
      throw new ConflictException('Space already booked.');
    }

    return this.prisma.booking.create({
      data: {
        userId,
        spaceId: dto.spaceId,
        date: new Date(dto.date),
        startTime: new Date(dto.startTime),
        endTime: new Date(dto.endTime),
      },
    });
  }
}