import { Query } from '@nestjs/cqrs';
import { User } from 'src/users/entities/user.entity';

export class GetAllUsersQuery extends Query<User[]> {
  constructor() {
    super();
  }
}
