import { Body, Controller, Delete, Get, Param, Post, Query } from '@nestjs/common';
import { MyListService } from './my-list.service';
import { AddMyListDto } from './dto/add-my-list.dto';
import { PaginationDto } from './dto/pagination.dto';

@Controller('my-list')
export class MyListController {
  constructor(private readonly service: MyListService) {}

  userId = 'mock-user-id';

  @Post()
  add(@Body() dto: AddMyListDto) {
    return this.service.add(this.userId, dto);
  }

  @Delete(':contentId')
  remove(@Param('contentId') contentId: string) {
    return this.service.remove(this.userId, contentId);
  }

    @Get()
    list(@Query() q: PaginationDto) {
        const page = q.page ?? 1;
        const limit = q.limit ?? 20;

        return this.service.list(this.userId, page, limit);
    }
}
