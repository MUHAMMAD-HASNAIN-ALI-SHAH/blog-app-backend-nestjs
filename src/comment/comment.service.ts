import { HttpException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { BlogService } from 'src/blogs/blog.service';
import { Comment } from 'src/schemas/comment.schema';

export class CommentService {
  constructor(
    private readonly blogService: BlogService,
    @InjectModel(Comment.name) private readonly commentModel,
  ) {}

  async addComment(blogId: string, comment: string, user: any) {
    const blog = await this.blogService.getBlogById(blogId);
    if (!blog) {
      throw new HttpException('Blog not found', 404);
    }

    const newComment = new this.commentModel({
      userId: user._id,
      blogId: blog.blog._id,
      username: user.username,
      comment,
      createdAt: new Date(),
    });

    await newComment.save();

    return { message: 'Comment added successfully' };
  }
}
