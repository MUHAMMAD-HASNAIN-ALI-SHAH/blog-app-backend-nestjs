import {
  HttpException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Blog } from 'src/schemas/blog.schema';
import { BlogInterface } from 'src/interface';
import cloudinary from 'src/lib/cloudinary';
import { Comment } from 'src/schemas/comment.schema';
import { Like } from 'src/schemas/like.schema';

@Injectable()
export class BlogService {
  constructor(
    @InjectModel(Blog.name) private readonly blogModel,
    @InjectModel(Comment.name) private readonly commentModel,
    @InjectModel(Like.name) private readonly likeModel,
  ) {}

  // ✅ Create Blog
  async createBlog(user: any, body: BlogInterface) {
    const { title, description, image, category } = body;

    if (!title || !description || !image || !category) {
      throw new HttpException('Please fill all required fields', 400);
    }

    const uploadResult = await cloudinary.uploader.upload(image, {
      folder: 'blogify/blogs',
    });

    const newBlog = new this.blogModel({
      title,
      description,
      image: uploadResult.secure_url,
      category,
      userId: user._id,
    });

    await newBlog.save();
    return { message: 'Blog added successfully', blog: newBlog };
  }

  // ✅ Edit Blog
  async editBlog(user: any, body: any) {
    const { _id, title, description, image, category } = body;
    const blog = await this.blogModel.findById(_id);

    if (!blog) throw new HttpException('Blog not found', 404);
    if (blog.userId.toString() !== user._id.toString()) {
      throw new UnauthorizedException('You are not authorized');
    }

    let imageUrl = blog.image;

    if (image !== blog.image) {
      const parts = blog.image.split('/');
      const fileName = parts[parts.length - 1];
      const publicId = `blogs_data/${fileName.split('.')[0]}`;
      await cloudinary.uploader.destroy(publicId);

      const uploadResult = await cloudinary.uploader.upload(image, {
        folder: 'blogify/blogs',
      });
      imageUrl = uploadResult.secure_url;
    }

    blog.title = title;
    blog.description = description;
    blog.image = imageUrl;
    blog.category = category;

    await blog.save();

    return { message: 'Blog updated successfully', blog };
  }

  // ✅ Delete Blog
  async deleteBlog(user: any, id: string) {
    const blog = await this.blogModel.findById(id);

    if (!blog) throw new HttpException('Blog not found', 404);
    if (blog.userId.toString() !== user._id.toString()) {
      throw new UnauthorizedException('You are not authorized');
    }

    const parts = blog.image.split('/');
    const fileName = parts[parts.length - 1];
    const publicId = `blogs_data/${fileName.split('.')[0]}`;
    await cloudinary.uploader.destroy(publicId);

    await this.blogModel.findByIdAndDelete(id);
    return { message: 'Blog deleted successfully' };
  }

  // ✅ Get My Blogs
  async getUserBlogs(user: any) {
    const blogs = await this.blogModel
      .find({ userId: user._id })
      .sort({ createdAt: -1 });
    return { blogs };
  }

  // ✅ Get All Blogs
  async getAllBlogs() {
    const blogs = await this.blogModel.find().sort({ createdAt: -1 });
    return { blogs };
  }

  // ✅ Get Blog by ID
  async getBlogById(id: string) {
    const blog = await this.blogModel.findById(id);
    if (!blog) throw new HttpException('Blog not found', 404);
    const comments = await this.commentModel.find({ blogId: blog._id });
    const likes = await this.likeModel.find({ blogId: blog._id });
    const blogWithComments = blog.toObject();
    blogWithComments.comments = comments;
    blogWithComments.likes = likes;
    return { blog: blogWithComments };
  }

  // add view to blog
  async addView(id: string) {
    const blog = await this.blogModel.findById(id);
    if (!blog) throw new HttpException('Blog not found', 404);
    blog.views +=1;
    await blog.save();
    return {  };
  }
}
