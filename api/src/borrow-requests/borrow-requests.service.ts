import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { BorrowStatus } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';
import { calculateFine } from './fine-calculator';

const LOAN_DAYS = 14;
const DAY_MS = 24 * 60 * 60 * 1000;

const ALLOWED_TRANSITIONS: Record<BorrowStatus, BorrowStatus[]> = {
  [BorrowStatus.REQUESTED]: [BorrowStatus.APPROVED, BorrowStatus.CANCELLED],
  [BorrowStatus.APPROVED]: [BorrowStatus.BORROWED, BorrowStatus.CANCELLED],
  [BorrowStatus.BORROWED]: [BorrowStatus.RETURNED, BorrowStatus.OVERDUE],
  [BorrowStatus.OVERDUE]: [BorrowStatus.RETURNED],
  [BorrowStatus.RETURNED]: [],
  [BorrowStatus.CANCELLED]: [],
};

@Injectable()
export class BorrowRequestsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: number, dto: CreateBorrowRequestDto) {
    const book = await this.prisma.book.findUnique({
      where: { id: dto.bookId },
    });
    if (!book) throw new NotFoundException('Book not found');
    if (book.availableCopies < 1) {
      throw new BadRequestException('No copies available right now');
    }
    return this.prisma.borrowRequest.create({
      data: {
        userId,
        bookId: book.id,
        bookTitle: book.title,
        bookAuthor: book.author,
      },
    });
  }

  findMine(userId: number) {
    return this.prisma.borrowRequest.findMany({
      where: { userId },
      orderBy: { requestDate: 'desc' },
    });
  }

  findAll() {
    return this.prisma.borrowRequest.findMany({
      orderBy: { requestDate: 'desc' },
      include: { user: { select: { id: true, name: true, email: true } } },
    });
  }

  async updateStatus(id: number, status: BorrowStatus) {
    const request = await this.prisma.borrowRequest.findUnique({
      where: { id },
    });
    if (!request) throw new NotFoundException('Borrow request not found');

    if (!ALLOWED_TRANSITIONS[request.status].includes(status)) {
      throw new BadRequestException(
        `Cannot change status from ${request.status} to ${status}`,
      );
    }

    const now = new Date();

    if (status === BorrowStatus.BORROWED) {
      const book = await this.prisma.book.findUnique({
        where: { id: request.bookId },
      });
      if (!book || book.availableCopies < 1) {
        throw new BadRequestException('No copies available to lend');
      }
      const [updated] = await this.prisma.$transaction([
        this.prisma.borrowRequest.update({
          where: { id },
          data: { status, dueDate: new Date(now.getTime() + LOAN_DAYS * DAY_MS) },
        }),
        this.prisma.book.update({
          where: { id: request.bookId },
          data: { availableCopies: { decrement: 1 } },
        }),
      ]);
      return updated;
    }

    if (status === BorrowStatus.RETURNED) {
      const fineAmount = request.dueDate
        ? calculateFine(request.dueDate, now)
        : 0;
      const [updated] = await this.prisma.$transaction([
        this.prisma.borrowRequest.update({
          where: { id },
          data: { status, returnDate: now, fineAmount },
        }),
        this.prisma.book.update({
          where: { id: request.bookId },
          data: { availableCopies: { increment: 1 } },
        }),
      ]);
      return updated;
    }

    return this.prisma.borrowRequest.update({ where: { id }, data: { status } });
  }
}