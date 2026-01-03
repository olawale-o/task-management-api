import { randomUUID } from 'node:crypto';
import { TaskProps, TaskStatus } from '../task.types';
import { TaskCompletedException } from '../task.error';

export class TaskModel {
  private _id?: string;
  private _taskId: string;
  private _title: string;
  private _description: string | null;
  private _status: TaskStatus;
  private _dueDate?: Date;
  private _createdAt?: string;
  private _updatedAt?: string;
  constructor(props: TaskProps) {
    this._id = props?.id;
    this._taskId = props.taskId || randomUUID();
    this._title = props.title;
    this._description = props.description;
    this._status = props.status;
    this._dueDate = props.dueDate;
    this._createdAt = props.createdAt || new Date().toISOString();
    this._updatedAt = props.updatedAt || new Date().toISOString();
  }

  static create(props: TaskProps) {
    const task = new TaskModel(props);
    return task;
  }

  get id() {
    return this._id;
  }

  get taskId() {
    return this._taskId;
  }
  get title() {
    return this._title;
  }
  get description() {
    return this._description;
  }
  get status() {
    return this._status;
  }
  get dueDate() {
    return this._dueDate;
  }

  get createdAt() {
    return this._createdAt;
  }
  get updatedAt() {
    return this._updatedAt;
  }

  remove() {
    if (this._status === TaskStatus.COMPLETED) {
      throw new TaskCompletedException(
        new Error('Task cannot be deleted. It is completed'),
      );
    }
  }
  update(updateTask: TaskProps) {
    if (this._status === TaskStatus.COMPLETED) {
      throw new TaskCompletedException(
        new Error('Task cannot be updated. It is completed'),
      );
    }

    this._title = updateTask.title;
    this._description = updateTask.description;
    this._dueDate = updateTask.dueDate;
    this._status = updateTask.status;
    this._updatedAt = new Date().toISOString();
  }
  updateStatus(status: TaskStatus) {
    if (this._status === TaskStatus.COMPLETED) {
      throw new TaskCompletedException(
        new Error('Task cannot be updated. It is completed'),
      );
    }
    this._status = status;
  }
}
