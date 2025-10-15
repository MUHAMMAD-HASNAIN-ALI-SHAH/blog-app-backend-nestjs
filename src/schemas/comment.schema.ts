import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import { Blog } from './blog.schema';
import { User } from './user.schema';

@Schema({ timestamps: true })
export class Comment extends Document {
  @Prop({ required: true, maxlength: 100 })
  username: string;

  @Prop({ required: true, maxlength: 255 })
  comment: string;

  @Prop({ type: Types.ObjectId, ref: Blog.name, required: true })
  blogId: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: User.name, required: true })
  userId: Types.ObjectId;
}

export const CommentSchema = SchemaFactory.createForClass(Comment);
