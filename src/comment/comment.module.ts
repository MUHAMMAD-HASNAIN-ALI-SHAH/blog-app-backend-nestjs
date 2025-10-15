import { MiddlewareConsumer, Module, RequestMethod } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { MongooseModule } from '@nestjs/mongoose';
import { BlogModule } from 'src/blogs/blog.module';
import { jwtConstants } from 'src/lib/constants';
import { Blog, BlogSchema } from 'src/schemas/blog.schema';
import { User, UserSchema } from 'src/schemas/user.schema';
import { CommentMiddleware } from './comment.middleware';
import { CommentController } from './comment.controller';
import { CommentService } from './comment.service';
import { Comment, CommentSchema } from 'src/schemas/comment.schema';

@Module({
  imports: [
    BlogModule,
    JwtModule.register({
      global: true,
      secret: jwtConstants.secret,
      signOptions: { expiresIn: '30d' },
    }),
    MongooseModule.forFeature([
      { name: Blog.name, schema: BlogSchema },
      { name: User.name, schema: UserSchema },
      { name: Comment.name, schema: CommentSchema },
    ]),
  ],
  controllers: [CommentController],
  providers: [CommentService],
})
export class CommentModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(CommentMiddleware)
      .forRoutes(
        { path: 'comment/(.*)', method: RequestMethod.ALL },
        { path: 'comment', method: RequestMethod.ALL },
      );
  }
}
