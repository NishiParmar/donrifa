import axios from "axios";
import { POST_API_PROMO } from "../lib/config";
import { getCookie } from "../lib/session";
import { ParseToken } from "../lib/parsers/token-parser";
import { get, promopost } from "../lib/py-request";

export const getPromoCode = (data) => {
  return axios.post(`${POST_API_PROMO}`, data);
};
