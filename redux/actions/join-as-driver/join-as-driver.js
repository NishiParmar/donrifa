import { SET_DRIVER_DETAILS } from "../actionTypes";

export const setDriverDetails = (type, data) => {
  return {
    type: SET_DRIVER_DETAILS,
    data: data,
    datatype: type,
  };
};
