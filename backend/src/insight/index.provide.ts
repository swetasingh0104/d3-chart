import { Provider } from '@nestjs/common';

import { Connection, Mongoose } from 'mongoose';
import { DATABASE_PROVIDER } from 'src/database/constant';
import { Insight, InsightSchema } from './entities/insight.entity';
import { INSIGHT_PROVIDER } from './constant';

export const insightProvider: Provider[] = [
  {
    provide: INSIGHT_PROVIDER,
    useFactory: (connection: Connection) => {
      return connection.model(Insight.name, InsightSchema);
    },
    inject: [DATABASE_PROVIDER],
  },
];
