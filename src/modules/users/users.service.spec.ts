import { Test, TestingModule } from '@nestjs/testing';
import { UsersService } from './users.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { User } from './user.entity';
import { Repository, ObjectLiteral } from 'typeorm';
import { MailerService } from '../mailer/mailer.service';
import { ConflictException } from '@nestjs/common';
import * as bcrypt from 'bcryptjs';

type MockRepo<T extends ObjectLiteral = User> =
  Partial<Record<keyof Repository<T>, jest.Mock>>;

const repoMockFactory = (): MockRepo => ({
  findOne: jest.fn(),
  save: jest.fn(),
  create: jest.fn((e) => e),
});

const mailerMock = {
  sendCredentials: jest.fn().mockResolvedValue(undefined),
};

describe('UsersService.create', () => {
  let service: UsersService;
  let repo: MockRepo<User>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        { provide: getRepositoryToken(User), useFactory: repoMockFactory },
        { provide: MailerService, useValue: mailerMock },
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);
    repo = module.get(getRepositoryToken(User));
    jest.clearAllMocks();
  });

  it('hashea la contraseña, guarda el usuario y envía email', async () => {
    const dto = {
      firstName: 'Pru',
      lastName: 'Eba',
      email: 'pru@test.com',
      password: 'Password123!',
      role: 'REVIEWER' as const,
    };

    repo.findOne!.mockResolvedValue(null);
    repo.save!.mockImplementation(async (entity) => ({
      id: 1,
      ...entity,
      createdAt: new Date(),
      updatedAt: new Date(),
      deletedAt: null,
    }));

    const result = await service.create(dto);

    expect(repo.findOne).toHaveBeenCalledWith({ where: { email: dto.email } });
    expect(repo.create).toHaveBeenCalled();
    expect(repo.save).toHaveBeenCalled();

    const savedArg = repo.save!.mock.calls[0][0] as any;
    expect(savedArg.password).toBeDefined();
    expect(savedArg.password).not.toBe(dto.password);
    await expect(bcrypt.compare(dto.password, savedArg.password)).resolves.toBe(true);

    expect(mailerMock.sendCredentials).toHaveBeenCalledWith(dto.email, dto.password);

    expect((result as any).password).toBeUndefined();
    expect(result.email).toBe(dto.email);
  });

  it('lanza ConflictException si el email ya existe', async () => {
    repo.findOne!.mockResolvedValue({ id: 99 } as any);

    await expect(
      service.create({
        firstName: 'X',
        lastName: 'Y',
        email: 'exists@test.com',
        password: 'pass',
        role: 'REVIEWER' as const,
      }),
    ).rejects.toBeInstanceOf(ConflictException);
  });
});
