import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { BorrowRequestsService } from './borrow-requests.service';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto';
import { UpdateBorrowRequestDto } from './dto/update-borrow-request.dto';

@Controller()
export class BorrowRequestsController {
  constructor(private readonly service: BorrowRequestsService) {}

  @UseGuards(JwtAuthGuard)
  @Post('borrow-requests')
  create(@Req() req: { user: any }, @Body() dto: CreateBorrowRequestDto) {
    return this.service.create(req.user.userId ?? req.user.id, dto);
  }

  @UseGuards(JwtAuthGuard)
  @Get('borrow-requests/mine')
  findMine(@Req() req: { user: any }) {
    return this.service.findMine(req.user.userId ?? req.user.id);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('LIBRARIAN')
  @Get('admin/borrow-requests')
  findAll() {
    return this.service.findAll();
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('LIBRARIAN')
  @Patch('admin/borrow-requests/:id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateBorrowRequestDto,
  ) {
    return this.service.updateStatus(id, dto.status);
  }
}