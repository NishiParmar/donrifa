import axios from "axios";
import { API_PY_URL } from "../lib/config";
import { getCookie } from "../lib/session";

import { ParseToken } from "../lib/parsers/token-parser";
import { getCurrentLanguage } from "../lib/language/getCurrentLanguage";
let language = getCurrentLanguage();
export const getBrandList = (from1, to1) => {
  let headers = {
    // authorization: ParseToken(getCookie("token")),
    language:language,
    type: 1,
    from: from1,
    to: to1,
  };

  return axios.get(API_PY_URL + "/brandList/", { headers: headers });
};

export const getSymptomsList = (from1, to1) => {
  let headers = {
    // authorization: ParseToken(getCookie("token")),
    language: language,
    type: 1,
    from: from1,
    to: to1,
  };

  return axios.get(API_PY_URL + "/symptoms/list/", { headers: headers });
};

export const getCannbisBrandList = (catId) => {
 let StoreId = getCookie("storeid")
  let headers = {
    Authorization : ParseToken(getCookie("token")),
    language :language,
    FROM: 0,
    TO: 100,
    storeCategoryId : catId,

    
  };

  return axios.get(API_PY_URL + `/brand/list?s_id=${StoreId}`, { headers: headers });
};
