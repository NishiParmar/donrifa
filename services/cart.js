import axios from "axios";
import { getCookie } from "../lib/session";
import { postWithToken, get, patchWithToken, deleteReq } from "../lib/request";
import {
  API_NY_URL,
  USER_TYPE,
  DEFAULT_USER_TYPE,
  STORE_CATEGORY_ID,
  CAT_ID,
  DEFAULT_LONG,
  DEFAULT_LAT,
} from "../lib/config";
import { ParseToken } from "../lib/parsers/token-parser";
import { getCurrentLanguage } from "../lib/language/getCurrentLanguage";
let language = getCurrentLanguage();
export const addToCart = async (cartPayload) => {
  let payload = {
    ...cartPayload,
    userType: Number(getCookie(USER_TYPE) || DEFAULT_USER_TYPE),
    storeCategoryId: getCookie(CAT_ID) || STORE_CATEGORY_ID,
    deliveryAddressId : getCookie("addressid") || ""
  };
  try {
    const response = await postWithToken("/cart", payload);
    return response;
  } catch (error) {
    let obj = {
      message:
        error.response && error.response.data && error.response.data.message,
      name: "error",
    };
    return obj;
  }
};

export const editCart = async (cartPayload) => {
  let payload = {
    ...cartPayload,
    userType: Number(getCookie(USER_TYPE) || DEFAULT_USER_TYPE),
    storeCategoryId: getCookie(CAT_ID) || STORE_CATEGORY_ID,
  };

  try {
    const response = await postWithToken("/cart", payload);
    return response;
  } catch (error) {
    let obj = {
      message:
        error.response && error.response.data && error.response.data.message,
      name: "error",
    };
    return obj;
  }
};

export const getCart = async () => {
  const response = await get(
    `/cart?storeCategoryId=${STORE_CATEGORY_ID
    }&deliveryAddressLatitude=${(getCookie("lat") && getCookie("lat") !== 'null' && getCookie("lat") !== 'undefined') ? 
      getCookie("lat") :
      DEFAULT_LAT}&deliveryAddressLongitude=${(getCookie("long") && getCookie("long") !== 'null' && getCookie("long") !== 'undefined') 
        ? getCookie("long") : 
        DEFAULT_LONG}&deliveryAddressId=${getCookie("AddressID") == 'undefined' || getCookie("AddressID") == undefined 
        ? ""
        : getCookie("AddressID") !== ""
          ? getCookie("appyingCheck") == 1 
            ? getCookie("AddressID") 
            : getCookie("addressid") 
          : getCookie("addressid") || ""
    }&deliveryFeeCalculate=1`
  );

  let cartData =
    response.data && response.data.data ? response.data.data.sellers : [];

  if (!cartData || (cartData && cartData.length < 1)) {
  }

  return response;
};

export const getInvetoryCart = async () => {
  const response = await get(
    `/cart?storeCategoryId=${STORE_CATEGORY_ID
    }&deliveryAddressLatitude=0&deliveryAddressLongitude=0&deliveryAddressId=${getCookie("AddressID") ? getCookie("appyingCheck") == 1 ? getCookie("AddressID") : getCookie("addressid") : getCookie("addressid") || ""
    }&deliveryFeeCalculate=${getCookie("deliveryFeeCalculate") ? getCookie("deliveryFeeCalculate") : 0
    }`
  );

  let cartData =
    response.data && response.data.data ? response.data.data.sellers : [];

  if (!cartData || (cartData && cartData.length < 1)) {
  }

  return response;
};

export const deleteCart = async (cartPayload) => {
  let headers = {
    authorization: ParseToken(getCookie("token")),
    language: language,
    platform: 3,
    currencysymbol:
      getCookie("currencySymbol") && getCookie("currencyCode") === "INR"
        ? getCookie("currencyCode")
        : getCookie("currencySymbol"),
    currencycode: getCookie("currencyCode"),
  };
  try {
    return axios.delete(API_NY_URL + `/cart`, { headers: headers });
  } catch (error) { }
};

export const countDeliveryFee = (cartId, addressId) => {
  return get(
    `/delivery/calculate?cartId=${cartId}&deliveryAddressId=${addressId || ""}`
  );
};

// Delivery fees API Call
export const getDeliveryFees = (cartId, addressId) => {
  let data = {
    method: "get",
    headers: {
      authorization: ParseToken(getCookie("token")),
      language: language,
      platform: 3,
      currencysymbol:
        getCookie("currencySymbol") && getCookie("currencyCode") === "INR"
          ? getCookie("currencyCode")
          : getCookie("currencySymbol"),
      currencycode: getCookie("currencyCode"),
      "Content-Type": "application/json",
    },
  };

  let status = null;

  return new Promise((resolve, reject) => {
    fetch(
      `${API_NY_URL}/delivery/calculate?cartId=${cartId}&deliveryAddressId=${addressId || ""}`,
      data
    )
      .then((res) => {
        status = res.status;
        return res.json();
      })
      .then((responseObj) => {
        return resolve({ status, data: responseObj });
      })
      .catch((err) => {
        return reject(err);
      });
  });
};
