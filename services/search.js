import axios from "axios";
import {
  API_PY_URL,
  API_NY_URL,
  DEFAULT_USER_TYPE,
  USER_TYPE,
  STORE_CATEGORY_ID,
  CurrencyCode,
  CurrencySymbol
} from "../lib/config";
import { getCookie } from "../lib/session";
import { ParseToken } from "../lib/parsers/token-parser";
import { get } from "../lib/py-request";
import { getCurrentLanguage } from "../lib/language/getCurrentLanguage";

let language = getCurrentLanguage();
export const getSearchResult = (searchItem) => {
  let headers = {
    language: language,
    currencycode: getCookie("currencyCode") || "INR",
    storeCategoryId: STORE_CATEGORY_ID,
  };

  return get(`/suggestions?searchItem=${searchItem}&requestFrom=1`, headers);
};

export const getRecentSearches = () => {
  let headers = {
    language: language,
    type: 1,
    storeCategoryId: STORE_CATEGORY_ID,
  };

  return get(`/recent/search`, headers);
};

// Get Seller Currency API Call
export const getCurrency = () => {
  let headers = {
    language: language,
    platform: 3,
    currencysymbol: CurrencySymbol,
    currencycode: CurrencyCode,
  };

  return axios.get(API_NY_URL + `/currencies`, {
    headers: headers,
  });
};

// Get Seller Filtered Currency API Call
export const getCurrencySearch = (payload) => {
  let headers = {
    language: language,
    platform: 3,
    currencysymbol: CurrencySymbol,
    currencycode: CurrencyCode,
  };

  return axios.get(API_NY_URL + `/currencies?search=${payload.search}`, {
    headers: headers,
  });
};

// search filter
export const getBrandsProduct = async (brandName) => {
  let StoreId = getCookie("storeid");
  let headers = {
    Authorization: ParseToken(getCookie("token")),
    language: language,
    platform: 3,
    currencysymbol: CurrencySymbol,
    loginType: getCookie(USER_TYPE) || DEFAULT_USER_TYPE,

    searchType: 1,
    storeCategoryId: STORE_CATEGORY_ID,
  };

  return axios.get(
    API_PY_URL +
    `/searchFilter?bname=${brandName}&s_id=${StoreId}&z_id=${getCookie(
      "Zoneid"
    )}`,
    {
      headers: headers,
    }
  );
};
export const getProductByFilter = async (brandName, query) => {
  let StoreId = getCookie("storeid");
  let headers = {
    Authorization: ParseToken(getCookie("token")),
    language: language,
    platform: 3,
    currencysymbol: CurrencySymbol,
    loginType: getCookie(USER_TYPE) || DEFAULT_USER_TYPE,

    searchType: 1,
    storeCategoryId: STORE_CATEGORY_ID,
  };

  return axios.get(
    API_PY_URL +
    `/searchFilter?bname=${brandName}&sort=${query}&s_id=${StoreId}&z_id=${getCookie(
      "Zoneid"
    )}`,
    {
      headers: headers,
    }
  );
};
