import { STORE_CATEGORY_ID } from "../lib/config";
import { get, patch, post } from "../lib/request";

export const getVehicleType = (payload) => {
  return get(
    `/driver/vehicleType?cityId=${payload.cityId}&serviceType=${payload.serviceType}`
  );
};

export const getYears = () => {
  return get(`/driver/years`);
};

export const getMakeTypes = (year) => {
  return get(`/driver/make?year=${year}`);
};

export const getModelTypes = (payload) => {
  return get(`/driver/model?year=${payload.year}&makeId=${payload.makeId}`);
};

// Validating Store Email/Phone Number API Call
export const validateEmailOrPhoneDriver = async (payload) => {
  const response = await post(`/driver/emailPhoneValidate`, payload);
  return response;
};

export const postDriver = (payload) => {
  return post(`/driver/signUpNew`, payload);
};
export const OrderRetun = (payload) => {
  return patch(`/order/return/request`, payload);
};
export const returnParaMeter = () => {
  return get(
    `/return/parameter?pageIndex=0&limit=10&storeCategoryId=${STORE_CATEGORY_ID}`
  );
};
