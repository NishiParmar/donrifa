import { STORE_ORDERS, STORE_ORDER_DATA_OPENED_DRAWER } from "../actionTypes";

export const storeOrdersFunc = (data) => {
  return {
    type: STORE_ORDERS,
    data: data,
  };
};

export const funcToStoreDataInDrawer = (data) => {
  return {
    type: STORE_ORDER_DATA_OPENED_DRAWER,
    data: data,
  };
};
