import platform from "platform";
import axios from "axios";
import { get, post, postWithToken } from "../lib/request";
import { formatDate } from "../lib/date-operation/date-operation";
import { getMyIP } from "../lib/platform/user-platform-data";
import { getDeviceId } from "../lib/platform/device-data";
import { getCookie } from "../lib/session";
import { API_NY_URL, CurrencyCode, CurrencySymbol } from "../lib/config";
import { getGuestUserData } from "../lib/user-actions/getGuestUserData";
import { ParseToken } from "../lib/parsers/token-parser";
import { getCurrentLanguage } from "../lib/language/getCurrentLanguage";

// const getGuestUserData = () => {
//   return {
//     latitude: getCookie("lat"),
//     longitude: getCookie("long"),
//     city: getCookie("ucity"),
//     country: getCookie("country")
//   }
// }
let language = getCurrentLanguage();
export const authUserLogin = async (otherPayload) => {
  let myIp = await getMyIP();

  let payload = {
    deviceId: getDeviceId(), // check _document.js file, finger print CDN.
    appVersion: platform.version,
    deviceMake: platform.name,
    deviceModel: platform.version,
    deviceOsVersion: platform.os.family + "-" + platform.os.version,
    deviceType: 3,
    deviceTime: formatDate(new Date(), "YYYY-MM-DD HH:MM:SS"),
    ipAddress: myIp,
    ...getGuestUserData(),
    ...otherPayload,
  };

  // return new Promise(async (resolve, reject) => {
  const response = await postWithToken("/signIn", payload);
  return response;
  // });
};

export const authUserSignUp = async (otherPayloadSignUp) => {
  let myIp = await getMyIP();

  let payload = {
    deviceId: getDeviceId(), // check _document.js file, finger print CDN.
    appVersion: platform.version,
    deviceMake: platform.name,
    deviceModel: platform.version,
    deviceOsVersion: platform.os.family + "-" + platform.os.version,
    deviceType: 3,
    deviceTime: formatDate(new Date(), "YYYY-MM-DD HH:MM:SS"),
    termsAndCond: 1,
    ipAddress: myIp,
    ...getGuestUserData(),
    ...otherPayloadSignUp,
  };

  // return new Promise(async (resolve, reject) => {
  const response = await postWithToken("/signUp", payload);
  return response;
  // });
};
export const SocialAccountLink = async (payload3) => {
  let myIp = await getMyIP();

  let payload = {
    socialType: payload3.socialType,
    googleId: payload3 && payload3.googleId || "",
    facebookId: payload3 && payload3.facebookId || ""
  };

  // return new Promise(async (resolve, reject) => {
  const response = await postWithToken("/socialAccount/link", payload);
  return response;
  // });
};
export const SocialAccountUnLink = async (data) => {
  let myIp = await getMyIP();

  let payload = {
    socialType: data.socialType,
  };

  // return new Promise(async (resolve, reject) => {
  const response = await postWithToken("/socialAccount/unlink", payload);
  return response;
  // });
};
export const authUserSignUpNew = async (otherPayloadSignUp) => {
  let myIp = await getMyIP();

  let payload = {
    deviceId: getDeviceId(), // check _document.js file, finger print CDN.
    appVersion: platform.version,
    deviceMake: platform.name,
    deviceModel: platform.version,
    deviceOsVersion: platform.os.family + "-" + platform.os.version,
    deviceType: 3,
    deviceTime: formatDate(new Date(), "YYYY-MM-DD HH:MM:SS"),
    termsAndCond: 1,
    ipAddress: myIp,
    ...getGuestUserData(),
    ...otherPayloadSignUp,
  };

  const response = await postWithToken("/signUp", payload);
  return response;
};

export const verifyOtp = async (otherPayloadOtp) => {
  let payload = {
    ...otherPayloadOtp,
  };

  // return new Promise(async (resolve, reject) => {
  const response = await postWithToken("/customer/verifyOtp", payload);
  return response;
  // });
};

