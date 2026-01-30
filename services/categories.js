import axios from "axios";
import {
  API_PY_URL,
  API_NY_URL,
  MEAT_DEFAULT_STORE_CATEGORY_ID,
  STORE_CATEGORY_ID,
} from "../lib/config";
import { getCookie } from "../lib/session";
import { ParseToken } from "../lib/parsers/token-parser";
import { get } from "../lib/py-request";
import { getCurrentLanguage } from "../lib/language/getCurrentLanguage";
let language = getCurrentLanguage();
export const getMenuCategories = () => {
  let headers = {
    // authorization: ParseToken(getCookie("token")),
    language: language,
    storeCategoryId: STORE_CATEGORY_ID,
    storeId: getCookie("storeid") ? getCookie("storeid") : "",
  };

  return axios.get(API_PY_URL + "/category/list", {
    headers: headers,
  });
};
export const getRecentlyBought = () => {
  let headers = {
    Authorization: ParseToken(getCookie("token")),
    // storeCategoryId: STORE_CATEGORY_ID,
    currencycode : "INR",
    // page :1 
  
  };

  return axios.get(API_PY_URL + `/recent/bought?storeCategoryId=${STORE_CATEGORY_ID}&page=1`, {
    headers: headers,
  });
};
export const getArtisansSpecility = () => {
  return axios.get(
    API_NY_URL + `/specialities?categoryId=5e7c385592fbac482e170002`,
    {
      headers: {
        authorization: ParseToken(getCookie("token")),
        language: language,
        platform: 3,
      },
    }
  );
};
