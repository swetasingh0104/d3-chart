// src/database/database.providers.ts
import { Provider } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import mongoose from 'mongoose';
import { DATABASE_PROVIDER } from './constant';

export const databaseProviders: Provider[] = [
  {
    provide: DATABASE_PROVIDER,
    useFactory: async (
      configService: ConfigService,
    ): Promise<typeof mongoose> => {
      const mongoUri =
        configService.get<string>('MONGODB_URI') ||
        'mongodb://localhost:27017/test_db';

      try {
        const connection = await mongoose.connect(mongoUri);
        console.log('✅ Connected to MongoDB');
        return connection;
      } catch (error) {
        console.error('❌ MongoDB connection error:', error);
        throw error;
      }
    },
    inject: [ConfigService],
  },
];
