import React from "react";
import _JSXStyle from "styled-jsx/style";
import { connect } from "react-redux";

// Scss
// import "../../public/scss/common.scss";
// import "../../public/scss/signupmodel.scss";

// ReUse Components
import Context from "../../context/context";

// Containers
import Wrapper from "../../hoc/wrapper";
import InputBox from "../../components/input-box/input-box";
import CircularProgressButton from "../../components/loader/progress-loader";

// Material-UI Components
import { withStyles } from "@material-ui/core/styles";
import green from "@material-ui/core/colors/green";

// Google Map Components
// import GoogleMapReact from "google-map-react";
import { GoogleApiWrapper, Marker, Map } from "google-maps-react";
import { geolocated } from "react-geolocated";

// Images
import {
  RIGHTARROW,
  THEME_COLOR,
  GEOLOCATION_TEST_KEY,
  LEFT_ARROW,
  Location_icon,
} from "../../lib/config";

import {
  DEFAULT_OFFICE_TYPE,
  DEFAULT_HOME_TYPE,
  DEFAULT_OTHER_TYPE,
} from "../../fixtures/address/labels";

// import React Node-Module for Mobile-Number Components
import IntlTelInput from "react-intl-tel-input";

// Services Components
import {
  NAME,
  PINCODE,
  LOCALITY,
  STATE,
  CITY,
  HOME,
  WORK,
  FLAT_NO,
} from "../../lib/input-control-data/input-definitions";
import LocationSearchInput from "../../containers/location/location-search-box";
import { postAddress, patchAddress } from "../../services/address";
import {
  NumberValidator,
  PureTextValidator,
  validatePhoneNumber,
  TextWithNumberValidator,
} from "../../lib/validation/validation";
import { getCookie } from "../../lib/session";
import CustomSnackbar from "../../components/snackbar/snackbar";
import LocationDrawer from "../../components/locationdrawer/locationdrawer";
import { SHOW_SNACKBAR } from "../../../redux/actions/actionTypes";

const OTHER_LABEL = "Other";
const HOME_LABEL = "Home";
const WORK_LABEL = "Office";

const styles = () => ({
  root: {
    display: "flex",
    "&$checked": {
      color: green[500],
    },
  },
  formControl: {
    margin: 0,
  },
  group: {
    margin: 0,
  },
});

let tempsignUpPayload = {};

const MAP_ZOOM = 15;

const AnyReactComponent = () => {
  return <p>hdasd</p>;
};

