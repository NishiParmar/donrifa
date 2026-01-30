import { get, postWithToken, patchWithToken, deleteReq } from "../lib/request";
import axios from "axios";
import {
  API_NY_URL,
  USER_TYPE,
  DEFAULT_USER_TYPE,
  API_PY_URL,
  CurrencyCode,
  CurrencySymbol
} from "../lib/config";
import { ParseToken } from "../lib/parsers/token-parser";
import { getCookie } from "../lib/session";
import { getCurrentLanguage } from "../lib/language/getCurrentLanguage";
import publicIp from "public-ip";

// API Used to Get User Addresses
export const getAddress = () => {
  return get("/address");
};

// API Used to Save New Address
export const postAddress = (data) => {
  return postWithToken("/address", data);
};

// API Used to Update Address
export const patchAddress = (data) => {
  return patchWithToken("/address", data);
};

// API Used to Delete Address
export const deleteddress = (data) => {
  return deleteReq(`/address?addressId=${data._id}`);
};

// API Used to Deafult Address
export const deafultAddress = (data) => {
  return patchWithToken("/defaultAddress", data);
};

// API Used to Get Location from the IP Address
// export const getLocation = ipaddress => {
//   console.log("demo1", ipaddress);
//   return get(`/ipLocation=${ipaddress}`);
// };
let language = getCurrentLanguage();
export const getLocation = (data) => {
  let headers = {
    language: language,
    platform: 3,
    currencysymbol: CurrencySymbol,
    currencycode: CurrencyCode,
  };

  return axios.get(API_NY_URL + `/ipLocation?ipaddress=${data}`, {
    headers: headers,
  });
};


export const getIpAddress = () => {
  return axios.get(`https://ipapi.co/json`);
}

export const getMyIP = async () => {
  return await publicIp.v4();
  // return "49.34.128.79"
};
export const getZones = (lat, long) => {
  let headers = {
    // authorization: ParseToken(getCookie("token")),
    language: language,
  };

  return axios.get(API_PY_URL + `/zones?lat=${lat}&long=${long}`, {
    headers: headers,
  });
};
