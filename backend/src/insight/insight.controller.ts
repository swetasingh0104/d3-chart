import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
} from '@nestjs/common';
import { InsightService } from './insight.service';
import { CreateInsightDto } from './dto/create-insight.dto';
import { UpdateInsightDto } from './dto/update-insight.dto';

@Controller('insight')
export class InsightController {
  constructor(private readonly insightService: InsightService) {}

  @Post()
  create(@Body() createInsightDto: CreateInsightDto) {
    return this.insightService.create(createInsightDto);
  }
  @Get('relevance-over-years')
  async getRelevanceOverYearsByRegion() {
    return this.insightService.getRelevanceOverYearsGroupedByRegion();
  }

  @Get('topic-tree')
  async topicTree() {
    return await this.insightService.getTopicTree();
  }

  @Get('pie-data')
  async pieData() {
    return await this.insightService.pieData();
  }
  // insight.controller.ts
  @Get('pestle-distribution')
  async getPestleDistribution(
    @Query('type') type: 'count' | 'intensity' = 'count',
  ) {
    return await this.insightService.getPestleDistribution(type);
  }

  @Get('country-distribution')
  async getCountryDistribution(
    @Query('type') type: 'intensity' | 'relevance' | 'likelihood' = 'intensity',
  ) {
    return await this.insightService.getCountryDistribution(type);
  }

  @Get()
  findAll() {
    return this.insightService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.insightService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateInsightDto: UpdateInsightDto) {
    return this.insightService.update(+id, updateInsightDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.insightService.remove(+id);
  }
}
