import axios from "axios";
import { API_PY_URL, APP_NAME } from "../lib/config";
import { getCookie } from "../lib/session";
import { ParseToken } from "../lib/parsers/token-parser";

export const getNotification = (from, to) => {
  let headers = {
    // authorization: ParseToken(getCookie("token")),
    appName: APP_NAME,
    storeCategoryId : getCookie("catId")
  };

  return axios.get(API_PY_URL + `/user/notification?from=${from}&to=${to}`, {
    headers: headers,
  });
};
