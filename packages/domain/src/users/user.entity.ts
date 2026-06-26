import type { Brand } from '@platform/types';
import type { Role } from '@platform/constants';

export type UserId = Brand<string, 'UserId'>;
export type Email = Brand<string, 'Email'>;

export interface UserProps {
  id: UserId;
  email: Email;
  name: string;
  role: Role;
  passwordHash: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export class User {
  readonly id: UserId;
  readonly email: Email;
  private _name: string;
  private _role: Role;
  readonly passwordHash: string;
  private _isActive: boolean;
  readonly createdAt: Date;
  private _updatedAt: Date;

  private constructor(props: UserProps) {
    this.id = props.id;
    this.email = props.email;
    this._name = props.name;
    this._role = props.role;
    this.passwordHash = props.passwordHash;
    this._isActive = props.isActive;
    this.createdAt = props.createdAt;
    this._updatedAt = props.updatedAt;
  }

  static create(props: UserProps): User {
    return new User(props);
  }

  get name(): string {
    return this._name;
  }

  get role(): Role {
    return this._role;
  }

  get isActive(): boolean {
    return this._isActive;
  }

  get updatedAt(): Date {
    return this._updatedAt;
  }

  updateName(name: string): void {
    this._name = name;
    this._updatedAt = new Date();
  }

  updateRole(role: Role): void {
    this._role = role;
    this._updatedAt = new Date();
  }

  deactivate(): void {
    this._isActive = false;
    this._updatedAt = new Date();
  }

  activate(): void {
    this._isActive = true;
    this._updatedAt = new Date();
  }

  toProps(): UserProps {
    return {
      id: this.id,
      email: this.email,
      name: this._name,
      role: this._role,
      passwordHash: this.passwordHash,
      isActive: this._isActive,
      createdAt: this.createdAt,
      updatedAt: this._updatedAt,
    };
  }
}

export function createUserId(id: string): UserId {
  return id as UserId;
}

export function createEmail(email: string): Email {
  return email.toLowerCase().trim() as Email;
}
