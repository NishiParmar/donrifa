import axios from "axios";
import Router from "next/router";
import {
  API_PY_URL,
  USER_TYPE,
  DEFAULT_USER_TYPE,
  STORE_CATEGORY_ID,
} from "../lib/config";
import { getCookie, getLocalStorage } from "../lib/session";
import { ParseToken } from "../lib/parsers/token-parser";
import { getMyIP } from "../lib/platform/user-platform-data";
import {
  SEARCH_NAME_Q,
  CAT_NAME_Q,
  SUB_CAT_NAME_Q,
  SUB_SUB_CAT_NAME_Q,
} from "../fixtures/filters/filter-params";

import { postWithToken, get, post, patch, postimg, postimgpython } from "../lib/py-request";
import { getCurrentLanguage } from "../lib/language/getCurrentLanguage";
let language = getCurrentLanguage();
export const getProductList = (query, searchType, isFilterApplied) => {
  // headers to send in api request
  let headers = {
    // authorization: ParseToken(getCookie("token")),
    language: language,
    filterType: 1,
    popularStatus: 0,
    searchType: searchType || searchType == 0 ? searchType : 3,
    logintype: getCookie(USER_TYPE) || DEFAULT_USER_TYPE,
    currencycode: getCookie("currencyCode"),
    // ipAddress: getMyIP()
  };

  let pathName = window.location.pathname;
  let pathArray = pathName.split("/");
  let isSearchPage =
    pathArray && pathArray.findIndex((item) => item == "search") > -1; // check weather is is search page or not

  let isEnterPressed = Router.query && Router.query.ent; // check wheather user has pressed enter or not
  let searchQuery =
    !isEnterPressed && getCookie("sqry")
      ? JSON.parse(getCookie("sqry").replace(/%20/g, " "))
      : ""; // read the search query from cookie, if user has clicked on search suggestions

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

  // Adding the sort query into final api query, if the sort filter is selected
  query["sortQuery"] ? (finalQuery["sort"] = query["sortQuery"]) : "";

  let language = getCurrentLanguage();

  finalQuery = JSON.parse(
    JSON.stringify(finalQuery).replace(/\.en/g, `.${language}`)
  );
  finalQuery = isSearchPage && !isFilterApplied ? searchQuery : finalQuery; // assign queries from cookie, if it is search page and user clicked on suggestions

  let searchKeyword =
    pathArray && pathArray.length > 0 ? pathArray[pathArray.length - 1] : ""; // read the search string from the URL

  searchKeyword = decodeURIComponent(searchKeyword);

  // Manipulate query, if user has searched something and pressed entered.
  if (isSearchPage && !isFilterApplied && isEnterPressed) {
    headers["keyword"] = searchKeyword;
    finalQuery["query"] && finalQuery["query"]["bool"]
      ? (finalQuery["query"]["bool"]["should"] = [
          {
            match_phrase_prefix: {
              full_text: searchKeyword,
            },
          },
          {
            match_phrase_prefix: {
              full_text_boosted: searchKeyword,
            },
          },
          {
            match_phrase_prefix: {
              "brandTitle.en": searchKeyword,
            },
          },
        ])
      : "";

    return postWithToken("/searchFilter-New/", finalQuery, headers);
  }

  // query.query && query.query.map((filterData) => {
  //   if (filterData.range && filterData.range["offer.discountValue"]) {
  //     headers["discountValue"] = filterData.range["offer.discountValue"]["gte"]; // adding selected percentage
  //   }
  // })

  // return axios request call, for which we can handle the response using promises callbacks
  return postWithToken("/searchFilter-New/", finalQuery, headers);
  // return postWithToken('/searchFilter/', finalQuery, headers);
};

const CLICK_COUNT_FILTERS = [
  SEARCH_NAME_Q,
  CAT_NAME_Q,
  SUB_CAT_NAME_Q,
  SUB_SUB_CAT_NAME_Q,
];

const getSearchType = (query, isFilterApplied) => {
  if (isFilterApplied) {
    return 100;
  }

  if (query.indexOf(SEARCH_NAME_Q) > -1) {
    return 4;
  }

  if (query.indexOf(SUB_SUB_CAT_NAME_Q) > -1) {
    return 3;
  }

  if (query.indexOf(SUB_CAT_NAME_Q) > -1) {
    return 2;
  }

  if (query.indexOf(CAT_NAME_Q) > -1) {
    return 1;
  }

  return 1;
};

