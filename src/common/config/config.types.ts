import { TypeOrmModuleOptions } from '@nestjs/typeorm';

export enum ConfigNames {
  APP = 'app',
  DB = 'database',
}

export interface AppConfig {
  port: number;
  env: string;
}

// export interface TypeOrmModuleOptions {
//   type: string;
//   database: string;
//   synchronize: boolean;
//   logging: boolean;
//   autoLoadEntities: true;
// }

export interface AllConfigType {
  [ConfigNames.APP]: AppConfig;
  [ConfigNames.DB]: TypeOrmModuleOptions;
}

export enum EnvVarType {
  STRING = 'string',
  NUMBER = 'number',
  BOOLEAN = 'boolean',
}

export interface EnvVarMeta {
  name: string;
  type: EnvVarType;
  defaultValue: string | number | boolean;
}
