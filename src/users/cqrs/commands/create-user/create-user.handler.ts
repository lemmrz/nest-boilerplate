import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { CreateUserCommand } from './create-user.command';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from 'src/users/entities/user.entity';
import { Repository } from 'typeorm';

@CommandHandler(CreateUserCommand)
export class CreaetUserHandler implements ICommandHandler<CreateUserCommand> {
  constructor(@InjectRepository(User) private repo: Repository<User>) {}

  async execute(command: CreateUserCommand): Promise<void> {
    const { email, name } = command.createUserDto;
    const entity = this.repo.create({ email, name });
    await this.repo.save(entity);
  }
}
