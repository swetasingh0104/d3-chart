import { Module } from '@nestjs/common';
import { InsightService } from './insight.service';
import { InsightController } from './insight.controller';
import { insightProvider } from './index.provide';

@Module({
  controllers: [InsightController],
  providers: [InsightService, ...insightProvider],
})
export class InsightModule {}
