import { MiddlewareConsumer, Module, RequestMethod } from '@nestjs/common';
import { DashboardController } from './dashboard.controller';
import { BlogModule } from 'src/blogs/blog.module';
import { MongooseModule } from '@nestjs/mongoose';
import { Blog, BlogSchema } from 'src/schemas/blog.schema';
import { DashboardMiddleware } from './dashboard.middleware';
import { JwtModule } from '@nestjs/jwt';
import { jwtConstants } from 'src/lib/constants';
import { User, UserSchema } from 'src/schemas/user.schema';
import { DashboardService } from './dashboard.service';
import { Like, LikeSchema } from 'src/schemas/like.schema';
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
      { name: Like.name, schema: LikeSchema },
      { name: Comment.name, schema: CommentSchema },
    ]),
  ],
  controllers: [DashboardController],
  providers: [DashboardService],
})
export class DashboardModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(DashboardMiddleware)
      .forRoutes(
        { path: 'dashboard/(.*)', method: RequestMethod.ALL },
        { path: 'dashboard', method: RequestMethod.ALL },
      );
  }
}
