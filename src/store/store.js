import { configureStore } from "@reduxjs/toolkit";
import { menuProductsById } from "../data/menuProducts.js";
import customer, { initialCustomer } from "./customerSlice.js";
import order from "./orderSlice.js";

const orderStorageKey = "mario-order";
const customerStorageKey = "mario-customer-v2";

try {
  localStorage.removeItem("mario-customer");
} catch {
  // The cart can still run when browser storage is unavailable.
}

function readStorage(key) {
  try {
    return JSON.parse(localStorage.getItem(key));
  } catch {
    return null;
  }
}

function readOrderItems() {
  const saved = readStorage(orderStorageKey) ?? readStorage("mario-cart");
  if (!Array.isArray(saved)) return [];

  return saved.filter((line) =>
    Number.isSafeInteger(line?.quantity) && line.quantity > 0 &&
    menuProductsById.get(line.productId)?.portions.some((portion) => portion.id === line.portionId),
  );
}

function readCustomer() {
  const saved = readStorage(customerStorageKey);
  if (!saved || typeof saved !== "object") return initialCustomer;

  const addresses = Array.isArray(saved.addresses)
    ? saved.addresses.filter((address) => typeof address?.id === "string" && typeof address.address === "string")
      .map(({ id, address, label, phone, location }) => ({
        id,
        address,
        label: typeof label === "string" ? label : "",
        phone: typeof phone === "string" ? phone : "",
        location: Number.isFinite(location?.latitude) && Math.abs(location.latitude) <= 90
          && Number.isFinite(location.longitude) && Math.abs(location.longitude) <= 180
          ? { latitude: location.latitude, longitude: location.longitude }
          : null,
      }))
    : [];
  return {
    addresses,
    addressId: addresses.some((address) => address.id === saved.addressId) ? saved.addressId : addresses[0]?.id ?? "",
  };
}

export const store = configureStore({
  reducer: { order, customer },
  preloadedState: { order: { items: readOrderItems(), activeProductId: null }, customer: readCustomer() },
});

let previousState = store.getState();
store.subscribe(() => {
  const currentState = store.getState();
  try {
    if (previousState.order.items !== currentState.order.items) {
      localStorage.setItem(orderStorageKey, JSON.stringify(currentState.order.items));
    }
    if (previousState.customer !== currentState.customer) {
      localStorage.setItem(customerStorageKey, JSON.stringify(currentState.customer));
    }
  } catch {
    // Keep the order usable when browser storage is unavailable.
  }
  previousState = currentState;
});
