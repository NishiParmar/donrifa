import redirect from "../redirect";
import { setCookie, getCookie, getCookiees, removeCookie } from "../session";
import { AUTH_PASS, ZONE, USER_CITY, IS_ORDER } from "../config";

export const getJwt = (ctx) => {
  return getCookiees(AUTH_PASS, ctx.req);
};

export const getJwtOrder = (ctx) => {
  return getCookiees(IS_ORDER, ctx.req);
};

export const getZone = (ctx) => {
  return getCookiees(USER_CITY, ctx.req);
};

export const isAuthenticated = (ctx) => !!getJwt(ctx);

export const isAuthenticatedOrder = (ctx) => !!getJwtOrder(ctx);

export const isZoneAuthenticated = (ctx) => !!getZone(ctx);

export const redirectIfNotAuthenticated = (ctx) => {
  if (!isAuthenticated(ctx)) {
    redirect("/", ctx);
    return true;
  }
  return false;
};

export const redirectIfNotAuthenticatedOrder = (ctx) => {
  if (!isAuthenticatedOrder(ctx)) {
    redirect("/", ctx);
    return true;
  }
  return false;
};

export const redirectIfZoneNotAuthenticated = (ctx) => {
  if (!isZoneAuthenticated(ctx)) {
    redirect("/", ctx);
    return true;
  }
  return false;
};

export const redirectIfZoneAuthenticated = (ctx) => {
  if (isZoneAuthenticated(ctx)) {
    const city = getCookiees("ucity", ctx.req);
    const lat = getCookiees("lat", ctx.req);
    const long = getCookiees("long", ctx.req);

    let flowCheck = ctx.req.headers;


    flowCheck["flow-type"] == 7
      ? window.location.reload()
      : redirect(`/service/${city}?lat=${lat}&long=${long}`, ctx);

    // redirect("/Home", ctx);
    return true;
  }
  return false;
};

export const redirectCannabis = (ctx) => {
  if (isZoneAuthenticated(ctx)) {
    redirect(`/store-cannabis`, ctx);
    return true;
  }
  return false;
};

export const redirectGrocer = (ctx) => {
  if (isZoneAuthenticated(ctx)) {
    redirect(`/stores/Supermarket`, ctx);
    return true;
  }
  return false;
};

export const redirectFood = (ctx) => {
  if (isZoneAuthenticated(ctx)) {
    const city = getCookiees("ucity", ctx.req);

    redirect(`/food/${city}/Restaurants`, ctx);
    return true;
  }
  return false;
};

export const redirectHyperLocal = (ctx) => {
  if (isZoneAuthenticated(ctx)) {
    redirect(`/Home`, ctx);
    return true;
  }
  return false;
};

export const redirectMeat = (ctx) => {
  if (isZoneAuthenticated(ctx)) {
    redirect(`/`, ctx);
    return true;
  }
  return false;
};

export const redirectIfPdpApiFail = (ctx) => {
  redirect("/Home", ctx);
};
