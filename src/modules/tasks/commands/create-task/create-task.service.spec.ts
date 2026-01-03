import { Test, TestingModule } from '@nestjs/testing';
import { CreateTaskService } from './create-task.service';
import { TaskStatus } from '../../task.types';
import { TaskModel } from '../../model';
import { TaskRepository } from '../../database/task.repository';

describe('CreateTaskService', () => {
  let service: CreateTaskService;
  let repo: TaskRepository;

  // Mock repository object
  const mockTaskRepo = {
    create: jest.fn().mockResolvedValue(true),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CreateTaskService,
        {
          provide: TaskRepository,
          useValue: mockTaskRepo,
        },
      ],
    }).compile();

    service = module.get<CreateTaskService>(CreateTaskService);
    repo = module.get<TaskRepository>(TaskRepository);
  });

  it('should call taskRepo.create with the provided tasks', async () => {
    const mockTasks: TaskModel[] = [
      TaskModel.create({
        title: 'Task 1',
        description: 'Description 1',
        status: TaskStatus.Pending,
        dueDate: new Date('2026-01-01'),
        taskId: 'uuid-1234',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }),
    ];

    await service.execute(mockTasks);

    expect(repo.create).toHaveBeenCalledTimes(1);
    expect(repo.create).toHaveBeenCalledWith(mockTasks);
  });
});
