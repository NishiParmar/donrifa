import { get } from "../lib/request";
import { STORE_CATEGORY_ID } from "../lib/config";

export const getCity = () => {
  return get(`/cities?storeCategoryId=${STORE_CATEGORY_ID}`);
};

export const getFooterData = () => {
  return get("/homepageSeo?storeId=0", );
};