import { ParseToken } from "../lib/parsers/token-parser";
import { API_NY_URL, DEFAULT_COUNTRY_CODE } from "../lib/config";
import { getCookie } from "../lib/session";
import { getCurrentLanguage } from "../lib/language/getCurrentLanguage";
let language = getCurrentLanguage();
export const checkZipcode = (pickup_postcode, delivery_postcode) => {
  let data = {
    method: "GET",
    headers: {
      authorization: ParseToken(getCookie("token")),
      "Content-Type": "application/json",
      language: language,
      platform: 3,
    },
  };

  let status = null;

  return new Promise((resolve, reject) => {
    fetch(
      `${API_NY_URL}/estimate/delivery?pickupCountryCode=${DEFAULT_COUNTRY_CODE}&pickupPostcode=${pickup_postcode}&deliveryCountryCode=${DEFAULT_COUNTRY_CODE}&deliveryPostcode=${delivery_postcode}&weight=1&cod=true`,
      // `${API_NY_URL}/shiprocket/courierAvailability?pickup_postcode=${pickup_postcode}&delivery_postcode=${delivery_postcode}&weight=1&cod=true`,
      data
    )
      .then((res) => {
        status = res.status;
        return res.json();
      })
      .then((responseObj) => {
        return resolve({ status, data: responseObj });
      })
      .catch((err) => {
        return reject(err);
      });
  });
};
