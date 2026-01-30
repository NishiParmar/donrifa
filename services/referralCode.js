import axios from "axios";
import { API_NY_URL, DEFAULT_LANGUAGE, LANG } from "../lib/config";
import { getCookie } from "../lib/session";
import { ParseToken } from "../lib/parsers/token-parser";
import { get, promopost } from "../lib/py-request";

export const getReferCode = () => {
  let headers = {
    // authorization: ParseToken(getCookie("token")),
    language: getCookie(LANG) || DEFAULT_LANGUAGE,
    platform: 3,
  };

  return axios.get(API_NY_URL + "/referralCode", {
    headers: headers,
  });
};

export const validateReferral = (params) => {
  let headers = {
    language: getCookie(LANG) || DEFAULT_LANGUAGE,
  };
  return axios.get(
    API_NY_URL + `/validateReferralCode?referralCode=${params.referralCode}`,
    {
      headers: headers,
    }
  );
};
