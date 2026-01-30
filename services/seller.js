import { get } from "../lib/py-request";
import { getCookie } from "../lib/session";
import axios from "axios";
import { API_PY_URL, API_NY_URL } from "../lib/config";
import { getCurrentLanguage } from "../lib/language/getCurrentLanguage";

let language = getCurrentLanguage();
export const getSellerData = (pid, cpid) => {
  let headers = {
    language: language,
    platform: 3,
    currencysymbol: getCookie("currencySymbol"),
    currencycode: getCookie("currencyCode"),
  };

  return axios.get(
    API_PY_URL + `/seller/list?productId=${pid}&parentProductId=${cpid}`,
    {
      headers: headers,
    }
  );
};
