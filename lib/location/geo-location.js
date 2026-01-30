import { AUS_FLAG, INDIA_FLAG, PUERTO_FLAG } from "../config";
import { getAddressFromGoogle } from "./location";


export const getLocation = () => {
    return new Promise((resolve, reject) => {
        if (navigator.geolocation) {

            let optionsPosition = {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 0
            }


            navigator.geolocation.getCurrentPosition((position) => {
                const { latitude, longitude } = position.coords;

                let geocoder = new google.maps.Geocoder();
                let latlng = new google.maps.LatLng(latitude, longitude);


                geocoder.geocode({ 'latLng': latlng }, (results, status) => {
                    let x = {
                        address: getAddressFromGoogle(results),
                        latitude: latitude,
                        longitude: longitude
                    }
                    return resolve(x);
                });

            }, () => {

            }, optionsPosition);
        } else {
            return reject(0);
        }
    })
}

// export const flagList = [
//     {
//         flagImage: PUERTO_FLAG,
//         countryName: "Puerto Rico",
//         countryCode: "PR",
//         currencyShortCode: "USD",
//         _id: "634fb20fc536ea86850a81d4",
//     },
//     {
//         countryName: "India",
//         countryCode: "IN",
//         currencyShortCode: "INR",
//         _id: "633a6c3dd17f0000ea00102e",
//         flagImage: INDIA_FLAG,
//     },
//     {
//         countryName: "Australia",
//         flagImage: AUS_FLAG,
//         countryCode: "AU",
//         currencyShortCode: "AUD",
//         _id: "633a705cd17f0000ea00102f",
//     },
//     {
//         countryName: "Dominican Republic",
//         countryCode: "DO",
//         currencyShortCode: "DOP",
//         _id: "66be622224be73d9490adb64",
//         flagImage: PUERTO_FLAG
//     },
// ];