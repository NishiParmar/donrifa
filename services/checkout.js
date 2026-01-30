import { get } from "../lib/request";
import { API_NY_URL, CurrencySymbol, CurrencyCode } from "../lib/config";
import axios from "axios";
import { ParseToken } from "../lib/parsers/token-parser";
import { getCookie } from "../lib/session";
import { getCurrentLanguage } from "../lib/language/getCurrentLanguage";

let language = getCurrentLanguage();
export const getDeliverySlots = (payload) => {
  let url = "/slots?";

  payload &&
    Object.keys(payload).map((key) => (url += `${key}=${payload[key]}&`));

  return new Promise(async (resolve, reject) => {
    const response = await get(url);
    return resolve(response);
  });
};

export const getStoreTiming = (StoreID, SelectedTime, DeviceTime) => {
  let headers = {
    language: language,
    platform: 3,
    currencysymbol: CurrencySymbol,
    currencycode: CurrencyCode,
  };

  return axios.get(
    API_NY_URL +
    `/storeTimingsForOrderLater?storeId=${StoreID}&dueDatetime=${SelectedTime}&deviceTime=${DeviceTime}`,
    {
      headers: headers,
    }
  );
};

export const getStoreMeolaa = (StoreID, SelectedTime, DeviceTime) => {
  let headers = {
    language: language,
    platform: 3,
    currencysymbol: CurrencySymbol,
    currencycode: CurrencyCode,
  };

  return axios.get(API_NY_URL + `/store?storeId=${getCookie("storeId")}`, {
    headers: headers,
  });
};
