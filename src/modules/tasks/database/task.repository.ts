import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Task, TaskDocument } from '../schemas/task.schema';
import { Model, Types } from 'mongoose';
import { NotFoundException } from '../../../lib/exception/exceptions';
import { TaskModel } from '../model';

@Injectable()
export class TaskRepository {
  constructor(
    @InjectModel(Task.name)
    private readonly taskModel: Model<TaskDocument>,
  ) {}

  async findById(taskId: string) {
    const task = await this.taskModel.findOne({ taskId });

    if (task) {
      return new TaskModel({
        taskId: task.taskId,
        title: task.title,
        description: task.description,
        status: task.status,
        dueDate: task.dueDate,
        createdAt: task.createdAt,
        updatedAt: task.updatedAt,
      });
    }
    throw new NotFoundException('Task not found');
  }

  async create(tasks: TaskModel[]) {
    const taskList = tasks.map(
      (task) =>
        new this.taskModel({
          taskId: task.taskId,
          title: task.title,
          description: task.description,
          status: task.status,
          dueDate: task.dueDate,
          createdAt: task.createdAt,
          updatedAt: task.updatedAt,
        }),
    );
    await this.taskModel.insertMany(taskList);
  }

  async findAndUpdate(
    filter: Record<string, any>,
    update: TaskModel,
    options: Record<string, any>,
  ) {
    await this.taskModel
      .findOneAndUpdate(
        filter,
        {
          title: update.title,
          description: update.description,
          dueDate: update.dueDate,
          status: update.status,
        },
        options,
      )
      .exec();
  }

  async delete(taskId: string) {
    await this.taskModel.deleteOne({ taskId });
  }

  async findAll(filter: Record<string, any> = {}): Promise<TaskModel[]> {
    const queryFilter: Record<string, any> = {};
    if (filter.status) {
      queryFilter.status = filter.status;
    }

    if (filter.page) {
      queryFilter._id = { $lt: new Types.ObjectId(filter.page) };
    }
    const tasks = await this.taskModel
      .find(queryFilter)
      .limit(filter.limit)
      .sort({ createdAt: -1 })
      .exec();

    return tasks.map(
      (task) =>
        new TaskModel({
          id: task._id.toString(),
          taskId: task.taskId,
          title: task.title,
          dueDate: task.dueDate,
          status: task.status,
          description: task.description,
        }),
    );
  }
}
