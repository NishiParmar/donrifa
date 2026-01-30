import React from "react";
import _JSXStyle from "styled-jsx/style";
import { connect } from "react-redux";


// Containers
import Wrapper from "../../../hoc/wrapper";

import InputBox from "../../../components/input-box/input-box";
import CircularProgressButton from "../../../components/loader/progress-loader";

// Material-UI Components
import { withStyles } from "@material-ui/core/styles";
import green from "@material-ui/core/colors/green";

import TextField from "@material-ui/core/TextField";
// Google Map Components
// import GoogleMapReact from "google-map-react";
import { GoogleApiWrapper, Marker, Map } from "google-maps-react";
import { geolocated } from "react-geolocated";

// Images
import {
  RIGHTARROW,
  THEME_COLOR,
  GEOLOCATION_TEST_KEY,
  RED_COLOR,
  FONT_FAMILY,
  BebasNeue_REGULAR,
  FONT_FAMILY_NEWS,
  DEFAULT_COUNTRY_CODE,
} from "../../../lib/config";

import {
  DEFAULT_OFFICE_TYPE,
  DEFAULT_HOME_TYPE,
  DEFAULT_OTHER_TYPE,
} from "../../../fixtures/address/labels";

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
} from "../../../lib/input-control-data/input-definitions";
import LocationSearchInput from "../../../containers/location/location-search-box";
import { postAddress, patchAddress } from "../../../services/address";
import {
  NumberValidator,
  PureTextValidator,
  validatePhoneNumber,
  TextWithNumberValidator,
} from "../../../lib/validation/validation";
import { getCookie, setCookie } from "../../../lib/session";
import CustomSnackbar from "../../../components/snackbar/snackbar";
import LocationDrawer from "../../../components/locationdrawer/locationdrawer";
import { getCity, getCountries, getDubaiCountries, getEmirateCity, getEmirateRegion, getEmirateZone } from "../../../services/generic";
import SelectInput from "../../../components/selectInput/selectInput";
import { CircularProgress } from "@material-ui/core";
import Image from "../../../components/image/image";
import Icon from "../../../components/icon/Icon";
import CustomSnackbars from "../../../components/snackbar/snackbar";
import MapAddress from "../../../components/map";
import { ADD_FIRST_NAME, ADD_LAST_NAME, SHOW_SNACKBAR } from "../../../redux/actions/actionTypes";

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


const TextFieldsPinCode = withStyles({
  root: {
    width: '100%',
    margin: '0',
    "& label.Mui-focused": {
      color: "#cccccc !important",
      borderRadius: "33px",
    },
    "& .MuiInput-underline:after": {
      borderBottomColor: "#cccccc !important",
      borderRadius: "33px",
    },
    "& .Mui-focused": {
      color: "#A7A7A7 !important",
    },
    "& .MuiInputLabel-outlined": {
      transform: 'translate(14px, -6px) scale(0.75)',
      fontSize: '13px',
      background: "white"
    },
    "& .MuiInputLabel-outlined.MuiInputLabel-shrink": {
      transform: 'translate(14px, -6px) scale(0.75)',
      background: "white"
    },
    "& .MuiOutlinedInput-root": {
      "& .MuiInputBase-input": {
        padding: "14px",
        fontSize: '13px'
      },
      "& fieldset": {
        borderColor: "#cccccc !important",
        border: "1px solid",
        borderRadius: "33px",
      },
      "&:hover fieldset": {
        borderColor: "#cccccc !important",
        borderRadius: "33px",
      },
      "&.Mui-focused fieldset": {
        borderColor: `${THEME_COLOR} !important`,
        borderRadius: "33px",
        border: "1px solid",
      },

    },
  },
})(TextField);
const TextFields = withStyles({
  root: {
    width: '100%',
    margin: '0',
    "& lable": {
      color: "var(--font-color) !important",
    },
    "& label.Mui-focused": {
      color: "var(--font-color) !important",
      borderRadius: "4px",
    },

    "& .MuiOutlinedInput-multiline": {
      padding: "0"
    },
    "& .MuiInput-underline:after": {
      borderBottomColor: "C9CBDB !important",
      borderRadius: "4px",
    },
    "& .Mui-focused": {
      color: "#A7A7A7 !important",
    },
    "& .MuiInputLabel-outlined": {
      transform: 'translate(15px, 14px) scale(1)',
      fontSize: '13px',
      color: "var(--font-color) !important",
    },
    "& .MuiInputLabel-outlined.MuiInputLabel-shrink": {
      transform: 'translate(14px, -6px) scale(0.75)',
      backgroundColor: 'var(--background-light) !important',
    },
    "& .MuiOutlinedInput-root": {
      backgroundColor: "var(--background-light)",
      borderRadius: "4px",
      color: "var(--font-color) !important",
      "& .MuiInputBase-input": {
        padding: "14px",
        fontSize: '13px'
      },
      "& fieldset": {
        borderColor: "#C9CBDB !important",
        border: "1px solid",
        borderRadius: "4px",
        color: "var(--font-color) !important",
        // backgroundColor:"var(--background-light)",
      },
      "&:hover fieldset": {
        borderColor: "C9CBDB !important",
        borderRadius: "4px",
      },
      "&.Mui-focused fieldset": {
        borderColor: `${THEME_COLOR} !important`,
        borderRadius: "4px",
        border: "1px solid",
      },
    },
  },
})(TextField);

let tempaddressPayload = {};

const MAP_ZOOM = 15;

