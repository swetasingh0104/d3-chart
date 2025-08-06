import React, { useEffect, useState } from 'react';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import {
  Box,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Grid,
  Typography,
} from '@mui/material';
import axios from 'axios';

const COLORS = [
  '#8884d8',
  '#82ca9d',
  '#ffc658',
  '#ff7f50',
  '#a1d99b',
  '#c49c94',
];

const SwotDistributionChart = () => {
  const [data, setData] = useState([]);
  const [filters, setFilters] = useState({
    sector: '',
    region: '',
    topic: '',
    pest: '',
    country: '',
    city: '',
  });

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const fetchData = async () => {
    try {
      const response = await axios.get('/api/swot-distribution', {
        params: filters,
      });
      setData(response.data);
    } catch (error) {
      console.error('Error fetching SWOT data', error);
    }
  };

  useEffect(() => {
    fetchData();
  }, [filters]);

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h6" gutterBottom>
        SWOT Distribution
      </Typography>

      {/* Filters */}
      <Grid container spacing={2} mb={3}>
        {['sector', 'region', 'topic', 'pest', 'country', 'city'].map(
          (filterKey) => (
            <Grid item xs={6} sm={4} md={2} key={filterKey}>
              <FormControl fullWidth size="small">
                <InputLabel>{filterKey.toUpperCase()}</InputLabel>
                <Select
                  value={filters[filterKey]}
                  onChange={(e) =>
                    handleFilterChange(filterKey, e.target.value)
                  }
                  label={filterKey.toUpperCase()}
                >
                  <MenuItem value="">All</MenuItem>
                  {/* Sample static values for testing */}
                  {[
                    'Energy',
                    'Europe',
                    'Battery',
                    'Technological',
                    'India',
                    'Delhi',
                  ].map((val, idx) => (
                    <MenuItem key={idx} value={val}>
                      {val}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
          ),
        )}
      </Grid>

      {/* Chart */}
      <ResponsiveContainer width="100%" height={400}>
        <PieChart>
          <Pie
            dataKey="count"
            data={data}
            nameKey="swot"
            cx="50%"
            cy="50%"
            outerRadius={140}
            label={({ name, percent }) =>
              `${name} (${(percent * 100).toFixed(0)}%)`
            }
          >
            {data.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </Box>
  );
};

export default SwotDistributionChart;
