import { setCookie } from "../lib/session";
export const getLocation = () => {
  return new Promise((resolve, reject) => {
    if (navigator.geolocation) {
      let optionsPosition = {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0
      };

      navigator.geolocation.getCurrentPosition(
        position => {
          const { latitude, longitude } = position.coords;

          let geocoder = new google.maps.Geocoder();
          let latlng = new google.maps.LatLng(latitude, longitude);

          geocoder.geocode({ latLng: latlng }, (results, status) => {
            let x = {
              // address: getAddressFromGoogle(results),
              latitude: latitude,
              longitude: longitude
            };
            // setCookie("location", getAddressFromGoogle(results));
            setCookie("lat", latitude);
            setCookie("lon", longitude);
            return resolve(x);
          });
        },
        () => {
          EventEmitter.dispatch("geolocationblock");
        },
        optionsPosition
      );
    } else {
      return reject(0);
    }
  });
};
