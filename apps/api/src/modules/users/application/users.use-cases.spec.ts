import { describe, it, expect, vi, beforeEach } from 'vitest';

vi.mock('bcryptjs', () => ({
  default: {
    hash: vi.fn().mockResolvedValue('hashed-password'),
    compare: vi.fn().mockResolvedValue(true),
  },
  hash: vi.fn().mockResolvedValue('hashed-password'),
  compare: vi.fn().mockResolvedValue(true),
}));

import { CreateUserUseCase } from './users.use-cases.js';
import { InMemoryUserRepository, createTestUser } from '@platform/testing';
import { ROLES } from '@platform/constants';

describe('CreateUserUseCase', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('creates a user when email is unique', async () => {
    const repository = new InMemoryUserRepository();
    const useCase = new CreateUserUseCase(repository);

    const user = await useCase.execute({
      email: 'new@example.com',
      name: 'New User',
      password: 'Password123!',
      role: ROLES.USER,
    });

    expect(user.email).toBe('new@example.com');
    expect(user.name).toBe('New User');
  });

  it('rejects duplicate email', async () => {
    const repository = new InMemoryUserRepository();
    const existing = createTestUser({ email: 'taken@example.com' });
    await repository.save(existing);

    const useCase = new CreateUserUseCase(repository);

    await expect(
      useCase.execute({
        email: 'taken@example.com',
        name: 'Another',
        password: 'Password123!',
        role: ROLES.USER,
      }),
    ).rejects.toThrow('already exists');
  });
});
