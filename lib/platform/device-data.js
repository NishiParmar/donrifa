import { MOBILE_SIZE } from "../config";

export const getDeviceId = () => {
  return window && window.deviceID ? window.deviceID.toString() : "web_app_id" + Date.now(); // check _document.js file, finger print CDN.
};

export const isMobile = (size) => {
  let mobileSize = size || MOBILE_SIZE;
  return window ? (window.innerWidth <= mobileSize ? true : false) : false; // returns true if its mobile device.
};

export const isMobileServerSide = (ctx) => {
  let isMobileViewServer = (
    ctx.ctx.req ? ctx.ctx.req.headers["user-agent"] : navigator.userAgent
  ).match(/Android|BlackBerry|iPhone|iPad|iPod|Opera Mini|IEMobile|WPDesktop/i);

  return isMobileViewServer;
};
