import { createSlice } from "@reduxjs/toolkit";

export const initialCustomer = {
  addresses: [],
  addressId: "",
};

const customerSlice = createSlice({
  name: "customer",
  initialState: initialCustomer,
  reducers: {
    addAddress(state, { payload }) {
      state.addresses.push(payload);
      if (!state.addressId) state.addressId = payload.id;
    },
    selectAddress(state, { payload }) {
      if (state.addresses.some((address) => address.id === payload)) {
        state.addressId = payload;
      }
    },
  },
});

export const { addAddress, selectAddress } = customerSlice.actions;
export default customerSlice.reducer;
