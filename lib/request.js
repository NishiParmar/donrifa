import axios from "axios";
import { setCookie, getCookie, removeCookie } from "./session";
import {
  API_PY_URL,
  API_NY_URL,
  token,
  REFRESH_TOKEN,
  USER_CITY,
  AUTH_PASS,
  UID,
} from "./config";
import { clearSession } from "./user-actions/logout-user";
import {
  successHandler,
  errorHandler,
  requestHandler,
} from "./api-handlers/handlers";
import { ParseToken } from "../lib/parsers/token-parser";

// Data-Handler functions
import { setupToken } from "../lib/data-handler/data-handler";
import { RefreshToken, NewAccessToken } from "../services/refresh-token";
import { getCurrentLanguage } from "./language/getCurrentLanguage";

const API_HOST = API_NY_URL;

const getUrl = (endpoint) => API_HOST + endpoint;
const getPYUrl = (endpoint) => API_PY_URL + endpoint;

const postPYUrl = (endpoint) => API_PY_URL + endpoint;

let isSessionTokenExpired = false;
let blogApi = "/admin/posts";
let language = getCurrentLanguage();
axios.interceptors.request.use(
  (config) => {
    const token = ParseToken(getCookie("token"));
    const blogToken = getCookie("BlogToken");

    if (config.url.indexOf(blogApi) > -1 && blogToken) {
      config.headers["authorization"] = `Ghost ${blogToken}`;
    } else if (token) {
      config.headers["Authorization"] = token;
    }
    return config;
  },
  (error) => {
    Promise.reject(error);
  }
);

axios.interceptors.response.use(
  (res) => {
    // isSessionTokenExpired = false;
    // console.log("inter success ", res);

    return res;
  },
  (e) => {
    if (e.response) {
      const { config } = e.response || {};
      const originalRequest = config;

      if (e.response.status === 401) {
        // return Promise.reject(e);

        if (getCookie(UID)) {
          removeCookie("refreshToken");
          removeCookie("token");
          removeCookie(USER_CITY);
          removeCookie("uid");
          removeCookie("authPass");
          removeCookie("long");
          removeCookie("lat");
          removeCookie("address");

          typeof window !== "undefined" ? (window.location.href = "/") : "";
          return;
        }

        const isProfileRequest =
          e.response.config &&
          e.response.config.url &&
          (e.response.config.url.indexOf("/customer/profile") > -1 ||
            e.response.config.url.indexOf("wallet") > -1 ||
            e.response.config.url.indexOf("walletTransaction"));

        // if (
        //   e.response.config &&
        //   e.response.config.url &&
        //   e.response.config.url.indexOf("/customer/profile") > -1
        // ) {
        //   return;
        // }

        if (!originalRequest._retry && !isProfileRequest) {
          originalRequest._retry = true;

          return NewAccessToken()
            .then((data) => {
              let UserData =
                data && data.data && data.data.data && data.data.data.token
                  ? data.data.data.token.accessToken
                  : "";
              let RefreshToken =
                data && data.data && data.data.data && data.data.data.token
                  ? data.data.data.token.refreshToken
                  : "";
              setupToken(UserData);
              setCookie(REFRESH_TOKEN, RefreshToken);

              // console.log("going to call after guest --> ", originalRequest);

              window.location.reload();

              return axios(originalRequest);
            })
            .catch((err) => {});
          return;
        }
      }

      if (e.response.status === 406 && !originalRequest._retry) {
        isSessionTokenExpired = true;

        originalRequest._retry = true;
        return RefreshToken().then(async (data) => {
          let UserData =
            data && data.data && data.data.data
              ? data.data.data.accessToken
              : "";
          // let expiresIn =
          //   data && data.data && data.data.data
          //     ? data.data.data.accessExpireAt
          //     : 1;
          await setupToken(UserData);
          if (window.location.pathname === "/Home") {
            window.location.reload();
          }
          return axios(originalRequest);
        });
      }
      return Promise.reject(e);
    }

    return Promise.reject(e);
  }
);

const commonHeaderFun = () => {
  return {
    "Content-Type": "application/json",
    language: language,
    currencysymbol:
    getCookie("currencySymbol") ? 
      getCookie("currencySymbol") && getCookie("currencyCode") === "USD"
        ? Buffer.from('$').toString('base64')
        : getCookie("currencySymbol") 
    : 'JA==',
    currencycode: getCookie("currencyCode") || 'USD',
    platform: "3",
  };
}
const commonHeader = {
  "Content-Type": "application/json",
  language: language,
  currencysymbol:
  getCookie("currencySymbol") ? 
    getCookie("currencySymbol") && getCookie("currencyCode") === "USD"
      ? Buffer.from('$').toString('base64')
      : getCookie("currencySymbol") 
  : 'USD',
  currencycode: getCookie("currencyCode"),
  platform: "3",
};

