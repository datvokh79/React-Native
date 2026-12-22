
import { createSlice } from '@reduxjs/toolkit';

// Khởi tạo dữ liệu giỏ hàng
const initialState = {
  items: [],
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,

  reducers: {
    // Thêm sản phẩm vào giỏ hàng
    addToCart: (state, action) => {
      const product = action.payload;

      const existingItem = state.items.find(
        (item) => item.id === product.id
      );

      // Kiểm tra số lượng tồn kho
      const stock = product.stock ?? Infinity;

      if (existingItem) {
        // Tăng số lượng nếu sản phẩm vẫn còn hàng
        if (existingItem.quantity < stock) {
          existingItem.quantity += 1;
        }
      } else {
        // Thêm sản phẩm mới nếu còn hàng
        if (stock > 0) {
          state.items.push({
            ...product,
            quantity: 1,
          });
        }
      }
    },

    // Tăng số lượng sản phẩm
    increaseQuantity: (state, action) => {
      const item = state.items.find(
        (item) => item.id === action.payload
      );

      if (item) {
        const stock = item.stock ?? Infinity;

        if (item.quantity < stock) {
          item.quantity += 1;
        }
      }
    },

    // Giảm số lượng sản phẩm
    decreaseQuantity: (state, action) => {
      const item = state.items.find(
        (item) => item.id === action.payload
      );

      if (item && item.quantity > 1) {
        item.quantity -= 1;
      }
    },

    // Xóa một sản phẩm khỏi giỏ hàng
    removeFromCart: (state, action) => {
      state.items = state.items.filter(
        (item) => item.id !== action.payload
      );
    },

    // Xóa toàn bộ giỏ hàng sau khi đặt hàng
    clearCart: (state) => {
      state.items = [];
    },
  },
});

// Xuất các thao tác để sử dụng ở màn hình khác
export const {
  addToCart,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  clearCart,
} = cartSlice.actions;

// Xuất bộ xử lý giỏ hàng
export default cartSlice.reducer;