export const getProductListNew = (queryString, isFilterApplied, page) => {
  // headers to send in api request
  let headers = {
    // authorization: ParseToken(getCookie("token")),
    language: language,
    filterType: 1,
    popularStatus: 0,
    searchType: getSearchType(queryString, isFilterApplied),
    logintype: getCookie(USER_TYPE) || DEFAULT_USER_TYPE,
    ipAddress: getCookie("IP"),
    currencycode: getCookie("currencyCode"),
    storeCategoryId: STORE_CATEGORY_ID,
  };

  // append in section header, if user has searched and opened PLP, otherwise nothing.
  // getSearchType(queryString, isFilterApplied) == 4 && getLocalStorage(IN_SECTION) ? headers["searchIn"] = getLocalStorage(IN_SECTION) : '';

  let finalStr =
    queryString || encodeURIComponent(queryString).replace(/%3D/g, "=");

  // return axios request call, for which we can handle the response using promises callbacks
  return get(`/searchFilter?${finalStr}&page=${page || 1}`, headers);
};
export const getProductListNewStore = (queryString, isFilterApplied, page) => {
  // headers to send in api request
  let headers = {
    // authorization: ParseToken(getCookie("token")),
    language: language,
    filterType: 1,
    popularStatus: 0,
    searchType: getSearchType(queryString, isFilterApplied),
    logintype: getCookie(USER_TYPE) || DEFAULT_USER_TYPE,
    ipAddress: getCookie("IP"),
    currencycode: getCookie("currencyCode"),
    storeCategoryId: STORE_CATEGORY_ID,
  };

  // append in section header, if user has searched and opened PLP, otherwise nothing.
  // getSearchType(queryString, isFilterApplied) == 4 && getLocalStorage(IN_SECTION) ? headers["searchIn"] = getLocalStorage(IN_SECTION) : '';

  let finalStr =
    queryString || encodeURIComponent(queryString).replace(/%3D/g, "=");

  // return axios request call, for which we can handle the response using promises callbacks
  return get(`/searchFilter?${finalStr}&page=${page || 1}&s_id=${getCookie("storeId")}`, headers);
};
// Get Product Details from the PDP API Call
export const getProduct = async (productId, centralProdId) => {
  let myIp = await getMyIP();

  let headers = {
    // authorization: ParseToken(getCookie("token")),
    language: language,
    loginType: getCookie("userType") || DEFAULT_USER_TYPE,
    currencycode: getCookie("currencyCode"),
    latitude: getCookie("lat"),
    longitude: getCookie("long"),
    city: getCookie("ucity"),
    country: getCookie("country"),
    ipAddress: myIp,
  };

  return get(
    `/product/details?productId=${productId}&parentProductId=${centralProdId}&isSearch=${
      getCookie("search") == "search" ? 0 : 1
    }`,
    headers
  );
};

// Get Size Chart the PDP API Call
export const getSizeChart = (childProductId) => {
  let headers = {
    // authorization: ParseToken(getCookie("token")),
    language: language,
  };

  return get(`/size/chart?childProductId=${childProductId}`, headers);
};

export const getProductDetails = (productId, centralProdId) => {
  // `/product/details?productId=${productId}&parentProductId=${centralProdId}`
  let storeid = getCookie("storeid");
  let headers = {
    // authorization: ParseToken(getCookie("token")),
    language: language,
    loginType: getCookie("userType") || DEFAULT_USER_TYPE,
    currencycode: getCookie("currencyCode"),
  };

  return get(
    `/product/details?productId=${productId}&parentProductId=${centralProdId}&storeid=${storeid}`,
    headers
  );
};

export const getRecentViews = (queryString, isFilterApplied) => {
  let headers = {
    language: language,
    logintype: getCookie(USER_TYPE) || DEFAULT_USER_TYPE,
    storeCategoryId: STORE_CATEGORY_ID,
  };

  // return axios request call, for which we can handle the response using promises callbacks
  return get(`/user/recentview`, headers);
};

// ratable Attribute API Call
export const getratableDeatils = (productId, childProductId) => {
  return axios.get(
    API_PY_URL +
      `/ratableAttribute?productId=${productId}&childProductId=${childProductId}`,

    {
      headers: {
        // authorization: ParseToken(getCookie("token")),
        language: language,
      },
    }
  );
};

export const getProductReviewData = (productId) => {
  return axios.get(API_PY_URL + `/product/details?productId=${productId}`, {
    headers: { authorization: ParseToken(getCookie("token")), language: language },
  });
};

