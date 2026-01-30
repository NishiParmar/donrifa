import {
  GET_PROMOTION,
  SET_PROMOTION,
  CALL_PROMOTION,
  GET_PROMO_MOBILE,
} from "../actionTypes";

// Get Promo in Mobile View
export const getPromotion = (data) => {
  return {
    type: GET_PROMOTION,
    data: data,
  };
};

// Set PromoCode in Web View
export const setPromotion = (type, data, updateAll) => {
  return {
    type: SET_PROMOTION,
    data: data,
    datatype: type,
    updateAll: updateAll,
  };
};

// Promo Sucess Module (Toster)
export const setPromotionSucess = (data) => {
  return {
    type: CALL_PROMOTION,
    data: data,
  };
};

// Mobile Promo Get API Call
export const getPromoMobile = (data) => {
  return {
    type: GET_PROMO_MOBILE,
    data: data,
  };
};
