import axios from "axios";
import { API_PY_URL, STORE_CATEGORY_ID } from "../lib/config";
import { getCurrentLanguage } from "../lib/language/getCurrentLanguage";

let language = getCurrentLanguage();
// Mega Menu API Call
export const getMegaMenu = () => {
  let headers = {
    // authorization: ParseToken(getCookie("token")),
    language: language,
  };

  return axios.get(
    API_PY_URL + `/mega/menu?storeCategoryId=${STORE_CATEGORY_ID}`,
    {
      headers: headers,
    }
  );
};

// Mega Menu Brands API Call
export const getBrandsMenu = (from, to, search) => {
  let headers = {
    // authorization: ParseToken(getCookie("token")),
    language: language,
  };

  return axios.get(
    API_PY_URL +
    `/brand?storeCategoryId=${STORE_CATEGORY_ID}&from=${from}&to=${to}&search=${search ? search : ""}`,
    {
      headers: headers,
    }
  );
};
export const getStoreMenu = (from, to, search, storekeyword, allStores) => {
  let headers = {
    // authorization: ParseToken(getCookie("token")),
    language: language,
  };
  if (storekeyword) {
    return axios.get(
      API_PY_URL +
      `/stores?storeCategoryId=${STORE_CATEGORY_ID}&from=${from}&to=${to}&search=${search ? search : ""}&allStores=${allStores}`,
      {
        headers: headers,
      }
    );
  } else {
    return axios.get(
      API_PY_URL +
      `/stores?storeCategoryId=${STORE_CATEGORY_ID}&from=${from}&to=${to}&search=${search ? search : ""}`,
      {
        headers: headers,
      }
    );
  }
};
// Mega Menu Brands on Name API Call
export const getBrandsDetails = (categoryId) => {
  let headers = {
    // authorization: ParseToken(getCookie("token")),
    language: language,
  };

  return axios.get(
    API_PY_URL +
    `/brand?storeCategoryId=${STORE_CATEGORY_ID}&categoryId=${categoryId}`,
    {
      headers: headers,
    }
  );
};

export const getStoreDetails = (categoryId) => {
  let headers = {
    // authorization: ParseToken(getCookie("token")),
    language: language,
  };

  return axios.get(
    API_PY_URL +
    `/stores?storeCategoryId=${STORE_CATEGORY_ID}&categoryId=${categoryId}`,
    {
      headers: headers,
    }
  );
};

// Mega Menu Get SubCategories API Call for the Tablet View
export const getMegaMenuCategory = (menuId) => {
  let headers = {
    // authorization: ParseToken(getCookie("token")),
    language: language,
  };

  return axios.get(
    API_PY_URL +
    `/mega/menu/column?menuId=${menuId}&storeCategoryId=${STORE_CATEGORY_ID}`,
    {
      headers: headers,
    }
  );
};
