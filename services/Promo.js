import { getCookie } from "../lib/session";
import axios from "axios";
import { GET_API_PROMO } from "../lib/config";
import { ParseToken } from "../lib/parsers/token-parser";
import { get, post } from "../lib/request";

export const getPromo = (country, city, cart, StoreID) => {
  return axios.get(
    GET_API_PROMO +
    `?service_type=1&countryId=${country ? country : ""}&cityId=${city ? city : ""}&cartId=${cart ? cart : ""}&storeId=${StoreID ? StoreID : ""}`
  );
};
