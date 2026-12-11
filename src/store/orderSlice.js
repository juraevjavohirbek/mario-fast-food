import { createSlice } from "@reduxjs/toolkit";

const orderSlice = createSlice({
  name: "order",
  initialState: { items: [], activeProductId: null },
  reducers: {
    openOrderItem(state, { payload }) {
      state.activeProductId = payload;
    },
    closeOrderItem(state) {
      state.activeProductId = null;
    },
    clearOrderItems(state) {
      state.items = [];
    },
    addOrderItem(state, { payload }) {
      const { productId, portionId } = payload;
      const existing = state.items.find((item) => item.productId === productId && item.portionId === portionId);
      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({ productId, portionId, quantity: 1 });
      }
    },
    changeOrderQuantity(state, { payload }) {
      const { productId, portionId, adjustment } = payload;
      const index = state.items.findIndex((line) => line.productId === productId && line.portionId === portionId);
      if (index === -1) return;

      const item = state.items[index];
      const quantity = item.quantity + adjustment;
      if (quantity > 0) {
        item.quantity = quantity;
      } else {
        state.items.splice(index, 1);
      }
    },
  },
});

export const { openOrderItem, closeOrderItem, clearOrderItems, addOrderItem, changeOrderQuantity } = orderSlice.actions;
export const selectActiveProductId = (state) => state.order.activeProductId;
export const selectOrderItems = (state) => state.order.items;
export const selectOrderCount = (state) => state.order.items.reduce((count, item) => count + item.quantity, 0);
export default orderSlice.reducer;
