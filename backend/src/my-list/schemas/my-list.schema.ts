import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class MyList extends Document {
  @Prop({ required: true })
  userId: string;

  @Prop({ required: true })
  contentId: string;

  @Prop({ required: true, enum: ['MOVIE', 'TV_SHOW'] })
  contentType: string;
}

export const MyListSchema = SchemaFactory.createForClass(MyList);

MyListSchema.index({ userId: 1, contentId: 1 }, { unique: true });
MyListSchema.index({ userId: 1, createdAt: -1 });
