import { Controller, Get, Param, Post } from '@nestjs/common';
import { BlogService } from './blog.service';

@Controller('blog')
export class BlogController {
  constructor(private readonly blogService: BlogService) {}

  @Get()
  async getAllBlogs() {
    return this.blogService.getAllBlogs();
  }

  @Get('/:id')
  async getBlogData(@Param('id') id: string) {
    return this.blogService.getBlogById(id);
  }

  @Get('/view/:id')
  async viewBlog(@Param('id') id: string) {
    return this.blogService.addView(id);
  }
}
