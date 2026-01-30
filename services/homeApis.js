import axios from "axios";
import { get } from "../lib/py-request";
import { getCurrentLanguage } from "../lib/language/getCurrentLanguage";
import { ParseToken } from "../lib/parsers/token-parser";
import {
  DEFAULT_USER_TYPE,
  CAT_ID,
  API_PY_URL,
  STORE_CATEGORY_ID,
} from "../lib/config";
import { getCookie } from "../lib/session";

let language = getCurrentLanguage();
export const getBanners = () => {
  return get("/banner/");
};

export const getHomeSections = (data) => {
  let headers = {
    loginType: getCookie("userType") || DEFAULT_USER_TYPE,
    storeType: 2,
    size: data.size,
    skip: data.skip,
    zoneId: getCookie("Zoneid"),
    storeId: getCookie("storeid"),
    storeCategoryId: STORE_CATEGORY_ID,
    currencycode: getCookie("currencyCode"),
  };

  return get("/subCategoryProducts/", headers);
};

export const getDealsSection = (data) => {
  let headers = {
    loginType: getCookie("userType") || DEFAULT_USER_TYPE,
    storeType: 2,
    skip: data.skip,
    size: data.size,
    storeCategoryId: STORE_CATEGORY_ID,
    currencycode: getCookie("currencyCode"),
  };

  return get("/offer/products", headers);
};

export const getRecentView = (EmailData) => {
  let headers = {
    language: language,
    currencycode: getCookie("currencyCode"),
    zoneId: getCookie("Zoneid"),
    storeCategoryId: STORE_CATEGORY_ID,
    integrationType: 0,
  };

  return axios.post(API_PY_URL + "/recent/view", EmailData, {
    headers: headers,
  });
};

export const getCount = () => {
  const headers = {
    appName: 'Emporium',
    storeCategoryId: STORE_CATEGORY_ID
  };

  return get(`/user/notification/count`, headers);
};