class CheckoutAddress extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      value: "",
      signUpPayload: {},
      GoogleSuggestion: false,
      selectedOption: null,
      isAddressFormValid: false,
      errStatus: false,
      isAddressSelected:
        this.props.selectedAddress && this.props.selectedAddress.addLine1
          ? true
          : false,
      defaultProps: {
        center: {
          lat: getCookie("lat") ? getCookie("lat") : 59.95,
          lng: getCookie("long") ? getCookie("long") : 30.33,
        },
        zoom: MAP_ZOOM,
      },
      currentLat: getCookie("lat") ? getCookie("lat") : 59.95,
      currentLong: getCookie("long") ? getCookie("long") : 30.33,
      position: null,
      city: "",
      selectedAddressToShow: "",
      electedLocation: "", // this will store object of selected location
      markers: [
        {
          name: "Current position",
          position: {
            lat: 59.95,
            lng: 30.33,
          },
        },
      ],
      lat: "",
      lng: "",
      currentPlaceToShow: "'",
      locationSelected: "", // this will store the {String} address of selected location
    };
    this.radioChange = this.radioChange.bind(this);
  }

  static defaultProps = {
    center: {
      lat: 59.95,
      lng: 30.33,
    },
    zoom: MAP_ZOOM,
  };

  onMarkerDragEnd = (coord, index) => {
    const { latLng } = coord;
    let lat = latLng.lat();
    let lng = latLng.lng();
    this.getAddressHelper(lat, lng);
    this.setState((prevState) => {
      const markers = [...this.state.markers];
      markers[index] = { ...markers[index], position: { lat, lng } };
      return { markers };
    });
  };

  renderAutoComplete = () => {
    const { google, map } = this.props;
    if (!google || !map) return;
    const autocomplete = new google.maps.places.Autocomplete(this.inputRef);
    autocomplete.bindTo("bounds", map);
    autocomplete.addListener("place_changed", () => {
      const place = autocomplete.getPlace();
      if (!place.geometry) return;
      if (place.geometry.viewport) map.fitBounds(place.geometry.viewport);
      else {
        map.setCenter({
          lat: this.state.currentLat,
          lng: this.state.currentLong,
        });
        map.setZoom(9);
      }
      this.setState({ position: place.geometry.location }, () => {
        this.getAddressHelper(this.state.currentLat, this.state.currentLong);
      });
    });
  };

  // function generates {lat, lng, address, and city name which is saved in cookies}
  getAddressHelper = (lat, lng) => {
    let google = window.google;
    let geocoder = new google.maps.Geocoder();
    let latlng = new google.maps.LatLng(lat, lng);
    geocoder.geocode({ latLng: latlng }, (results, status) => {
      let resLength = results && results[0].address_components.length;
      if (status === google.maps.GeocoderStatus.OK) {
        if (resLength <= 5) {
          this.setState({
            lat,
            lng,
            locationSelected: results[0].formatted_address,
            city: results[0].address_components[resLength - 3].long_name,
          });
        } else {
          let makedata = {
            address: results[0].formatted_address,
            area: results[0].address_components[2].long_name,
            city: results[0].address_components[resLength - 5].long_name,
            country: results[0].address_components[resLength - 2].long_name,
            lat: lat,
            lng: lng,
            zipCode: results[0].address_components[resLength - 1].long_name,
          };
        
          this.inputRef.onValueChanger(results[0].formatted_address);

          this.updateUserAddress(makedata);
        }
      }
    });
  };

  onSubmit(e) {
    e.preventDefault();
  }

  componentDidUpdate = (newProps, state) => {
    if (newProps.type != state.type) {
      newProps.type
        ? this.setState({
            signUpPayload: { ...this.props.signUpPayload },
            type: newProps.type,
            selectedAddress: newProps.selectedAddress,
          })
        : this.setState({
            signUpPayload: {},
            type: newProps.type,
            selectedAddress: {},
          });

      if (newProps.type == 1) {
        let latGet1 =
          this.props.type == 1 ? this.props.selectedAddress.latitude : 59.95;
        let longGet1 =
          this.props.type == 1 ? this.props.selectedAddress.longitude : 30.33;
        // this.getAddressHelper( latGet1, longGet1);
      }
    }
    this.props.onRef ? this.props.onRef(this) : "";
  };

  componentDidMount() {
    const { currentLocation, selectedAddress } = this.props;
    const { defaultProps } = this.state;

    tempsignUpPayload = {};

    if (this.props.type == 1) {
      this.setState({
        signUpPayload: {},
        selectedAddressInState: selectedAddress,
      });
    } else {
      this.setState({
        signUpPayload: {},
        selectedAddress: {},
        defaultProps: {
          ...this.state.defaultProps,
          center: {
            lat: currentLocation
              ? currentLocation.latitude
              : defaultProps.center.lat,
            lng: currentLocation
              ? currentLocation.longitude
              : defaultProps.center.lng,
          },
          zoom: MAP_ZOOM,
        },
      });
    }

    setTimeout(() => {
      if (selectedAddress && selectedAddress.taggedAs && this.props.type == 1) {
        let radioCheck = "";

        if (selectedAddress.tagged === DEFAULT_HOME_TYPE) {
          radioCheck = document.getElementById("Home");
        } else if (selectedAddress.tagged === DEFAULT_OFFICE_TYPE) {
          radioCheck = document.getElementById("Work");
        } else {
          radioCheck = document.getElementById("Other");
          let otherTextBox = document.getElementById("otherLabel");
          otherTextBox.style.display = "block";
          otherTextBox.value = selectedAddress.taggedAs;
        }

        radioCheck ? (radioCheck.checked = true) : "";
      }
      return {
        selectedOption: selectedAddress && selectedAddress.taggedAs,
      };
    }, 200);

    this.attachPhoneEvent(); // Phone Key Validation

    // this.getAddressHelper( latGet, longGet);
    // this.renderAutoComplete();
  }

  // Phone Key Validation
  attachPhoneEvent = () => {
    validatePhoneNumber("regPhoneInput");
    validatePhoneNumber("AlterregPhoneInput");
  };

  // Function for the Phone Number Flag
  handleflag = (num, country) => {
    this.setState({
      useriso: country && country.iso2,
    });
  };

  // Function for the Phone Number Value
  handlephone =
    (mobile, countryCode) => (status, valuenumber, number, phonenumber) => {
      this.setState(
        {
          UserNumber: valuenumber,
          cCode: number.dialCode,
          isPhoneValid: status,
        },
        () => {
          tempsignUpPayload[[mobile]] = this.state.UserNumber || " ";
          tempsignUpPayload[[countryCode]] = "+" + this.state.cCode;
          tempsignUpPayload["mobileNumberSortCode"] = this.state.useriso;

          this.checkIfAddressFormValid();
          this.setState({
            signUpPayload: tempsignUpPayload,
          });
        }
      );
    };

  // Function for input type
  handleChange = (name) => (event) => {
    let inputControl = event.target;
    tempsignUpPayload[[name]] =
      event.target.value && event.target.value.length > 0
        ? event.target.value
        : " ";

    this.props.UserAddress && this.props.UserAddress.length >= 1
      ? (tempsignUpPayload["default"] = false)
      : (tempsignUpPayload["default"] = true);

    this.checkIfAddressFormValid();
    this.setState({
      signUpPayload: tempsignUpPayload,
      [inputControl.name]: true,
    });
  };

  // Managing address type selection change
  radioChange(event) {
    // the input box in which users will enter "other" address
    let otherTextBox = document.getElementById("otherLabel");

    // send tagged as label, if user has selected other, then send the text which user has entered in input box
    tempsignUpPayload["taggedAs"] = event.target.value;

    // get the selected address id, if any
    // tempsignUpPayload["addressId"] = this.props.selectedAddress && this.props.selectedAddress._id;

    // based on the address type selection, manage the flow and api payload
    switch (event.target.value) {
      case OTHER_LABEL:
        otherTextBox.style.display = "block";
        tempsignUpPayload["tagged"] = DEFAULT_OTHER_TYPE;
        break;
      case WORK_LABEL:
        otherTextBox.style.display = "none";
        tempsignUpPayload["tagged"] = DEFAULT_OFFICE_TYPE;
        break;
      case HOME_LABEL:
        otherTextBox.style.display = "none";
        tempsignUpPayload["tagged"] = DEFAULT_HOME_TYPE;
        break;
    }

    this.setState({
      signUpPayload: tempsignUpPayload,
    });
  }

  setMarkerOnMap = (lat, long) => {
    const { map, maps, currentLat, currentLong, marker } = this.state;
    if (maps) {
      const newPos = new maps.LatLng(lat, long);
      if (newPos) {
        map.panTo(newPos);
        if (marker) {
          marker.setMap(null);
        }
        let newMarker = new maps.Marker({
          position: newPos,
          map,
        });
        this.setState({ marker: newMarker });
      }
    }
  };

  // User Address Module
  updateUserAddress = (AddressData) => {
    if (AddressData) {
      fetch(
        ` https://maps.googleapis.com/maps/api/geocode/json?latlng=${
          AddressData.lat
        },${AddressData.lng}&key=${GEOLOCATION_TEST_KEY || getCookie("Key")}`
      )
        .then((res) => res.json())
        .then((data) => {
          this.setState(
            {
              UserCityName:
                data &&
                data.results &&
                data.results[0] &&
                data.results[0].address_components &&
                data.results[0].address_components[3] &&
                data.results[0].address_components[3].long_name
                  ? data.results[0].address_components[3].long_name
                  : "Bangalore",
              UserCityName1:
                data &&
                data.results &&
                data.results[0] &&
                data.results[0].address_components &&
                data.results[0].address_components[4] &&
                data.results[0].address_components[4].long_name
                  ? data.results[0].address_components[4].long_name
                  : "Bangalore",
            },
            () => {
              let headOfficeAddress = {
                headOfficeLat: AddressData.lat,
                headOfficeLongi: AddressData.lng,
                headOfficeAddress: AddressData.address || "Bangalore",
                headOfficeCountry: AddressData.country,
                headOfficeCity: AddressData.city,
                headOfficeArea: AddressData.area,
                headOfficePinCode: AddressData.zipCode,
              };

              this.setState(
                {
                  city: headOfficeAddress.headOfficeCity,
                  state: headOfficeAddress.headOfficeCity,
                  locality: headOfficeAddress.headOfficeArea,
                  currentLat: headOfficeAddress.headOfficeLat,
                  currentLong: headOfficeAddress.headOfficeLongi,
                  PinCode: headOfficeAddress.headOfficePinCode,
                },
                () => {
                  tempsignUpPayload["addLine1"] = AddressData.address;
                  tempsignUpPayload["country"] = AddressData.country;
                  tempsignUpPayload["latitude"] = AddressData.lat;
                  tempsignUpPayload["longitude"] = AddressData.lng;
                  tempsignUpPayload["city"] =
                    this.state.UserCityName == "Bangalore Urban"
                      ? "Bangalore"
                      : this.state.UserCityName1;
                  tempsignUpPayload["state"] = this.state.state;
                  tempsignUpPayload["locality"] = this.state.locality;
                  tempsignUpPayload["pincode"] = this.state.PinCode || "560024";

                  let defaultProps = {
                    center: {
                      lat: headOfficeAddress.latitude,
                      lng: headOfficeAddress.longitude,
                    },
                    zoom: MAP_ZOOM,
                  };

                  this.setState(
                    {
                      signUpPayload: tempsignUpPayload,
                      isAddressSelected: true,
                      currentCenter: defaultProps.center,
                    },
                    () => {
                      this.checkIfAddressFormValid();
                      try {
                        const { map, maps, currentLat, currentLong, marker } =
                          this.state;
                        const newPos = new maps.LatLng(currentLat, currentLong);
                        if (newPos) {
                          map.panTo(newPos);
                          if (marker) {
                            marker.setMap(null);
                          }
                          let newMarker = new maps.Marker({
                            position: newPos,
                            map,
                          });
                          this.setState({ marker: newMarker });
                        }
                      } catch (e) {}
                    }
                  );
                }
              );
            }
          );
        })
        .catch((err) => {
          this.setState({
            UserCityName: "Bangalore",
          });
        });
    } else {
      this.setState({ isAddressSelected: false });
    }
  };

  checkIfAddressFormValid = () => {
    let isAddressFormValid = false;
    const { selectedAddress } = this.props;
    // this.state[FLAT_NO] == true

    isAddressFormValid =
      (this.state["name"] == true ||
        (selectedAddress && selectedAddress.name)) &&
      // this.state[PINCODE] == true &&
      // this.state[LOCALITY] == true &&
      // this.state[CITY] == true &&
      // this.state[STATE] == true &&
      this.state.isPhoneValid &&
      this.state.isAddressSelected
        ? true
        : false;

    this.setState({ isAddressFormValid: isAddressFormValid });
  };

  // Clear Google Error
  handleClear = () => {
    setTimeout(() => {
      this.setState({
        GoogleSuggestion: false,
      });
    }, 3000);
  };

  handleError = () => {
    this.setState({ errStatus: true });
    setTimeout(() => {
      this.handleErrorClose();
    }, 3000);
  };

  // Close Error
  handleErrorClose = () => {
    this.setState({ errStatus: false });
  };

  handleLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          let params = {
            lat: position.coords.latitude,
            long: position.coords.longitude,
          };
          this.getAddressHelper(params.lat, params.long);
        },
        (err) => {
          this.handleError();
        }
      );
    }
  };

  // Post Address API
  handlenewdAddress = () => {
    this.checkIfAddressFormValid();

    if (typeof this.state.isAddressSelected == "undefined") {
      this.setState(
        {
          GoogleSuggestion: true,
        },
        () => {
          this.handleClear();
        }
      );

      return;
    }

    // the input box in which users will enter "other" address
    let otherTextBox = document.getElementById("otherLabel");

    let tempPayload = Object.assign({}, this.state.signUpPayload);

    // send tagged as label, if user has selected other, then send the text which user has entered in input box
    tempPayload["taggedAs"] =
      tempPayload["tagged"] == DEFAULT_OTHER_TYPE
        ? otherTextBox.value || ""
        : tempPayload["taggedAs"];

    tempPayload["addressId"] ? delete tempPayload["addressId"] : "";

    this.startLoading();

    this.setState({ signUpPayload: tempPayload }, () => {
      postAddress(this.state.signUpPayload)
        .then((data) => {
          this.props.dispatch({
            type:SHOW_SNACKBAR,
            data:{
              message: "Address added Succesfully.",
            variant: "success",
              timeout: 3000,
              horizontal: "left",
              vertical: "bottom",
              open:true,
            }
            
          });
          this.props.handleUserAddress();
          this.stopLoading();
          this.props.onClose();
          // this.props.updateScreen(
          //   <LocationDrawer userAddress={this.props.userAddress} />
          // );
        })
        .catch((err) => {
          this.props.dispatch({
            type:SHOW_SNACKBAR,
            data:{
              message: " Sorry, we dont deliver to your address.",
              variant: "warning",
              timeout: 3000,
              horizontal: "left",
              vertical: "bottom",
              open:true,
            }
            
          });
          this.stopLoading();
        });
    });
  };

  handlePinChange = (name) => (event) => {
    const zipcode = event.target.value;
    var lat = "";
    var lng = "";
    tempsignUpPayload["pincode"] = zipcode;
    this.setState({ addressPayload: tempsignUpPayload });
    if (zipcode.length >= 5) {
      var geocoder = new google.maps.Geocoder();
      geocoder.geocode({ address: zipcode }, (results, status) => {
        if (status == google.maps.GeocoderStatus.OK) {
          lat = results[0].geometry.location.lat();
          lng = results[0].geometry.location.lng();

          tempsignUpPayload["latitude"] = lat;
          tempsignUpPayload["longitude"] = lng;
          let latlng = new google.maps.LatLng(lat, lng);
          geocoder.geocode({ latLng: latlng }, (results, status) => {
            let resLength = results && results[0].address_components.length;
            if (status === google.maps.GeocoderStatus.OK) {
              if (resLength <= 5) {
                tempsignUpPayload["city"] =
                  results[0].address_components[resLength - 3].long_name;
                tempsignUpPayload["state"] =
                  results[0].address_components[resLength - 5].long_name;
                tempsignUpPayload["country"] =
                  results[0].address_components[resLength - 2].long_name;
                tempsignUpPayload["pincode"] = zipcode;
            

                this.setState(
                  {
                    signUpPayload: tempsignUpPayload,
                    pinValidate: true,
                  },
                  () => {
                    this.checkIfAddressFormValid();
                  }
                );
              } else {
                tempsignUpPayload["city"] =
                  results[0].address_components[resLength - 5].long_name;
                tempsignUpPayload["state"] =
                  results[0].address_components[resLength - 3].long_name;
                tempsignUpPayload["country"] =
                  results[0].address_components[resLength - 2].long_name;
                tempsignUpPayload["pincode"] = zipcode;
             

                this.setState(
                  {
                    signUpPayload: tempsignUpPayload,
                    pinValidate: true,
                  },
                  () => {
                    this.checkIfAddressFormValid();
                  }
                );
              }
            }
          });
        }
      });
    } else {
      tempsignUpPayload["city"] = "";
      tempsignUpPayload["state"] = "";
      tempsignUpPayload["country"] = "";
      tempsignUpPayload["pincode"] = zipcode;
      this.setState(
        {
          signUpPayload: tempsignUpPayload,
          pinValidate: true,
        },
        () => {
          this.checkIfAddressFormValid();
        }
      );
    }
  };

  // Patch Address API
  handleUpdatetedAddress = () => {
    if (typeof this.state.isAddressSelected == "undefined") {
      this.setState(
        {
          GoogleSuggestion: true,
        },
        () => {
          this.handleClear();
        }
      );

      return;
    }

    this.startLoading();

    let addressPayload = {
      ...this.props.selectedAddress,
      ...this.state.signUpPayload,
      addressId: this.props.selectedAddress._id,
    };

    if (document.getElementById("Other").checked) {
      // the input box in which users will enter "other" address
      let otherTextBox = document.getElementById("otherLabel");
      addressPayload["taggedAs"] = otherTextBox.value;
      addressPayload["tagged"] = 3;
    }

    addressPayload["city"] =
      (this.state.signUpPayload && this.state.signUpPayload.city) ||
      this.props.selectedAddress.city;
    addressPayload["pincode"] =
      (this.state.signUpPayload && this.state.signUpPayload.pincode) ||
      this.props.selectedAddress.pincode;
    addressPayload["landmark"] =
      (this.state.signUpPayload && this.state.signUpPayload.landmark) ||
      this.props.selectedAddress.landmark;

    delete addressPayload["_id"];
    delete addressPayload["userType"];
    delete addressPayload["createdTimeStamp"];
    delete addressPayload["createdIsoDate"];
    delete addressPayload["cityId"];
    delete addressPayload["cityName"];
    delete addressPayload["countryId"];
    delete addressPayload["countryName"];
    delete addressPayload["zoneId"];
    delete addressPayload["zoneName"];
    delete addressPayload["shopifyStoreId"];
    delete addressPayload["mbxAddressId"];

    patchAddress(addressPayload)
      .then((data) => {
        this.props.dispatch({
          type:SHOW_SNACKBAR,
          data:{
            message: "Address Changed Succesfully.",
            variant: "success",
            timeout: 3000,
            horizontal: "left",
            vertical: "bottom",
            open:true,
          }
          
        });
        this.props.handleUserAddress();
        this.stopLoading();
        this.props.onClose();
      })
      .catch((err) => {
        this.props.dispatch({
          type:SHOW_SNACKBAR,
          data:{
            message: err.response && err.response.data.message,
            variant: "warning",
            timeout: 3000,
            horizontal: "left",
            vertical: "bottom",
            open:true,
          }
          
        });
        this.stopLoading();
      });
  };

  startLoading = () => {
    this.setState({ loading: true });
  };

  stopLoading = () => {
    this.setState({ loading: false });
  };

  render() {
    const {
      handleChange,
      handleflag,
      handlephone,
      handleUpdatetedAddress,
      handlenewdAddress,
    } = this;

    const { currentLocation, type } = this.props;

    const {
      loading,
      selectedAddress,
      currentLat,
      currentLong,
      currentCenter,
      defaultProps,
      UserNumber,
      isPhoneValid,
    } = this.state;
    const {
      name,
      mobileNumber,
      pincode,
      locality,
      city,
      state,
      landmark,
      flatNumber,
      alternatePhone,

      country,
    } = this.state.signUpPayload;

    let mapCenter = currentCenter || defaultProps.center;
    let { position } = this.state;

    return (
      <Context.Consumer>
        {(context) => {
          const { locale } = context;
          return (
            <Wrapper>
              <div className="address_checkout">
                <div className="px-2">
                  {/* Header Module */}
                  <div className="py-3 col-12">
                    <div className="align-items-center deliver_address">
                      <img
                        onClick={this.props.onClose}
                        src={LEFT_ARROW}
                        width="18px"
                        style={{ cursor: "pointer" }}
                        alt=""
                      />
                      <span className="pl-3">
                        {type == 0
                          ? "Add Delivery Address"
                          : "Edit Delivery Address"}
                      </span>
                    </div>
                  </div>

                  {/* Google Map Module */}
                  <div className="pt-2 pb-4 col-12">
                    <div
                      style={{
                        height: "150px",
                        width: "100%",
                        position: "relative",
                      }}
                    >
                      <Map
                        {...this.props}
                        center={{
                          lat: this.state.currentLat,
                          lng: this.state.currentLong,
                        }}
                        initialCenter={{
                          lat: currentLat,
                          lng: currentLong,
                        }}
                        centerAroundCurrentLocation={false}
                        containerStyle={{
                          height: "150px",
                          position: "relative",
                          width: "100%",
                        }}
                      >
                        <Marker
                          position={{ lat: currentLat, lng: currentLong }}
                          draggable={true}
                          onDragend={(t, map, coord) =>
                            this.onMarkerDragEnd(coord)
                          }
                        />
                      </Map>
                      <div
                        className="current_ocation"
                        onClick={this.handleLocation}
                      >
                        <img src={Location_icon} style={{ padding: "9px" }} alt=""/>
                      </div>
                    </div>
                  </div>

                  {/* Body Module */}
                  <div className="py-2 col-12 Address_Form">
                    <form noValidate autoComplete="off">
                      {/* Name & Mobile Module */}
                      <div className="pb-3 row Address_input">
                        <div className="col-6">
                          <lable className="input_lable">{"Name *"}</lable>
                          <InputBox
                            className="inputFields"
                            placeholder={locale.Name + "*"}
                            onChange={handleChange("name")}
                            onKeyPress={PureTextValidator}
                            name="name"
                            autoFocus={true}
                            value={
                              name || (selectedAddress && selectedAddress.name)
                            }
                          />
                          {this.state.NameError ? (
                            <p className="m-0 err_message">
                              {locale.nameerror}
                            </p>
                          ) : (
                            " "
                          )}
                        </div>
                        <div className="pl-0 col-6 position-relative">
                          <lable className="input_lable">
                            {"Enter Number *"}
                          </lable>
                          <IntlTelInput
                            defaultValue={
                              selectedAddress &&
                              selectedAddress.mobileNumberCode
                            }
                            // preferredCountries={["IN"]}
                            defaultCountry={
                              selectedAddress &&
                              selectedAddress.mobileNumberSortCode
                            }
                            css={["intl-tel-input", "form-control"]}
                            utilsScript={"libphonenumber.js"}
                            onSelectFlag={handleflag}
                            onPhoneNumberChange={handlephone(
                              "mobileNumber",
                              "mobileNumberCode"
                            )}
                            id="mobileNumber"
                            formatOnInit={false}
                            placeholder="Enter Number *"
                            separateDialCode
                            maxLength="10"
                            fieldId={"regPhoneInput"}
                            value={
                              mobileNumber ||
                              (selectedAddress && selectedAddress.mobileNumber)
                            }
                          />
                          {UserNumber &&
                            UserNumber.length > 1 &&
                            !isPhoneValid && (
                              <p className="err_message w-100 pr-3 position-absolute text-center m-0">
                                enter valid number
                              </p>
                            )}
                        </div>
                      </div>

                      <div className="col-12 p-0 mb-3">
                        <lable className="input_lable">
                          {locale.zipCode + "*"}
                        </lable>
                        <InputBox
                          className="inputFields"
                          placeholder={locale.zipCode + "*"}
                          onChange={this.handlePinChange("pincode")}
                          onKeyPress={NumberValidator}
                          name="pincode"
                          value={
                            pincode ||
                            (selectedAddress && selectedAddress.pincode)
                          }
                        />
                      </div>

                      {/* Phone & Locality Module */}
                      <div className="pb-3 row Address_Form">
                        <div className="col-12 AddressInput">
                          <lable className="input_lable">
                            {"Search For Area Or Street Name *"}
                          </lable>
                          <LocationSearchInput
                            isEditHendler={() => {}}
                            id="user-address-box"
                            updateLocation={this.updateUserAddress}
                            handleChange={this.updateUserAddress}
                            showOnlyAddress={true}
                            showAddressFromProps={true}
                            address={
                              selectedAddress ? selectedAddress.addLine1 : ""
                            }
                            onRef={(ref) => (this.inputRef = ref)}
                          ></LocationSearchInput>
                        </div>

                        {this.state.GoogleSuggestion ? (
                          <div className="col-12">
                            <p className="google_error">
                              Choose a suitable option from the list (Mandatory)
                            </p>
                          </div>
                        ) : (
                          ""
                        )}
                      </div>

                      {/* Address Module */}
                      <div className="col-12 crossIcon">
                        <div className="pb-3 row Address_Form">
                          <lable className="input_lable">
                            {"Flat No / House No / Buliding Name"}
                          </lable>
                          <InputBox
                            className="inputFields"
                            placeholder="Flat No / House No / Buliding Name"
                            onChange={handleChange("flatNumber")}
                            onKeyPress={TextWithNumberValidator}
                            name={FLAT_NO}
                            value={
                              flatNumber ||
                              (selectedAddress && selectedAddress.flatNumber)
                            }
                          />
                        </div>
                      </div>

                      {/* City & State Module */}
                      <div className="pb-3 row Address_Form">
                        <div className="pr-0 col-6">
                          {/* <InputBox
                            className="inputFields"
                            placeholder={locale.Locality + "*"}
                            onChange={handleChange("locality")}
                            onKeyPress={PureTextValidator}
                            name="addressLine2"
                            value={
                              locality ||
                              (selectedAddress && selectedAddress.locality)
                            }
                          /> */}
                          <lable className="input_lable">
                            {locale.City + "*"}
                          </lable>
                          <InputBox
                            className="inputFields"
                            placeholder={locale.City + "*"}
                            onChange={handleChange("city")}
                            onKeyPress={PureTextValidator}
                            name="city"
                            value={
                              city || (selectedAddress && selectedAddress.city)
                            }
                          />
                        </div>
                        <div className="col-6">
                          <lable className="input_lable">{"State" + "*"}</lable>
                          <InputBox
                            className="inputFields"
                            value={
                              state ||
                              (selectedAddress && selectedAddress.state)
                            }
                            margin="normal"
                            onChange={handleChange("state")}
                            onKeyPress={PureTextValidator}
                            name="state"
                            placeholder="GA"
                          />
                        </div>
                      </div>

                      <div className="col-12 p-0 mb-3">
                        <lable className="input_lable">{"Country" + "*"}</lable>
                        <InputBox
                          className="inputFields"
                          value={
                            country ||
                            (selectedAddress && selectedAddress.country)
                          }
                          margin="normal"
                          onChange={handleChange("country")}
                          onKeyPress={PureTextValidator}
                          name="country"
                          placeholder="India"
                        />
                      </div>

                      <div className="pb-3 row Address_Form">
                        <div className="pr-0 col-6"></div>
                        <div className="col-12">
                          <lable className="input_lable">{"Landmark"}</lable>
                          <InputBox
                            className="inputFields"
                            placeholder={locale.landmark}
                            onChange={handleChange("landmark")}
                            name="landmark"
                            value={
                              landmark ||
                              (selectedAddress && selectedAddress.landmark)
                            }
                          />
                        </div>
                      </div>
                    </form>
                  </div>

                  {/* Footer Module */}
                  <div className="col-12">
                    <p className="m-0 address_type">{locale.addressstype}</p>
                    <form id="address-type-section-form">
                      <div className="col-12 row">
                        <div className="col-auto Address_btn">
                          <input
                            type="radio"
                            id="Home"
                            value={HOME_LABEL}
                            name="radio-group"
                            onChange={this.radioChange}
                            style={{ visibility: "hidden" }}
                          />
                          <label htmlFor="Home">{locale.home}</label>
                        </div>
                        <div className="col-auto Address_btn">
                          <input
                            type="radio"
                            id="Work"
                            value={WORK_LABEL}
                            name="radio-group"
                            onChange={this.radioChange}
                            style={{ visibility: "hidden" }}
                          />
                          <label htmlFor="Work">{locale.work}</label>
                        </div>
                        <div className="col-auto Address_btn">
                          <input
                            type="radio"
                            id="Other"
                            value={OTHER_LABEL}
                            name="radio-group"
                            onChange={this.radioChange}
                            style={{ visibility: "hidden" }}
                          />
                          <label htmlFor="Other">Other</label>
                        </div>
                      </div>
                    </form>
                  </div>

                  <div className="my-3">
                    <div className="col-6">
                      {/* <lable className="input_lable">{"e.g. Hotel, Farm House etc."}</lable> */}
                      <InputBox
                        className="otherLabel"
                        style={{ display: "none" }}
                        id={"otherLabel"}
                        placeholder={"e.g. Hotel, Farm House etc."}
                        onChange={this.handleOtherLabel}
                      />
                    </div>
                  </div>

                  {/* Button Module */}
                  <div className="col-12">
                    <div className="row Address_Form pb-5">
                      <div className="col-6 text-center Saveaddress_btn">
                        {this.props.type ? (
                          <CircularProgressButton
                            buttonText={locale.updatebtn}
                            onClick={handleUpdatetedAddress}
                            loading={loading}
                            type={"submit"}
                            styles={{ height: "42px" }}
                          />
                        ) : (
                          <CircularProgressButton
                            buttonText={locale.savebtn}
                            onClick={handlenewdAddress}
                            loading={loading}
                            type={"submit"}
                            styles={{ height: "42px" }}
                            disabled={!this.state.isAddressFormValid}
                          />
                        )}
                      </div>
                      <div className="pl-0 col-6 text-center">
                        <button
                          className="discard_address"
                          onClick={this.props.onClose}
                        >
                          {locale.cancelbtn}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Error Module */}
              {this.state.errStatus ? (
                <div className="error_module">
                  <div className="error_cotainer">
                    <p className="error_text">
                      Oops ! We dont operate in your location at the moment ,
                      please contact our customer support for further queries or
                      select one of our active cities to start ordering.{" "}
                    </p>
                  </div>
                </div>
              ) : (
                ""
              )}
              <style jsx>{`
                .address_checkout {
                  width: 510px;
                  height: 100vh;
                }

                .err_message {
                  font-size: 12px;
                  color: red;
                  // font-weight: 500;
                }

                .deliver_address img {
                  font-size: 20px;
                  cursor: pointer;
                }

                .deliver_address span {
                  font-size: 20px;
                  // font-weight: 500;
                }
                .error_module {
                  position: absolute;
                  width: 100%;
                  top: 23px;
                  opacity: 1;
                  transform: none;
                  transition: opacity 225ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,
                    transform 150ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;
                  background-color: #d32f2f;
                  border-radius: 10px;
                  box-shadow: 0px 3px 5px -1px rgb(0 0 0 / 20%),
                    0px 6px 10px 0px rgb(0 0 0 / 14%),
                    0px 1px 18px 0px rgb(0 0 0 / 12%);
                }

                .error_text {
                  color: white;
                  padding: 10px 40px;
                  font-size: 15px;
                  margin-top: 20px;
                }
                .Address_Form > div input {
                  width: 100%;
                  border: 1px solid #d4d5d9;
                  padding: 8px 10px;
                  font-size: 13px;
                  color: #7e808c;
                  // font-weight: 500;
                }

                .Address_Form textarea {
                  width: 100%;
                  border: 1px solid #d4d5d9;
                  padding: 8px 10px;
                  font-size: 13px;
                  color: #7e808c;
                  // font-weight: 500;
                }

                .google_error {
                  margin: 0;
                  padding-top: 10px;
                  color: red;
                }
                .current_ocation {
                  bottom: 0px;
                  background: none rgb(255, 255, 255);
                  border: 0px;
                  margin: 10px;
                  padding: 0px;
                  text-transform: none;
                  appearance: none;
                  position: absolute;
                  cursor: pointer;
                  user-select: none;
                  border-radius: 2px;
                  height: 40px;
                  width: 40px;
                  box-shadow: rgb(0 0 0 / 30%) 0px 1px 4px -1px;
                  overflow: hidden;

                  right: 0px;
                }
                .discard_address {
                  background: #fff;
                  color: ${THEME_COLOR};
                  border: 1px solid ${THEME_COLOR};
                  //font-weight: 600;
                  letter-spacing: 2px;
                  width: 100%;
                  height: 35px;
                  font-size: 14px;
                  text-transform: uppercase;
                  height: 42px;
                }

                .address_type {
                  font-size: 13px;
                }

                .Address_Form :global(.inputFields) {
                  width: 100%;
                  border: 1px solid rgb(212, 213, 217);
                  padding: 8px 10px;
                  font-size: 13px;
                  color: #000;
                  // font-weight: 500;
                  text-transform: capitalize;
                }

                :global(.otherLabel) {
                  width: 100%;
                  border: 1px solid rgb(212, 213, 217);
                  padding: 8px 10px;
                  font-size: 13px;
                  color: #000;
                  // font-weight: 500;
                }

                .Address_Form :global(.country-list) {
                  width: 100%;
                }

                .Address_Form :global(.country-list > .country.preferred) {
                  font-size: 12px;
                }

                .Address_Form :global(.country-list > .country) {
                  font-size: 12px;
                }

                .Address_Form :global(.selected-dial-code) {
                  font-size: 12px;
                }

                .Address_Form :global(#regPhoneInput) {
                  width: 100%;
                  border: 1px solid rgb(212, 213, 217);
                  height: 35px;
                  font-size: 13px;
                  color: #000;
                  // font-weight: 500;
                }

                .Address_Form :global(#AlterregPhoneInput) {
                  width: 100%;
                  border: 1px solid rgb(212, 213, 217);
                  height: 35px;
                  font-size: 13px;
                  color: #000;
                  // font-weight: 500;
                }

                :global(.AddressInput > div) {
                  margin: 0 !important;
                }

                :global(.AddressInput > div input) {
                  height: 40px !important;
                  box-shadow: none !important;
                  width: 100% !important;
                  font-size: 13px !important;
                  color: rgb(0, 0, 0) !important;
                  font-weight: 500 !important;
                  text-transform: capitalize !important;
                  border-width: 1px !important;
                  border-style: solid !important;
                  border-color: rgb(212, 213, 217) !important;
                  border-image: initial !important;
                  padding: 8px 10px !important;
                }

                .Address_Form :global(.AddressInput > div) {
                  font-size: 13px;
                  color: #000;
                  // font-weight: 500;
                  width: 100%;
                }

                .Address_Form :global(.AddressInput > div input) {
                  height: 45px;
                  padding: 0 10px;
                }

                .address_err {
                  font-size: 12px;
                  color: red;
                }

                .Address_btn label {
                  margin: 0;
                }
                :global(.crossIcon > div img) {
                  right: 10px !important;
                }
              `}</style>
            </Wrapper>
          );
        }}
      </Context.Consumer>
    );
  }
}

const mapStateToProp = (state) => {
  return {};
};

export default connect(mapStateToProp)(
  GoogleApiWrapper({
    apiKey: GEOLOCATION_TEST_KEY,
  })(withStyles(styles)(CheckoutAddress))
);
