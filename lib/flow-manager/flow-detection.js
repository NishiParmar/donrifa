import { getLocalStorage } from "../session";
import {
  CAT_FLOW,
  PHARMA_CAT_TEXT,
  RETAIL_CAT_TEXT,
  SUPERMARKET_CAT_TEXT,
  RESTAURANT_CAT_TEXT,
  CANNABIS_CAT_TEXT,
  LIQUOR_CAT_TEXT,
  MEAT_CAT_TEXT,
} from "../config";

// return true/false if its a Cannbis flow.
export const isCannbisFlow = () => {
  return (
    typeof localStorage !== "undefined" &&
    getLocalStorage(CAT_FLOW) &&
    JSON.parse(getLocalStorage(CAT_FLOW)).categoryName === "Cannabis"
  );
};

// return true/false if its a pharmacy flow.
export const isPharmacy = () => {
  return (
    typeof localStorage !== "undefined" &&
    getLocalStorage(CAT_FLOW) &&
    JSON.parse(getLocalStorage(CAT_FLOW)).type === 6
  );
};

// return true/false if its a pharmacy flow.
export const isRetailMall = () => {
  return (
    typeof localStorage !== "undefined" &&
    getLocalStorage(CAT_FLOW) &&
    JSON.parse(getLocalStorage(CAT_FLOW)).type === 8
  );
};

// returns category name to check the current flow outside in the caller component.
export const isCurrentFlow = (flow) => {
  return (
    typeof localStorage !== "undefined" &&
    getLocalStorage(CAT_FLOW) &&
    JSON.parse(getLocalStorage(CAT_FLOW)).categoryName === flow
  );
};

// return true/false if its a supermarket flow.
export const isSuperMarket = () => {
  return (
    typeof localStorage !== "undefined" &&
    getLocalStorage(CAT_FLOW) &&
    JSON.parse(getLocalStorage(CAT_FLOW)).categoryName === "Supermarket"
    // JSON.parse(getLocalStorage(CAT_FLOW)).type === 2
  );
};

// return true/false if its a food flow.
export const isFoodFlow = () => {
  return (
    typeof localStorage !== "undefined" &&
    getLocalStorage(CAT_FLOW) &&
    JSON.parse(getLocalStorage(CAT_FLOW)).type === 1
  );
};

// return true/false if its a Liquor flow.
export const isLiquorFlow = () => {
  return (
    typeof localStorage !== "undefined" &&
    getLocalStorage(CAT_FLOW) &&
    JSON.parse(getLocalStorage(CAT_FLOW)).type === 11
  );
};

// return true/false if its a Meat flow.
export const isMeatFlow = () => {
  return (
    typeof localStorage !== "undefined" &&
    getLocalStorage(CAT_FLOW) &&
    JSON.parse(getLocalStorage(CAT_FLOW)).type === 10
  );
};

// return true/false if Hyperlocal.
export const isHyperLocal = () => {
  return (
    typeof localStorage !== "undefined" &&
    getLocalStorage(CAT_FLOW) &&
    JSON.parse(getLocalStorage(CAT_FLOW)).hyperlocal
  );
};

// return true/false if StoreListing
export const isStoreListing = () => {
  return typeof localStorage !== "undefined" &&
    getLocalStorage(CAT_FLOW) &&
    JSON.parse(getLocalStorage(CAT_FLOW)).storeListing == 1
    ? true
    : false;
};

// return true/false if Hyperlocal.
export const isEcommerce = () => {
  return (
    typeof localStorage !== "undefined" &&
    getLocalStorage(CAT_FLOW) &&
    JSON.parse(getLocalStorage(CAT_FLOW)).ecommerce
  );
};
