import { API_NY_URL, CurrencySymbol, CurrencyCode } from "../lib/config";
import axios from "axios";
import { getCurrentLanguage } from "../lib/language/getCurrentLanguage";
let language = getCurrentLanguage();
export const SessionManagment = (data) => {
  let headers = {
    // authorization: ParseToken(getCookie("token")),
    language: language,
    currencysymbol: CurrencySymbol,
    currencycode: CurrencyCode,
    platform: "3",
  };

  return axios.get(API_NY_URL + `/customer/config?backGroundFlag=${data}`, {
    headers: headers,
  });
};
