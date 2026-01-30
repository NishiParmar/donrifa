import { SET_USER_PROFILE, GET_USER_PROFILE } from "../actionTypes";

export const setUserProfile = (data) => {
  return {
    type: SET_USER_PROFILE,
    data: data,
  };
};

export const getUserProfile = (data) => {
  return {
    type: GET_USER_PROFILE,
    data: data,
  };
};
