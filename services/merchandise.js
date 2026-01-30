import { STORE_CATEGORY_ID } from "../lib/config";
import { getPY } from "../lib/request";
import { get } from "../lib/request"
export const AllMerchandiase = (skip, limit, type) => {
  return getPY(
    `/donrifa/home/page?storeCategoryId=${STORE_CATEGORY_ID}&skip=${skip}&limit=${limit}&searchType=${1}&categoryFilter=${type}`
  );
};

export const AllMerchandiaseForMobile = (skip, limit, type) => {
  return getPY(
    `/donrifa/home/page?storeCategoryId=${STORE_CATEGORY_ID}&skip=${skip}&limit=${limit}&categoryFilter=${type}`
  );
};

// http://192.168.100.107:8080/python/donrifa/home/page?categoryFilter=Merchandise&limit=100

export const GetMyEntries = (limit = 20, skip = 0, listType = 1) => {
  return get(`/myEntriesV2?limit=${limit}&skip=${skip}&type=${listType}`);
};