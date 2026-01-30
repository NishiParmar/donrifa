import { get } from "../lib/request";
import { getCookie } from "../lib/session";

const token = getCookie("token", "");

export const getCountries = async otherPayload => {
  const response = await get("/country");
  return response;
};
export const getDubaiCountries = async otherPayload => {
  const response = await get("/countries");
  return response;
};
export const getEmirateCity = async otherPayload => {
  const response = await get("/emirateCities");
  return response;
};

export const getEmirateZone = async otherPayload => {
  const response = await get(`/zone?emirateId=${otherPayload}`);
  return response;
};
export const getEmirateRegion = async otherPayload => {
  const response = await get(`/region?emirateId=${otherPayload.emirateId}`);
  return response;
};
export const getCities = async otherPayload => {
  let payload = {
    ...otherPayload
  };

  const response = await get(`/cities?countryId=${otherPayload.countryId}`);
  return response;
};
export const getCity = async otherPayload => {
  // let payload = {
  //   ...otherPayload
  // };

  const response = await get(`/city?countryId=${otherPayload}`);
  return response;
};
export const getCitiesHome = async otherPayload => {
  let payload = {
    ...otherPayload
  };

  const response = await get(`/cities?countryId=${otherPayload.countryId}`);
  return response;
};