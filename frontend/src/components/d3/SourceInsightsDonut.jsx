// components/PestleDonutChart.tsx
import React from 'react';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { Card, CardContent, Typography } from '@mui/material';

const COLORS = [
  '#0088FE',
  '#00C49F',
  '#FFBB28',
  '#FF8042',
  '#8884d8',
  '#82ca9d',
];

const PestleDonutChart = ({ data, type = 'count' }) => {
  const pestleMap = {};

  data.forEach((item) => {
    const key = item.pestle || item.country;
    if (!pestleMap[key]) pestleMap[key] = 0;
    pestleMap[key] += type === 'count' ? 1 : item.intensity || 0;
  });

  const chartData = Object.entries(pestleMap).map(([pestle, value]) => ({
    name: pestle,
    value,
  }));

  return (
    <Card>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          PEST Category Distribution ({type === 'count' ? 'Count' : 'Intensity'}
          )
        </Typography>
        <ResponsiveContainer width="100%" height={370}>
          <PieChart>
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={100}
              innerRadius={60}
              label
            >
              {chartData.map((_, index) => (
                <Cell key={index} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend verticalAlign="bottom" />
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};

export default PestleDonutChart;
