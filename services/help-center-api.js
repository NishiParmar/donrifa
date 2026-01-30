import axios from "axios";
import { API_NY_URL } from "../lib/config";
import { getCookie } from "../lib/session";
import { getCurrentLanguage } from "../lib/language/getCurrentLanguage";

let language = getCurrentLanguage();
const commonHeader = {
  "Content-Type": "application/json",
  language: language,
  currencysymbol:
    getCookie("currencySymbol") && getCookie("currencyCode") === "INR"
      ? "4oK5"
      : // ? getCookie("currencySymbol")
        getCookie("currencyCode"),
  currencycode: getCookie("currencyCode"),
  platform: "3",
};

// Help Center Apis
  // Get Zendesk ID
export const getZendeskUser = async (data) => {
  let headers = {
    ...commonHeader,
  }
  return axios.post(API_NY_URL + "/zendesk/user", data, { headers: headers });
};

// Get Zendesk ID
export const createNewTicket = async (data) => {
  let headers = {
    ...commonHeader,
  }
  return axios.post(API_NY_URL + "/zendesk/ticket", data, { headers: headers });
};

  // Get Uset Ticket closed and open 
export const getUserTicket = async (data) => {
  let headers = {
    ...commonHeader,
  }
  return axios.get(API_NY_URL + `/zendesk/user/ticket?emailId=${data?.email ? data?.email : ""}`, { headers: headers });
};  

  // Get Uset Ticket closed and open 
export const getHelpChatHistory = async (data) => {
  let headers = {
    ...commonHeader,
  }
  return axios.get(API_NY_URL + `/zendesk/ticket/history?id=${data?.id  ? data?.id  : ""}`, { headers: headers });
};

export const sendOtherMessages = async (data) => {
  let headers = {
    ...commonHeader,
  }
  return axios.put(API_NY_URL + "/zendesk/ticket/comments", data, { headers: headers });
};