import type { User } from '@platform/domain';
import type { UserResponseDto } from '@platform/contracts';

export class UserApiMapper {
  static toDto(user: User): UserResponseDto {
    return {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      isActive: user.isActive,
      createdAt: user.createdAt.toISOString(),
      updatedAt: user.updatedAt.toISOString(),
    };
  }

  static toDtoList(users: User[]): UserResponseDto[] {
    return users.map(UserApiMapper.toDto);
  }
}
