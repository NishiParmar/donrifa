import { GET_MENU_CATEGORIES, SET_MENU_CATEGORIES } from "../actionTypes";

export const getMenuCategories = (data) => {
  return {
    type: GET_MENU_CATEGORIES,
    data: data,
  };
};

export const setMenuCategories = (data) => {
  return {
    type: SET_MENU_CATEGORIES,
    data: data,
  };
};
