import { get, postWithToken } from "../lib/request";
import { API_NY_URL, API_PY_URL, STORE_CATEGORY_ID, CurrencySymbol, CurrencyCode } from "../lib/config";
import axios from "axios";
import { ParseToken } from "../lib/parsers/token-parser";
import { getCookie } from "../lib/session";
import { getCurrentLanguage } from "../lib/language/getCurrentLanguage";
let language = getCurrentLanguage();
export const getConfigKeyData = async () => {
  const response = await get("/config");
  return response;
};

export const getConfigData = async () => {
  const response = await get("/customer/config");
  return response;
};

export const getSupportData = async () => {
  const response = await get("/customer/support");
  return response;
};

export const getFaqsWallet = async () => {
  const response = await get("/customer/support?faqType=2");
  return response;
};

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

// sendPackageType API Call
export const getPackageType = () => {
  let headers = {
    language: language,
    platform: 3,
  };

  return axios.get(API_NY_URL + `/sendPackageType?limit=20&skip=0`, {
    headers: headers,
  });
};

// sendPackage banner API Call
export const getSendAnythingBanner = () => {
  let headers = {
    language: language,
    platform: 3,
  };

  return axios.get(
    API_PY_URL + `/banner/list?storeCategoryId=${getCookie("catId")}`,
    {
      headers: headers,
    }
  );
};

// New HomePage API Call
export const getNewHomePage = () => {
  let currentCountry = getCookie("C_code") || DEFAULT_COUNTRY_CODE;
  let headers = {
    language: language,
    platform: 3,
    country: currentCountry,
  };

  return axios.get(
    API_PY_URL + `/v4/home/page?storeCategoryId=${STORE_CATEGORY_ID}`,
    {
      headers: headers,
    }
  );
};

// Rak Bank Apis

export const getSessionKeyData = async () => {
  let headers = {
    language: language,
    platform: 3,
    Authorization: "Basic bWVyY2hhbnQuVEVTVEFLSURJR1RBTFBPVDpiZTI1ZTg0ZTM3YjUzMGVmNmU3YjBhODRiZTcwN2JkMA==",
    // authorization: ParseToken(getCookie("token")),
  };
  const response = await get("/session");
  return response;
};

// post card Api
export const postSessionId = (data) => {
  return postWithToken(`/token`, data);
};
