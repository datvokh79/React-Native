
import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './cartSlice';

// Khởi tạo kho dữ liệu Redux
const store = configureStore({
  reducer: {
    cart: cartReducer,
  },
});

export default store;
