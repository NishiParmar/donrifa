import { getCookie } from "../lib/session";
import { post, get } from "../lib/py-request";

import { getMyIP } from "../lib/platform/user-platform-data";
import { getCurrentLanguage } from "../lib/language/getCurrentLanguage";
let language = getCurrentLanguage();
export const postuserreview = async (data) => {
  let myIp = await getMyIP();

  let headers = {
    // authorization: ParseToken(getCookie("token")),
    language: language,
    ipAddress: myIp,
    latitude: getCookie("lat") ? parseFloat(getCookie("lat")) : "",
    longitude: getCookie("long") ? parseFloat(getCookie("long")) : "",
  };

  return post("/productReviewRating/", data, headers);
};

export const likeDislikeReview = (payload) => {
  let finalPayload = {
    ...payload,
  };

  let headers = {
    // authorization: ParseToken(getCookie("token")),
    language: language,
  };

  return post("/likeDislikeReview/", finalPayload, headers);
};

export const reportReview = (payload) => {
  let finalPayload = {
    ...payload,
  };

  let headers = {
    // authorization: ParseToken(getCookie("token")),
    language: language,
  };

  return post("/reportReview/", finalPayload, headers);
};

export const getReviews = (productId, skip, limit) => {
  return get(
    `/product/review?parentProductId=${productId}&skip=${skip}&limit=${limit}`
  );
};

export const getReviewsDataForUser = (productId) => {
  return get(`/ratableAttribute?productId=${productId}`);
};

export const getReviewsDataForOrder = (driverid, orderid, storeCategoryId) => {
  return get(
    `/ratableAttribute?driverId=${driverid}&orderId=${orderid}&storeCategoryId=${storeCategoryId}`
  );
};
