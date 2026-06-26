import { mkdir, writeFile, readFile, unlink, access, stat } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { AppError, ErrorCode } from '@platform/errors';

export interface StorageObject {
  key: string;
  size: number;
  contentType: string;
  lastModified: Date;
}

export interface UploadOptions {
  contentType?: string;
  metadata?: Record<string, string>;
}

export interface StoragePort {
  upload(key: string, data: Buffer, options?: UploadOptions): Promise<StorageObject>;
  download(key: string): Promise<Buffer>;
  delete(key: string): Promise<void>;
  exists(key: string): Promise<boolean>;
  getSignedUrl(key: string, expiresInSeconds?: number): Promise<string>;
}

export const STORAGE_PORT = Symbol('STORAGE_PORT');

export interface LocalStorageOptions {
  basePath: string;
  publicUrl?: string;
}

export class LocalStorageAdapter implements StoragePort {
  constructor(private readonly options: LocalStorageOptions) {}

  async upload(key: string, data: Buffer, options?: UploadOptions): Promise<StorageObject> {
    const filePath = join(this.options.basePath, key);
    await mkdir(dirname(filePath), { recursive: true });
    await writeFile(filePath, data);
    const stats = await stat(filePath);
    return {
      key,
      size: stats.size,
      contentType: options?.contentType ?? 'application/octet-stream',
      lastModified: stats.mtime,
    };
  }

  async download(key: string): Promise<Buffer> {
    const filePath = join(this.options.basePath, key);
    try {
      return await readFile(filePath);
    } catch {
      throw AppError.notFound(`File ${key}`);
    }
  }

  async delete(key: string): Promise<void> {
    await unlink(join(this.options.basePath, key));
  }

  async exists(key: string): Promise<boolean> {
    try {
      await access(join(this.options.basePath, key));
      return true;
    } catch {
      return false;
    }
  }

  async getSignedUrl(key: string): Promise<string> {
    const base = this.options.publicUrl ?? `file://${this.options.basePath}`;
    return `${base}/${key}`;
  }
}

export interface S3StorageOptions {
  bucket: string;
  region: string;
  accessKeyId: string;
  secretAccessKey: string;
}

export class S3StorageAdapter implements StoragePort {
  constructor(_options: S3StorageOptions) {}

  async upload(): Promise<StorageObject> {
    throw new AppError(ErrorCode.INTERNAL_ERROR, 'S3 adapter: configure @aws-sdk/client-s3 in production');
  }

  async download(): Promise<Buffer> {
    throw new AppError(ErrorCode.INTERNAL_ERROR, 'S3 adapter not configured');
  }

  async delete(): Promise<void> {
    throw new AppError(ErrorCode.INTERNAL_ERROR, 'S3 adapter not configured');
  }

  async exists(): Promise<boolean> {
    throw new AppError(ErrorCode.INTERNAL_ERROR, 'S3 adapter not configured');
  }

  async getSignedUrl(): Promise<string> {
    throw new AppError(ErrorCode.INTERNAL_ERROR, 'S3 adapter not configured');
  }
}