export const postToken = async (endpoint, data) => {
  return axios.post(getUrl(endpoint), data, {
    headers: commonHeader,
  });
};

export const post = async (endpoint, data, otherHeaders = {}) => {
  return axios.post(getUrl(endpoint), data, {
    headers: { ...commonHeader, ...otherHeaders },
  });
};

export const patch = async (endpoint, data, otherHeaders = {}, isCustomURL) => {
  return axios.patch(isCustomURL || getUrl(endpoint), data, {
    headers: { ...commonHeader, ...otherHeaders },
  });
};

export const get = async (endpoint, otherHeaders = {}, isCustomURL) => {
  
  // axios.defaults.headers.common["authorization"] = await ParseToken(
  //   getCookie("token", "")
  // );
  return axios
    .get(isCustomURL || getUrl(endpoint), {
      headers: { ...commonHeaderFun(), ...otherHeaders },
    })
    .catch(() => {});
};

export const getPY = async (endpoint, otherHeaders = {}) => {
  // axios.defaults.headers.common["authorization"] = await ParseToken(
  //   getCookie("token", "")
  // );
  return axios.get(getPYUrl(endpoint), {
    headers: { ...commonHeader, ...otherHeaders },
  });
};

export const postWithTokenPy = async (endpoint, data, otherHeaders = {}) => {
  // axios.defaults.headers.common["authorization"] = await ParseToken(
  //   getCookie("token", "")
  // );
  return axios.post(getPYUrl(endpoint), data, {
    headers: { ...commonHeader, ...otherHeaders },
  });
};

export const patchWithTokenPy = async (endpoint, data, otherHeaders = {}) => {
  // axios.defaults.headers.common["authorization"] = await ParseToken(
  //   getCookie("token", "")
  // );
  return axios.patch(getPYUrl(endpoint), data, {
    headers: { ...commonHeader, ...otherHeaders },
  });
};

export const postWithToken = async (
  endpoint,
  data,
  otherHeaders = {},
  isCustomURL
) => {
  // axios.defaults.headers.common["authorization"] = await ParseToken(
  //   getCookie("token", "")
  // );
  return axios.post(isCustomURL || getUrl(endpoint), data, {
    headers: { ...commonHeaderFun(), ...otherHeaders },
  });
};

export const patchWithToken = async (endpoint, data) => {
  // axios.defaults.headers.common["authorization"] = await ParseToken(
  //   getCookie("token", "")
  // );
  return axios.patch(getUrl(endpoint), data, {
    headers: commonHeader,
  });
};

export const putWithToken = async (endpoint, data) => {
  // axios.defaults.headers.common["authorization"] = await ParseToken(
  //   getCookie("token", "")
  // );
  return axios.put(getUrl(endpoint), data, {
    headers: commonHeader,
  });
};

export const deleteReq = async (endpoint, data) => {
  // axios.defaults.headers.common["authorization"] = await ParseToken(
  //   getCookie("token", "")
  // );

  return axios.delete(getUrl(endpoint), {
    headers: {
      ...commonHeader,
    },
    data: data,
  });
};

export const deleteData = async (endpoint) => {
  // axios.defaults.headers.common["authorization"] = await ParseToken(
  //   getCookie("token", "")
  // );

  return axios.delete(getUrl(endpoint), {
    headers: {
      ...commonHeader,
    },
  });
};

export const deleteDataPY = async (endpoint, data) => {
  return axios.delete(getPYUrl(endpoint), {
    headers: {
      ...commonHeader,
    },
    data: data,
  });
};

// ---- Global 503 Handler with Retry ---- //
axios.interceptors.response.use(
  res => res,
  async error => {
    if (error?.response?.status === 503) {
      console.warn("⚠️ Server busy (503), retrying...");

      // Retry only once
      if (!error.config._retry) {
        error.config._retry = true;
        await new Promise(res => setTimeout(res, 1500)); // 1.5 sec delay
        return axios(error.config);
      }

      // If retry also fails, throw readable error
      return Promise.reject({
        message: "⚠️ Server busy, please try again.",
        status: 503
      });
    }
    return Promise.reject(error);
  }
);


// import axios from "axios";
// import { setCookie, getCookie, removeCookie } from "./session";
// import { API_PY_URL, API_NY_URL, token, REFRESH_TOKEN } from "./config";
// import { clearSession } from "./user-actions/logout-user";
// import {
//   successHandler,
//   errorHandler,
//   requestHandler,
// } from "./api-handlers/handlers";
// import { ParseToken } from "../lib/parsers/token-parser";

