import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Blog } from 'src/schemas/blog.schema';
import { Like } from 'src/schemas/like.schema';
import { Comment } from 'src/schemas/comment.schema';

@Injectable()
export class DashboardService {
  constructor(
    @InjectModel(Blog.name) private blogModel: Model<Blog>,
    @InjectModel(Like.name) private likeModel: Model<Like>,
    @InjectModel(Comment.name) private commentModel: Model<Comment>,
  ) {}

  async getDashboardStats(user: any) {
    try {
      const blogs = await this.blogModel.find({ userId: user._id });

      if (blogs.length === 0) {
        return {
          likes: 0,
          comments: 0,
          views: 0,
        };
      }

      const blogIds = blogs.map((b) => b._id);

      const totalLikes = await this.likeModel.countDocuments({
        blogId: { $in: blogIds },
      });

      const totalComments = await this.commentModel.countDocuments({
        blogId: { $in: blogIds },
      });

      const totalViews = blogs.reduce((sum, b) => sum + (b.views || 0), 0);

      return {
        likes: totalLikes,
        comments: totalComments,
        views: totalViews,
      };
    } catch (error) {
      console.error('Dashboard Stats Error:', error);
      throw new HttpException(
        'Failed to fetch dashboard stats',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
