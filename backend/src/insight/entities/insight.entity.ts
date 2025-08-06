// src/insights/schemas/insight.schema.ts
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type InsightDocument = Insight & Document;

@Schema()
export class Insight {
  @Prop() end_year: string;
  @Prop() intensity: number;
  @Prop() sector: string;
  @Prop() topic: string;
  @Prop() insight: string;
  @Prop() url: string;
  @Prop() region: string;
  @Prop() start_year: string;
  @Prop() impact: string;
  @Prop() added: string;
  @Prop() published: string;
  @Prop() country: string;
  @Prop() relevance: number;
  @Prop() pestle: string;
  @Prop() source: string;
  @Prop() title: string;
  @Prop() likelihood: number;
}

export const InsightSchema = SchemaFactory.createForClass(Insight);
