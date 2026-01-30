import { STORE_CATEGORY_ID, DEFAULT_USER_TYPE } from "../lib/config";
import { getCookie } from "../lib/session";
import { get } from "../lib/py-request";
import { getCurrentLanguage } from "../lib/language/getCurrentLanguage";
let language = getCurrentLanguage();
// Get Product Value
export const getProductData = (payload, searchType, page) => {
  let headers = {
    language: language,
    filterType: 1,
    popularStatus: 0,
    searchType: searchType || 1,
    logintype: DEFAULT_USER_TYPE,
    currencycode: getCookie("currencyCode"),
    storeCategoryId: STORE_CATEGORY_ID,
  };

  return get(`/search/filter/new?${payload}&page=${page}`, headers);
};
export const getProductDataNew = (payload, searchType, page) => {
  let headers = {
    language: language,
    filterType: 1,
    popularStatus: 0,
    searchType: searchType || 1,
    logintype: DEFAULT_USER_TYPE,
    currencycode: getCookie("currencyCode"),
    storeCategoryId: STORE_CATEGORY_ID,
  };

  return get(`/search/filter/new?${payload}&page=${page}`, headers);
};
// Get Filter Value
export const getProductFilter = async (queryString) => {
  let headers = {
    language: language,
    filterType: 1,
    popularStatus: 0,
    currencycode: getCookie("currencyCode"),
    logintype: DEFAULT_USER_TYPE,
    storeCategoryId: STORE_CATEGORY_ID,
  };

  return get(`/v1/filter?${queryString}&platform=2`, headers);
};
