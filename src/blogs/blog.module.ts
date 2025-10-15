import { Module } from '@nestjs/common';
import { BlogController } from './blog.controllers';
import { BlogService } from './blog.service';
import { MongooseModule } from '@nestjs/mongoose';
import { Blog, BlogSchema } from 'src/schemas/blog.schema';
import { JwtModule } from '@nestjs/jwt';
import { jwtConstants } from 'src/lib/constants';
import { User, UserSchema } from 'src/schemas/user.schema';
import { Comment, CommentSchema } from 'src/schemas/comment.schema';
import { Like, LikeSchema } from 'src/schemas/like.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Blog.name, schema: BlogSchema },
      { name: User.name, schema: UserSchema },
      { name: Comment.name, schema: CommentSchema },
      { name: Like.name, schema: LikeSchema },
    ]),
    JwtModule.register({
      global: true,
      secret: jwtConstants.secret,
      signOptions: { expiresIn: '30d' },
    }),
  ],
  controllers: [BlogController],
  providers: [BlogService],
  exports: [BlogService],
})
export class BlogModule {}
