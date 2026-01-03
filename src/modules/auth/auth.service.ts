import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { randomUUID } from 'node:crypto';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import {
  CreateLoginRequestDto,
  CreateUserRequestDto,
} from './create-user.request.dto';
import { User, UserDocument } from './schema/user.schema';

@Injectable()
export class AuthService {
  constructor(
    @InjectModel(User.name)
    private userModel: Model<UserDocument>,
  ) {}

  async login(user: CreateLoginRequestDto) {
    const userFound = await this.userModel
      .findOne({
        $or: [{ email: user.username }, { username: user.username }],
      })
      .exec();
    if (!userFound) {
      throw new Error('Kindly provide valid credentials');
    }
    const isPasswordValid = await this.comparePasswords(
      user.password,
      userFound.password,
    );
    if (!isPasswordValid) {
      throw new Error('Kindly provide valid credentials');
    }
    const payload = { username: userFound.username, sub: userFound.userId };
    return {
      payload,
    };
  }

  async register(user: CreateUserRequestDto) {
    const userFound = await this.userModel
      .findOne({
        $or: [{ email: user.email }, { username: user.username }],
      })
      .exec();
    if (userFound) {
      throw new Error('User found, Kindly login with your credentials');
    }
    const hashedPassword = await this.hashPassword(user.password);

    const newUser = new this.userModel({
      userId: randomUUID(),
      email: user.email,
      username: user.username,
      password: hashedPassword,
    });
    await newUser.save();
  }

  private async hashPassword(password: string): Promise<string> {
    const saltRounds = 10;
    return await bcrypt.hash(password, saltRounds);
  }

  private async comparePasswords(
    password: string,
    hash: string,
  ): Promise<boolean> {
    const isMatch = await bcrypt.compare(password, hash);
    return isMatch;
  }
}
