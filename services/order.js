import axios from "axios";
import { API_NY_URL, CAT_ID, DEFAULT_LANGUAGE, CurrencySymbol, CurrencyCode } from "../lib/config";
import { getCookie } from "../lib/session";
import { ParseToken } from "../lib/parsers/token-parser";

import { get, deleteReq, post, patchWithToken } from "../lib/request";
import { getCurrentLanguage } from "../lib/language/getCurrentLanguage";
let language = getCurrentLanguage();
export const postOrder = (data) => {
  let headers = {
    // authorization: ParseToken(getCookie("token")),
    language: language,
    platform: 3,
    currencysymbol: CurrencySymbol,
    currencycode: CurrencyCode,
  };

  return axios({
    method: 'post',
    url: API_NY_URL + "/order",
    headers: headers,
    data: data,
    timeout: 60000 // only wait for 2s
  })

  // axios.post(API_NY_URL + "/order", data, { headers: headers });
};

export const postPromo = (data) => {
  return axios.post("http://promocode-api.shoppd.net/promotion/", data);
};

// ReOder API Call
export const reorderApi = (data) => {
  let headers = {
    // authorization: ParseToken(getCookie("token")),
    language: language,
    platform: 3,
    currencysymbol: getCookie("currencySymbol"),
    currencycode: getCookie("currencyCode"),
  };

  let payload = {
    ...data,
  };

  return post("/reOrder", payload, headers);
};

// Driver TIP API Call
export const getDriverTip = () => {
  let headers = {
    language: language,
    platform: 3,
    currencysymbol: CurrencySymbol,
    currencycode: CurrencyCode,
  };

  return axios.get(
    API_NY_URL +
    `/storeCategoySettings?latitude=${getCookie("lat")}&longitude=${getCookie(
      "long"
    )}&categoryId=${getCookie("catId")}`,
    { headers: headers }
  );
};

export const getCountryList = () => {
  return get(
    `/country`
  );
}

export const getOrder = (data) => {
  const {
    skip,
    limit,
    startorderTime,
    endorderTime,
    search,
    status,
    storeType,
  } = data;

  let querystring = "";
  let dateRange = `${startorderTime}-${endorderTime}`;
  querystring += `limit=${limit}&skip=${skip}&status=${status || 0}&storeType=${storeType || 0
    }`;
  search && search.length > 0 ? (querystring += `&search=${search}`) : "";
  startorderTime && endorderTime
    ? (querystring += `&orderTime=${dateRange}`)
    : "";

  return get(`/orders?${querystring}`);
};

export const getOrderDetails = (orderId) => {
  return get(
    `/orders/details?limit=10&skip=0&orderId=${orderId}&type=masterOrder`
  );
};

export const getCanellationReason = (id = 1) => {
  return get(
    `/reason?type=1&id=${id}&admin=0&storeCategoryId=${getCookie(CAT_ID)}`
  );
};

export const getContactlessOption = (id = 12) => {
  return get(
    `/reason?type=1&id=${id}&admin=0&from=0&to=20&storeCategoryId=${getCookie(
      "catId"
    )}`
  );
};

// Order API Call
export const cancelOrder = (payload) => {
  return deleteReq(`/order`, payload);
};

// productorder and productorderid
// Tracking API Call with productorder
export const getOrderTrackingDataProductOrder = (productOrderId) => {
  return get(`/orders/details?orderId=${productOrderId}&type=masterOrder`);
};

// packageid and productorderid
// Tracking API Call with packageid
export const getOrderTrackingData = (packageId, productOrderId) => {
  return get(
    `/order/package/delivery/status?packageId=${packageId}&productOrderId=${productOrderId}`
  );
};

// Package Details API Call
export const getPackageOrderDetails = (packageId, productOrderId) => {
  return get(
    `/order/package/details?packageId=${packageId}&productOrderId=${productOrderId}`
  );
};

export const getPackageReturnOrderDetails = (packageId) => {
  return get(
    `/order/package/details?packageId=${packageId}`
  );
};

/** already using this */
export const getOrderDetailsNoPackageId = (productorderId) => {
  return get(
    `/orders/details?limit=10&skip=0&orderId=${productorderId}&type=productOrder`
  );
};

// Split Order API Call After Completion of Order
export const getOrderSplitDetails = (orderId) => {
  return get(`/orders/details?orderId=${orderId}&type=productOrder`);
};

export const getSingleOrderStatus = async (orderId) => {
  return get(`/order/status?orderId=${orderId}`, {
    currencysymbol: CurrencySymbol,
    currencycode: CurrencyCode,
  });
};

export const getPastPrescription = (limit, Data) => {
  return get(`/prescriptions?limit=${limit}&storeType=${Data}`);
};

export const getCurrentOrderStatus = (orderId) => {
  return get(`/orders/details?type=storeOrder&orderId=${orderId}`);
};

export const getReasonsToCancelOrder = () => {
  return get(`/reason?admin=0&id=1&type=1`);
};

export const acceptReplacedOrder = (obj) => {
  return patchWithToken(`/order/review`, obj, {
    headers: {
      lan: "en",
    },
  });
};

export const uploadPrescriptionToExistingOrder = (data) => {
  return post(`/order/resubmit`, data, {
    lan: language,
  });
};

export const sendMessageToDeliveryGuy = (data) => {
  return post(`/message`, data, {
    language: language,
  });
};

export const getChatForOrderedProduct = (storeId, type, pageNo) => {
  return get(
    `/chatHistory?type=${type}&storeOrderId=${storeId}&pageNo=${pageNo}`,
    {
      language: language,
    }
  );
};

export const orderStatusUpdate = (obj) => {
  return post(
    `/order/statusUpdate`, obj,
    {
      language: language,
    }
  );
};
