import type { User as PrismaUser } from '@prisma/client';
import { ROLES } from '@platform/constants';
import type { Role } from '@platform/constants';
import {
  User,
  createUserId,
  createEmail,
  type UserProps,
} from '@platform/domain';

export class UserPersistenceMapper {
  static toDomain(record: PrismaUser): User {
    const props: UserProps = {
      id: createUserId(record.id),
      email: createEmail(record.email),
      name: record.name,
      role: record.role as Role,
      passwordHash: record.passwordHash,
      isActive: record.isActive,
      createdAt: record.createdAt,
      updatedAt: record.updatedAt,
    };
    return User.create(props);
  }

  static toPersistence(user: User): Omit<PrismaUser, 'createdAt' | 'updatedAt'> & {
    createdAt?: Date;
    updatedAt?: Date;
  } {
    const props = user.toProps();
    return {
      id: props.id,
      email: props.email,
      name: props.name,
      role: props.role,
      passwordHash: props.passwordHash,
      isActive: props.isActive,
      createdAt: props.createdAt,
      updatedAt: props.updatedAt,
    };
  }

  static toCreateInput(user: User) {
    const props = user.toProps();
    return {
      id: props.id,
      email: props.email,
      name: props.name,
      role: props.role ?? ROLES.USER,
      passwordHash: props.passwordHash,
      isActive: props.isActive,
    };
  }
}
