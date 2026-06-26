import { zodResolver } from '@hookform/resolvers/zod';
import {
  loginSchema,
  createUserSchema,
  updateUserSchema,
  type LoginInput,
  type CreateUserInput,
  type UpdateUserInput,
} from '@platform/validation';
import type { UseFormProps, FieldValues } from 'react-hook-form';

export const loginFormResolver = zodResolver(loginSchema);
export const createUserFormResolver = zodResolver(createUserSchema);
export const updateUserFormResolver = zodResolver(updateUserSchema);

export type LoginFormValues = LoginInput;
export type CreateUserFormValues = CreateUserInput;
export type UpdateUserFormValues = UpdateUserInput;

export function getLoginFormDefaults(): Partial<LoginFormValues> {
  return { email: '', password: '' };
}

export function getCreateUserFormDefaults(): Partial<CreateUserFormValues> {
  return { email: '', name: '', password: '' };
}

export type FormConfig<T extends FieldValues> = UseFormProps<T>;
