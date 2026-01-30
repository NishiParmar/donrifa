import platform from "platform";
import { API_NY_URL, CurrencySymbol, CurrencyCode } from "../lib/config";
import { formatDate } from "../lib/date-operation/date-operation";
import { ParseToken } from "../lib/parsers/token-parser";
import { getCookieJS } from "../lib/custom-session";
import { getCurrentLanguage } from "../lib/language/getCurrentLanguage";

export const initGuestData = async (ctx) => {
  const services = await import('../lib/platform/user-platform-data');
  let guestSignInData;
  let token = getCookieJS("token", ctx);
  let language = getCurrentLanguage();
  if (!token || token == "undefined") {
    let myIp = await services.getMyIP();

    let data = {
      deviceId: "web_app_id" + Date.now(),
      ipAddress: myIp,
      appVersion: myIp,
      deviceMake: platform.name,
      deviceModel: platform.version,
      deviceOsVersion: platform.os.family + "-" + platform.os.version,
      deviceType: 3,
      deviceTime: formatDate(new Date(), "YYYY-MM-DD HH:MM:SS"),
    };

    const guestSignIn = await fetch(API_NY_URL + "/guest/signIn", {
      method: "post",
      headers: {
        "Content-Type": "application/json",
        language: language,
        currencysymbol: CurrencySymbol,
        currencycode: CurrencyCode,
        platform: "3",
      },
      body: JSON.stringify(data),
    });
    guestSignInData = await guestSignIn.json();
    return guestSignInData;
  }
  return guestSignInData || !token
    ? guestSignInData
    : { data: { token: { accessToken: ParseToken(token) } } };
};
