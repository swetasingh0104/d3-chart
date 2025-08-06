import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Grid, Paper, Typography } from '@mui/material';
// ----------------------------------------------------------------------
import D3BarChart from 'src/components/d3/bar-chart';
import D3RelevanceOverYears from 'src/components/d3/d3relevanceOveryear';
import {
  fetchPieData,
  fetchRelevanceOverYears,
  fetchTopicTree,
  findAll,
  getCountryDistribution,
  getPestleDistribution,
} from 'src/store/apps/insight';
import SourceInsightsDonut from 'src/components/d3/SourceInsightsDonut';
import PestImpactByTopic from 'src/components/d3/PestImpactByTopic';
import SwotDistributionChart from 'src/components/d3/SwotDistributionChart';
import RegionRiskMap from 'src/components/d3/RegionRiskMap';
import TopicTreemap from 'src/components/d3/TopicTreemap';
import AreaChart from 'src/components/d3/area-chart';
import PieChartReport from 'src/components/d3/piechart';
import AreaChartWithFilters from 'src/components/d3/area-chart.filter';

const sampleData = [
  {
    year: 2016,
    intensity: 20,
    likelihood: 10,
    relevance: 15,
  },
  {
    year: 2017,
    intensity: 35,
    likelihood: 18,
    relevance: 22,
  },
];

export default function AppView() {
  const [cardStat, setCardStat] = useState([]);
  const dispatch = useDispatch();
  const {
    relevanceOverYears,
    getAllData,
    topicTreeData,
    pestleDistributionData,
    countryDistributionData,
    pieData,
  } = useSelector((state) => state.insight);
  useEffect(() => {
    console.log('dispacthing');
    dispatch(fetchRelevanceOverYears());
    dispatch(findAll());
    dispatch(fetchTopicTree());
    dispatch(getPestleDistribution());
    dispatch(getCountryDistribution());
    dispatch(fetchPieData());
  }, [dispatch]);
  return (
    <Grid container spacing={3} sx={{ p: 3 }}>
      <Grid item xs={12}>
        <Typography variant="h4" gutterBottom>
          Energy Dashboard
        </Typography>
      </Grid>

      <Grid item xs={12} md={8}>
        <Paper elevation={3} sx={{ p: 3 }}>
          <PestImpactByTopic data={getAllData} />
        </Paper>
      </Grid>
      <Grid item xs={12} md={4}>
        <SourceInsightsDonut data={pestleDistributionData} />
      </Grid>
      {/* Relevance Over Years Line Chart */}
      <Grid item xs={12} md={8}>
        <Paper elevation={3} sx={{ p: 3, mt: 2 }}>
          <Typography variant="h6" gutterBottom>
            Relevance Over Years by Region
          </Typography>
          <D3RelevanceOverYears data={relevanceOverYears} />
        </Paper>
      </Grid>
      <Grid item xs={12} md={4}>
        <Paper elevation={3} sx={{ p: 3, mt: 2 }}>
          <PieChartReport data={pieData} />
        </Paper>
      </Grid>
      <Grid item xs={12} md={12}>
        <Paper elevation={3} sx={{ p: 3, mt: 2 }}>
          <RegionRiskMap data={getAllData} />
        </Paper>
      </Grid>
      <Grid item xs={12} md={12}>
        <Paper elevation={3} sx={{ p: 3, mt: 2 }}>
          <Typography variant="h6" gutterBottom>
            Visual distribution of topics based on their relevance score.
          </Typography>
          <TopicTreemap data={topicTreeData} />
        </Paper>
      </Grid>

      <Grid item xs={12} md={12}>
        <Paper elevation={3} sx={{ p: 3, mt: 2 }}>
          <Typography variant="h6" gutterBottom>
            Trend of Metrics Over Years
          </Typography>
          <AreaChartWithFilters data={getAllData} />
        </Paper>
      </Grid>
    </Grid>
  );
}
