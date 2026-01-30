import axios from "axios";
import { API_SIMILAR_PRODUCT_URL, API_NY_URL } from "../lib/config";
import { getCookie } from "../lib/session";
import { ParseToken } from "../lib/parsers/token-parser";
import { getCurrentLanguage } from "../lib/language/getCurrentLanguage";
let language = getCurrentLanguage();
export const postSaveLaterProduct = (saveLaterData) => {
  let headers = {
    Authorization: ParseToken(getCookie("token")),
    language: language,
    platform: 3,
  };

  return axios.post(API_NY_URL + "/saveItForLater", saveLaterData, {
    headers: headers,
  });
};

export const postMoveToCart = (saveLaterData) => {
  let headers = {
    Authorization: ParseToken(getCookie("token")),
    language: language,
    platform: 3,
  };

  return axios.post(API_NY_URL + "/moveToCart", saveLaterData, {
    headers: headers,
  });
};

export const getSaveLaterProduct = (storeCategoryId) => {
    let headers = {
        Authorization: ParseToken(getCookie("token")),
        language: language,
        platform: 3,
      };
  
    return axios.get(`${API_NY_URL}/saveItForLater?storeCategoryId=${storeCategoryId}`, {
      headers: headers,
    });
};

export const deleteSaveLaterProduct = (productsData) => {
  const { productId, storeId, storeCategoryId, action = 1 } = productsData;
  let headers = {
      Authorization: ParseToken(getCookie("token")),
      language: language,
      platform: 3,
    };

  return axios.delete(`${API_NY_URL}/saveItForLater?productId=${productId}&storeId=${storeId}&storeCategoryId=${storeCategoryId}&action=${action}`, {
    headers: headers,
  });
};
  