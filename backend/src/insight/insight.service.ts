import { Inject, Injectable } from '@nestjs/common';
import { CreateInsightDto } from './dto/create-insight.dto';
import { UpdateInsightDto } from './dto/update-insight.dto';
import * as fs from 'fs';
import * as path from 'path';
import { INSIGHT_PROVIDER } from './constant';
import { Model } from 'mongoose';
import { InsightDocument } from './entities/insight.entity';

@Injectable()
export class InsightService {
  constructor(
    @Inject(INSIGHT_PROVIDER)
    private readonly insightModel: Model<InsightDocument>,
  ) {}
  create(createInsightDto: CreateInsightDto) {
    return 'This action adds a new insight';
  }

  async onModuleInit() {
    try {
      const jsonPath = path.join(__dirname, '../utils/jsondata.json');
      const jsonData = JSON.parse(fs.readFileSync(jsonPath, 'utf-8'));

      await this.insightModel.deleteMany({});
      if (Array.isArray(jsonData)) {
        await this.insightModel.insertMany(jsonData);
      } else {
        await this.insightModel.create(jsonData);
      }
      const result = await this.insightModel.find().limit(10);
      console.log(result);
    } catch (error) {
      console.log(error.message);
    }
  }

  async getRelevanceOverYearsGroupedByRegion() {
    const results = await this.insightModel.aggregate([
      {
        $match: {
          end_year: { $ne: '' },
          region: { $ne: '' },
          relevance: { $ne: null },
        },
      },
      {
        $group: {
          _id: { year: '$end_year', region: '$region' },
          avgRelevance: { $avg: '$relevance' },
        },
      },
      {
        $group: {
          _id: '$_id.year',
          regions: {
            $push: {
              k: '$_id.region',
              v: '$avgRelevance',
            },
          },
        },
      },
      {
        $project: {
          _id: 0,
          year: '$_id',
          data: {
            $arrayToObject: '$regions',
          },
        },
      },
      {
        $sort: { year: 1 },
      },
    ]);

    return results.map((item) => ({
      year: item.year,
      ...item.data,
    }));
  }

  async pieData() {
    return this.insightModel.aggregate([
      {
        $match: {
          sector: { $ne: '' }, // Only include valid sectors
        },
      },
      {
        $group: {
          _id: '$sector',
          value: { $sum: 1 }, // Count records per sector
        },
      },
      {
        $project: {
          _id: 0,
          label: '$_id',
          value: 1,
        },
      },
      {
        $sort: { value: -1 }, // Optional: sort by count descending
      },
      {
        $limit: 10, // Optional: limit to top 10 sectors
      },
    ]);
  }

  // insight.service.ts
  async getTopicTree(): Promise<{ name: string; value: number }[]> {
    return await this.insightModel.aggregate([
      {
        $match: {
          topic: { $ne: '' },
          relevance: { $ne: null },
        },
      },
      {
        $group: {
          _id: '$topic',
          value: { $sum: '$relevance' },
        },
      },
      {
        $project: {
          _id: 0,
          name: '$_id',
          value: 1,
        },
      },
      {
        $sort: { value: -1 }, // optional: sort by relevance
      },
    ]);
  }

  // insight.service.ts
  async getPestleDistribution(type: 'count' | 'intensity' = 'count') {
    const pipeline =
      type === 'count'
        ? [
            {
              $group: {
                _id: { $ifNull: ['$pestle', 'Unknown'] },
                value: { $sum: 1 },
              },
            },
          ]
        : [
            {
              $group: {
                _id: { $ifNull: ['$pestle', 'Unknown'] },
                value: { $sum: '$intensity' },
              },
            },
          ];

    const result = await this.insightModel.aggregate(pipeline).exec();

    return result.map((item) => ({
      pestle: item._id,
      value: item.value,
    }));
  }

  // insight.service.ts
  async getCountryDistribution(type: 'intensity' | 'relevance' | 'likelihood') {
    const fieldMap = {
      intensity: '$intensity',
      relevance: '$relevance',
      likelihood: '$likelihood',
    };

    const pipeline = [
      {
        $group: {
          _id: { $ifNull: ['$country', 'Unknown'] },
          value: { $sum: fieldMap[type] },
        },
      },
      {
        $sort: { value: -1 as 1 | -1 },
      },
    ];

    const result = await this.insightModel.aggregate(pipeline).exec();

    return result.map((item) => ({
      country: item._id,
      value: item.value,
    }));
  }

  async findAll() {
    try {
      const data = await this.insightModel.find();
      return data;
    } catch (error) {
      console.log(error.message);
    }
  }
  async getDataForSourceDonut() {
    try {
      const data = await this.insightModel
        .find()
        .select(' source end_year region sector pestle swot');
      return data;
    } catch (error) {
      console.log(error.message);
    }
  }
  findOne(id: number) {
    return `This action returns a #${id} insight`;
  }

  update(id: number, updateInsightDto: UpdateInsightDto) {
    return `This action updates a #${id} insight`;
  }

  remove(id: number) {
    return `This action removes a #${id} insight`;
  }
}
