import { registerAs } from '@nestjs/config';
import { ConfigNames } from './config.types';
import { getEnvVar } from './config.service';
import { EnvVarDefs } from './env-vars-list';
import { TypeOrmModuleOptions } from '@nestjs/typeorm';

export default registerAs(
  ConfigNames.DB,
  (): TypeOrmModuleOptions => ({
    type: 'sqlite',
    logging: true,
    autoLoadEntities: true,
    database: getEnvVar(EnvVarDefs.DATABASE),
    synchronize: true,
  }),
);
