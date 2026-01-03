import { Module, Provider } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { CreateTaskController } from './commands/create-task/create-task.http.controller';
import { UpdateTaskController } from './commands/update-task/update-task.http.controller';
import { CreateTaskService } from './commands/create-task/create-task.service';
import { UpdateTaskService } from './commands/update-task/update-task.service';
import { Task, TaskSchema } from './schemas/task.schema';
import { FindTaskController } from './queries/find-task/find-task.http.controller';
import { FindTaskService } from './queries/find-task/find-task.service';
import { TaskRepository } from './database/task.repository';
import { DeleteTaskService } from './commands/delete-task/delete-task.service';
import { DeleteTaskController } from './commands/delete-task/delete-task.http.controller';
import { TaskService } from './queries/find-tasks/task.service';
import { TaskController } from './queries/find-tasks/task.http.controller';
import { AuthModule } from '../auth/auth.module';

const httpController = [
  CreateTaskController,
  UpdateTaskController,
  FindTaskController,
  DeleteTaskController,
  TaskController,
];
const services: Provider[] = [
  CreateTaskService,
  UpdateTaskService,
  FindTaskService,
  DeleteTaskService,
  TaskService,
];

const repositories: Provider[] = [TaskRepository];
@Module({
  imports: [
    MongooseModule.forFeature([{ name: Task.name, schema: TaskSchema }]),
    AuthModule,
  ],
  controllers: [...httpController],
  providers: [...services, ...repositories],
  exports: [],
})
export class TaskModule {}
