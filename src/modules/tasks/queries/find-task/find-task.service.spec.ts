import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException } from '../../../../lib/exception/exceptions';
import { TaskRepository } from '../../database/task.repository';
import { FindTaskService } from './find-task.service';
import { TaskNotExistsException } from '../../task.error';

describe('FindTaskService', () => {
  let service: FindTaskService;
  let repo: any;

  const mockTask = {
    taskId: '123',
    title: 'Test Task',
  };

  const mockRepo = {
    findById: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        FindTaskService,
        {
          provide: TaskRepository,
          useValue: mockRepo,
        },
      ],
    }).compile();

    service = module.get<FindTaskService>(FindTaskService);
    repo = module.get<TaskRepository>(TaskRepository);
  });

  it('should return a task when found', async () => {
    repo.findById.mockResolvedValue(mockTask);

    const result = await service.execute('123');

    expect(repo.findById).toHaveBeenCalledWith('123');
    expect(result).toEqual(mockTask);
  });

  it('should throw TaskNotExistsException when repo throws NotFoundException', async () => {
    repo.findById.mockRejectedValue(new NotFoundException());

    await expect(service.execute('123')).rejects.toThrow(
      TaskNotExistsException,
    );
  });

  it('should re-throw generic errors (e.g., DB failure)', async () => {
    const dbError = new Error('Connection failed');
    repo.findById.mockRejectedValue(dbError);

    await expect(service.execute('123')).rejects.toThrow('Connection failed');
  });
});
