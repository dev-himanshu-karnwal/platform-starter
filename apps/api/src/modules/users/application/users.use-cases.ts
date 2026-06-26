import { Injectable, Inject } from '@nestjs/common';
import { AppError } from '@platform/errors';
import {
  User,
  createUserId,
  createEmail,
  USER_REPOSITORY,
  type IUserRepository,
} from '@platform/domain';
import { generateId } from '@platform/utils';
import type { CreateUserInput, UpdateUserInput, PaginationInput } from '@platform/validation';
import * as bcrypt from 'bcryptjs';
import { ROLES } from '@platform/constants';

@Injectable()
export class CreateUserUseCase {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: IUserRepository,
  ) {}

  async execute(input: CreateUserInput): Promise<User> {
    const email = createEmail(input.email);
    if (await this.userRepository.existsByEmail(email)) {
      throw AppError.conflict('User with this email already exists');
    }

    const passwordHash = await bcrypt.hash(input.password, 12);
    const now = new Date();
    const user = User.create({
      id: createUserId(generateId()),
      email,
      name: input.name,
      role: input.role ?? ROLES.USER,
      passwordHash,
      isActive: true,
      createdAt: now,
      updatedAt: now,
    });

    await this.userRepository.save(user);
    return user;
  }
}

@Injectable()
export class GetUserUseCase {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: IUserRepository,
  ) {}

  async execute(id: string): Promise<User> {
    const user = await this.userRepository.findById(createUserId(id));
    if (!user) throw AppError.notFound('User');
    return user;
  }
}

@Injectable()
export class ListUsersUseCase {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: IUserRepository,
  ) {}

  async execute(pagination: PaginationInput) {
    return this.userRepository.findAll({
      page: pagination.page,
      limit: pagination.limit,
    });
  }
}

@Injectable()
export class UpdateUserUseCase {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: IUserRepository,
  ) {}

  async execute(id: string, input: UpdateUserInput): Promise<User> {
    const user = await this.userRepository.findById(createUserId(id));
    if (!user) throw AppError.notFound('User');

    if (input.name !== undefined) user.updateName(input.name);
    if (input.role !== undefined) user.updateRole(input.role);
    if (input.isActive === false) user.deactivate();
    if (input.isActive === true) user.activate();

    await this.userRepository.save(user);
    return user;
  }
}

@Injectable()
export class DeleteUserUseCase {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: IUserRepository,
  ) {}

  async execute(id: string): Promise<void> {
    const user = await this.userRepository.findById(createUserId(id));
    if (!user) throw AppError.notFound('User');
    await this.userRepository.delete(createUserId(id));
  }
}
