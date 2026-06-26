import { PipeTransform, Injectable } from '@nestjs/common';
import type { ZodSchema } from 'zod';
import { AppError } from '@platform/errors';
import { formatZodErrors } from '@platform/validation';

@Injectable()
export class ZodValidationPipe implements PipeTransform {
  constructor(private readonly schema: ZodSchema) {}

  transform(value: unknown) {
    const result = this.schema.safeParse(value);
    if (!result.success) {
      throw AppError.validation('Validation failed', formatZodErrors(result.error));
    }
    return result.data;
  }
}

export function createZodPipe(schema: ZodSchema) {
  return new ZodValidationPipe(schema);
}
