import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema({ timestamps: true })
export class Blog extends Document {
  @Prop({ required: true, maxlength: 100 })
  title: string;

  @Prop({ required: true, maxlength: 1000 })
  description: string;

  @Prop({ required: true })
  image: string;

  @Prop({
    required: true,
    enum: [
      'technology',
      'travel',
      'food',
      'lifestyle',
      'health',
      'education',
      'finance',
      'sports',
      'fashion',
      'entertainment',
    ],
    maxlength: 50,
  })
  category: string;

  @Prop({ default: 0 })
  views: number;

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  userId: Types.ObjectId;
}

export const BlogSchema = SchemaFactory.createForClass(Blog);
