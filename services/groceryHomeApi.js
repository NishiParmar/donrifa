import { get } from "../lib/py-request";
import { getCookie } from "../lib/session";
import {
  DEFAULT_USER_TYPE,
  STORE_CATEGORY_ID,
  MEAT_DEFAULT_STORE_CATEGORY_ID,
  API_PY_URL,
  STORE_CATEGORY_ID,
} from "../lib/config";
import axios from "axios";
import { getCurrentLanguage } from "../lib/language/getCurrentLanguage";
let language = getCurrentLanguage();
export const groceryHomePageAPI = () => {
  let headers = {
    language: language,
    loginType: getCookie("userType") || DEFAULT_USER_TYPE,
    storeCategoryId: getCookie("catId") || STORE_CATEGORY_ID,
    storeId: getCookie("storeid"),
    zoneId: getCookie("Zoneid"),
  };

  return get(
    `/home/page?lat=${getCookie("lat")}&long=${getCookie("long")}`,
    headers
  );
};

export const meatHomePageAPI = () => {
  let headers = {
    language: language,
    loginType: getCookie("userType") || DEFAULT_USER_TYPE,
    storeCategoryId: MEAT_DEFAULT_STORE_CATEGORY_ID,
    zoneId: getCookie("Zoneid"),
  };

  return axios.get(
    API_PY_URL +
      `/v2/home/page?lat=${getCookie("lat")}&long=${getCookie("long")}`,
    {
      headers: headers,
    }
  );
};
