import { SETUP_DIST_COMPANY_INFO, SETUP_DIST_CONTACT_INFO, SETUP_DIST_COUNTRY_INFO } from "../actionTypes";

export const setupDistContactDataAction = data => {
  return {
    type: SETUP_DIST_CONTACT_INFO,
    data: data
  };
};

export const setupDistCompanyDataAction = data => {
  return {
    type: SETUP_DIST_COMPANY_INFO,
    data: data
  };
};

export const setupDistCountryDataAction = data => {
  return {
    type: SETUP_DIST_COUNTRY_INFO,
    data: data
  };
};
