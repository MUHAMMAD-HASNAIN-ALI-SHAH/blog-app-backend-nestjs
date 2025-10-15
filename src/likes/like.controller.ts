import { Body, Controller, Param, Post, Req } from '@nestjs/common';
import { LikeService } from './like.service';

@Controller('like')
export class LikeController {
  constructor(private readonly likeService: LikeService) {}

  @Post(':id')
  async addLike(@Param('id') id: string, @Req() req, @Body() body: {}) {
    return this.likeService.addLike(id, req.user);
  }
}
