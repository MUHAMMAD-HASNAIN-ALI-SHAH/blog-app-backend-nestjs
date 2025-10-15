import { HttpException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { BlogService } from 'src/blogs/blog.service';
import { Comment } from 'src/schemas/comment.schema';
import { Like } from 'src/schemas/like.schema';

export class LikeService {
  constructor(
    private readonly blogService: BlogService,
    @InjectModel(Like.name) private readonly likeModel,
  ) {}

  async addLike(blogId: string, user: any) {
    const blog = await this.blogService.getBlogById(blogId);
    if (!blog) {
      throw new HttpException('Blog not found', 404);
    }

    const existingLike = await this.likeModel.findOne({
      userId: user._id,
      blogId: blog.blog._id,
    });
    if (existingLike) {
      await this.likeModel.deleteOne({ _id: existingLike._id });
      return { message: 'Successfully Unliked' };
    }

    const newLike = new this.likeModel({
      userId: user._id,
      blogId: blog.blog._id,
      createdAt: new Date(),
    });

    await newLike.save();

    return { message: 'Successfully Liked' };
  }
}
