import axios from "axios";
import { API_SIMILAR_PRODUCT_URL, API_PY_URL, STORE_CATEGORY_ID } from "../lib/config";
import { getCookie } from "../lib/session";
import { getCurrentLanguage } from "../lib/language/getCurrentLanguage";
let language = getCurrentLanguage();
export const getSimilarProduct = (pid) => {
  let headers = {
    language: language,
    type: 1,
    currencysymbol:
    getCookie("currencySymbol") ? 
      getCookie("currencySymbol") && getCookie("currencyCode") === "INR"
        ? Buffer.from('₹').toString('base64')
        : getCookie("currencySymbol") 
    : '2K8u2KU=',
    currencycode: getCookie("currencyCode") || 'AED',
  };

  return axios.get(
    `${API_SIMILAR_PRODUCT_URL}predict?store_category=${STORE_CATEGORY_ID}&logintype=${
      getCookie("userType") || 1
    }&user_id=${getCookie("uid") ? getCookie("uid") : ""}&zone_id=${
      getCookie("Zoneid") ? getCookie("Zoneid") : ""
    }&num=10&store_id=0&item_id=${pid}`,
    { headers: headers }
  );
};

export const getProductVarient = (pid) => {
  let headers = {};

  return axios.get(`${API_PY_URL}/product/variant?childProductId=${pid}`, {
    headers: headers,
  });
};
