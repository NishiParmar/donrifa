import axios from "axios";
import Router from "next/router";
import {
  API_PY_URL,
  USER_TYPE,
  DEFAULT_USER_TYPE,
  CAT_ID,
  STORE_CATEGORY_ID,
} from "../lib/config";
import { getCookie } from "../lib/session";
import { getMyIP } from "../lib/platform/user-platform-data";
import { ParseToken } from "../lib/parsers/token-parser";
import { get, postWithToken } from "../lib/py-request";
import { getCurrentLanguage } from "../lib/language/getCurrentLanguage";

let language = getCurrentLanguage();
// Get Filter Value
export const getFilters = async (queryString, query, level) => {
  // let myIp = await getMyIP();

  // headers to send in api request
  let headers = {
    // authorization: ParseToken(getCookie("token")),
    language: language,
    filterType: 1,
    popularStatus: 0,
    currencycode: getCookie("currencyCode"),
    logintype: getCookie(USER_TYPE) || DEFAULT_USER_TYPE,
    storeCategoryId: STORE_CATEGORY_ID,
    // ipAddress: myIp
  };

  level ? (headers["level"] = level) : "";

  let pathName = window.location.pathname;
  let pathArray = pathName.split("/");
  let isSearchPage =
    pathArray && pathArray.findIndex((item) => item == "search") > -1; // check weather is is search page or not

  let isEnterPressed = Router.query && Router.query.ent; // check wheather user has pressed enter or not

  let searchKeyword =
    pathArray && pathArray.length > 0 ? pathArray[pathArray.length - 1] : ""; // read the search string from the URL

  // Manipulate query, if user has searched something and pressed entered.
  if (isSearchPage && isEnterPressed) {
    headers["keyword"] = decodeURIComponent(searchKeyword);
  }

  // return axios request call, for which we can handle the response using promises callbacks
  // return postWithToken('/filterParameters/', finalQuery, headers);

  return get(`/v1/filter?${queryString}&platform=2`, headers);
};

// Get Filter Inner Value
export const getFiltersValues = async (queryString, type) => {
  let headers = {
    language: language,
    currencycode: getCookie("currencyCode"),
    storeCategoryId:STORE_CATEGORY_ID,
  };

  return get(`/v1/filter/value?${queryString}&type=${type}`, headers); //fname=Women&sname=Accessories
};

// Get Filter Inner Value for Attributes
export const getAttributesValue = async (queryString, type, attribute) => {
  let headers = {
    language: language,
    currencycode: getCookie("currencyCode"),
    storeCategoryId:STORE_CATEGORY_ID,
  };

  return get(
    `/v1/filter/value?${queryString}&type=${type}&attribute=${attribute}`,
    headers
  );
};

export const getFiltersStore = async (queryString, query, level) => {
  // let myIp = await getMyIP();

  // headers to send in api request
  let headers = {
    // authorization: ParseToken(getCookie("token")),
    language: language,
    filterType: 1,
    popularStatus: 0,
    currencycode: getCookie("currencyCode"),
    logintype: getCookie(USER_TYPE) || DEFAULT_USER_TYPE,
    storeCategoryId:STORE_CATEGORY_ID,
    // ipAddress: myIp
  };

  level ? (headers["level"] = level) : "";

  let pathName = window.location.pathname;
  let pathArray = pathName.split("/");
  let isSearchPage =
    pathArray && pathArray.findIndex((item) => item == "search") > -1; // check weather is is search page or not

  let isEnterPressed = Router.query && Router.query.ent; // check wheather user has pressed enter or not

  let searchKeyword =
    pathArray && pathArray.length > 0 ? pathArray[pathArray.length - 1] : ""; // read the search string from the URL

  // Manipulate query, if user has searched something and pressed entered.
  if (isSearchPage && isEnterPressed) {
    headers["keyword"] = decodeURIComponent(searchKeyword);
  }

  // return axios request call, for which we can handle the response using promises callbacks
  // return postWithToken('/filterParameters/', finalQuery, headers);

  return get(
    `/v1/filter?${queryString}&platform=2&s_id=${getCookie("storeId")}`,
    headers
  );
};

// Get Filter Inner Value
export const getFiltersValuesStore = async (queryString, type) => {
  let headers = {
    language: language,
    currencycode: getCookie("currencyCode"),
    storeCategoryId:STORE_CATEGORY_ID,
  };

  return get(
    `/v1/filter/value?${queryString}&type=${type}&s_id=${getCookie("storeId")}`,
    headers
  ); //fname=Women&sname=Accessories
};

// Get Filter Inner Value for Attributes
export const getAttributesValueStore = async (queryString, type, attribute) => {
  let headers = {
    language: language,
    currencycode: getCookie("currencyCode"),
    storeCategoryId:STORE_CATEGORY_ID,
  };

  return get(
    `/v1/filter/value?${queryString}&type=${type}&attribute=${attribute}&s_id=${getCookie(
      "storeId"
    )}`,
    headers
  );
};
export const getSubFilters = (query, filterCriteria) => {
  // headers to send in api request
  let headers = {
    // authorization: ParseToken(getCookie("token")),
    language: language,
    filterType: 1,
    popularStatus: 0,
    currencycode: getCookie("currencyCode"),
    ...filterCriteria,
  };

  // create and customize the payload using data passed to the api function
  let payload = {
    query: query.query,
    from: query.from || 0,
    size: query.size || 30,
  };

  // create query for sending in api request
  let finalQuery = {
    query: {
      bool: {
        must: [...payload.query, { match: { status: 1 } }],
      },
    },
    size: payload.size,
    from: payload.from,
  };

  // return axios request call, for which we can handle the response using promises callbacks
  // return axios.post(API_PY_URL + '/filterParameters/', finalQuery, { headers: headers });
  return postWithToken("/filterParameters/", finalQuery, headers);
};

// Get Category Inner Category
export const getInnerCategory = async (categoryId) => {
  let headers = {
    language: language,
    currencycode: getCookie("currencyCode"),
    storeCategoryId:STORE_CATEGORY_ID,
  };

  return get(
    `/v1/filter/value?categoryId=${categoryId}&type=2`,
    headers
  );
};
