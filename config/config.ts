import dotenv from 'dotenv';

dotenv.config();

export type EnvironmentName = 'DEV' | 'QA' | 'UAT';

export interface FrameworkConfig {
  environment: EnvironmentName;
  baseUrl: string;
  apiBaseUrl: string;
  username: string;
  password: string;
}

function required(name: string): string {
  const value = process.env[name]?.trim();
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

export const config: FrameworkConfig = {
  environment: (process.env.ENVIRONMENT?.toUpperCase() || 'QA') as EnvironmentName,
  baseUrl: process.env.BASE_URL || 'https://opensource-demo.orangehrmlive.com',
  apiBaseUrl: process.env.API_BASE_URL || process.env.BASE_URL || 'https://opensource-demo.orangehrmlive.com',
  username: process.env.ORANGEHRM_USERNAME || 'Admin',
  password: process.env.ORANGEHRM_PASSWORD || ''
};
