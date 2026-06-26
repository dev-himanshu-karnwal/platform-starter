declare module '@platform/forms' {
  import type { Resolver } from 'react-hook-form';

  export const loginFormResolver: Resolver<{ email: string; password: string }>;
  export interface LoginFormValues {
    email: string;
    password: string;
  }
}
