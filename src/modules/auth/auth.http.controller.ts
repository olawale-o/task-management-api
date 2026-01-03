import { Post, Controller, Body, Res } from '@nestjs/common';
import express from 'express';
import { routesV1 } from 'src/configs/api.route';
import {
  CreateLoginRequestDto,
  CreateUserRequestDto,
} from './create-user.request.dto';
import { AuthService } from './auth.service';
import { JwtService } from '@nestjs/jwt';

@Controller(routesV1.auth.root)
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly jwtService: JwtService,
  ) {}

  @Post()
  async register(@Body() createUserDto: CreateUserRequestDto): Promise<string> {
    try {
      await this.authService.register(createUserDto);
      return 'User created successfully. Kindly login with your credentials';
    } catch (e) {
      throw e;
    }
  }
  @Post('/login')
  async login(
    @Body() createUserDto: CreateLoginRequestDto,
    @Res({ passthrough: true }) res: express.Response,
  ): Promise<string> {
    try {
      const payload = await this.authService.login(createUserDto);
      const token = this.jwtService.sign(payload);
      res.cookie('access_token', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        maxAge: 3600000, // Cookie expiration time (e.g., 1 hour)
      });
      return 'User loggedin successfully';
    } catch (e) {
      throw e;
    }
  }
}
