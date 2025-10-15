import {
  Body,
  Controller,
  Post,
  HttpCode,
  HttpStatus,
  UnauthorizedException,
  Req,
  Get,
  Put,
} from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  // ✅ Login route
  @HttpCode(HttpStatus.OK)
  @Post('login')
  async signIn(@Body() body: { email: string; password: string }) {
    return this.authService.signIn(body.email, body.password);
  }

  // ✅ Signup route
  @Post('register')
  @HttpCode(HttpStatus.CREATED)
  async signUp(
    @Body() body: { username: string; email: string; password: string },
  ) {
    return this.authService.createUser(
      body.username,
      body.email,
      body.password,
    );
  }

  @Get('verify')
  @HttpCode(HttpStatus.OK)
  async verify(@Req() req) {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      throw new UnauthorizedException('No token provided');
    }

    const token = authHeader.split(' ')[1];
    return this.authService.verifyToken(token);
  }

  @Put('image')
  @HttpCode(HttpStatus.OK)
  async updateImage(@Req() req) {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      throw new UnauthorizedException('No token provided');
    }

    const token = authHeader.split(' ')[1];
    return this.authService.updateProfileImage(token, req.body.image);
  }
}
