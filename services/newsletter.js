import axios from "axios";
import { API_PY_URL } from "../lib/config";
import { getCurrentLanguage } from "../lib/language/getCurrentLanguage";

let language = getCurrentLanguage();
export const NewsLetter = (EmailData) => {
  let headers = {
    // authorization: ParseToken(getCookie("token")),
    language: language,
  };

  return axios.post(API_PY_URL + "/newsLetter/", EmailData, {
    headers: headers,
  });
};
