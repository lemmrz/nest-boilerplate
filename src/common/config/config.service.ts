import { ConfigService } from '@nestjs/config';
import {
  AllConfigType,
  ConfigNames,
  EnvVarMeta,
  EnvVarType,
} from './config.types';
import { Injectable } from '@nestjs/common';

@Injectable()
export class TypedConfigService {
  constructor(private readonly configService: ConfigService<AllConfigType>) {}

  get app() {
    const cfg = this.configService.get(ConfigNames.DB, { infer: true });
    if (!cfg) {
      throw new Error('APP config not found');
    }
    return cfg;
  }

  get db() {
    const cfg = this.configService.get(ConfigNames.DB, { infer: true });
    if (!cfg) {
      throw new Error('DB config not found');
    }
    return cfg;
  }
}

export function getEnvVar(key: {
  type: EnvVarType.NUMBER;
  name: string;
  defaultValue: number;
}): number;
export function getEnvVar(key: {
  type: EnvVarType.BOOLEAN;
  name: string;
  defaultValue: boolean;
}): boolean;
export function getEnvVar(key: {
  type: EnvVarType.STRING;
  name: string;
  defaultValue: string;
}): string;

export function getEnvVar(key: EnvVarMeta): string | number | boolean {
  const raw = process.env[key.name];
  if (raw === undefined) {
    return key.defaultValue;
  }

  switch (key.type) {
    case EnvVarType.NUMBER:
      return Number(raw);
    case EnvVarType.BOOLEAN:
      return raw === 'true' || raw === '1';
    case EnvVarType.STRING:
    default:
      return raw;
  }
}
