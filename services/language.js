import axios from "axios";
import Router from "next/router";

import { API_NY_URL, USER_TYPE, DEFAULT_USER_TYPE } from "../lib/config";
import { getCookie } from "../lib/session";

import { ParseToken } from "../lib/parsers/token-parser";
import { getMyIP } from "../lib/platform/user-platform-data";

export const LanguageData = () => {
  return axios.get(API_NY_URL + `/utility/languages`);
};
