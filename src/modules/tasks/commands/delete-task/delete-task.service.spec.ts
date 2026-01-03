/* eslint-disable @typescript-eslint/no-unsafe-call */
import { Test, TestingModule } from '@nestjs/testing';
import { DeleteTaskService } from './delete-task.service';
import { TaskRepository } from '../../database/task.repository';
import { TaskNotExistsException } from '../../task.error';
import { NotFoundException } from '../../../../lib/exception/exceptions';

describe('DeleteTaskService', () => {
  let service: DeleteTaskService;
  let repo: TaskRepository;

  const mockTask = {
    taskId: '123',
    remove: jest.fn().mockResolvedValue(true),
  };

  const mockRepo = {
    findById: jest.fn(),
    delete: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        DeleteTaskService,
        {
          provide: TaskRepository,
          useValue: mockRepo,
        },
      ],
    }).compile();

    service = module.get<DeleteTaskService>(DeleteTaskService);
    repo = module.get<TaskRepository>(TaskRepository);
  });

  it('should delete a task successfully', async () => {
    repo.findById.mockResolvedValue(mockTask);
    repo.delete.mockResolvedValue({ affected: 1 });

    await service.execute('123');

    expect(repo.findById).toHaveBeenCalledWith('123');
    expect(mockTask.remove).toHaveBeenCalled();
    expect(repo.delete).toHaveBeenCalledWith('123');
  });

  it('should catch NotFoundException and throw TaskNotExistsException', async () => {
    // Simulate findById throwing NotFoundException
    repo.findById.mockRejectedValue(new NotFoundException());

    await expect(service.execute('123')).rejects.toThrow(
      TaskNotExistsException,
    );
  });

  it('should re-throw generic errors', async () => {
    repo.findById.mockRejectedValue(new Error('DB Connection Failed'));

    await expect(service.execute('123')).rejects.toThrow(
      'DB Connection Failed',
    );
  });
});
