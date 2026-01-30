import { RECENT_VIEWS } from "../../fixtures/path/path";

export const UrlToStringParser = (url) => {
  return url == RECENT_VIEWS
    ? "Recent views"
    : decodeURIComponent(url && url.replace(/%/g, ""));
};

export const StringToUrlParser = (string) => {
  return encodeURIComponent(string);
};
