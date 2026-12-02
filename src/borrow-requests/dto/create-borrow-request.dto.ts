import { IsDateString, IsInt } from 'class-validator';

export class CreateBorrowRequestDto {
  @IsInt()
  bookId: number;

  @IsDateString()
  dueDate: string;
}