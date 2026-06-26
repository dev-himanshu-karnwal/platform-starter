import { Injectable, Inject } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { AppError } from '@platform/errors';
import {
  USER_REPOSITORY,
  createEmail,
  type IUserRepository,
} from '@platform/domain';
import type { LoginInput } from '@platform/validation';
import type { AuthResponseDto } from '@platform/contracts';
import { parseApiEnv } from '@platform/config';
import type { JwtPayload } from '@platform/auth';
import { UserApiMapper } from '../users/presentation/user-api.mapper';

const env = parseApiEnv();

@Injectable()
export class AuthService {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: IUserRepository,
    private readonly jwtService: JwtService,
  ) {}

  async login(input: LoginInput): Promise<AuthResponseDto> {
    const user = await this.userRepository.findByEmail(createEmail(input.email));
    if (!user || !user.isActive) {
      throw AppError.unauthorized('Invalid credentials');
    }

    const valid = await bcrypt.compare(input.password, user.passwordHash);
    if (!valid) {
      throw AppError.unauthorized('Invalid credentials');
    }

    const tokens = await this.generateTokens(user.id, user.email, user.role);
    return {
      user: UserApiMapper.toDto(user),
      tokens,
    };
  }

  async refresh(refreshToken: string): Promise<AuthResponseDto> {
    try {
      const payload = this.jwtService.verify<JwtPayload>(refreshToken);
      if (payload.type !== 'refresh') {
        throw AppError.unauthorized('Invalid refresh token');
      }

      const user = await this.userRepository.findById(payload.sub as never);
      if (!user || !user.isActive) {
        throw AppError.unauthorized('User not found');
      }

      const tokens = await this.generateTokens(user.id, user.email, user.role);
      return {
        user: UserApiMapper.toDto(user),
        tokens,
      };
    } catch {
      throw AppError.unauthorized('Invalid refresh token');
    }
  }

  private async generateTokens(userId: string, email: string, role: JwtPayload['role']) {
    const accessPayload: JwtPayload = { sub: userId, email, role, type: 'access' };
    const refreshPayload: JwtPayload = { sub: userId, email, role, type: 'refresh' };

    const [accessToken, refreshToken] = await Promise.all([
      this.jwtService.signAsync(accessPayload, { expiresIn: env.JWT_ACCESS_EXPIRES_IN }),
      this.jwtService.signAsync(refreshPayload, { expiresIn: env.JWT_REFRESH_EXPIRES_IN }),
    ]);

    return {
      accessToken,
      refreshToken,
      expiresIn: 900,
    };
  }
}
