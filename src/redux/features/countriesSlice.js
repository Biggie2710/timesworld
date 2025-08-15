import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const fetchCountries = createAsyncThunk(
  'countries/fetchCountries',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get('https://restcountries.com/v2/all?fields=name,region,flag');
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const initialState = {
  countries: [],
  displayedCountries: [],
  loading: false,
  error: null,
  page: 1,
  itemsPerPage: 10,
};

export const countriesSlice = createSlice({
  name: 'countries',
  initialState,
  reducers: {
    loadMoreCountries: (state) => {
      const nextPage = state.page + 1;
      const startIndex = 0;
      const endIndex = nextPage * state.itemsPerPage;
      
      state.displayedCountries = state.countries.slice(startIndex, endIndex);
      state.page = nextPage;
    },
    resetCountries: (state) => {
      state.page = 1;
      state.displayedCountries = state.countries.slice(0, state.itemsPerPage);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCountries.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCountries.fulfilled, (state, action) => {
        state.loading = false;
        state.countries = action.payload;
        state.displayedCountries = action.payload.slice(0, state.itemsPerPage);
        state.page = 1;
      })
      .addCase(fetchCountries.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { loadMoreCountries, resetCountries } = countriesSlice.actions;

export default countriesSlice.reducer;