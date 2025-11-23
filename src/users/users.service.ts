import { Injectable, Logger } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Repository } from 'typeorm';
import { getErrorMeta } from 'src/common/utils/get-error-meta.util';

@Injectable()
export class UsersService {
  private logger = new Logger(UsersService.name);
  constructor(@InjectRepository(User) private repo: Repository<User>) {}

  async create(createUserDto: CreateUserDto) {
    const entity = this.repo.create(createUserDto);

    try {
      this.logger.log('Creating new user');
      return await this.repo.save(entity);
    } catch (error) {
      const { message, stack } = getErrorMeta(error);
      this.logger.error(`Error creating user: ${message}`, stack);
    }
  }

  findAll() {
    return this.repo.find();
  }

  findOne(id: number) {
    throw new Error(`test errp: ${id}`);
    return `This action returns a #${id} user`;
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return `This action updates a #${id} user`;
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }
}
