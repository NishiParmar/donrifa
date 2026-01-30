import axios from "axios";
import { API_NY_URL, DEFAULT_LANGUAGE, LANG } from "../lib/config";
import { getCookie } from "../lib/session";

export const getFavouriteDriver = () => {
  let headers = {
    // authorization: ParseToken(getCookie("token")),
    language: getCookie(LANG) || DEFAULT_LANGUAGE,
    platform: 3,
  };

  return axios.get(API_NY_URL + "/ride/customer/favouriteDriver", {
    headers: headers,
  });
};

export const deleteFavouriteDriver = (driverId) => {
    let headers = {
      // authorization: ParseToken(getCookie("token")),
      language: getCookie(LANG) || DEFAULT_LANGUAGE,
      platform: 3,
    };
  
    return axios.delete(API_NY_URL + `/ride/customer/favouriteDriver?driverId=${driverId}`, {
      headers: headers,
    });
  };