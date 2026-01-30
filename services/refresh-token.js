import { postToken } from "../lib/request";
import { getCookie } from "../lib/session";
import { REFRESH_TOKEN } from "../lib/config";
import { getMyIP } from "../lib/platform/user-platform-data";
import { formatDate } from "../lib/date-operation/date-operation";
import { getDeviceId } from "../lib/platform/device-data";
import platform from "platform";

export const RefreshToken = () => {
  let userPayload = {
    refToken: getCookie(REFRESH_TOKEN),
    accessToken: getCookie("token"),
  };

  return postToken("/generateToken", userPayload);
};

export const NewAccessToken = async () => {
  let myIp = await getMyIP();

  let userPayload = {
    deviceId: "web_app_id" + Date.now(),
    ipAddress: myIp,
    appVersion: myIp,
    deviceMake: platform.name,
    deviceModel: platform.version,
    deviceOsVersion: platform.os.family + "-" + platform.os.version,
    deviceType: 3,
    deviceTime: formatDate(new Date(), "YYYY-MM-DD HH:MM:SS"),
  };

  return postToken("/guest/signIn", userPayload);
};
