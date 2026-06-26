import { Controller, Post, Body } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { loginSchema, refreshTokenSchema } from '@platform/validation';
import { Public } from '../../common/decorators/auth.decorators';
import { createZodPipe } from '../../common/pipes/zod-validation.pipe';
import { AuthService } from './auth.service';

@ApiTags('auth')
@Controller({ path: 'auth', version: '1' })
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Public()
  @Post('login')
  @ApiOperation({ summary: 'Login' })
  login(@Body(createZodPipe(loginSchema)) body: Parameters<AuthService['login']>[0]) {
    return this.authService.login(body);
  }

  @Public()
  @Post('refresh')
  @ApiOperation({ summary: 'Refresh tokens' })
  refresh(@Body(createZodPipe(refreshTokenSchema)) body: { refreshToken: string }) {
    return this.authService.refresh(body.refreshToken);
  }
}
