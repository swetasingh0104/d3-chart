import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import Axios from 'src/helper/Axios';
export const fetchInsights = createAsyncThunk('insights/fetch', async () => {
  const response = await axios.get('/api/insights');
  return response.data;
});

export const fetchRelevanceOverYears = createAsyncThunk(
  'insight/relevanceOverYears',
  async (dispatch) => {
    console.log('fetching');
    const response = await Axios.get('insight/relevance-over-years');

    return response.data;
  },
);

export const fetchTopicTree = createAsyncThunk(
  'insight/getTopicTree',
  async (dispatch) => {
    console.log('fetching');
    const response = await Axios.get('insight/topic-tree');

    return response.data;
  },
);

export const fetchPieData = createAsyncThunk(
  'insight/fetchPieData',
  async (dispatch) => {
    console.log('fetching');
    const response = await Axios.get('insight/pie-data');

    return response.data;
  },
);

export const findAll = createAsyncThunk('insight/findAll', async (dispatch) => {
  console.log('fetching');
  const response = await Axios.get('insight');

  return response.data;
});

export const getPestleDistribution = createAsyncThunk(
  'insight/getPestleDistribution',
  async (dispatch) => {
    console.log('fetching');
    const response = await Axios.get('insight/pestle-distribution');

    return response.data;
  },
);

export const getCountryDistribution = createAsyncThunk(
  'insight/getCountryDistribution',
  async (dispatch) => {
    console.log('fetching');
    const response = await Axios.get('insight/country-distribution');

    return response.data;
  },
);
const insightsSlice = createSlice({
  name: 'insights',
  initialState: {
    data: [],
    loading: false,
    error: null,
    relevanceOverYears: [],
    isRelevanceOverYears: false,
    getAllData: [],
    isGettingAllData: false,
    topicTreeData: [],
    pestleDistributionData: [],
    countryDistributionData: [],
    pieData: [],
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchInsights.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchInsights.fulfilled, (state, action) => {
        state.data = action.payload;
        state.loading = false;
      })
      .addCase(fetchInsights.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });

    builder
      .addCase(fetchRelevanceOverYears.pending, (state) => {
        state.isRelevanceOverYears = true;
      })
      .addCase(fetchRelevanceOverYears.fulfilled, (state, action) => {
        console.log(action.payload);
        state.relevanceOverYears = action.payload;
        console.log(state.relevanceOverYears);
        state.isRelevanceOverYears = false;
      })
      .addCase(fetchRelevanceOverYears.rejected, (state, action) => {
        state.isRelevanceOverYears = false;
        state.error = action.error.message;
      });

    builder
      .addCase(findAll.pending, (state) => {
        state.isGettingAllData = true;
      })
      .addCase(findAll.fulfilled, (state, action) => {
        console.log(action.payload);
        state.getAllData = action.payload;
        console.log(state.relevanceOverYears);
        state.isGettingAllData = false;
      })
      .addCase(findAll.rejected, (state, action) => {
        state.isGettingAllData = false;
        state.error = action.error.message;
      });

    builder
      .addCase(fetchTopicTree.pending, (state) => {
        state.isRelevanceOverYears = true;
      })
      .addCase(fetchTopicTree.fulfilled, (state, action) => {
        console.log(action.payload);
        state.topicTreeData = action.payload;
        console.log(state.relevanceOverYears);
        state.isRelevanceOverYears = false;
      })
      .addCase(fetchTopicTree.rejected, (state, action) => {
        state.isRelevanceOverYears = false;
        state.error = action.error.message;
      });

    builder
      .addCase(getPestleDistribution.pending, (state) => {
        state.isRelevanceOverYears = true;
      })
      .addCase(getPestleDistribution.fulfilled, (state, action) => {
        state.pestleDistributionData = action.payload;

        state.isRelevanceOverYears = false;
      })
      .addCase(getPestleDistribution.rejected, (state, action) => {
        state.isRelevanceOverYears = false;
        state.error = action.error.message;
      });

    builder
      .addCase(getCountryDistribution.pending, (state) => {
        state.isRelevanceOverYears = true;
      })
      .addCase(getCountryDistribution.fulfilled, (state, action) => {
        state.countryDistributionData = action.payload;

        state.isRelevanceOverYears = false;
      })
      .addCase(getCountryDistribution.rejected, (state, action) => {
        state.isRelevanceOverYears = false;
        state.error = action.error.message;
      });

    builder
      .addCase(fetchPieData.pending, (state) => {
        state.isRelevanceOverYears = true;
      })
      .addCase(fetchPieData.fulfilled, (state, action) => {
        state.pieData = action.payload;

        state.isRelevanceOverYears = false;
      })
      .addCase(fetchPieData.rejected, (state, action) => {
        state.isRelevanceOverYears = false;
        state.error = action.error.message;
      });
  },
});

export default insightsSlice.reducer;
