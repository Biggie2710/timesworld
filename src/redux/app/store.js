import { configureStore } from '@reduxjs/toolkit';
import countriesReducer from '../features/countriesSlice';
import authReducer from '../features/authSlice';

export const store = configureStore({
  reducer: {
    countries: countriesReducer,
    auth: authReducer,
  },
});