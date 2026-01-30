import { setCookie, getCookie, setLocalStorage } from "../session";
import { getCountryName } from "../location/getCountry";
import {
  AUTH_PASS,
  USER_TYPE,
  CITY,
  COUNTRY,
  LAT,
  LONG,
  FCM_TOPIC,
} from "../../lib/config";

export const setupToken = (token, expires) => {
  return new Promise((resolve, reject) => {
    setCookie("token", token, expires);
    setCookie(AUTH_PASS, true, expires);
    setTimeout(() => {
      return resolve(true);
    }, 100);
  });
};

export const setupTokenOnLoad = (token) => {
  if (
    (!getCookie(AUTH_PASS) && !getCookie("token")) ||
    getCookie("token") == "undefined"
  ) {
    setCookie("token", token);
  }
};
export const setupBlogTokenOnLoad = (token) => {
  setCookie("BlogToken", token);
};
export const setupUserId = (uid) => {
  setCookie("uid", uid);
};

export const setupUserLocation = (lat, long) => {
  setCookie(LAT, lat);
  setCookie(LONG, long);
};

export const setupUserCity = (city) => {
  setCookie("ucity", city);
};

export const setupUserCountry = (country) => {
  setCookie(COUNTRY, getCountryName(country));
};

export const setupUserType = (uType) => {
  setCookie(USER_TYPE, uType);
};

export const setupUserFCMTopic = (topic) => {
  setLocalStorage(FCM_TOPIC, topic);
};
