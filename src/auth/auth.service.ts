import {
  HttpException,
  HttpStatus,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectModel } from '@nestjs/mongoose';
import * as bcrypt from 'bcrypt';
import { User } from '../schemas/user.schema';
import cloudinary from 'src/lib/cloudinary';

@Injectable()
export class AuthService {
  constructor(
    @InjectModel(User.name) private userModel,
    private jwtService: JwtService,
  ) {}

  async createUser(username: string, email: string, password: string) {
    // check user already exists
    const existingUserEmail = await this.userModel.findOne({ email });
    if (existingUserEmail) {
      throw new HttpException(
        'User already registered with this email',
        HttpStatus.BAD_REQUEST,
      );
    }

    // check user already exists
    const existingUserUsername = await this.userModel.findOne({ username });
    if (existingUserUsername) {
      throw new HttpException(
        'User already registered with this username',
        HttpStatus.BAD_REQUEST,
      );
    }

    // hash the password before saving
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new this.userModel({
      username,
      email,
      password: hashedPassword,
    });

    // save the user to the database
    await newUser.save();

    return { message: 'User created successfully', username, email };
  }

  async signIn(email: string, password: string) {
    // validate user credentials
    const user = await this.userModel.findOne({ email });
    if (!user) {
      throw new UnauthorizedException('Invalid username or password');
    }

    // check password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid email or password');
    }

    // generate JWT token
    const payload = { username: user.username, sub: user._id };
    const token = await this.jwtService.signAsync(payload);

    return { access_token: token, user };
  }

  async verifyToken(token: string) {
    try {
      const decoded = await this.jwtService.verifyAsync(token);

      const user = await this.userModel.findById(decoded.sub);
      if (!user) {
        throw new UnauthorizedException('User no longer exists');
      }

      return { valid: true, user };
    } catch (error) {
      throw new UnauthorizedException('Invalid or expired token');
    }
  }

  async updateProfileImage(token: string, base64Image: string) {
    const decoded = await this.jwtService.verifyAsync(token);
    console.log(base64Image.at(0));

    const user = await this.userModel.findById(decoded.sub);
    if (!user) {
      throw new UnauthorizedException('User no longer exists');
    }

    if (!base64Image) {
      throw new HttpException('No image data provided', HttpStatus.BAD_REQUEST);
    }

    try {
      const uploadedImage = await cloudinary.uploader.upload(base64Image, {
        folder: 'blogify/user_profiles',
        resource_type: 'image',
      });

      const updatedUser = await this.userModel.findByIdAndUpdate(
        user._id,
        { image: uploadedImage.secure_url },
        { new: true },
      );

      if (!updatedUser) {
        throw new HttpException('User not found', HttpStatus.NOT_FOUND);
      }

      return {
        msg: 'Profile image updated successfully',
        image: updatedUser.image,
      };
    } catch (error) {
      console.error('Cloudinary Upload Error:', error);
      throw new HttpException(
        'Image upload failed',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
