import { API_NY_URL, CurrencyCode, CurrencySymbol } from "../lib/config";
import axios from "axios";
import { ParseToken } from "../lib/parsers/token-parser";
import { getCookie } from "../lib/session";
import { getCurrentLanguage } from "../lib/language/getCurrentLanguage";
let language = getCurrentLanguage();
// Faq API Call
export const getFAQ_Data = () => {
  let headers = {
    language: language,
    platform: 3,
    currencysymbol: CurrencySymbol,
    currencycode: CurrencyCode,
  };

  return axios.get(API_NY_URL + "/customer/support", { headers: headers });
};

// API To Get User Contact Address
export const getContactAddress = () => {
  let headers = {
    authorization: ParseToken(getCookie("token")),
    language: language,
    platform: 3,
    currencysymbol: CurrencySymbol,
    currencycode: CurrencyCode,
  };

  return axios.get(API_NY_URL + `/customer/address`, { headers: headers });
};

// New Terms & Privacy API Call
export const getConfigNewData = () => {
  let headers = {
    authorization: ParseToken(getCookie("token")),
    language: language,
    platform: 3,
  };

  return axios.get(API_NY_URL + `/webpagedata?storeId=${0}&for=${"customer"}`, {
    headers: headers,
  });
};

// Get Orders Customer Data API Call
export const getConfigOrderData = () => {
  let headers = {
    authorization: ParseToken(getCookie("token")),
    language: language,
    platform: 3,
  };

  return axios.get(API_NY_URL + `/webpagedata?storeId=${0}&for=${"Orders"}`, {
    headers: headers,
  });
};

// Get Orders Payments Data API Call
export const getConfigPaymentsData = () => {
  let headers = {
    authorization: ParseToken(getCookie("token")),
    language: language,
    platform: 3,
  };

  return axios.get(API_NY_URL + `/webpagedata?storeId=${0}&for=${"Payments"}`, {
    headers: headers,
  });
};

// Get Orders Returns Data API Call
export const getConfigReturnsData = () => {
  let headers = {
    authorization: ParseToken(getCookie("token")),
    language: language,
    platform: 3,
  };

  return axios.get(API_NY_URL + `/webpagedata?storeId=${0}&for=${"Returns"}`, {
    headers: headers,
  });
};

// Get Raffelse rules API
export const getConfigRaffelesRulesData = () => {
  let headers = {
    authorization: ParseToken(getCookie("token")),
    language: language,
    platform: 3,
  };

  return axios.get(API_NY_URL + `/webpagedata?storeId=${0}&for=${"rafflerules"}`, {
    headers: headers,
  });
};

// Old Terms & Privacy API Call
// export const getConfigData = () => {
//   let headers = {
//     authorization: ParseToken(getCookie("token")),
//     language: language,
//     platform: 3,
//     currencysymbol: "INR",
//     currencycode: "INR",
//   };

//   return axios.get(API_NY_URL + `/customer/config`, { headers: headers });
// };
