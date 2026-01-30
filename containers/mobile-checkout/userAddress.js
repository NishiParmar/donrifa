import React from "react";
import _JSXStyle from "styled-jsx/style";
import Router from "next/router";
import Head from "next/head";
import { connect } from "react-redux";

// Wrapper Components
import Wrapper from "../../hoc/wrapper";

// Imported Components
import StaticMobileHeader from "../header/static-mobile-header";

// Material-UI Components
import { withStyles } from "@material-ui/core/styles";
import Radio from "@material-ui/core/Radio";
import RadioGroup from "@material-ui/core/RadioGroup";
import FormControlLabel from "@material-ui/core/FormControlLabel";
import FormControl from "@material-ui/core/FormControl";

// International-Tel-Input
import IntlTelInput from "react-intl-tel-input";

// Img && Color
import { DEFAULT_COUNTRY_CODE, RIGHTARROW, THEME_COLOR, WHITE_COLOR } from "../../lib/config";

// Validation Moudule
import {
  PureTextValidator,
  NumberValidator,
  validatePhoneNumber,
} from "../../lib/validation/validation";

// Services Components
import {
  NAME,
  PINCODE,
  LOCALITY,
  STATE,
  CITY,
  COUNTRY,
  HOME,
  WORK,
  FLAT_NO,
} from "../../lib/input-control-data/input-definitions";
import CircularProgressButton from "../../components/loader/progress-loader";
import { patchAddress, postAddress } from "../../services/address";
import { DEFAULT_ADDRESS } from "../../fixtures/address/labels";
import SelectInput from "../../components/selectInput/selectInput";
import { getCountries } from "../../services/generic";
import MobileSelectInput from "../../components/selectInput/mobileSelectInput";
import { getCityFromGoogle, getCountryFromGoogle, getStateFromGoogle } from "../../lib/location/location";

const styles = (theme) => ({
  container: {
    display: "flex",
    flexWrap: "wrap",
  },
  textField: {
    width: "100%",
    margin: 0,
  },
  dense: {
    marginTop: 19,
  },
  menu: {
    width: 200,
  },
  progress: {
    margin: theme.spacing(2),
  },
  root: {
    display: "flex",
    justifyContent: "center"
  },
  formControl: {
    margin: 0,
    width: '100%'
  },
  labelRoot:{
    label:{
      fontSize: '12px',
    },
    '&, &.MuiTypography-root': {
      fontSize: '12px',
      color: '#000',
      margin: '0px'
    },
    '& .MuiTypography-root': {
      fontSize: '12px',
      color: '#000',
      margin: '0px'
    },
    '&, &.Mui-checked': {
      color: THEME_COLOR,
    },
    '& .Mui-checked': {
      color: THEME_COLOR,
    },
  },
  checked:{
    color: THEME_COLOR,
  },
  group: {
    margin: 0,
  },
});

let tempsignUpPayload = {};
// let tempaddressPayload = {};

class UserAddress extends React.Component {
  state = {
    radioValue: "",
    addressPayload: {},
    isAddressFormValid: false,
    loading: false,
    pinValidate: false,
    typingTimeout: 0
  };

  componentDidMount() {
    const { selectedAddress } = this.props;
    // tempaddressPayload = {};

    this.handleGetCountries()
    tempsignUpPayload = {};
    tempsignUpPayload.tagged =
      (selectedAddress && selectedAddress.taggedAs) || "1";
    tempsignUpPayload.taggedAs =
      (selectedAddress && selectedAddress.taggedAs) || "Home";

    if (this.props.type == 1) {
      this.setState({
        addressPayload: {},
        selectedAddressInState: selectedAddress,
      });
    } else {
      this.setState({
        addressPayload: {},
        selectedAddress: {},
      });
    }

    setTimeout(() => {
      if (selectedAddress && selectedAddress.taggedAs && this.props.type == 1) {
        if (selectedAddress && selectedAddress.taggedAs == "Home") {
          this.setState({
            radioValue: "Home",
            showOther: false,
          });
        } else if (selectedAddress && selectedAddress.taggedAs == "Office") {
          this.setState({
            radioValue: "Office",
            showOther: false,
          });
        } else {
          this.setState({
            radioValue: "Other",
            showOther: true,
            otherLableValue: selectedAddress && selectedAddress.taggedAs,
          });
        }
      }
    }, 500);

    this.attachPhoneEvent(); // Phone Number Number Validation
  }

  // Validation Module's
  attachPhoneEvent = () => {
    validatePhoneNumber("regPhoneInput");
    validatePhoneNumber("AlterregPhoneInput");
  };

