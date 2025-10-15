import { MiddlewareConsumer, Module, RequestMethod } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { MongooseModule } from '@nestjs/mongoose';
import { BlogModule } from 'src/blogs/blog.module';
import { jwtConstants } from 'src/lib/constants';
import { Blog, BlogSchema } from 'src/schemas/blog.schema';
import { User, UserSchema } from 'src/schemas/user.schema';
import { LikeMiddleware } from './like.middleware';
import { LikeController } from './like.controller';
import { LikeService } from './like.service';
import { Like, LikeSchema } from 'src/schemas/like.schema';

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
    ]),
  ],
  controllers: [LikeController],
  providers: [LikeService],
})
export class LikeModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(LikeMiddleware)
      .forRoutes(
        { path: 'like/(.*)', method: RequestMethod.ALL },
        { path: 'like', method: RequestMethod.ALL },
      );
  }
}
