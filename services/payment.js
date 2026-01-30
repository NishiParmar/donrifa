import axios from "axios";
import { API_NY_URL, API_PAYMENTS_GETWAY, API_PAYMENTS_URL, DEFAULT_LANGUAGE } from "../lib/config";
import { ParseToken } from "../lib/parsers/token-parser";
import { getCookie } from "../lib/session";
import { deleteReq, get, patchWithToken, patchWithTokenPy, post, postWithToken } from "../lib/request";
import { getCurrentLanguage } from "../lib/language/getCurrentLanguage";
let language = getCurrentLanguage();
// export const getUserCards = (uid) => {
//   return get(`${API_PAYMENTS_URL}/customer?userId=${uid}`, {
//     lan: language,
//     language: null
//   },
//     `${API_PAYMENTS_URL}/customer?userId=${uid}`,
//   );
// };

export const getUserWallet = (uid) => {
  return get(`/wallet?userId=${uid}&userType=customer`, {
    lan: DEFAULT_LANGUAGE,
  });
};

export const getWalletHistory = (walletId, txnType = 0) => {
  return get(
    `/walletTransaction?walletId=${walletId}&fetchSize=20&txnType=${txnType}`,
    { lan: DEFAULT_LANGUAGE }
  );
};

export const getAllWalletHistory = (userId, type, size) => {
  return get(
    `/walletTransaction?userId=${userId}&userType=${type}&fetchSize=${size || "20"}`,
    { lan: DEFAULT_LANGUAGE }
  );
};

export const rechargeWallet = (data) => {
  return post(`/wallet/recharge`, data);
};

// export const postNewCard = (data) => {
//   return postWithToken(`${API_PAYMENTS_URL}/customer`, data, {
//     lan: language,
//     language: null
//     // authorization: ParseToken(getCookie("token", "")),
//   },
//     `${API_PAYMENTS_URL}/customer`
//   );
//   // return post(`${API_PAYMENTS_URL}/customer`, data, {
//   //   headers: {
//   //     lan: language,
//   //     // authorization: ParseToken(getCookie("token", "")),
//   //   },
//   // });
// };

// export const patchDefaultCard = (data) => {
//   return axios.patch(`${API_PAYMENTS_URL}/customer`, data, {
//     headers: {
//       lan: language,
//       // authorization: ParseToken(getCookie("token", "")),
//     },
//   });
// };

// export const deleteCard = (id) => {
//   return axios.delete(`${API_PAYMENTS_URL}/paymentMethod?paymentMethod=${id}`, {
//     headers: {
//       lan:language,
//       // authorization: ParseToken(getCookie("token", "")),
//     },
//   });
// };

export const getConvertedCurrency = (from, to, amount) => {
  return get(
    `/walletTransaction/estimate?fromCurrency=${from}&toCurrency=${to}&amount=${amount}`,
    { lan: DEFAULT_LANGUAGE }
  );
};

export const getPastPrescription = (limit = 20) => {
  return get(`/prescriptions?limit=${limit}`);
};


//cards api for checkout payment getway

export const postCard = (data) => {
    return postWithToken(`${API_NY_URL}/card`, data, {
      lan: language,
      language: language
      // authorization: ParseToken(getCookie("token", "")),
    },
    `${API_NY_URL}/card`
  );
};

export const getAllCards = () => {
  return get(`${API_NY_URL}/card`, {
    // headers: {
    lan: language,
    language: language
    // authorization: ParseToken(getCookie("token", "")),
    // },
  },
    `${API_NY_URL}/card`,
  );
};

export const deleteUserCard = (data) => {
  // return axios.delete(`${API_NY_URL}/card`, cardId, {
  //   // headers: {
  //     language: language,
  //     // authorization: ParseToken(getCookie("token", "")),
  //   // },
  // });
  return deleteReq(`/card`, data, {
      lan: language,
      language: language
      // authorization: ParseToken(getCookie("token", "")),
    },
    `${API_NY_URL}/card`
  );
};

// RakBank payment Gatway
export const getRakBanksCards = () => {
  return get(`/cards`);
};

export const rakBankDeleteCard = (data) => {
  return deleteReq(`/card`, data);
};

export const initiateAuthenticationRakBank = (data) => {
  return patchWithToken("/initiateAuthentication", data);
};

export const atuhenticatePayerHandler = (data) => {
  return patchWithToken("/atuhenticatePayer", data);
};

export const patchCapturePayment = (data) => {
  return patchWithToken("/capture/payment", data);
};

export const postRedirectAuthentication = (data) => {
  return postWithToken("/redirect/authentication", data);
};


export const getBankDetails = (cid) => {
  return get(`/country?countryId=${cid}`);
};


export const getCurrencyConvert = (to , amount) => {
  return get(`/bankPaymentCurrencyConvert?to_currency=${to}&amount=${amount}`,
    { lan:language}
  );
};