export const sendOtp = async (otherPayloadOtp) => {
  let payload = {
    // triggeredBy: "Customer Signup Verification Code",
    ...otherPayloadOtp,
  };

  // return new Promise(async (resolve, reject) => {
  const response = await postWithToken("/customer/sendOtp", payload);
  return response;
  // });
};

export const forgotPassword = async (otherPayload) => {
  let payload = {
    deviceId: getDeviceId(),
    deviceMake: platform.name,
    deviceModel: platform.version,
    deviceType: 3,
    ...otherPayload,
  };
  const response = await postWithToken("/forgotPassword", payload);
  return response;
};

export const resetPassword = async (otherPayload) => {
  let payload = {
    ...otherPayload,
  };
  const response = await postWithToken("/resetPassword", payload);
  return response;
};

export const validateEmailOrPhone = async (otherPayload) => {
  let payload = {
    ...otherPayload,
  };
  const response = await post("/emailPhoneValidate", payload);
  return response;
};

export const verifyEmail = async (otherPayload, token) => {
  let payload = {
    ...otherPayload,
  };
  let headers = {
    authorization: token,
  };
  const response = await post("/customer/emPatchVerify", payload, headers);
  return response;
};

// Profile Email Verify and Change API Call
export const EditEmailID = async (otherPayload) => {
  let payload = {
    ...otherPayload,
  };

  const response = await post("/customer/emPatchSend", payload);
  return response;
};

// Profile Phone Number Verify OTP API Call
export const ProfileVerifyOtp = async (otherPayloadOtp) => {
  const response = await postWithToken(
    "/customer/emPatchVerify",
    otherPayloadOtp
  );
  return response;
};

// API To Get User Contact Address
export const getContactAddress = () => {
  let headers = {
    // authorization: ParseToken(getCookie("token")),
    language: language,
    platform: 3,
    currencysymbol: CurrencySymbol,
    currencycode: CurrencyCode,
  };

  return axios.get(API_NY_URL + `/customer/address`, { headers: headers });
};

// Contact Us Filed API Call
export const getContactFiled = () => {
  let headers = {
    // authorization: ParseToken(getCookie("token")),
    language: language,
    platform: 3,
  };

  return axios.get(
    API_NY_URL + `/contactFormFields?storeId=${0}&limit=${0}&skip=${0}`,
    { headers: headers }
  );
};

// Get About Us API Call
export const getABoutUS = () => {
  let headers = {
    // authorization: ParseToken(getCookie("token")),
    language: language,
    platform: 3,
  };

  return axios.get(API_NY_URL + `/aboutUs?storeId=${0}`, { headers: headers });
};

// API Used For Submit Contact Form
export const postContactFrom = (data) => {
  return postWithToken("/contactRequest", data);
};

// Validating Store Email/Phone Number API Call
export const validateEmailOrPhoneStore = async (data, status) => {
  const response = await get(
    `/store/emailAndMobileValidate?data=${status}&search=${data}`
  );
  return response;
};

// New Store/Seller SignUP API
export const authUserStoreSignUp = async (otherPayloadSignUp) => {
  let myIp = await getMyIP();

  let payload = {
    appVersion: platform.version,
    deviceMake: platform.name,
    deviceModel: platform.version,
    deviceOsVersion: platform.os.family + "-" + platform.os.version,
    deviceType: 3,
    deviceTime: formatDate(new Date(), "YYYY-MM-DD HH:MM:SS"),
    termsAndCond: 1,
    signUpType: 1,
    ipAddress: myIp,
    commercialRegistrationNumber: "321231232",
    commercialRegistrationExpiry: "2025-12-01",
    multipleStoreFronts: 0,
    userType: 1,
    isSwitchingToSeller: true,
    operationCityData: [],
    ...getGuestUserData(),
    ...otherPayloadSignUp,
  };

  delete payload["city"];
  delete payload["country"];
  delete payload["Password"];

  const response = await postWithToken("/store", payload);
  return response;
};

// New Store/Seller SignUP API Call with Buyer ID
export const authUserStoreSellerdata = async (data) => {
  return new Promise(async (resolve, reject) => {
    const response = await get(`/storeByBuyerId?customerId=${data}`);
    return resolve(response);
  });
};
