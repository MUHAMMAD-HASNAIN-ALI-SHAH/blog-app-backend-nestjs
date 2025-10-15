import { Body, Controller, Delete, Get, Param, Post, Put, Req } from '@nestjs/common';
import { BlogService } from 'src/blogs/blog.service';
import { DashboardService } from './dashboard.service';

@Controller('dashboard')
export class DashboardController {
  constructor(private readonly blogService: BlogService,private readonly dashboardService: DashboardService) {}

  @Post()
  async createBlog(@Req() req, @Body() body) {
    return this.blogService.createBlog(req.user, body);
  }

  @Put()
  async editBlog(@Req() req, @Body() body) {
    return this.blogService.editBlog(req.user, body);
  }

  @Delete(':id')
  async deleteBlog(@Req() req, @Param('id') id: string) {
    return this.blogService.deleteBlog(req.user, id);
  }

  @Get('my-blogs')
  async getMyBlogs(@Req() req) {
    return this.blogService.getUserBlogs(req.user);
  }

  @Get('stats')
  async getDashboardStats(@Req() req) {
    return this.dashboardService.getDashboardStats(req.user);
  }
}
