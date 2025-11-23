import { registerAs } from '@nestjs/config';
import { AppConfig, ConfigNames } from './config.types';
import { EnvVarDefs } from './env-vars-list';
import { getEnvVar } from './config.service';

export default registerAs(
  ConfigNames.APP,
  (): AppConfig => ({
    port: getEnvVar(EnvVarDefs.APP_PORT),
    env: getEnvVar(EnvVarDefs.ENV),
  }),
);
