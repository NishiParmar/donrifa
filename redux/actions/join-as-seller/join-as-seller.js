import { SET_SELLER_STORE_DETAILS } from "../actionTypes";

export const setStoreDetails = (type, data) => {
  return {
    type: SET_SELLER_STORE_DETAILS,
    data: data,
    datatype: type,
  };
};
