import axios from "axios";
import { API_PY_URL, USER_TYPE, DEFAULT_USER_TYPE, STORE_CATEGORY_ID } from "../lib/config";
import { getCookie } from "../lib/session";
import { ParseToken } from "../lib/parsers/token-parser";
import { getCurrentLanguage } from "../lib/language/getCurrentLanguage";
let language = getCurrentLanguage();
export const getWishlist = (pagenumber) => {
  let headers = {
    language: language,
    logintype: getCookie(USER_TYPE) || DEFAULT_USER_TYPE,
    page: 1,
    currencycode: getCookie("currencyCode"),
    storeCategoryId:STORE_CATEGORY_ID,
  };

  return axios.get(API_PY_URL + "/wishList/", {
    headers: headers,
  });
};

export const getWishlistCategory = (Category) => {
  let headers = {
    language: language,
    logintype: getCookie(USER_TYPE) || DEFAULT_USER_TYPE,
    storeCategoryId: Category,
    currencycode: getCookie("currencyCode"),
    storeCategoryId:STORE_CATEGORY_ID,
  };

  return axios.get(API_PY_URL + "/wishList/", {
    headers: headers,
  });
};

// Search Filter API Call for Wishlist
export const getfilterWishlist = (value, data) => {
  let headers = {
    // authorization: ParseToken(getCookie("token")),
    language: language,
    logintype: getCookie(USER_TYPE) || DEFAULT_USER_TYPE,
    sortType: data || 0,
    text: value,
    currencycode: getCookie("currencyCode"),
    storeCategoryId:STORE_CATEGORY_ID,
  };

  return axios.get(API_PY_URL + "/wishList/", {
    headers: headers,
  });
};
