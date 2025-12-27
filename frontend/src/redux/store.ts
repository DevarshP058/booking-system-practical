import { configureStore } from '@reduxjs/toolkit';
import authReducer, { AuthState } from './authSlice';
import bookingReducer, { BookingState } from './bookingSlice';

export interface RootState {
  auth: AuthState;
  booking: BookingState;
}

const store = configureStore({
  reducer: {
    auth: authReducer,
    booking: bookingReducer,
  },
});

export type AppDispatch = typeof store.dispatch;

export default store;