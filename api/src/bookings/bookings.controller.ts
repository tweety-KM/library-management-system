import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { BookingsService } from './bookings.service';
import { CreateBookingDto } from './dto/create-booking.dto';

@Controller()
export class BookingsController {
  constructor(private readonly service: BookingsService) {}

  @Get('spaces')
  listSpaces() {
    return this.service.listSpaces();
  }

  @UseGuards(JwtAuthGuard)
  @Post('bookings')
  create(@Req() req: { user: any }, @Body() dto: CreateBookingDto) {
    return this.service.create(req.user.userId ?? req.user.id, dto);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('LIBRARIAN')
  @Get('admin/bookings')
  findAll() {
    return this.service.findAll();
  }
}