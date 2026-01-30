import { get, post } from "../lib/request";

export const getStoreType = () => {
  return get(`/storeType`);
};

export const getCities = (countryId) => {
  return get(`/cities?countryId=${countryId}`);
};

export const getCountries = () => {
  return get(`/country`);
};

export const getStoreFrontType = () => {
  return get(`/storeFrontType`);
};

export const getStoreCategory = (cityId) => {
  return get(`/storeCategory?cityId=${cityId}`);
};

export const postStore = (payload) => {
  return post(`/store`, payload);
};
