import { EnvVarType } from './config.types';

export const EnvVarDefs = {
  APP_PORT: { name: 'APP_PORT', type: EnvVarType.NUMBER, defaultValue: 42069 },
  ENV: {
    name: 'NODE_ENV',
    type: EnvVarType.STRING,
    defaultValue: 'development',
  },
  DATABASE: { name: 'DATABASE', type: EnvVarType.STRING, defaultValue: '' },
  JSON_LOGGING: {
    name: 'JSON_LOGGING',
    type: EnvVarType.BOOLEAN,
    defaultValue: false,
  },
} as const;
