import {
  SET_DELIVERY_FEES,
  SET_DRIVER_FEES,
  SET_BONUS_POINT,
  CART_VALUE,
  BONUS_POINT,
  SET_FINAL_AMOUNT,
  SET_WALLET_AMOUNT,
  SET_RAZOR_KEY,
  SET_ADDRESS_KEY,
  GET_DELIVERY_FEES,
  DELIVERY_FEES_LOADER,
} from "../actionTypes";

export const setDeliveryFees = (data) => {
  return {
    type: SET_DELIVERY_FEES,
    data: data,
  };
};

export const getDeliveryFeesAction = (data) => {
  return {
    type: GET_DELIVERY_FEES,
    data: data,
  };
};

export const deliveryFeesLoading = (data) => {
  return {
    type: DELIVERY_FEES_LOADER,
    data: data,
  };
};

export const setDriverTip = (data) => {
  return {
    type: SET_DRIVER_FEES,
    data: data,
  };
};

export const setBonusPoint = (data) => {
  return {
    type: SET_BONUS_POINT,
    data: data,
  };
};

export const cartMainValue = (data) => {
  return {
    type: CART_VALUE,
    data: data,
  };
};

export const bonusPointValue = (data) => {
  return {
    type: BONUS_POINT,
    data: data,
  };
};

export const setFinalAmount = (data) => {
  return {
    type: SET_FINAL_AMOUNT,
    data: data,
  };
};

export const walletBalance = (data) => {
  return {
    type: SET_WALLET_AMOUNT,
    data: data,
  };
};

export const razorPayKey = (data) => {
  return {
    type: SET_RAZOR_KEY,
    data: data,
  };
};

export const addressDefaulyKey = (data) => {
  return {
    type: SET_ADDRESS_KEY,
    data: data,
  };
};
