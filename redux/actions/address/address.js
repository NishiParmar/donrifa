import { DEAFULT_ADDRESS } from "../actionTypes";

export const defaultUserAddress = (data) => {
  return {
    type: DEAFULT_ADDRESS,
    data: data,
  };
};
