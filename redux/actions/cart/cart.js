import {
  INIT_ADD_TO_CART,
  GET_CART,
  GET_CART_INVENTORY,
  SET_CART,
  DELETE_CART,
  SET_CART_PRODUCTS,
  STORE_DELIVERY_NOTE,
  CART_CREATED,
  CART_LOADING,
  CART_ACTION,
  OUT_STOCK,
  PRODUCT_STOCK,
  ITEM_ADDED,
  SET_PRODUCT_ID,
} from "../actionTypes";

export const addToCartAction = (data, DeliveryFeesPayload = null,meta = {}) => {
  return {
    type: INIT_ADD_TO_CART,
    data: data,
    DeliveryFeesPayload: DeliveryFeesPayload,
    meta,
  };
};

export const setActionCart = (type, data) => {
  return {
    type: CART_ACTION,
    data: data,
    datatype: type,
  };
};

export const storeDeliveryNote = (data) => {
  return {
    type: STORE_DELIVERY_NOTE,
    data: data,
  };
};

export const getCartAction = (data) => {
  return {
    type: GET_CART,
    data: data,
  };
};

export const getCartInventory = (data) => {
  return {
    type: GET_CART_INVENTORY,
    data: data,
  };
};

export const alreadyCartCreated = (data) => {
  return {
    type: CART_CREATED,
    data: data,
  };
};

export const deleteCart1 = () => {
  return {
    type: DELETE_CART,
  };
};

export const setCartAction = (data) => {
  return {
    type: SET_CART,
    data: data,
  };
};

export const setCartProducts = (data) => {
  return {
    type: SET_CART_PRODUCTS,
    data: data,
  };
};

export const cartLoading = (data) => {
  return {
    type: CART_LOADING,
    data: data,
  };
};

export const productOutStock = (data) => {
  return {
    type: OUT_STOCK,
    data: data,
  };
};

export const productStock = (data) => {
  return {
    type: PRODUCT_STOCK,
    data: data,
  };
};

export const itemAddedtoCart = (data) => {
  return {
    type: ITEM_ADDED,
    data: data,
  };
};

export const addCartProductId = (data) => {
  return {
    type: SET_PRODUCT_ID,
    data: data,
  };
};
