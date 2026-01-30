import Router from "next/router";

import {
  CAT_URL,
  PROD_LIST_PAGE,
  BRAND_URL,
  SEARCH_URL,
} from "../../fixtures/path/path";
import { isSuperMarket } from "../flow-manager/flow-detection";

const NoRoutableData = [CAT_URL, BRAND_URL];

const isRoutable = (slug) => {
  return NoRoutableData.findIndex((item) => item === slug) < 0;
};

export const handleBreadCrumbs = (data, key) => {
  let clickedItem = data[key];
  let destinationUrl = getMyURL(data, key);

  if (isRoutable(clickedItem)) {
    Router.push(destinationUrl);
  } else {
  }
};

export const getMyURL = (data, key) => {
  let destinationUrl = "";
  let slash = "/";

  if (data[0] == CAT_URL) {
    destinationUrl =
      destinationUrl +
      PROD_LIST_PAGE +
      slash +
      data.slice(0, key + 1).join("/");
    return destinationUrl;
  }

  // if (data[0] == SEARCH_URL) {
  //   destinationUrl =
  //     destinationUrl +
  //     PROD_LIST_PAGE +
  //     slash +
  //     CAT_URL +
  //     slash +
  //     data.slice(1, key + 1).join("/");
  //   return destinationUrl;
  // }

  if (data[0] == BRAND_URL) {
    destinationUrl =
      destinationUrl +
      PROD_LIST_PAGE +
      slash +
      CAT_URL +
      slash +
      data.slice(1, key + 1).join("/");
    return destinationUrl;
  }

  switch (data) {
    case "categories":
      destinationUrl = `/product-list/${data}`;
      break;
  }

  return destinationUrl;
};
