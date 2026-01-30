import cookie from "js-cookie";

export const setCookie = (key, value, expires) => {
  if (process.browser) {
    cookie.set(key, value, {
      expires: expires || 1,
      path: "/",
    });
  } else {
  }
};

export const removeCookie = (key) => {
  if (process.browser) {
    cookie.remove(key, {
      expires: 1,
    });
  }
};

export const getCookie = (key, req) => {
  return process.browser ? getCookieFromBrowser(key) : "";
};

export const getCookiees = (key, req) => {
  return process.browser
    ? getCookieFromBrowser(key)
    : getCookieFromServer(key, req);
};

const getCookieFromBrowser = (key) => {
  return cookie.get(key);
};

const getCookieFromServer = (key, req) => {
  if (!req || !req.headers || !req.headers.cookie) {
    return null;
  }
  const rawCookie = req.headers.cookie
    .split(";")
    .find((c) => c.trim().startsWith(`${key}=`));
  if (!rawCookie) {
    return null;
  }
  return rawCookie.split("=")[1];
};

export const setLocalStorage = (key, value) => {
  localStorage.setItem(key, value);
};

export const getLocalStorage = (key, fallback = null) => {
  if (typeof window === "undefined") return fallback;

  try {
    const value = localStorage.getItem(key);

    if (!value || value === "undefined") return fallback;

    return value;
  } catch (err) {
    return fallback;
  }
};


export const setCookieConfig = (key, value) => {
  if (process.browser) {
    var in30Minutes = 1 / 48;

    cookie.set(key, value, {
      expires: in30Minutes,
      path: "/",
    });
  } else {
  }
};