// // Data-Handler functions
// import { setupToken } from "../lib/data-handler/data-handler";
// import { RefreshToken, NewAccessToken } from "../services/refresh-token";

// const API_HOST = API_NY_URL;

// const getUrl = (endpoint) => API_HOST + endpoint;
// const getPYUrl = (endpoint) => API_PY_URL + endpoint;

// const postPYUrl = (endpoint) => API_PY_URL + endpoint;

// axios.interceptors.response.use(
//   (res) => {
//     return res;
//   },
//   (e) => {
//     if (e.response) {
//       if (e.response.status == 406) {
//         console.log("errrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrr");
//         RefreshToken()
//           .then((data) => {
//             console.log("GenrateToeknSucess", data);
//             let UserData =
//               data && data.data && data.data.data
//                 ? data.data.data.accessToken
//                 : "";
//             let expiresIn =
//               data && data.data && data.data.data
//                 ? data.data.data.accessExpireAt
//                 : 1;
//             let inMinutes = new Date(expiresIn * 1000);
//             // let inMinutes = new Date(new Date().getTime() + (expiresIn * 1000) - Date.now() / 60 * 60 * 1000);
//             setupToken(UserData, inMinutes);
//           })
//           .catch((err) => {
//             console.log("GenrateToeknError", err);
//           });
//       }
//     }
//     console.log("intercept error", e.response);

//     return Promise.reject(e);
//   }
// );

// const commonHeader = {
//   "Content-Type": "application/json",
//   language: "en",
//   currencysymbol: "INR",
//   currencycode: "INR",
//   platform: "3",
// };

// export const postToken = async (endpoint, data) => {
//   return axios.post(getUrl(endpoint), data, {
//     headers: commonHeader,
//   });
// };

// export const post = async (endpoint, data, otherHeaders = {}) => {
//   return axios.post(getUrl(endpoint), data, {
//     headers: { ...commonHeader, ...otherHeaders },
//   });
// };

// export const patch = async (endpoint, data) => {
//   return axios.patch(getUrl(endpoint), data, {
//     headers: commonHeader,
//   });
// };

// export const get = async (endpoint, otherHeaders = {}) => {
//   axios.defaults.headers.common["authorization"] = await ParseToken(
//     getCookie("token", "")
//   );
//   return axios
//     .get(getUrl(endpoint), {
//       headers: { ...commonHeader, ...otherHeaders },
//     })
//     .catch(() => {});
// };
// export const getPY = async (endpoint, otherHeaders = {}) => {
//   axios.defaults.headers.common["authorization"] = await ParseToken(
//     getCookie("token", "")
//   );
//   return axios.get(getPYUrl(endpoint), {
//     headers: { ...commonHeader, ...otherHeaders },
//   });
// };

// export const postWithTokenPy = async (endpoint, data, otherHeaders = {}) => {
//   axios.defaults.headers.common["authorization"] = await ParseToken(
//     getCookie("token", "")
//   );
//   return axios.post(getPYUrl(endpoint), data, {
//     headers: { ...commonHeader, ...otherHeaders },
//   });
// };

// export const patchWithTokenPy = async (endpoint, data, otherHeaders = {}) => {
//   axios.defaults.headers.common["authorization"] = await ParseToken(
//     getCookie("token", "")
//   );
//   return axios.patch(getPYUrl(endpoint), data, {
//     headers: { ...commonHeader, ...otherHeaders },
//   });
// };

// export const postWithToken = async (endpoint, data) => {
//   axios.defaults.headers.common["authorization"] = await ParseToken(
//     getCookie("token", "")
//   );
//   return axios.post(getUrl(endpoint), data, {
//     headers: commonHeader,
//   });
// };

// export const patchWithToken = async (endpoint, data) => {
//   axios.defaults.headers.common["authorization"] = await ParseToken(
//     getCookie("token", "")
//   );
//   return axios.patch(getUrl(endpoint), data, {
//     headers: commonHeader,
//   });
// };

// export const putWithToken = async (endpoint, data) => {
//   axios.defaults.headers.common["authorization"] = await ParseToken(
//     getCookie("token", "")
//   );
//   return axios.put(getUrl(endpoint), data, {
//     headers: commonHeader,
//   });
// };

// export const deleteReq = async (endpoint, data) => {
//   axios.defaults.headers.common["authorization"] = await ParseToken(
//     getCookie("token", "")
//   );

//   return axios.delete(getUrl(endpoint), {
//     headers: {
//       ...commonHeader,
//     },
//     data: data,
//   });
// };

// export const deleteData = async (endpoint) => {
//   axios.defaults.headers.common["authorization"] = await ParseToken(
//     getCookie("token", "")
//   );

//   return axios.delete(getUrl(endpoint), {
//     headers: {
//       ...commonHeader,
//     },
//   });
// };
