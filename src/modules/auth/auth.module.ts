import { Module, Provider } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { User, UserSchema } from './schema/user.schema';
import { AuthController } from './auth.http.controller';
import { AuthService } from './auth.service';
import { JwtModule } from '@nestjs/jwt';

const httpController = [AuthController];
const services: Provider[] = [AuthService];

@Module({
  imports: [
    MongooseModule.forFeature([{ name: User.name, schema: UserSchema }]),
    JwtModule.register({
      secret: 'YOUR_VERY_SECURE_SECRET_KEY', // Use environment variable!
      signOptions: { expiresIn: '15m' }, // Token expiration
    }),
  ],
  controllers: [...httpController],
  providers: [...services],
  exports: [JwtModule],
})
export class AuthModule {}
