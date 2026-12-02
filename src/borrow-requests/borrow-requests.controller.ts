import {Body,Controller,Param,ParseIntPipe,Patch,Post} from '@nestjs/common';
import { BorrowRequestsService } from './borrow-requests.service.js';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto.js';
import { BorrowStatus } from './enum/borrow-status.enum.js';

@Controller('borrow-requests')
export class BorrowRequestsController {
  constructor(private readonly service: BorrowRequestsService) {}

  @Post()
  create(@Param('id', ParseIntPipe) id:number, @Body() dto: CreateBorrowRequestDto) {
    return this.service.create(id, dto);
  }

  @Patch(':id')
  updateStatus(@Param('id',ParseIntPipe) id: number, @Body('status') status: BorrowStatus) {
    return this.service.updateStatus(id,status);
  }
}