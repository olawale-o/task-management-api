import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { APP_INTERCEPTOR } from '@nestjs/core';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TaskModule } from './modules/tasks/task.module';
import { MongoDbConfig } from './configs/database.config';
import { ExceptionInterceptor } from './lib/application/interceptors/exception.interceptor';
import { AuthModule } from './modules/auth/auth.module';

const interceptors = [
  {
    provide: APP_INTERCEPTOR,
    useClass: ExceptionInterceptor,
  },
];

@Module({
  imports: [
    MongooseModule.forRoot(MongoDbConfig.databaseUrl),
    TaskModule,
    AuthModule,
  ],
  controllers: [AppController],
  providers: [AppService, ...interceptors],
})
export class AppModule {}
