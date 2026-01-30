import {
  get,
  post,
  getPY,
  postWithTokenPy,
  patchWithTokenPy,
  postWithToken,
  patchWithToken,
  deleteData,
  deleteReq,
} from "../lib/request";
import axios from "axios";
import { API_PY_URL, USER_TYPE, DEFAULT_USER_TYPE } from "../lib/config";
import { ParseToken } from "../lib/parsers/token-parser";
import { getCookie } from "../lib/session";
import { getCurrentLanguage } from "../lib/language/getCurrentLanguage";
let language = getCurrentLanguage();
export const getService = (params) => {
  return getPY(
    `/get/services?lat=${params.lat}&long=${params.long}&requestFrom=1`
  );
};

export const seacrhService = (params) => {
  return getPY(
    "/get/services?lat=" +
    params.lat +
    "&long=" +
    params.long +
    "&search=" +
    params.search
  );
};

// zones Api
export const getZone = (params) => {
  return getPY(`/zones?lat=${params.lat}&long=${params.long}`);
};

// Food Api
export const getFoodStore = (params) => {
  return getPY(
    `/get/store?storeCategoryId=${params.storeCategoryId}&zoneId=${params.zoneId}&lat=${params.lat}&long=${params.long}&page=${params.page}&orderType=${params.orderType}&sort=${params.sort}`
  );
};

// Food Api with cuisines
export const getFoodStoreCuisines = (params) => {
  return getPY(
    `/get/store?storeCategoryId=${params.storeCategoryId}&zoneId=${params.zoneId}&lat=${params.lat}&long=${params.long}&cuisines=${params.cuisines}`
  );
};

// Filter Api with sort
export const getFoodSort = (params) => {
  return getPY(
    `/get/store?storeCategoryId=${params.storeCategoryId}&zoneId=${params.zoneId}&lat=${params.lat}&long=${params.long}&sort=${params.sort}`
  );
};

// Api to search cuisines
export const searchCuisines = (params) => {
  return getPY(
    `/get/cuisine?storeCategoryId=${params.storeCategoryId}&zoneId=${params.zoneId}&search=${params.search}`
  );
};

// Filter Api with ratings
export const getFoodRatings = (params) => {
  return getPY(
    `/get/store?storeCategoryId=${params.storeCategoryId}&zoneId=${params.zoneId}&lat=${params.lat}&long=${params.long}&minRatings=${params.minRatings}&maxRatings=${params.maxRatings}`
  );
};

// Api call for filter orderType
export const getFoodOrdertype = (params) => {
  return getPY(
    `/get/store?storeCategoryId=${params.storeCategoryId}&zoneId=${params.zoneId}&lat=${params.lat}&long=${params.long}&page=${params.page}&orderType=${params.orderType}`
  );
};

// Filter Api with cost per person
export const getFoodCost = (params) => {
  return getPY(
    `/get/store?storeCategoryId=${params.storeCategoryId}&zoneId=${params.zoneId}&lat=${params.lat}&long=${params.long}&avgCost=${params.avgCost}&avgCostMax=${params.avgCostMax}`
  );
};

// Filter Api for grocery getting data
export const getGroceryFilter = (params) => {
  let url = `/get/store?storeCategoryId=${params.storeCategoryId}&zoneId=${params.zoneId
    }&page=${params.page}&lat=${params.lat}&long=${params.long}&sort=${params.sort
    }&orderType=${params.orderType}&minRatings=${params.minRatings}&maxRatings=${params.maxRatings
    }&cuisines=${params.cuisines ? params.cuisines : ""}`;
  return getPY(url);
};

// Filter Api for restaurant data
export const getFilterData = (params) => {
  let url = `/get/store?storeCategoryId=${params.storeCategoryId}&zoneId=${params.zoneId}&lat=${params.lat}&long=${params.long}&page=${params.page}&sort=${params.sort}&orderType=${params.orderType}&minRatings=${params.minRatings}&maxRatings=${params.maxRatings}&avgCost=${params.avgCost}&avgCostMax=${params.avgCostMax}&cuisines=${params.cuisines}`;

  return getPY(url);
};

