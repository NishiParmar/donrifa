export const getCountryFromGoogle = (results) => {
  let currentCountry = "";
  let mainLocIndex = -1;

  // to find out main locality - country
  results &&
    results.map((location, index) => {
      // check if the city is not selected from google result
      if (currentCountry.length < 1) {
        // check if the country is available in google result, (in case city not detected)
        mainLocIndex = location.types.findIndex(
          (typeOfLocation) => typeOfLocation === "country"
        );
        if (mainLocIndex > -1) {
          currentCountry = location.long_name.split(",")[0];
        }
      }
    });

  return currentCountry;
};
export const getStateFromGoogle = (results) => {
  let currentArea = "";
  let mainLocIndex = -1;

  // to find out main locality - country
  results &&
    results.map((location, index) => {
      // check if the city is not selected from google result
      if (currentArea.length < 1) {
        // check if the country is available in google result, (in case city not detected)
        mainLocIndex = location.types.findIndex(
          (typeOfLocation) => typeOfLocation === "administrative_area_level_1"
        );
        if (mainLocIndex > -1) {
          currentArea = location.long_name.split(",")[0];
        }
      }
    });

  return currentArea;
};
export const getCityFromGoogle = (results) => {
  let currentCity = "";
  let mainLocIndex = -1;

  // to find out main locality - country
  results &&
    results.map((location, index) => {
      // check if the city is not selected from google result

      if (currentCity.length < 1) {
        // check if the country is available in google result, (in case city not detected)
        mainLocIndex = location.types.findIndex(
          (typeOfLocation) => typeOfLocation === "locality" || typeOfLocation === "postal_town"
        );
        if (mainLocIndex > -1) {
          currentCity = location.long_name.split(",")[0];
        }
      }
    });
  return currentCity;
};
export const getPinCodeFromGoogle = (results) => {
  let currentCity = "";
  let mainLocIndex = -1;

  // to find out main locality - country
  results &&
    results.map((location, index) => {
   
      // check if the city is not selected from google result
      if (currentCity.length < 1) {
        // check if the country is available in google result, (in case city not detected)
        mainLocIndex = location.types.findIndex(
          (typeOfLocation) => typeOfLocation === "postal_code"
        );
        if (mainLocIndex > -1) {
          currentCity = location.long_name.split(",")[0];
        }
      }
    });
  return currentCity;
};
export const getAreaFromGoogle = (results) => {
  let currentArea = "";
  let mainLocIndex = -1;

  // to find out main locality - country
  results &&
    results.map((location, index) => {
      // check if the city is not selected from google result
      if (currentArea.length < 1) {
        // check if the country is available in google result, (in case city not detected)
        mainLocIndex = location.types.findIndex(
          (typeOfLocation) => typeOfLocation === "sublocality_level_1"
        );
        if (mainLocIndex > -1) {
          currentArea = location.long_name.split(",")[0];
        }
      }
    });

  return currentArea;
};

export const getAddressFromGoogle = (results) => {
  let currentAddress = "";
  let mainLocIndex = -1;

  // to find out main locality - country
  results &&
    results.map((location, index) => {
      // check if the city is not selected from google result
      if (currentAddress.length < 1) {
        // check if the country is available in google result, (in case city not detected)
        mainLocIndex = location.types.findIndex(
          (typeOfLocation) => (typeOfLocation === "sublocality_level_1" || typeOfLocation === "sublocality")
        );
        if (mainLocIndex > -1) {
          currentAddress = location.formatted_address;
        }
      }
    });

  return currentAddress;
};

export const getAddressLineFromGoogle = (results) => {
  let addressLine = "";
  let mainLocIndex = -1;

  // to find out only address line, except city and country
  results &&
    results.map((location, index) => {
      // check if the city is not selected from google result
      if (addressLine.length < 1) {
        // check if the country is available in google result, (in case city not detected)
        mainLocIndex = location.types.findIndex(
          (typeOfLocation) => typeOfLocation === "locality"
        );
        if (mainLocIndex > -1) {
          addressLine = results.map((location, index) =>
            index < mainLocIndex ? location.long_name + "," : ""
          );
        }
      }
    });

  return addressLine;
};

export const getZipCodeFromGoogle = (results) => {
  let zipCode = "";
  let mainLocIndex = -1;

  // to find out main locality - country
  results &&
    results.map((location, index) => {
      // check if the city is not selected from google result
      if (zipCode.length < 1) {
        // check if the country is available in google result, (in case city not detected)
        mainLocIndex = location.types.includes("postal_code");
        if (mainLocIndex) {
          zipCode = location.long_name;
        }
      }
    });

  return zipCode;
};
