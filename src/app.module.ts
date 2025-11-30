import { Module } from '@nestjs/common';
import { UsersModule } from './users/users.module';
import { TypedConfigModule } from './common/config/config.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TypedConfigService } from './common/config/config.service';
import { CqrsModule } from '@nestjs/cqrs';

@Module({
  imports: [
    UsersModule,
    TypedConfigModule,
    CqrsModule.forRoot(),
    TypeOrmModule.forRootAsync({
      inject: [TypedConfigService],
      useFactory: (config: TypedConfigService) => config.db,
    }),
  ],
})
export class AppModule {}
