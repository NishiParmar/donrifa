import platform from "platform";

import { get, post } from "../lib/request";
import { getCookie } from "../lib/session";

import axios from "axios";
import { API_NY_URL, CurrencySymbol, CurrencyCode } from "../lib/config";
import { ParseToken } from "../lib/parsers/token-parser";
import { formatDate } from "../lib/date-operation/date-operation";
import { getMyIP } from "../lib/platform/user-platform-data";
import { getDeviceId } from "../lib/platform/device-data";
import { getGuestUserData } from "../lib/user-actions/getGuestUserData";
import { getCurrentLanguage } from "../lib/language/getCurrentLanguage";

let language = getCurrentLanguage();
export const getUserProfile = () => {
  return new Promise(async (resolve, reject) => {
    const response = await get("/customer/profile");
    return resolve(response);
  });
};

export const logoutUser = async () => {
  let myIp = await getMyIP();

  let userPayload = {
    deviceMake: platform.name,
    deviceModel: platform.version,
    deviceOsVersion: platform.os.family + "-" + platform.os.version,
    // deviceType: 3,
    deviceTime: formatDate(new Date(), "YYYY-MM-DD HH:MM:SS"),
    ipAddress: myIp,
    deviceId: getDeviceId(), // check _document.js file, finger print CDN.
    ...getGuestUserData(),
  };

  return post("/customer/logout", userPayload);
};

export const patchProfileData = (data) => {
  let headers = {
    // authorization: ParseToken(getCookie("token")),
    language: language,
    platform: 3,
    currencysymbol: CurrencySymbol,
    currencycode: CurrencyCode,
  };

  return axios.patch(API_NY_URL + "/customer/profile", data, {
    headers: headers,
  });
};
