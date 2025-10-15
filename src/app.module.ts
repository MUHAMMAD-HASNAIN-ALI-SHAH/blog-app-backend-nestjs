import { Module } from '@nestjs/common';
import { BlogModule } from './blogs/blog.module';
import { AuthModule } from './auth/auth.module';
import { MongooseModule } from '@nestjs/mongoose';
import { DashboardModule } from './dashboard/dashboard.module';
import { CommentModule } from './comment/comment.module';
import { LikeModule } from './likes/like.module';

@Module({
  imports: [
    MongooseModule.forRoot(process.env.DATABASE_URL!),
    BlogModule,
    AuthModule,
    DashboardModule,
    CommentModule,
    LikeModule,
  ],
})
export class AppModule {}
