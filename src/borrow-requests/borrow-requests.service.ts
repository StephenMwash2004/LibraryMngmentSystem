import {Injectable,NotFoundException} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto.js';
import { BorrowStatus } from './enum/borrow-status.enum.js';
import { calculateFine } from './fine-calculator.js';

@Injectable()
export class BorrowRequestsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: number, dto: CreateBorrowRequestDto) {
    return this.prisma.borrowRequest.create({
      data: {
        userId,
        bookId: dto.bookId,
        dueDate: new Date(dto.dueDate),
      },
    });
  }

  async updateStatus(id: number,status: BorrowStatus) {
    const request = await this.prisma.borrowRequest.findUnique({
      where: { id },
    });

    if (!request) {
      throw new NotFoundException();
    }

    let fine = request.fineAmount;
    let returnDate = request.returnDate;

    if (status === BorrowStatus.RETURNED) {
      returnDate = new Date();

      fine = calculateFine(
        request.dueDate,
        returnDate,
        10,
      );
    }

    return this.prisma.borrowRequest.update({
      where: { id },
      data: {
        status,
        returnDate,
        fineAmount: fine,
      },
    });
  }
}