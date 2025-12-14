import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { AddMyListDto } from './dto/add-my-list.dto';
import { MyList } from './schemas/my-list.schema';

@Injectable()
export class MyListService {
  constructor(
    @InjectModel(MyList.name)
    private myListModel: Model<MyList>,
  ) {}

  async add(userId: string, dto: AddMyListDto) {
    try {
      await this.myListModel.create({
        userId,
        contentId: dto.contentId,
        contentType: dto.contentType,
      });
      return { message: 'Added to My List' };
    } catch (e) {
      if (e.code === 11000) {
        throw new ConflictException('Already exists');
      }
      throw e;
    }
  }

  async remove(userId: string, contentId: string) {
    const res = await this.myListModel.deleteOne({ userId, contentId });
    if (!res.deletedCount) {
      throw new NotFoundException('Item not found');
    }
    return { message: 'Removed from My List' };
  }

  async list(userId: string, page: number, limit: number) {
    const skip = (page - 1) * limit;

    const [items, total] = await Promise.all([
      this.myListModel
        .find({ userId })
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      this.myListModel.countDocuments({ userId }),
    ]);

    return { items, total, page, limit };
  }
}
