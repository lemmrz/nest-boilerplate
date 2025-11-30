import { Command } from '@nestjs/cqrs';
import { CreateUserDto } from 'src/users/dto/create-user.dto';

export class CreateUserCommand extends Command<void> {
  constructor(public readonly createUserDto: CreateUserDto) {
    super();
  }
}
