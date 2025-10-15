import { Body, Controller, Param, Post, Req } from '@nestjs/common';
import { CommentService } from './comment.service';

@Controller('comment')
export class CommentController {
  constructor(private readonly commentService: CommentService) {}

  @Post(':id')
  async addComment(
    @Param('id') id: string,
    @Req() req,
    @Body() body: { comment: string },
  ) {
    return this.commentService.addComment(id, body.comment, req.user);
  }

  @Post(':id')
  async getBlogComments(
    @Param('id') id: string,
    @Req() req,
    @Body() body: { comment: string },
  ) {
    return this.commentService.addComment(id, body.comment, req.user);
  }
}
