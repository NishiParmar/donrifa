import { getCookie } from "../session";

// the default user location data to send in api headers - node api
export const getGuestUserData = () => {
  return {
    latitude: getCookie("lat") ? getCookie("lat") || 13.0287034 : 13.0287034,
    longitude: getCookie("long") ? getCookie("long") || 77.5873958 : 77.5873958,
    city: getCookie("ucity") || "",
    country: getCookie("country") || "",
  };
};

// the default user location data to send in api headers - python api
export const getGuestUserDataForPyRequest = () => {
  return {
    latitude: getCookie("lat") ? getCookie("lat") || 13.0287034 : 13.0287034,
    longitude: getCookie("long") ? getCookie("long") || 77.5873958 : 77.5873958,
    city: getCookie("ucity") || "",
    country: getCookie("country") || "",
  };
};