export const addToFavorite = async (otherPayload) => {
  let payload = {
    ...otherPayload,
  };

  let headers = {
    // authorization: ParseToken(getCookie("token")),
    language: language,
  };

  // return axios.post(API_PY_URL + `/favourite/product/`, payload, {
  //   headers: { authorization: ParseToken(getCookie("token")), language: language }
  // });

  return post(`/favourite/product/`, payload, headers);
};

export const removeFromFavorite = async (otherPayload) => {
  let payload = {
    ...otherPayload,
  };

  let headers = {
    // authorization: ParseToken(getCookie("token")),
    language: language,
  };

  // return axios.patch(API_PY_URL + `/favourite/product/`, payload, {
  //   headers: { authorization: ParseToken(getCookie("token")), language: language }
  // });

  return patch(`/favourite/product/`, payload, headers);
};
export const UploadBase64Img = async (FileData) => {
  return new Promise(async (resolve, reject) => {
    let ApiImages = [];

    for (let i = 0; i < FileData.length; i++) {
      try {
        let formData = new FormData();
        formData.append("bucket", "roadyo");
        formData.append("folderName", "products");
        formData.append("type", 0);
        formData.append("name", FileData[i]._id);
        formData.append("data", FileData[i].url);

        let image = await postimgpython(`/imageUpload/`, formData);
        ApiImages.push(image);
      } catch (e) {
        return reject("File is invalid");
      }
    }
    return resolve(ApiImages);
  });
};

export const UploadBase64Video = async (FileData) => {
  return new Promise(async (resolve, reject) => {
    let ApiImages = [];

    for (let i = 0; i < FileData.length; i++) {
      try {
        let formData = new FormData();
        formData.append("uploadTo", 1);
        formData.append("folder", 'test');
        formData.append("fileName", FileData[i]._id);
        formData.append("file", FileData[i].url);

        let image = await postimg(`/imageUpload`, formData);
        ApiImages.push(image);

      } catch (e) {
        return reject("File is invalid");
      }
    }
    return resolve(ApiImages);
  });
};

// Single Img Upload API Call
export const UploadSingleImg = (FileData) => {
  let formData = new FormData();
  formData.append("uploadTo", 1);
  formData.append("folder", "FileData");
  formData.append("file", FileData.length > 0 && FileData[0]);
  return postimg(`/imageUpload`, formData);
};

export const UploadPrescriptionImage = (FileData) => {
  let formData = new FormData();
  formData.append("uploadTo", 1);
  formData.append("folder", "orderImage");
  formData.append("file", FileData.length > 0 && FileData[0]);

  return postimg(`/imageUpload`, formData);
};

// Multiple Img Upload API Call
export const UploadImg = async (FileData) => {
  return new Promise(async (resolve, reject) => {
    let arr = FileData.map((item) => item[0]);
    let ApiImages = [];

    for (let i = 0; i < arr.length; i++) {
      try {
        let formData = new FormData();
        formData.append("uploadTo", 1);
        formData.append("folder", "orderImage");
        formData.append("file", arr[i]);

        let image = await postimg(`/imageUpload`, formData);

        ApiImages.push(image);
      } catch (e) {
        return reject("File is invalid");
      }
    }
    return resolve(ApiImages);
  });
};

// Multiple Review Img Upload API Call
export const UploadImgReview = async (FileData) => {
  let image = "";

  return new Promise(async (resolve, reject) => {
    let arr = FileData.map((item) => item[0]);

    for (let i = 0; i < arr.length; i++) {
      try {
        let formData = new FormData();
        formData.append("uploadTo", 1);
        formData.append("folder", "shoppd");
        formData.append("file", arr[i]);
        image = await postimg(`/imageUpload`, formData);
      } catch (e) {
        return reject("File is invalid");
      }
    }
    return resolve(image);
  });
};

export const stockNotify = async (otherPayload) => {
  let payload = {
    ...otherPayload,
  };

  let headers = {
    // authorization: ParseToken(getCookie("token")),
    language: language,
  };

  return post(`/product/notify`, payload, headers);
};

// Multiple Img Upload API Call (Used to Upload SignUp (Array) Img Upload)
export const UploadImgSignUp = async (FileData) => {
  return new Promise(async (resolve, reject) => {
    let arr = FileData.map((item) => item[0]);
    let ApiImages = [];

    for (let i = 0; i < arr.length; i++) {
      try {
        let formData = new FormData();
        formData.append("uploadTo", 1);
        formData.append("folder", "shoppd");
        formData.append("file", arr[i]);

        let image = await postimg(`/imageUpload`, formData);

        ApiImages.push(image);
      } catch (e) {
        return reject("File is invalid");
      }
    }
    return resolve(ApiImages);
  });
};
