import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
  Query,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import {
  createUserSchema,
  updateUserSchema,
  paginationSchema,
  userIdParamSchema,
} from '@platform/validation';
import { PERMISSIONS } from '@platform/constants';
import { createZodPipe } from '../../../common/pipes/zod-validation.pipe';
import { JwtAuthGuard, PermissionsGuard } from '../../../common/guards/auth.guards';
import { RequirePermissions } from '../../../common/decorators/auth.decorators';
import { AuditLogInterceptor } from '../../../common/interceptors/audit-log.interceptor';
import {
  CreateUserUseCase,
  GetUserUseCase,
  ListUsersUseCase,
  UpdateUserUseCase,
  DeleteUserUseCase,
} from '../application/users.use-cases';
import { UserApiMapper } from '../presentation/user-api.mapper';

@ApiTags('users')
@ApiBearerAuth()
@Controller({ path: 'users', version: '1' })
@UseGuards(JwtAuthGuard, PermissionsGuard)
export class UsersController {
  constructor(
    private readonly createUser: CreateUserUseCase,
    private readonly getUser: GetUserUseCase,
    private readonly listUsers: ListUsersUseCase,
    private readonly updateUser: UpdateUserUseCase,
    private readonly deleteUser: DeleteUserUseCase,
  ) {}

  @Get()
  @RequirePermissions(PERMISSIONS.USERS_READ)
  @ApiOperation({ summary: 'List users' })
  async list(@Query(createZodPipe(paginationSchema)) query: { page: number; limit: number }) {
    const { users, total } = await this.listUsers.execute(query);
    return {
      data: UserApiMapper.toDtoList(users),
      meta: {
        page: query.page,
        limit: query.limit,
        total,
        totalPages: Math.ceil(total / query.limit),
      },
    };
  }

  @Get(':id')
  @RequirePermissions(PERMISSIONS.USERS_READ)
  @ApiOperation({ summary: 'Get user by ID' })
  async get(@Param(createZodPipe(userIdParamSchema)) params: { id: string }) {
    const user = await this.getUser.execute(params.id);
    return UserApiMapper.toDto(user);
  }

  @Post()
  @RequirePermissions(PERMISSIONS.USERS_WRITE)
  @UseInterceptors(new AuditLogInterceptor('create', 'user'))
  @ApiOperation({ summary: 'Create user' })
  async create(@Body(createZodPipe(createUserSchema)) body: Parameters<CreateUserUseCase['execute']>[0]) {
    const user = await this.createUser.execute(body);
    return UserApiMapper.toDto(user);
  }

  @Patch(':id')
  @RequirePermissions(PERMISSIONS.USERS_WRITE)
  @UseInterceptors(new AuditLogInterceptor('update', 'user'))
  @ApiOperation({ summary: 'Update user' })
  async update(
    @Param(createZodPipe(userIdParamSchema)) params: { id: string },
    @Body(createZodPipe(updateUserSchema)) body: Parameters<UpdateUserUseCase['execute']>[1],
  ) {
    const user = await this.updateUser.execute(params.id, body);
    return UserApiMapper.toDto(user);
  }

  @Delete(':id')
  @RequirePermissions(PERMISSIONS.USERS_DELETE)
  @UseInterceptors(new AuditLogInterceptor('delete', 'user'))
  @ApiOperation({ summary: 'Delete user' })
  async remove(@Param(createZodPipe(userIdParamSchema)) params: { id: string }) {
    await this.deleteUser.execute(params.id);
    return { deleted: true };
  }
}