// Filter Api
export const getFilter = (params) => {
  return getPY(
    `/get/store/filters?storeCategoryId=${params.storeCategoryId}&zoneId=${params.zoneId}&page=${params.page}`
  );
};

//external search api
export const getExternalSearchData = (data, header) => {
  return postWithTokenPy("/suggestion/food/products/", data, header);
};

// Post api for food stores for restaurant view page
export const getFoodData = (data, header) => {
  return postWithTokenPy("/get/products/", data, header);
};

// Api call for foodFavourite
export const foodFavourite = (data, header) => {
  return postWithTokenPy("/user/favourite/stores", data, header);
};

export const CountGettingApi = (data, header) => {
  return postWithTokenPy("/blogs/product/count", data, header);
};

// Api call for removing foodFavourite
export const removefoodFavourite = (data, header) => {
  return patchWithTokenPy("/user/favourite/stores", data, header);
};

// Api call for favouriting particular dish
export const dishFavourite = (data) => {
  return postWithTokenPy("/favourite/product/", data);
};

// Api call for removing favourited  dish
export const removedishFavourite = (data) => {
  return patchWithTokenPy("/favourite/product/", data);
};

// Api call for get Bookmark
export const getBookmarkArticle = (userId) => {
  return get(`/bookmark?userId=${userId}`);
};

// Api call for Add to Bookmark
export const AddToBookMark = (data) => {
  return post(`/bookmark`, data);
};

// Api call for Remove Bookmark
export const removeBookMark = (data) => {
  return deleteReq(`/bookmark`, data);
};

// Api call for addons
export const getAddons = (params) => {
  return getPY(
    `/product/addons?centralProductId=${params.centralProductId}&childProductId=${params.childProductId}`
  );
};

// Api call to get more stores
export const getMorestores = (params) => {
  return getPY(
    `/get/more/stores?storeCategoryId=${params.storeCategoryId}&zoneId=${params.zoneId}&storeId=${params.storeId}&lat=${params.lat}&long=${params.long}`
  );
};

// Api call for recent searches
export const recentSearch = (header) => {
  return getPY(`/recent/search`, header);
};

// deleteReq
export const deleteCart = (cartId) => {
  return deleteData(`/cart?cartId=${cartId}`);
};

// Api call for restaurant Tabs
export const getRestaurantTabs = (params) => {
  return getPY(
    `/store/details?s_id=${params.s_id}&lat=${params.lat}&long=${params.long}&timezone=${params.timezone}`
  );
};

// Api call for seller Review
export const getReviews = (params) => {
  return getPY(
    `/seller/review?sellerId=${params.sellerId}&from=${params.from}&to=${params.to}`
  );
};

// Api call for global search food products
export const globalSearchRestaurants = (params, header) => {
  return getPY(
    `/food/product/search?zoneId=${params.zoneId}&search=${params.search}&lat=${params.lat}&long=${params.long}`,
    header
  );
};

// Api call for grocery Category
export const groceryCategory = (header) => {
  return getPY(`/category/list?requestFrom=0`, header);
};

// Api call to get store details
export const getStoreDetails = (params) => {
  return getPY(
    `/store/details?s_id=${params.s_id}&lat=${params.lat}&long=${params.long}&timezone=${params.timezone}`
  );
};

// Api call for global search
export const getSearchDetails = (params) => {
  return getPY(
    `/global/search?q=${params.q}&lat=${params.lat}&long=${params.long}`
  );
};

// Api call for shopping List
export const getLists = (params, header) => {
  return getPY(
    `/user/shopping/list?centralProductId=${params.centralProductId}&childProductId=${params.childProductId}`,
    header
  );
};

// Api call for adding product into shoppiiing list
export const addintoList = (data) => {
  return patchWithTokenPy(`/shopping/list`, data);
};

// Api call for sustitute products into pdp page
export const getSubstituteProducts = (params) => {
  let headers = {
    language: language,
    platform: 3,
    currencysymbol: getCookie("currencySymbol"),
    currencycode: getCookie("currencyCode"),
  };

  return axios.get(
    API_PY_URL +
    `/substitute/products?parentProductId=${params.parentProductId
    }&productId=${params.productId}&page=${params.page}&entity=${1}`,
    {
      headers: headers,
    }
  );
};
