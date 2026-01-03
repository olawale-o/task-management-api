/* eslint-disable @typescript-eslint/unbound-method */
/* eslint-disable @typescript-eslint/no-unsafe-call */
import { Test, TestingModule } from '@nestjs/testing';
import { TaskRepository } from '../../database/task.repository';
import { UpdateTaskService } from './update-task.service';
import { NotFoundException } from '../../../../lib/exception/exceptions';
import { TaskNotExistsException } from '../../task.error';
import { TaskStatus } from '../../task.types';

describe('UpdateTaskService.execute (Update)', () => {
  let service: UpdateTaskService;
  let repo: TaskRepository;

  const mockTaskEntity = {
    updateStatus: jest.fn(),
    update: jest.fn(),
  };

  const mockRepo = {
    findById: jest.fn(),
    findAndUpdate: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UpdateTaskService,
        {
          provide: TaskRepository,
          useValue: mockRepo,
        },
      ],
    }).compile();

    service = module.get<UpdateTaskService>(UpdateTaskService);
    repo = module.get<TaskRepository>(TaskRepository);
  });

  it('should call updateStatus when status flag is true', async () => {
    const dto = {
      title: 'title',
      description: 'description',
      status: TaskStatus.COMPLETED,
      dueDate: new Date('2020-01-01'),
    };
    repo.findById.mockResolvedValue(mockTaskEntity);

    await service.execute('123', dto, true);

    expect(mockTaskEntity.updateStatus).toHaveBeenCalledWith(
      TaskStatus.COMPLETED,
    );
    expect(repo.findAndUpdate).toHaveBeenCalledWith(
      { taskId: '123' },
      mockTaskEntity,
      { new: true },
    );
  });

  it('should call update with updatedAt when status flag is false', async () => {
    const dto = {
      title: 'New Title',
      status: TaskStatus.PENDING,
      dueDate: new Date('2020-09-01'),
      description: 'description',
    };
    repo.findById.mockResolvedValue(mockTaskEntity);

    await service.execute('123', dto, false);

    expect(mockTaskEntity.update).toHaveBeenCalledWith(
      expect.objectContaining({
        title: 'New Title',
        updatedAt: expect.any(String),
      }),
    );
  });

  it('should map NotFoundException to TaskNotExistsException', async () => {
    repo.findById.mockRejectedValue(new NotFoundException());

    await expect(service.execute('123', {}, true)).rejects.toThrow(
      TaskNotExistsException,
    );
  });
});
