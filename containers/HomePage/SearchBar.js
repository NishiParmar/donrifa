// Main React Componets
import React from "react";
import _JSXStyle from "styled-jsx/style";
import Router from "next/router";
import { connect } from "react-redux";

// Wrapper Components
import Wrapper from "../../hoc/wrapper";

// Img && Color
import {
  Location_icon,
  CROSS_ICON,
  SET_LOCATION,
  ZONE,
} from "../../lib/config";
import PlacesAutocomplete from "react-places-autocomplete";

// Imported Componets
import LocationSearchInput from "../location/location-search-box";
import { setCookie } from "../../lib/session";
import { getCookie } from "../../lib/session";
import { getZones } from "../../services/address";

// Action Dispatch
import { getCurrentLocation } from "../../redux/actions/location/location";
import {
  getAddressFromGoogle,
  getCityFromGoogleLocation,
} from "../../lib/location/location";
import { SHOW_SNACKBAR } from "../../redux/actions/actionTypes";

class SearchBar extends React.Component {
  state = {
    address: "",
    presentLocation: "",
    status: false,
    userAddress: "",
  };

  // User Address OnChange Module
  updateUserAddress = (data) => {
    this.setState(
      {
        userAddress: data,
      },
      () => {
        getZones(data.lat, data.lng)
          .then((response) => {
            setCookie("lat", data.lat);
            setCookie("long", data.lng);
            setCookie("ucity", data.city);
            setCookie("area", data.area);
            setCookie(ZONE, true);
            window.location.href = "/Home";
          })
          .catch((err) => {
            this.throwError(err.response);
          });
      }
    );
  };

  // Throw Error Module
  throwError = (errData) => {
    switch (errData ? errData.status : "DEFAULT") {
      case 404:
        this.props.dispatch({
          type:SHOW_SNACKBAR,
          data:{
            message: "Sorry! We don't serve at your location currently.",
            variant: "error",
            timeout: 3000,
            horizontal: "left",
            vertical: "bottom",
            open:true,
          }
        });
        break;
      case 400:
        this.props.dispatch({
          type:SHOW_SNACKBAR,
          data:{
            message: errData.data.message,
            variant: "error",
            timeout: 3000,
            timeout: 3000,
            horizontal: "left",
            vertical: "bottom",
            open:true,
          }
        });
        break;
      default:
    }
  };

  // Manually User Search Location
  handleLocation = () => {
    if (navigator.geolocation) {
      let optionsPosition = {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      };

      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;

          let geocoder = new google.maps.Geocoder();
          let latlng = new google.maps.LatLng(latitude, longitude);

          geocoder.geocode({ latLng: latlng }, (results, status) => {
            let x = {
              address: getAddressFromGoogle(results),
              cityname: getCityFromGoogleLocation(results),
              latitude: latitude,
              longitude: longitude,
            };

            getZones(x.latitude, x.longitude)
              .then((response) => {
                setCookie("lat", x.latitude);
                setCookie("long", x.longitude);
                setCookie("ucity", x.cityname);
                // setCookie("area",x.title)
                window.location.href = "/Home";
              })
              .catch((err) => {
                this.throwError(err.response);
              });
          });
        },
        (err) => {
        },
        optionsPosition
      );
    }
  };

  render() {
    return (
      <Wrapper>
        <div className="position-relative Home_Search">
          <LocationSearchInput
            updateLocation={this.updateUserAddress}
            handleChange={this.updateUserAddress}
          ></LocationSearchInput>
          <img
            src={SET_LOCATION}
            className="location-img"
            alt="location"
            onClick={this.handleLocation}
          />
        </div>

        <style jsx>{`
          .location-img {
            position: absolute;
            right: 15px;
            height: 20px;
            width: 20px;
            padding: 0;
            z-index: 1;
            top: 50%;
            transform: translateY(-50%);
            cursor: pointer;
          }

          :global(.Home_Search > div input) {
            padding-left: 10px !important;
            padding-right: 45px !important;
          }

          .noData {
            top: 38px;
            width: 100%;
            background: #fa4a5b;
            border-top-width: 0;
            box-shadow: 0 1px 7px 0 #d4d5d9;
            padding: 10px;
            color: #fff;
            // font-weight: 500;
            font-size: 13px;
            position: absolute;
          }
        `}</style>
      </Wrapper>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    selectedLang: state.selectedLang,
    locale: state.locale,
    menuCategories: state.menuCategories,
    state: state,
    cartProducts: state.cartProducts,
    currentLocation: state.currentLocation,
  };
};

export default connect(mapStateToProps)(SearchBar);
