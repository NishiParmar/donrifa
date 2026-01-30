import axios from "axios";
import { setCookie, getCookie, removeCookie } from "./session";
import {
  API_PY_URL,
  API_NY_URL,
  DEFAULT_LANGUAGE,
  API_PROMO,
  CAT_ID,
  API_PY_URL_IMG,
  STORE_CATEGORY_ID,
  DEFAULT_COUNTRY_CODE,
  COUNTRY_CODE,
} from "./config";
import {
  successHandler,
  errorHandler,
  requestHandler,
} from "./api-handlers/handlers";
import { ParseToken } from "../lib/parsers/token-parser";
import { getGuestUserDataForPyRequest } from "../lib/user-actions/getGuestUserData";
import { getMyIP } from "../lib/platform/user-platform-data";
import { getCurrentLanguage } from "./language/getCurrentLanguage";

const API_HOST = API_PY_URL;

const getUrl = (endpoint) => API_HOST + endpoint;
const getUrlimg = (endpoint) => API_NY_URL + endpoint;
const getPyimg = (endpoint) => API_PY_URL_IMG + endpoint;
const getPyReceipt = (endpoint) => process.env.NEXT_PUBLIC_BASE_URL + endpoint;

// axios.interceptors.response.use(
//   response => successHandler(response),
//   error => errorHandler(error)
// )

// axios.interceptors.request.use(
//   request => requestHandler(request)
// )

// axios.interceptors.response.use(
//   res => {
//     return res;
//   },
//   e => {
//     if (e.response) {
//       if (e.response.status == 401) {
//         console.log("intercept session error", e.response);

//       }
//     }
//     console.log("intercept error", e.response);

//     return Promise.reject(e);
//   }
// );

let language = getCurrentLanguage();

const commonHeader = {
  "Content-Type": "application/json",
  language: language,
  storeCategoryId: getCookie(CAT_ID) || STORE_CATEGORY_ID,
  currencycode: getCookie("currencyCode"),
  ...getGuestUserDataForPyRequest(),
};

const imgheader = {
  "Content-Type": "application/json",
};

export const postimg = async (endpoint, data) => {
  return axios.post(getUrlimg(endpoint), data, {
    headers: { ...imgheader },
  });
};
export const postimgpython = async (endpoint, data) => {
  return axios.post(getPyimg(endpoint), data);
};

export const postReceiptpython = async (endpoint, data) => {
  return axios.post(getPyReceipt(endpoint), data, {
    headers:  {...commonHeader }
  });
};
export const post = async (endpoint, data, headers = {}) => {
  return axios.post(getUrl(endpoint), data, {
    headers: { ...commonHeader, ...headers },
  });
};

export const patch = async (endpoint, data, headers = {}) => {
  return axios.patch(getUrl(endpoint), data, {
    headers: commonHeader,
    ...headers,
  });
};

export const get = async (endpoint, extraHeaders) => {
  // axios.defaults.headers.common["authorization"] = await ParseToken(
  //   getCookie("token", "")
  // );
  return axios.get(getUrl(endpoint), {
    headers: {
      ...commonHeader,
      language: language,
      storeCategoryId: getCookie(CAT_ID) || STORE_CATEGORY_ID,
      ...extraHeaders,
    },
  });
};

export const postWithToken = async (endpoint, data, extraHeaders) => {
  // axios.defaults.headers.common["authorization"] = await ParseToken(
  //   getCookie("token", "")
  // );
  return axios.post(getUrl(endpoint), data, {
    headers: { ...commonHeader, ...extraHeaders, language: language },
  });
};

export const patchWithToken = async (endpoint, data) => {
  // axios.defaults.headers.common["authorization"] = await ParseToken(
  //   getCookie("token", "")
  // );
  return axios.patch(getUrl(endpoint), data, {
    headers: commonHeader,
  });
};

export const putWithToken = async (endpoint, data) => {
  // axios.defaults.headers.common["authorization"] = await ParseToken(
  //   getCookie("token", "")
  // );
  return axios.put(getUrl(endpoint), data, {
    headers: commonHeader,
  });
};

export const deleteReq = async (endpoint, data) => {
  // axios.defaults.headers.common["authorization"] = await ParseToken(
  //   getCookie("token", "")
  // );
  return axios.delete(
    getUrl(endpoint),
    { data: { ...data } },
    {
      headers: {
        ...commonHeader,
        // headers
      },
      data: data,
    }
  );
};