  // PinCode Google API get Lat and Long
  handlePinChange = (name) => (event) => {
    const zipcode = event.target.value;
    var lat = "";
    var lng = "";
    tempsignUpPayload["pincode"] = zipcode;
    this.setState({ addressPayload: tempsignUpPayload })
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
              // if (resLength <= 5) {
              //   tempsignUpPayload["city"] = results[0].address_components[resLength - 3].long_name
              //   tempsignUpPayload["state"] = results[0].address_components[resLength - 5].long_name
              //   tempsignUpPayload["country"] = results[0].address_components[resLength - 2].long_name
              //   tempsignUpPayload["pincode"] = zipcode;

              //   this.setState(
              //     {
              //       addressPayload: tempsignUpPayload,
              //       pinValidate: true,
              //     },
              //     () => {
              //       this.checkIfAddressFormValid();
              //     }
              //   );
              // } else {
              //   tempsignUpPayload["city"] = results[0].address_components[resLength - 5].long_name
              //   tempsignUpPayload["state"] = results[0].address_components[resLength - 3].long_name
              //   tempsignUpPayload["country"] = results[0].address_components[resLength - 2].long_name
              //   tempsignUpPayload["pincode"] = zipcode;

              //   this.setState(
              //     {
              //       addressPayload: tempsignUpPayload,
              //       pinValidate: true,
              //     },
              //     () => {
              //       this.checkIfAddressFormValid();
              //     }
              //   );
              // }

              tempsignUpPayload["city"] =
              getCityFromGoogle(results[0].address_components);
              tempsignUpPayload["state"] =
              getStateFromGoogle(results[0].address_components)
              tempsignUpPayload["country"] =
              getCountryFromGoogle(results[0].address_components);
              tempsignUpPayload["pincode"] = zipcode;

            this.setState(
              {
                addressPayload: tempsignUpPayload,
                pinValidate: true,
                pinLoding: false,
              },
              () => {
                this.checkIfAddressFormValid();
              }
            );
            }
          });
        }
      });
    } else {
      tempsignUpPayload["pincode"] = zipcode;
      this.setState(
        {
          addressPayload: tempsignUpPayload,
          pinValidate: true,
        },
        () => {
          this.checkIfAddressFormValid();
        }
      );
    }



  };
  handleAccordingLt = (lat, lng) => {

  }
  // Input Change Module
  handleChange = (name) => (event) => {
    let inputControl = event.target;
    tempsignUpPayload[[name]] =
      event.target.value && event.target.value.length > 0
        ? event.target.value
        : " ";

    this.checkIfAddressFormValid();

    this.setState({
      addressPayload: tempsignUpPayload,
      [inputControl.name]: true,
    });
  };

  handleSetCountry = (responce) => {
    let DefaultContry = responce.find((item) => item.countryCode == DEFAULT_COUNTRY_CODE)
    tempsignUpPayload[['country']] =
      DefaultContry.countryName
    this.setState({ addressPayload: tempsignUpPayload })
  }

  // Function for input type
  handleChange = (name) => (event) => {
    let inputControl = name == "country" ? event && event.label ? event : event.target : event.target;
    if (name == "country") {
      tempsignUpPayload[[name]] =
        event && event.label ? event.label : event.target.value
    } else {

      tempsignUpPayload[[name]] =
        event.target.value && event.target.value.length > 0
          ? event.target.value
          : " ";
    }
    this.props.UserAddress && this.props.UserAddress.length >= 1
      ? (tempsignUpPayload["default"] = false)
      : (tempsignUpPayload["default"] = true);

    this.checkIfAddressFormValid();
    this.setState({
      addressPayload: tempsignUpPayload,
      [inputControl.name]: true,
    });
  };

  handleGetCountries = () => {
    getCountries()
      .then((res) => {
        if (res.status == 200) {
          this.setState({
            CountriesArr: res && res.data && res.data.data,
          }, () => {
            this.handleSetCountry(this.state.CountriesArr)
          });
        }
      })
      .catch((err) => {
      });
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
          useriso: number.iso2,
        },
        () => {
          tempsignUpPayload[[mobile]] = this.state.UserNumber || " ";
          tempsignUpPayload[[countryCode]] = "+" + this.state.cCode;
          tempsignUpPayload["mobileNumberSortCode"] = this.state.useriso;
          this.checkIfAddressFormValid();
          this.setState({ addressPayload: tempsignUpPayload });
        }
      );
    };

  // Radio Button Change Module
  handleChangeRadio = (event) => {
    this.setState({ radioValue: event.target.value }, () => {
      switch (this.state.radioValue) {
        case "Home":
          this.setState({ showOther: false });
          tempsignUpPayload["tagged"] = 1;
          tempsignUpPayload["taggedAs"] = "Home";
          break;

        case "Office":
          this.setState({ showOther: false });
          tempsignUpPayload["tagged"] = 2;
          tempsignUpPayload["taggedAs"] = "Office";
          break;

        case "Other":
          this.setState({ showOther: true });
          tempsignUpPayload["tagged"] = 3;
          tempsignUpPayload["taggedAs"] = this.state.otherLableValue;
          break;
      }

      this.setState({
        addressPayload: tempsignUpPayload,
      });
    });
  };

  // other label onChange Module
  handleOtherLabel = (event) => {
    let inputControl = event.target;

    tempsignUpPayload["taggedAs"] =
      event.target.value && event.target.value.length > 0
        ? event.target.value
        : " ";

    this.setState({
      addressPayload: tempsignUpPayload,
      otherLableValue: event.target.value,
      [inputControl.name]: true,
    });
  };

  // Checking the Validation
  checkIfAddressFormValid = () => {
    let isAddressFormValid = false;
    const { selectedAddress } = this.props;
    const { addressPayload } = this.state;

    isAddressFormValid =
      (this.state["name"] == true ||
        (selectedAddress && selectedAddress.name)) &&
        this.state.addressPayload?.addLine1 &&
        this.state.addressPayload?.city &&
        this.state.addressPayload?.country &&
        // this.state.addressPayload?.flatNumber &&

        this.state.addressPayload?.pincode &&
        this.state.addressPayload?.state &&
        this.state.isPhoneValid
        ? true
        : false;
    this.setState({ isAddressFormValid: isAddressFormValid });
  };

  // Start Loader
  startLoading = () => {
    this.setState({ loading: true });
  };

  // Stop Loader
  stopLoading = () => {
    this.setState({ loading: false });
  };

  // Post Address API Call
  handleAddAddress = () => {
    let tempPayload = Object.assign({}, this.state.addressPayload);

    tempPayload["addressId"] ? delete tempPayload["addressId"] : "";

    this.props.userAddress && this.props.userAddress.length < 1
      ? (tempPayload["default"] = "default" == DEFAULT_ADDRESS ? true : "")
      : "";

    delete tempPayload["tagged"];
    delete tempPayload["mbxAddressId"];

    this.startLoading();

    this.setState({ addressPayload: tempPayload }, () => {
      postAddress(this.state.addressPayload)
        .then((data) => {
          this.props.getUserAddress();
          this.stopLoading();
          this.props.onClose();
        })
        .catch((err) => {
          this.stopLoading();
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
        });
    });
  };

  // Patch Address API Call
  handlePatchAddress = () => {
    this.startLoading();

    let addressPayload = {
      ...this.props.selectedAddress,
      ...this.state.addressPayload,
      addressId: this.props.selectedAddress._id,
      city:
        this.props.selectedAddress.cityName ||
        this.state.city ||
        this.props.selectedAddress.city,
    };

    delete addressPayload["_id"];
    delete addressPayload["userType"];
    delete addressPayload["createdTimeStamp"];
    delete addressPayload["cityId"];
    delete addressPayload["cityName"];
    delete addressPayload["createdIsoDate"];
    delete addressPayload["countryId"];
    delete addressPayload["countryName"];
    delete addressPayload["shopifyStoreId"];
    delete addressPayload["zoneId"];
    delete addressPayload["zoneName"];
    delete addressPayload["mbxAddressId"];
    delete addressPayload["tagged"];

    !addressPayload["pincode"] ? delete addressPayload["pincode"] : "";

    patchAddress(addressPayload)
      .then((data) => {
        this.props.getUserAddress();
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

  render() {
    const { type, classes, selectedAddress } = this.props;
    const { UserNumber, loading, isPhoneValid, CountriesArr } = this.state;
    const {
      handleChange,
      handleflag,
      handlephone,
      handlePinChange,
      handleAddAddress,
      handlePatchAddress,
    } = this;
    const {
      name,
      mobileNumber,
      pincode,
      locality,
      city,
      state,
      landmark,
      flatNumber,
      addLine1,
      country
    } = this.state.addressPayload;
    const countriesOptions =
      CountriesArr &&
      CountriesArr.map((data) => ({
        value: data._id,
        label: data.countryName,
      }));
    return (
      <Wrapper>
        <Head>
          <link rel="stylesheet" href="/static/css/other/phone-input.css" />
        </Head>

        <div className="address_container">
          {/* Header Module */}
          <StaticMobileHeader
            HeaderName={type == 0 ? "Add Address" : "Edit Address"}
            onClose={this.props.onClose}
            img={RIGHTARROW}
          />

          {/* Body Module */}
          <div className="address_cotainer">
            {/* Name Module */}
            <div className="col-12 address_input">
              <label>
                <span className="addressTitles"> Name </span><span className="mandetory">*</span>
              </label>
              <input
                label="Name *"
                className={"c_textField"}
                value={name || (selectedAddress && selectedAddress.name)}
                onChange={handleChange("name")}
                margin="normal"
                onKeyPress={PureTextValidator}
                name="name"
                autoFocus={true}
                placeholder="Enter Name"
              />
            </div>

            {/* Phone Number Module */}
            <div className="col-12 address_input mobile_input">
              <label>
                <span className="addressTitles">Phone Number</span><span className="mandetory">*</span>
              </label>
              <IntlTelInput
                defaultValue={selectedAddress && selectedAddress.mobileNumber}
                value={
                  mobileNumber ||
                  (selectedAddress && selectedAddress.mobileNumber)
                }
                name="phoneNum"
                containerClassName="intl-tel-input"
                defaultCountry="in"
                inputClassName="form-control phoneinputBox"
                placeholder={"Enter Phone Number"}
                onSelectFlag={handleflag}
                onPhoneNumberChange={handlephone(
                  "mobileNumber",
                  "mobileNumberCode"
                )}
                formatOnInit={true}
                separateDialCode={true}
                maxLength="10"
                fieldId={"regPhoneInput"}
              />

              {UserNumber && UserNumber.length > 1 && !isPhoneValid && (
                <p className="err_message w-100 pr-3 position-absolute text-center m-0">
                  Enter Valid Number
                </p>
              )}
            </div>

            {/* Line Module */}
            <div className="line_break " />

            <div className="col-12 address_input">
              <label>
                <span className="addressTitles">Country</span> <span className="mandetory">*</span>
              </label>

              <MobileSelectInput
                personalInfo="true"
                placeholder="Select Country"
                options={countriesOptions}
                isMobile={true}
                value={
                  country ||
                    (selectedAddress && selectedAddress.country) ?
                    {
                      label: country ||
                        (selectedAddress && selectedAddress.country),
                      value: country ||
                        (selectedAddress && selectedAddress.country)
                    }
                    : ""

                }
                onChange={handleChange("country")}
                name="country"
              />
            </div>
            {/* PinCode Module */}
            <div className="col-12 address_input">
              <label>
                <span className="addressTitles">Zipcode</span> <span className="mandetory">*</span>
              </label>
              <input
                value={pincode || (selectedAddress && selectedAddress.pincode)}
                margin="normal"
                onChange={handlePinChange("pincode")}
                onKeyPress={NumberValidator}
                name="pincode"
                placeholder="Enter Zipcode"
              />
            </div>
            <div className="col-12 address_input">
              <label>
                <span className="addressTitles">Address{" "}</span>
                <span className="mandetory">*</span>
              </label>
              <input
                value={
                  addLine1 || (selectedAddress && selectedAddress.addLine1)
                }
                onChange={handleChange("addLine1")}
                name="addLine1"
                margin="normal"
                placeholder="Enter Address"
              />
            </div>

            {/* City Module */}
            <div className="col-12 address_input">
              <label>
                <span className="addressTitles">City</span> <span className="mandetory">*</span>
              </label>
              <input
                value={city || (selectedAddress && selectedAddress.city)}
                margin="normal"
                onChange={handleChange("city")}
                onKeyPress={PureTextValidator}
            
                name="city"
                placeholder="Enter City"
              />
            </div>

            {/* State Module */}
            <div className="col-12 address_input">
              <label>
                <span className="addressTitles">State</span> <span className="mandetory">*</span>
              </label>
              <input
                value={state || (selectedAddress && selectedAddress.state)}
                margin="normal"
                onChange={handleChange("state")}
                onKeyPress={PureTextValidator}

                name="state"
                placeholder="Enter State"
              />
            </div>

            {/* Landmark Module */}
            <div className="col-12 address_input">
              <label className="addressTitles">Landmark</label>
              <input
                value={
                  landmark || (selectedAddress && selectedAddress.landmark)
                }
                margin="normal"
                onChange={handleChange("landmark")}
                name="landmark"
                placeholder="Enter Landmark"
              />
            </div>
            {/* Flat No / House No / Buliding Name Module */}
            <div className="col-12 address_input">
              <label className="addressTitles"> Flat number / Floor Number / Street No / Street Name{" "}</label>
              <input
                value={
                  flatNumber || (selectedAddress && selectedAddress.flatNumber)
                }
                onChange={handleChange("flatNumber")}
                margin="normal"
                name={FLAT_NO}
                placeholder="Enter Street No"
              />
            </div>
            {/* Area / Street Name / Village Name Module */}
            {/* Line Module */}
            <div className="line_break " />

            {/* Radio Button Module */}
            <div className={this.state.showOther ? "col-12" : "col-12 btn_spacing"}>
              <p className="mb-2 address_type addressTitles">Address Type</p>
              <form id="address-type-section-form">
                <div className={classes.root}>
                  <FormControl
                    component="fieldset"
                    className={classes.formControl}
                  >
                    <RadioGroup
                      aria-label="Address"
                      className={classes.group}
                      value={this.state.radioValue}
                      onChange={this.handleChangeRadio}
                    >
                      <div className="d-flex justify-content-between">
                        <div className="col-4 pr-2 pl-0 d-flex justify-content-start">
                          <FormControlLabel
                            value="Home"
                            control={<Radio style={{ padding: '9px 9px 9px 0px' }} />}
                            className={classes.labelRoot}
                            label="Home"
                          />
                        </div>
                        <div className="col-4 px-2 d-flex justify-content-center">
                          <FormControlLabel
                            value="Office"
                            className={classes.labelRoot}
                            control={<Radio style={{ padding: '9px' }} />}
                            label="Office"
                          />
                        </div>
                        <div className="col-4 px-2 d-flex justify-content-end">
                          <FormControlLabel
                            value="Other"
                            className={classes.labelRoot}
                            control={<Radio style={{ padding: '9px' }} />}
                            label="Other"
                          />
                        </div>
                      </div>
                    </RadioGroup>
                  </FormControl>
                </div>
              </form>
            </div>

            {this.state.showOther ? (
              <div className="my-3 btn_spacing">
                <div className="col-12 address_input">
                  <label className=" address_type addressTitles">Enter Address</label>
                  <input
                    value={this.state.otherLableValue}
                    margin="normal"
                    onChange={(e) => this.handleOtherLabel(e)}
                    name="pincode"
                    placeholder="Enter Address"
                  />
                </div>
              </div>
            ) : (
              ""
            )}

            {/* btn Module */}
            <div className="col-12 save_mobilebtn">
              <CircularProgressButton
                buttonText={"Save"}
                onClick={type == 1 ? handlePatchAddress : handleAddAddress}
                loading={loading}
                type={"submit"}
                disabled={type == 1 ? false : !this.state.isAddressFormValid}
              />
            </div>
          </div>
        </div>
        <style jsx>
          {`
            .address_container {
              width: 100vw;
              height: 100vh;
            }

            .line_break {
              background: #f8f8f8;
              height: 10px;
              margin-bottom: 10px;
            }

            .address_input {
              padding-bottom: 15px;
            }

            :global(.mobile_input > div) {
              width: 100%;
              height: 39px;
            }

            :global(.mobile_input input) {
              font-size: 12px;
              padding-top: 19px!important;
              padding-bottom: 19px;
            }
            

            :global(.mobile_input .intl-tel-input > input) {
              border-radius: 33px;
            }

            .address_input label {
              display: block;
              font-size: 14px;
            }

            .err_message {
              font-size: 12px;
              color: red;
              // font-weight: 500;
            }

            .mandetory {
              color: red;
            }

            .address_input input {
              width: 100%;
              border: 1px solid #ccc;
              height: 40px;
              padding: 0 10px;
              //font-weight: 900;
              border-radius: 33px;
            }

            .addressTitles{
              color: #B6B8CE!important;
              font-size: 11px!important;
            }

            :global(.save_mobilebtn) {
              position: fixed;
              bottom: 0;
              z-index: 99;
              background: ${WHITE_COLOR};
            }

            :global(.save_mobilebtn > div > div > button) {
              height: 40px;
              border-radius: 25px;
              width: 100%;
            }

            .address_cotainer {
              padding-top: 75px;
            }

            .btn_spacing {
              padding-bottom: 60px;
            }

            .address_type {
              font-size: 13px;
            }
          `}
        </style>
      </Wrapper>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    selectedLang: state.selectedLang,
    locale: state.locale,
    currentLocation: state.currentLocation,
    myCart: state.myCart,
    userProfileData: state.userProfileData,
  };
};

export default connect(mapStateToProps)(withStyles(styles)(UserAddress));
