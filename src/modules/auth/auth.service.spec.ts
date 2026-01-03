import { JwtService } from '@nestjs/jwt';
import { AuthService } from './auth.service';
import { Test, TestingModule } from '@nestjs/testing';
import { getModelToken } from '@nestjs/mongoose';

describe('AuthService', () => {
  let authService: AuthService;
  let model: any;

  const mockUserInstance = {
    save: jest.fn(),
  };

  const mockUserModel = jest.fn().mockImplementation(() => mockUserInstance);
  (mockUserModel as any).findOne = jest.fn();

  const mockUser = {
    username: 'testuser',
    userId: 'uuid-123',
    password: 'hashed_password',
  };
  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        {
          provide: JwtService,
          useValue: {
            signAsync: jest.fn(),
          },
        },
        {
          provide: getModelToken('User'),
          useValue: mockUserModel,
        },
      ],
    }).compile();
    authService = module.get<AuthService>(AuthService);
    model = module.get(getModelToken('User'));
  });

  it('should throw an error if user email already exists', async () => {
    const dto = {
      email: 'test@test.com',
      username: 'testuser',
      password: '123',
    };
    model.findOne.mockReturnValue({
      exec: jest.fn().mockResolvedValue({ email: 'test@test.com' }),
    });

    await expect(authService.register(dto)).rejects.toThrow(
      'User found, Kindly login with your credentials',
    );
  });

  it('should throw an error if user username already exists', async () => {
    const dto = {
      email: 'test@test.com',
      username: 'testuser',
      password: '123',
    };
    model.findOne.mockReturnValue({
      exec: jest.fn().mockResolvedValue({ username: 'testuser' }),
    });

    await expect(authService.register(dto)).rejects.toThrow(
      'User found, Kindly login with your credentials',
    );
  });

  it('should successfully create a new user', async () => {
    const dto = { email: 'new@test.com', username: 'newuser', password: '123' };

    model.findOne.mockReturnValue({
      exec: jest.fn().mockResolvedValue(null),
    });

    jest
      .spyOn(authService as any, 'hashPassword')
      .mockResolvedValue('hashed_pw');

    mockUserInstance.save.mockResolvedValue({ ...dto, password: 'hashed_pw' });

    await authService.register(dto);

    expect(model.findOne).toHaveBeenCalled();
    expect(mockUserInstance.save).toHaveBeenCalled();
    expect((authService as any).hashPassword).toHaveBeenCalledWith('123');
  });

  it('should throw if user is not found', async () => {
    model.findOne.mockReturnValue({
      exec: jest.fn().mockResolvedValue(null),
    });

    await expect(
      authService.login({ username: 'wrong', password: 'any' }),
    ).rejects.toThrow('Kindly provide valid credentials');
  });

  it('should throw if password comparison fails', async () => {
    model.findOne.mockReturnValue({
      exec: jest.fn().mockResolvedValue(mockUser),
    });

    // Mock comparePasswords to return false
    jest.spyOn(authService as any, 'comparePasswords').mockResolvedValue(false);

    await expect(
      authService.login({ username: 'testuser', password: 'wrong_password' }),
    ).rejects.toThrow('Kindly provide valid credentials');
  });

  it('should return the payload if credentials are valid', async () => {
    model.findOne.mockReturnValue({
      exec: jest.fn().mockResolvedValue(mockUser),
    });

    jest.spyOn(authService as any, 'comparePasswords').mockResolvedValue(true);

    const result = await authService.login({
      username: 'testuser',
      password: 'correct_password',
    });

    expect(result.payload).toEqual({
      username: 'testuser',
      sub: 'uuid-123',
    });
  });
});