class ConfirmAddress extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      value: "",
      addressPayload: {

      },
      GoogleSuggestion: false,
      selectedOption: null,
      isAddressFormValid: false,
      errStatus: false,
      showEmirate: true,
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

  onSubmit(e) {
    e.preventDefault();
  }

  componentDidUpdate = (newProps, state) => {
    if (newProps.type != state.type) {
      newProps.type
        ? this.setState({
          addressPayload: { ...this.props.addressPayload },
          type: newProps.type,
          selectedAddress: newProps.selectedAddress,
        })
        : this.setState({
          addressPayload: {},
          type: newProps.type,
          selectedAddress: {},
        });
    }
    this.props.onRef ? this.props.onRef(this) : "";
  };
  handleGetCities = (countryId) => {
    getCity(countryId)
      .then((res) => {
        if (res.status == 200) {

          // tempPayload.city = {};
          this.setState({
            CitiesArr: res && res.data && res.data.data,

          });
        }
      })
      .catch((err) => {
      });
  };
  handleName = () => {
    const { currentLocation, selectedAddress } = this.props;
    let SplitingName = selectedAddress ? selectedAddress?.name?.trim().split(" ") : ""
    this.setState({
      firstName: this.props.firstName ? this.props.firstName : selectedAddress?.firstName ? selectedAddress.firstName : SplitingName?.[0],
      lastName: this.props.lastName ? this.props.lastName : selectedAddress?.lastName ? selectedAddress.lastName : SplitingName?.[1],
      CountryCode: [selectedAddress && selectedAddress.mobileNumberSortCode && selectedAddress.mobileNumberSortCode.length > 0 ? selectedAddress.mobileNumberSortCode : ""]
    })


  }
  componentDidMount() {
    const { currentLocation, selectedAddress } = this.props;
    const { defaultProps } = this.state;
    this.handleName()
    tempaddressPayload = {};
    this.handleGetCountries();
    // this.handleGetemirateCity();
    if (this.props.type == 1) {
      this.setState({
        addressPayload: {},
        selectedAddressInState: selectedAddress,
      });
    } else {
      this.setState({
        addressPayload: {},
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
  }
  handleGetemirateCity = () => {
    getEmirateCity()
      .then((res) => {
        if (res.status == 200) {
          this.setState(
            {
              emirateCities: res && res.data && res.data.data,
            },
            () => {
              this.handleSetCountry(this.state.CountriesArr);
            }
          );
        }
      })
      .catch((err) => {

      });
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
      userDialCode: country && country.dialCode,
    });
  };

  // Function for the Phone Number Value
  handlephone =
    (mobile, countryCode) => (status, valuenumber, number, phonenumber) => {
      this.setState(
        {
          UserNumber: valuenumber,
          cCode: number?.iso2?.toUpperCase(),
          isPhoneValid: status,
        },
        () => {
          tempaddressPayload[[mobile]] = this.state.UserNumber || " ";
          tempaddressPayload["countryCode"] = this.state.cCode;
          tempaddressPayload["mobileNumberSortCode"] = this.state.useriso || "in";
          tempaddressPayload["mobileNumberCode"] = this.state.userDialCode || "91";

          this.checkIfAddressFormValid();
          this.setState({
            addressPayload: tempaddressPayload,
          });
        }
      );
    };
  handleSetCountry = (responce) => {
    let DefaultContry = responce.find((item) => item?.countryName?.toUpperCase() == this.props?.MapData?.country?.toUpperCase());
    tempaddressPayload[["country"]] = DefaultContry?.countryName;
    tempaddressPayload[["pincode"]] = this.props.MapData.zipCode;
    tempaddressPayload[["state"]] = this.props.MapData.state;
    tempaddressPayload[["city"]] = this.props.MapData.city;
    this.setState({ addressPayload: tempaddressPayload, emiratesCountryId: DefaultContry?.CountryId }, () => {
      if (DefaultContry?.CountryId == "971") {
        // this.handleGetemirateCity();
        this.setState({ showEmirate: true })
      } else {
        // this.handleGetCities(DefaultContry?.CountryId)
        this.setState({ showEmirate: false })
      }
    });
  };
  // Function for input type
  handleChange = (name) => (event) => {
    let inputControl =
      name == "country"
        ? event && event.label
          ? event
          : event.target
        : event.target;
    if (name == "country") {
      tempaddressPayload[[name]] =
        event && event.label ? event.label : event.target.value;
    } else {
      tempaddressPayload[[name]] =
        event.target.value && event.target.value.length > 0
          ? event.target.value
          : " ";
    }
    this.props.UserAddress && this.props.UserAddress.length >= 1
      ? (tempaddressPayload["default"] = false)
      : (tempaddressPayload["default"] = true);

    this.setState({
      addressPayload: tempaddressPayload,
      [inputControl.name]: true,
      [inputControl.name]: event.target.value
    }, () => {
      this.checkIfAddressFormValid();
    });
    inputControl.name === "firstName" && this.props.dispatch({ type: ADD_FIRST_NAME, data: event.target.value });
    inputControl.name === "lastName" && this.props.dispatch({ type: ADD_LAST_NAME, data: event.target.value });



  };

  handleChangeCity = (name) => (event) => {

    tempaddressPayload[[name]] =
      event && event.label ? event.label : event.target.value;
    this.props.UserAddress && this.props.UserAddress.length >= 1
      ? (tempaddressPayload["default"] = false)
      : (tempaddressPayload["default"] = true);

    this.checkIfAddressFormValid();
    this.setState({
      addressPayload: tempaddressPayload,
      emiratesCityId: event.value
    }, () => {
      this.handleGetRegion()
      // this.getEmirateZonevalue(this.state.emiratesCityId)
    });
  }
  getEmirateZonevalue = (id) => {
    getEmirateZone(id).then((data) => {
      this.setState({ EmirateZone: data?.data?.data })
    })
  }
  handleChangeContries = (name) => (event) => {
    if (event.value == "971") {
      // this.handleGetemirateCity();
      this.setState({ showEmirate: true })
    } else {
      // this.handleGetCities(event.value)
      this.setState({ showEmirate: false })
    }
    tempaddressPayload[[name]] =
      event && event.label ? event.label : event.target.value;
    this.props.UserAddress && this.props.UserAddress.length >= 1
      ? (tempaddressPayload["default"] = false)
      : (tempaddressPayload["default"] = true);

    this.checkIfAddressFormValid();
    this.setState({
      addressPayload: tempaddressPayload,
      emiratesCountryId: event.value

    });
  }
  // Managing address type selection change
  radioChange(event) {
    // the input box in which users will enter "other" address
    let otherTextBox = document.getElementById("otherLabel");

    // send tagged as label, if user has selected other, then send the text which user has entered in input box
    tempaddressPayload["taggedAs"] = event.target.value;

    // get the selected address id, if any
    // tempaddressPayload["addressId"] = this.props.selectedAddress && this.props.selectedAddress._id;

    // based on the address type selection, manage the flow and api payload
    switch (event.target.value) {
      case OTHER_LABEL:
        otherTextBox.style.display = "block";
        tempaddressPayload["tagged"] = DEFAULT_OTHER_TYPE;
        break;
      case WORK_LABEL:
        otherTextBox.style.display = "none";
        tempaddressPayload["tagged"] = DEFAULT_OFFICE_TYPE;
        break;
      case HOME_LABEL:
        otherTextBox.style.display = "none";
        tempaddressPayload["tagged"] = DEFAULT_HOME_TYPE;
        break;
    }
    this.checkIfAddressFormValid()
    this.setState({
      addressPayload: tempaddressPayload,
    });
  }

  checkIfAddressFormValid = () => {
    let isAddressFormValid = false;
    const { selectedAddress } = this.props;
    const { addressPayload } = this.state;

    isAddressFormValid =
      addressPayload?.firstName?.trim() &&
        addressPayload?.lastName?.trim() &&
        // addressPayload?.pincode?.trim() &&
        addressPayload.taggedAs &&
        this.state.isPhoneValid &&
        this.props.MapData.address &&
        addressPayload.country &&
        addressPayload?.state?.trim()
        // addressPayload.city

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

  throwError = (errData) => {
    switch (errData ? errData.status : "DEFAULT") {
      case 404:
        this.setState(
          {
            snackbarMsg: "Sorry! We don't serve at your location currently.",
            variant: "error",
            timeout: 3000,
            horizontal: "left",
            vertical: "bottom",
          },
          () => {
            this.SBarRef.show();
          }
        );
        break;
      case 400:
        this.setState(
          {
            snackbarMsg: errData.data.message,
            variant: "error",
            timeout: 3000,
            horizontal: "left",
            vertical: "bottom",
          },
          () => {
            this.SBarRef.show();
          }
        );
        break;
      case 403:
        this.setState(
          {
            snackbarMsg: errData.data.message,
            variant: "error",
            timeout: 3000,
            horizontal: "left",
            vertical: "bottom",
          },
          () => {
            this.SBarRef.show();
          }
        );
        break;
      case 412:
        this.setState(
          {
            snackbarMsg: errData.data.message,
            variant: "error",
            timeout: 3000,
            horizontal: "left",
            vertical: "bottom",
          },
          () => {
            this.SBarRef.show();
          }
        );
        break;
      case 500:
        this.setState(
          {
            snackbarMsg: errData.data.message,
            variant: "error",
            timeout: 3000,
            horizontal: "left",
            vertical: "bottom",
          },
          () => {
            this.SBarRef.show();
          }
        );
        break;
      default:
    }
  };

  // Post Address API
  handlenewdAddress = () => {
    this.props.dispatch({ type: ADD_FIRST_NAME, data: "" });
    this.props.dispatch({ type: ADD_LAST_NAME, data: "" });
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

    let tempPayload = Object.assign({}, this.state.addressPayload);

    // send tagged as label, if user has selected other, then send the text which user has entered in input box
    tempPayload["taggedAs"] =
      tempPayload["tagged"] == DEFAULT_OTHER_TYPE
        ? otherTextBox.value || ""
        : tempPayload["taggedAs"];

    tempPayload["addressId"] ? delete tempPayload["addressId"] : "";
    delete tempPayload["firstName"]
    delete tempPayload["lastName"]

    tempPayload["name"] = this.state.firstName + " " + this.state.lastName

    tempPayload["addLine1"] = this.state.addLine1 ? this.state.addLine1 : this.props.MapData.address
    tempPayload["latitude"] = this.props.MapData.lat
    tempPayload["longitude"] = this.props.MapData.lng
    this.startLoading();

    this.setState({ addressPayload: tempPayload }, () => {
      postAddress(this.state.addressPayload)
        .then((data) => {
          let CityNameStore = data?.data?.data?.ops?.[0]?.city
          setCookie("cityName", CityNameStore)
          this.props.dispatch({
            type: SHOW_SNACKBAR,
            data: {
              vertical: "bottom",
              horizontal: "left",
              message: "Address added Succesfully.",
              variant: "success",
              timeout: 3000,
              open: true,
            }
          });
          this.props.handleUserAddress();
          this.stopLoading();
          this.props.handleAddressModel();
          // window.scrollTo(0, 0);
        })
        .catch((err) => {
          this.throwError(err.response);
          this.stopLoading();
          window.scrollTo(0, 0);
        });
    });
  };

  // Pincode Module
  handlePinChange = (name) => (event) => {
    const zipcode = event.target.value;
    var lat = "";
    var lng = "";
    tempaddressPayload["pincode"] = zipcode;

    this.setState({ addressPayload: tempaddressPayload });

    if (zipcode.length >= 3) {
      this.setState({ pinLoding: true });
      var geocoder = new google.maps.Geocoder();
      geocoder.geocode({ address: zipcode }, (results, status) => {
        if (status == google.maps.GeocoderStatus.OK) {
          lat = results[0].geometry.location.lat();
          lng = results[0].geometry.location.lng();
          tempaddressPayload["latitude"] = lat;
          tempaddressPayload["longitude"] = lng;

          let latlng = new google.maps.LatLng(lat, lng);
          geocoder.geocode({ latLng: latlng }, (results, status) => {
            let resLength = results && results[0].address_components.length;

            if (status === google.maps.GeocoderStatus.OK) {
              if (resLength <= 5) {
                tempaddressPayload["city"] =
                  results[0].address_components[resLength - 3].long_name;
                tempaddressPayload["state"] =
                  results[0].address_components[resLength - 5].long_name;
                tempaddressPayload["country"] =
                  results[0].address_components[resLength - 2].long_name;
                tempaddressPayload["pincode"] = zipcode;

                this.setState(
                  {
                    addressPayload: tempaddressPayload,
                    pinValidate: true,
                    pinLoding: false,
                  },
                  () => {
                    this.checkIfAddressFormValid();
                  }
                );
              } else {
                tempaddressPayload["city"] =
                  results[0].address_components[resLength - 5].long_name;
                tempaddressPayload["state"] =
                  results[0].address_components[resLength - 3].long_name;
                tempaddressPayload["country"] =
                  results[0].address_components[resLength - 2].long_name;
                tempaddressPayload["pincode"] = zipcode;

                this.setState(
                  {
                    addressPayload: tempaddressPayload,
                    pinValidate: true,
                    pinLoding: false,
                  },
                  () => {
                    this.checkIfAddressFormValid();
                  }
                );
              }
            } else {
              this.setState({ pinLoding: false });
            }
          });
        } else {
          this.setState({ pinLoding: false });
        }
      });
    } else {
      tempaddressPayload["pincode"] = zipcode;
      this.setState(
        {
          addressPayload: tempaddressPayload,
          pinValidate: true,
          pinLoding: false,
        },
        () => {
          this.checkIfAddressFormValid();
        }
      );
    }
  };

  // Patch Address API
  handleUpdatetedAddress = () => {
    const { selectedAddress } = this.props;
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
      ...this.state.addressPayload,
      addressId: this.props.selectedAddress._id,
    };

    if (document.getElementById("Other").checked) {
      // the input box in which users will enter "other" address
      let otherTextBox = document.getElementById("otherLabel");
      addressPayload["taggedAs"] = otherTextBox.value;
      addressPayload["tagged"] = 3;
    }

    addressPayload["city"] =
      (this.state.addressPayload && this.state.addressPayload.city) ||
      this.props.selectedAddress.city;

    addressPayload["pincode"] =
      (this.state.addressPayload && this.state.addressPayload.pincode) ||
      this.props.selectedAddress.pincode;
    addressPayload["landmark"] =
      (this.state.addressPayload && this.state.addressPayload.landmark) ||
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
    delete addressPayload["firstName"]
    delete addressPayload["lastName"]

    addressPayload["name"] = this.state.firstName + " " + this.state.lastName

    if (selectedAddress && this.props.isOldAddressNotChange) {
      addressPayload["addLine1"] = selectedAddress?.addLine1
      addressPayload["latitude"] = selectedAddress?.latitude
      addressPayload["longitude"] = selectedAddress?.longitude
    } else {
      addressPayload["addLine1"] = this.props.MapData.address
      addressPayload["latitude"] = this.props.MapData.lat
      addressPayload["longitude"] = this.props.MapData.lng
    }

    if (this.state.addLine1) {
      addressPayload["addLine1"] = this.state.addLine1;
    }

    patchAddress(addressPayload)
      .then((data) => {
        this.props.dispatch({
          type: SHOW_SNACKBAR,
          data: {
            vertical: "bottom",
            horizontal: "left",
            message: "Address Changed Succesfully.",
            variant: "success",
            timeout: 3000,
            open: true,
          }
        });
        this.props.handleAddressModel();
        this.props.handleUserAddress();
        this.stopLoading();
        this.props.onClose();
        window.scrollTo(0, 0);
      })
      .catch((err) => {
        this.props.dispatch({
          type: SHOW_SNACKBAR,
          data: {
            vertical: "bottom",
            horizontal: "left",
            message: err.response && err.response.data.message,
            variant: "warning",
            timeout: 3000,
            open: true,
          }
        });
        this.stopLoading();
        window.scrollTo(0, 0);
      });
  };

  startLoading = () => {
    this.setState({ loading: true });
  };

  stopLoading = () => {
    this.setState({ loading: false });
  };
  handleGetCountries = () => {
    getCountries()
      .then((res) => {
        if (res.status == 200) {
          this.setState(
            {
              CountriesArr: res && res.data && res.data.data,
            },
            () => {
              this.handleSetCountry(this.state.CountriesArr);
            }
          );
        }
      })
      .catch((err) => {

      });
  };
  // other label onChange Module
  handleOtherLabel = (event) => {
    let inputControl = event.target;
    tempaddressPayload["taggedAs"] =
      event.target.value && event.target.value.length > 0
        ? event.target.value
        : " ";

    this.setState({
      addressPayload: tempaddressPayload,
      otherLableValue: event.target.value,
      [inputControl.name]: true,
    });
  };

  handleChangeZone = (name) => (event) => {

    tempaddressPayload[[name]] =
      event && event.label ? event.label : event.target.value;
    this.props.UserAddress && this.props.UserAddress.length >= 1
      ? (tempaddressPayload["default"] = false)
      : (tempaddressPayload["default"] = true);

    this.checkIfAddressFormValid();
    this.setState({
      addressPayload: tempaddressPayload,
      ZoneId: event.value
    }, () => {
      this.handleGetRegion(this.state.ZoneId)
    });
  }

  handleChangeRegion = (name) => (event) => {

    tempaddressPayload[[name]] =
      event && event.label ? event.label : event.target.value;
    this.props.UserAddress && this.props.UserAddress.length >= 1
      ? (tempaddressPayload["default"] = false)
      : (tempaddressPayload["default"] = true);

    this.checkIfAddressFormValid();
    this.setState({
      addressPayload: tempaddressPayload,
      RegionId: event.value
    });
  }
  handleGetRegion = () => {
    let payload = {
      emirateId: this.state.emiratesCityId,

    }
    getEmirateRegion(payload).then((data) => {
      this.setState({ emirateRegion: data?.data?.data })
    })
  }

  movetoNext = (key, nextFieldID) => {

    if (key.keyCode == 13 && nextFieldID) {
      document.getElementById(nextFieldID).focus();
    }
  };


  render() {
    const {
      handleChange,
      handleflag,
      handlephone,
      handleUpdatetedAddress,
      handlenewdAddress,
    } = this;
    const { type, classes, isMobile, onClose, MapData, selectedAddressFlag } = this.props;
    const { locale } = this.props;
    const { loading, selectedAddress, UserNumber, isPhoneValid, CountriesArr, emirateCities, CitiesArr, EmirateZone, emirateRegion } =
      this.state;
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
      addLine1,
      country,
      zone
    } = this.state.addressPayload;
    const countriesOptions =
      CountriesArr &&
      CountriesArr.map((data) => ({
        value: data._id,
        label: data.countryName,
      }));
    // console.log(this.state);
    // console.log(this.props);
    return (
      <Wrapper>
        {isMobile ? (
          // Mobile View
          <Wrapper>
            <div className="address_mbl_checkout">
              <div className="address_mbl_form">
                <form noValidate autoComplete="off">
                  <div className="col-12">
                    <p className="titlemain">{locale?.PersonalInfo}</p>
                  </div>
                  {/* First Name */}
                  <div className="col-12 mb-4">
                    <TextFields
                      id="standard-name"
                      onKeyUp={(e) => this.movetoNext(e, "standard-lastName")}
                      type="text"
                      label={locale?.FristName}
                      className={classes.textField}
                      margin="normal"
                      autofocus={false}
                      placeholder={locale.Name + "*"}
                      variant="outlined"
                      //   className="inputFields"
                      onChange={handleChange("firstName")}
                      onKeyPress={PureTextValidator}
                      name="firstName"
                      value={
                        this.state.firstName || (selectedAddress && selectedAddress.name)
                      }
                    />
                    {this.state.NameError ? (
                      <p className="m-0 err_message">{locale.nameerror}</p>
                    ) : (
                      " "
                    )}
                  </div>
                  {/* Last Name */}
                  <div className="col-12 mb-4">
                    <TextFields
                      id="standard-lastName"
                      onKeyUp={(e) => this.movetoNext(e, "regPhoneInput")}
                      type="text"
                      label={locale?.LastNamec}
                      className={classes.textField}
                      margin="normal"
                      autofocus={false}
                      placeholder={locale.Name + "*"}
                      onChange={handleChange("lastName")}
                      variant="outlined"
                      onKeyPress={PureTextValidator}
                      name="lastName"
                      value={
                        this.state.lastName || (selectedAddress && selectedAddress.name)
                      }
                    />
                    {this.state.NameError ? (
                      <p className="m-0 err_message">{locale.nameerror}</p>
                    ) : (
                      " "
                    )}
                  </div>
                  {/* Mobile No: */}
                  <div className="col-12 mb-4">
                    <IntlTelInput
                      preferredCountries={[
                        selectedAddressFlag &&
                        selectedAddressFlag || DEFAULT_COUNTRY_CODE]}
                      defaultCountry={
                        selectedAddressFlag &&
                        selectedAddressFlag
                      }
                      defaultValue={
                        selectedAddress && selectedAddress.mobileNumberCode
                      }
                      css={["intl-tel-input", "form-control"]}
                      utilsScript={"libphonenumber.js"}
                      onSelectFlag={handleflag}
                      onPhoneNumberChange={handlephone(
                        "mobileNumber",
                        "mobileNumberCode"
                      )}
                      onKeyUp={(e) => this.movetoNext(e, "standard-Address")}
                      formatOnInit={false}
                      placeholder="Enter Number *"
                      id="mobileNumber"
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
                        <div className="col-12 err_message w-100 pr-3 py-1 m-0">
                          enter valid number
                        </div>
                      )}
                  </div>

                  <div className="mobile_line_height" />

                  <div className="col-12">
                    <p className="titlemain">{locale?.PAYMENTINFORMATION}</p>
                  </div>
                  {/* Address module */}
                  <div className="col-12 mb-4">
                    <div className="d-flex">
                      <div className="mb_location_img">
                        <img src={'https://e7.pngegg.com/pngimages/249/330/png-clipart-united-states-iphone-location-based-service-true-phantom-solutions-location-business-mobile-phones.png'} alt=""/>
                      </div>
                      <TextFields
                        id="standard-Address"
                        type="text"
                        multiline
                        rows={2}
                        maxRows={3}
                        label={locale?.Address}
                        className={`${classes.textField}`}
                        autofocus={false}
                        variant="outlined"
                        value={
                          addLine1 || this.props.MapData.address || this.props.selectedAddress.addLine1 || ""
                        }
                        onChange={handleChange("addLine1")}
                        name="addLine1"
                        margin="normal"
                        placeholder={locale?.EnterAddress}
                      />
                      <div className="change_address_mbl" onClick={onClose}>
                        <p className="m-0" >{locale?.edit}</p>
                      </div>
                    </div>
                  </div>
                  {/* Select Country */}
                  <div className="col-12 mb-4">
                    <SelectInput
                      // isMobilestyle={true}
                      // isMobile={isMobile}
                      confirmInput="true"
                      id="Country"
                      onKeyUp={(e) => this.movetoNext(e, "standard-city")}
                      placeholder={locale?.SelectCountry}
                      options={countriesOptions}
                      value={
                        country ||
                          (selectedAddress && selectedAddress.country)
                          ? {
                            label:
                              country ||
                              (selectedAddress &&
                                selectedAddress.country),
                            value:
                              country ||
                              (selectedAddress &&
                                selectedAddress.country),
                          }
                          : ""
                      }
                      onChange={this.handleChangeContries("country")}
                      name={locale?.country}
                    />
                  </div>
                  {/* Select City */}
                  <div className="col-12 mb-4">
                    <TextFields
                      value={city || (selectedAddress && selectedAddress.city) || ""}
                      id="standard-city"
                      onKeyUp={(e) => this.movetoNext(e, "standard-state")}
                      type="text"
                      label={locale?.EnterCity}
                      autofocus={false}
                      variant="outlined"
                      margin="normal"
                      onChange={handleChange("city")}
                      name="city"
                      placeholder={locale?.EnterCity}
                      className={classes.textField}
                    />

                  </div>
                  {/* Select State */}
                  <div className="col-12 mb-4">
                    <TextFields
                      value={
                        state || (selectedAddress && selectedAddress.state) || ""
                      }
                      id="standard-state"
                      onKeyUp={(e) => this.movetoNext(e, "standard-Zipcode")}
                      type="text"
                      label={locale?.EnterState}
                      className={classes.textField}
                      autofocus={false}
                      variant="outlined"
                      margin="normal"
                      onChange={handleChange("state")}
                      onKeyPress={PureTextValidator}
                      name="state"
                      placeholder={locale?.EnterState}
                    />
                  </div>
                  {/* Zipcode */}
                  <div className="col-12 mb-4">
                    <TextFields
                      value={
                        pincode ||
                        (selectedAddress && selectedAddress.pincode) || ""
                      }
                      id="standard-Zipcode"
                      type="text"
                      label={`Enter Zipcode `}
                      className={classes.textField}
                      autofocus={true}
                      variant="outlined"
                      margin="normal"
                      onChange={this.handleChange("pincode")}
                      onKeyPress={NumberValidator}
                      name="pincode"
                      placeholder="Enter Zipcode "

                    />
                  </div>

                  <div className="mobile_line_height" />

                  <div className="col-12">
                    <p className="titlemain">{locale?.addresstype}</p>
                  </div>
                  <div className="col-12">
                    <div className="d-flex justify-content-between w-100">
                      <div className="col-4  Address_btn">
                        <input
                          type="radio"
                          id="Home"
                          value={HOME_LABEL}
                          name="radio-group"
                          onChange={this.radioChange}
                          style={{ visibility: "hidden", padding: '9px 9px 9px 0px' }}
                        />
                        <label htmlFor="Home">{locale.home}</label>
                      </div>
                      <div className="col-4 Address_btn">
                        <input
                          type="radio"
                          id="Work"
                          value={WORK_LABEL}
                          name="radio-group"
                          onChange={this.radioChange}
                          style={{ visibility: "hidden", padding: '9px' }}
                        />
                        <label htmlFor="Work">{locale.work}</label>
                      </div>
                      <div className="col-4 Address_btn">
                        <input
                          type="radio"
                          id="Other"
                          value={OTHER_LABEL}
                          name="radio-group"
                          onChange={this.radioChange}
                          style={{ visibility: "hidden", padding: '9px' }}
                        />
                        <label htmlFor="Other">{locale?.Other}</label>
                      </div>
                    </div>
                    <div className="col-12 mt-3 p-0">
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
                  <div className="col-12 text-center w-100 Continue_btn">
                    {this.props.type ? (
                      <CircularProgressButton
                        buttonText={locale.updatebtn}
                        onClick={handleUpdatetedAddress}
                        loading={loading}
                        btnCss="w-100"
                        type={"submit"}
                        styles={{ height: "42px" }}
                      />
                    ) : (
                      <CircularProgressButton
                        buttonText={locale?.CONFIRMLOCATION}
                        onClick={handlenewdAddress}
                        btnCss="w-100"
                        loading={loading}
                        type={"submit"}
                        styles={{ height: "42px" }}
                        disabled={!this.state.isAddressFormValid}
                      />
                    )}
                  </div>

                </form>
              </div>
            </div>
          </Wrapper>
        )
          :
          (
            // Web View
            <Wrapper>
              <div className="address_checkout">
                {/* Header Module */}
                <div className="headerSectoin py-3 row m-0 align-items-center">
                  <div className="col-auto" onClick={onClose}>
                    <img
                      src={RIGHTARROW}
                      className="cursor"
                      size="16px"
                      alt=""
                    />

                  </div>
                  <div className="col pl-0">
                    <div className="">
                      <div className="col p-0 titleSection">{locale?.ConfirmAddress}</div>
                    </div>
                    <div className="subTitle">{locale?.addressMsgheader}</div>
                  </div>
                  <div className="col-auto d-flex">
                    <div className="activeCircle mr-2">1</div>
                    <div className="circleType">2</div>
                  </div>
                </div>
                <div className="py-2 px-0 col-12 Address_Form">
                  <form noValidate autoComplete="off">
                    <div className="row mx-0 Address_input">
                      {/* Name & Phone Number Module */}
                      <div className="col-6 mb-3">
                        <TextFields
                          id="standard-name"
                          type="text"
                          label={locale?.FristName}
                          className={classes.textField}
                          margin="normal"
                          autofocus={false}
                          placeholder={locale.Name + "*"}
                          variant="outlined"
                          onChange={handleChange("firstName")}
                          onKeyPress={PureTextValidator}
                          name="firstName"
                          value={
                            this.state.firstName
                          }
                        />
                        {this.state.NameError ? (
                          <p className="m-0 err_message">{locale.nameerror}</p>
                        ) : (
                          " "
                        )}
                      </div>

                      {/* Last Name */}
                      <div className="col-6 mb-3 pl-0">
                        <TextFields
                          id="standard-lastName"
                          type="text"
                          label={locale?.LastNamec}
                          className={classes.textField}
                          margin="normal"
                          autofocus={false}
                          placeholder={locale.Name + "*"}
                          onChange={handleChange("lastName")}
                          variant="outlined"
                          onKeyPress={PureTextValidator}
                          name="lastName"
                          value={
                            this.state.lastName
                          }
                        />
                        {this.state.NameError ? (
                          <p className="m-0 err_message">{locale.nameerror}</p>
                        ) : (
                          " "
                        )}
                      </div>

                      {/* Phone Number Module */}
                      <div className="col-6 position-relative mb-3 phoneInput">
                        <IntlTelInput
                          preferredCountries={[
                            selectedAddressFlag &&
                            selectedAddressFlag || DEFAULT_COUNTRY_CODE]}
                          defaultCountry={
                            selectedAddressFlag &&
                            selectedAddressFlag
                          }

                          defaultValue={
                            selectedAddress && selectedAddress.mobileNumberCode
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
                          placeholder={locale?.EnterNo}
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
                              {locale?.EnterValidNo}
                            </p>
                          )}
                      </div>
                    </div>

                    <div className="line_height" />

                    {/* Address Module */}
                    <div className="row mx-0 Address_input">
                      <div className="col-12 mb-3 position-relative addressTextInput">
                        <TextFields
                          id="standard-Address"
                          type="text"
                          label={locale?.Address}
                          className={`${classes.textField}`}
                          autofocus={false}
                          variant="outlined"
                          value={
                            addLine1 || this.props?.MapData?.address || this.props?.selectedAddress?.addLine1
                          }
                          onChange={handleChange("addLine1")}
                          name="addLine1"
                          margin="normal"
                          placeholder={locale?.EnterAddress}
                        />
                        <div className="change_address" onClick={onClose}>
                          <p className="m-0" style={{ color: THEME_COLOR }}> {locale?.change}</p>
                        </div>
                      </div>

                      {/* Country */}
                      <div className="col-6  mb-3">
                        <SelectInput
                          confirmInput="true"
                          placeholder={locale?.SelectCountry}
                          options={countriesOptions}
                          value={
                            country ||
                              (selectedAddress && selectedAddress.country)
                              ? {
                                label:
                                  country ||
                                  (selectedAddress &&
                                    selectedAddress.country),
                                value:
                                  country ||
                                  (selectedAddress &&
                                    selectedAddress.country),
                              }
                              : ""
                          }
                          onChange={this.handleChangeContries("country")}
                          name={locale?.country}
                        />
                      </div>

                      {/* Select City */}
                      <div className="col-6  mb-3 pl-0">
                        <TextFields
                          value={
                            city ||
                            (selectedAddress && selectedAddress.city || '')
                          }
                          id="standard-landmark"
                          type="text"
                          label={locale?.EnterCity}
                          className={classes.textField}
                          autofocus={false}
                          variant="outlined"
                          margin="normal"
                          onChange={handleChange("city")}
                          name="city"
                          // className="inputFields"
                          placeholder={locale?.EnterCity}
                        />

                      </div>
                    </div>

                    {/* Enter State */}
                    <div className="row mx-0 Address_input">
                      <div className="col-6 mb-3">
                        <TextFields
                          value={
                            state || (selectedAddress && selectedAddress.state || '')
                          }
                          id="standard-landmark"
                          type="text"
                          label={locale?.EnterState}
                          className={classes.textField}
                          autofocus={false}
                          variant="outlined"
                          margin="normal"
                          onChange={handleChange("state")}
                          onKeyPress={PureTextValidator}
                          name="state"
                          placeholder={locale?.EnterState}
                        />
                      </div>
                      {/* LANDMARK code */}
                      <div className="col-6 mb-3 pl-0">
                        <TextFields
                          value={
                            landmark ||
                            (selectedAddress && selectedAddress.landmark)
                          }
                          id="standard-landmark"
                          type="text"
                          label={locale?.EnterLandMark}
                          className={classes.textField}
                          autofocus={false}
                          variant="outlined"
                          margin="normal"
                          onChange={handleChange("landmark")}
                          name="landmark"
                          placeholder={locale?.EnterLandMark}
                        />

                      </div>
                    </div>

                    <div className="row mx-0">
                      {/* ZIPCODE Module */}
                      <div className="col-6 mb-3 pl-3">
                        <TextFields
                          value={
                            pincode ||
                            (selectedAddress && selectedAddress.pincode || '')
                          }
                          id="standard-Zipcode"
                          type="text"
                          label={locale?.EnterZipCode}
                          className={classes.textField}
                          autofocus={true}
                          variant="outlined"
                          margin="normal"
                          onChange={this.handleChange("pincode")}
                          onKeyPress={NumberValidator}
                          name="pincode"
                          // className="inputFields"
                          placeholder={locale?.EnterZipCode}
                        />
                      </div>

                    </div>
                  </form>
                </div>

                <div className="line_height" />
                {/* Footer Module */}
                <div className="col-12">
                  <p className="titlemain">{locale?.LocationInfo}</p>
                  <form id="address-type-section-form">
                    <label className="input_lable m-0" style={{ color: "var(--font-color-grey)" }}>
                      {locale?.addresstype} <span className="mandetory">*</span>
                    </label>

                    <div className="row mx-0 my-2 align-items-center">
                      <div className="col-12">
                        <div className="row justify-content-between">
                          <div className="col-2 Address_btn">
                            <input
                              type="radio"
                              id="Home"
                              value={HOME_LABEL}
                              name="radio-group"
                              onChange={this.radioChange}
                              style={{ visibility: "hidden" }}
                            />
                            <label htmlFor="Home">{locale?.home}</label>
                          </div>
                          <div className="col-2 Address_btn">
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
                          <div className="col-2 Address_btn">
                            <input
                              type="radio"
                              id="Other"
                              value={OTHER_LABEL}
                              name="radio-group"
                              onChange={this.radioChange}
                              style={{ visibility: "hidden" }}
                            />
                            <label htmlFor="Other">{locale?.Other}</label>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="row mx-0 my-2 mt-4 align-items-center">
                      <div className="col-6 p-0">
                        <InputBox
                          className="otherLabel"
                          style={{ display: "none" }}
                          id={"otherLabel"}
                          placeholder={locale?.Example}
                          onChange={this.handleOtherLabel}
                        />
                      </div>
                    </div>
                  </form>
                </div>

                {/* Button Module */}
                <div className="col-12">
                  <div className="row Address_Form pb-4 pt-2 justify-content-center">
                    <div className="col-6 text-center Saveaddress_btn">
                      {this.props.type ? (
                        <CircularProgressButton
                          buttonText={locale?.updatebtn}
                          onClick={handleUpdatetedAddress}
                          // disabled={!this.state.isAddressFormValid}
                          loading={loading}
                          type={"submit"}
                          styles={{ height: "42px" }}
                        />
                      ) : (
                        <CircularProgressButton
                          buttonText={locale?.savebtn}
                          onClick={handlenewdAddress}
                          loading={loading}
                          type={"submit"}
                          styles={{ height: "42px" }}
                          disabled={!this.state.isAddressFormValid}
                        />
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </Wrapper>
          )

        }


        {/* Error Module */}
        {this.state.errStatus ? (
          <div className="error_module">
            <div className="error_cotainer">
              <p className="error_text">
                {locale?.OppsWenot}{" "}
              </p>
            </div>
          </div>
        ) : (
          ""
        )}
        <CustomSnackbars
          onRef={(ref) => (this.SBarRef = ref)}
          vertical={this.state.vertical}
          horizontal={this.state.horizontal}
          message={this.state.snackbarMsg}
          variant={this.state.variant}
          timeout={this.state.timeout}
        />

        <style jsx>{`
              .phoneInput :global(.iti-flag:before){
                content: "";
                position: absolute;
                height: 30px;
                top: -7px;
                width: 300%;
              }
              .titlemain {
                font-family: ${FONT_FAMILY};

                color:var(--font-color);
              }
              .address_checkout {
                width: 600px;
                height: auto;
              }
              .phoneInput ::placeholder {
                color:red!important;
              }

              .addressTextInput :global(.MuiInputBase-input){
                padding: 14px 65px 14px 14px;
                overflow: hidden;
                text-overflow: ellipsis;
                white-space: nowrap;
              }
             
              .mandetory {
                color: ${RED_COLOR};
              }
              .Location-info {
                color: var(--font-color);
                font-weight: 300;
                font-size:15px;

              }

              .err_message {
                font-size: 12px;
                color: red;
                // font-weight: 500;
              }
              .change_address{
                font-family: ${FONT_FAMILY};
              }
              .change_address p{
                color: rgb(182, 129, 80);
                //font-weight: 600;
                position: absolute;
                right: 27px;
                top: 12px;
                background: var(--background-light);
                z-index: 1;
                padding-left: 7px;
                padding-right: 8px;
                cursor: pointer;
              }
              .deliver_address img {
                font-size: 20px;
                cursor: pointer;
              }

              .deliver_address p {
                font-size: 17px;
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
              :global(.intl-tel-input.allow-dropdown.separate-dial-code
                  .selected-flag) {
                background-color: transparent !important;
              }
              :global(.intl-tel-input .selected-flag) {
                padding: 0 0 0 14px !important;
              }
              :global(.intl-tel-input .selected-flag .iti-flag:before ) {
                background:;
              }
              :global(.intl-tel-input) {
                width: 100% !important;
              }
              :global(.intl-tel-input input::placeholder) {
                color:var(--font-color) !important;
              }
              .error_text {
                color: white;
                padding: 10px 40px;
                font-size: 15px;
                margin-top: 20px;
              }
              .loader_css {
                position: absolute;
                right: 26px;
                top: 37px;
              }
              :global(.loader_css .MuiCircularProgress-colorPrimary) {
                color: ${THEME_COLOR} !important;
              }
              .MuiDialog-paperWidthSm {
                max-width: inherit !important;
              }

              :global(.MuiDialog-paperScrollPaper) {
                max-height: inherit !important;
              }
              
              .Address_Form > div input {
                width: 100%;
                border: 1px solid #d4d5d9;
                padding: 8px 10px;
                font-size: 13px;
                color: #7e808c;
                // font-weight: 500;
                border-radius: 19px;
              }
              .Address_btn [type="radio"]:checked + label:before{
                border: 2px solid #F6CD46;
              }

                .titleSection{
                  font-size: 18px;
                  // font-weight: 800;
                  text-transform: uppercase;
                  color: var(--font-color);
                  font-family: ${FONT_FAMILY};
                }
                .subTitle{
                  color: #B6B8CE;
                  font-family: ${FONT_FAMILY_NEWS};
                }
                .activeCircle{
                  border: 1px solid ${THEME_COLOR};
                  height: 20px;
                  width: 20px;
                  display: flex;
                  align-items: center;
                  justify-content: center;
                  border-radius: 33px;
                  background: ${THEME_COLOR};
                  color: var(--black-color);
                }
                .circleType{
                  border: 1px solid ${THEME_COLOR};
                  height: 20px;
                  width: 20px;
                  display: flex;
                  align-items: center;
                  justify-content: center;
                  border-radius: 33px;
                  background: ${THEME_COLOR};
                  color: #fff;
                }

              .Address_Form textarea {
                width: 100%;
                border: 1px solid #d4d5d9;
                padding: 8px 10px;
                font-size: 13px;
                color: #7e808c;
                // font-weight: 500;
                border-radius: 19px;
              }
              
              .line_height {
                background:var(--border-light);
                height: 10px;
                margin-bottom: 15px;
              }
              .mobile_line_height {
                background: var(--border-light);
                height: 7px;
                margin:20px 0;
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

              .address_type {
                font-size: 13px;
              }
              .Saveaddress_btn button {
                color: var(--black-color) !important;
                font-family: ${FONT_FAMILY};
              }

              .Address_Form :global(.inputFields) {
                width: 100%;
                border: 1px solid rgb(212, 213, 217);
                padding: 8px 16px;
                font-size: 13px;
                color: #000;
                // font-weight: 500;
                text-transform: capitalize;
                border-radius: 19px;
              }

              :global(.otherLabel) {
                width: 100%;
                border: 1px solid var(--comman-border);
                background:var(--background-light);
                padding: 8px 10px;
                font-size: 13px;
                color: var(--font-color);
                // font-weight: 500;
                border-radius: 24px;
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
                color: ${THEME_COLOR};
              }

              .Address_Form :global(#regPhoneInput) {
                width: 100%;
                border: 1px solid var(--font-color-grey);
                background:var(--background-light);
                height: 43px;
                font-size: 13px;
                color: var(--font-color);
                // font-weight: 500;
                border-radius: 4px;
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
                color: var(--font-color);
              }
              :global(.crossIcon > div img) {
                right: 10px !important;
              }
              .mbl_label{
                font-family: ${FONT_FAMILY};
                color: #B6B8CE;
              }
              .Continue_btn{
                position: fixed;
                bottom: 0;
                z-index: 99;
              }
              .address_mbl_checkout{
                padding-bottom: 18vw;
              }
              .input_lable_select{
                font-size: 10px;
                font-weight: 300;
                position: absolute;
                z-index: 1;
                background: var(--background-light);
                top: -8px;
                // left: 22px;
                padding: 0px 0px;
                margin-left:10px;
                color: var(--font-color);
              }
              .address_mbl_form{
                margin-top:20px;
              }
              .address_mbl_form .titlemain{
                font-size:18px;
                text-transform:uppercase;
                margin-bottom:28px;
              }
              .address_mbl_form :global(#regPhoneInput) {
                width: 100%;
                border: 1px solid #C9CBDD;
                background:var(--background-light);
                height: 43px;
                font-size: 13px;
                color: var(--font-color);
                // font-weight: 500;
                border-radius: 4px;
              }
              .address_mbl_form .mb_location_img{
                width:100px;
                height:70px;
                margin-right:15px;
              }
              .address_mbl_form .mb_address{
                height:70px;
              }
              .address_mbl_form .mb_location_img img{
                width:100%;
                height:100%;
              }
              .address_mbl_form .change_address_mbl p {
                color: ${THEME_COLOR};
                //font-weight: 600;
                position: absolute;
                left : 112px;
                top: 45px;
                z-index: 1;
                padding-left: 7px;
                padding-right: 8px;
                cursor: pointer;
              }
              :global(.address_mbl_form .otherLabel){
                border:1px solid #C9CBDB !important;
                border-radius:4px;
              }
            `}</style>
      </Wrapper>
    );

  }
}

const mapStateToProp = (state) => {
  return {
    firstName: state.confirmAddressData.addFirstname,
    lastName: state.confirmAddressData.addLastname,
    addNum: state.confirmAddressData.addNu,
    locale: state.locale,
  };
};

export default connect(mapStateToProp)(
  GoogleApiWrapper({
    apiKey: GEOLOCATION_TEST_KEY,
  })(withStyles(styles)(ConfirmAddress))
);
