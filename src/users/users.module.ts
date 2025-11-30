import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { CreaetUserHandler } from './cqrs/commands/create-user/create-user.handler';
import { GetAllUsersHandler } from './cqrs/queries/get-all-users/get-all-users.handler';

const commands = [CreaetUserHandler];
const queries = [GetAllUsersHandler];
@Module({
  imports: [TypeOrmModule.forFeature([User])],
  controllers: [UsersController],
  providers: [UsersService, ...commands, ...queries],
})
export class UsersModule {}
