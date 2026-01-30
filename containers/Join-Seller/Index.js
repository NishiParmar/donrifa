// Main React Components
import React, { Component } from "react";
import Router from "next/router";
import { connect } from "react-redux";
import _JSXStyle from "styled-jsx/style";

// Wrapper component
import Wrapper from "../../hoc/wrapper";

// asstes and colors
import {
  THEME_COLOR,
  LIGHTGREY_COLOR,
  FONTGREY_COLOR,
  WHITE_COLOR,
  FILE_UPLOAD_SIZE,
  Num,
} from "../../lib/config";

// react Select components
import Select from "react-select";

// react-otp from npm package
import OtpInput from "react-otp-input";

// International-Tel-Input from npm package
import IntlTelInput from "react-intl-tel-input";

// Material-UI Components
import { withStyles } from "@material-ui/core/styles";
import green from "@material-ui/core/colors/green";
import FormGroup from "@material-ui/core/FormGroup";
import FormControlLabel from "@material-ui/core/FormControlLabel";
import Checkbox from "@material-ui/core/Checkbox";
import CheckBoxOutlineBlankIcon from "@material-ui/icons/CheckBoxOutlineBlank";
import CheckBoxIcon from "@material-ui/icons/CheckBox";
import Favorite from "@material-ui/icons/Favorite";
import FavoriteBorder from "@material-ui/icons/FavoriteBorder";

// Imported Components
import NormalTabs from "../../components/tabs/normal-tabs";
import LocationSearchInput from "../location/location-search-box";
import CircularProgressButton from "../../components/button-loader/button-loader";
import fileUploadersignup from "../../lib/file-manager/file-manager-signup";
import {
  authUserStoreSignUp,
  authUserStoreSellerdata,
} from "../../services/userAuth";
import { getCookie } from "../../lib/session";
import Snackbar from "../../components/snackbar-new/snackbar";

// Validation functions
import {
  matchPasswordValidator,
  validatePhoneNumber,
  PureTextValidator,
  requiredValidator,
} from "../../lib/validation/validation";

// Input Definitions
import {
  F_NAME,
  L_NAME,
  EMAIL,
  COUNTRY,
  PASSWORD,
  MOBILE,
  COUNTRY_CODE,
  CONF_PASS,
} from "../../lib/input-control-data/input-definitions";
import {
  setupToken,
  setupUserLocation,
  setupUserCity,
  setupUserType,
  setupUserId,
} from "../../lib/data-handler/data-handler";

// Action Module
import { setUserProfile } from "../../redux/actions/profile/profile";

// Smoth Scrolling Module
import { Link } from "react-scroll";

const styles = (theme) => ({
  root: {
    display: "flex",
  },
  formControl: {
    margin: 0,
  },
  group: {
    margin: 0,
  },
  checked: {
    color: THEME_COLOR,
  },
  demoroot: {
    color: green[600],
    "&$checked": {
      color: green[500],
    },
  },
});

let businessLocationAddress = {};
let billingaddress = {};
const userproductimg = [];
const profileimg = [];
let BillingPaylaod = {};

class MoreSellerInfo extends Component {
  constructor(props) {
    super(props);
    this.state = {
      openLogin: false,
      AccountType: "",
      inputpayload: {},
      isPhoneValid: true,
      loading: false,
      isFormValid: false,
      open: false,
      SameAs: false,
    };
  }

  componentDidMount() {
    this.setState({
      openLogin: true,
    });
    this.attachPhoneEvent();
    this.props.handleAuthModelClose();
    window.scrollTo(0, 0);
  }

  // Checkbox for Billing Address
  handleChangeCheckbox = (name) => (event) => {
    this.setState({ SameAs: event.target.checked });
  };

  // Function for phoneNumber validation
  attachPhoneEvent = () => {
    validatePhoneNumber("phoneNum");
  };

  // Function for changing screen
  updateScreen = (screen) => this.setState({ currentScreen: screen });

  // User Address Module
  updateUserAddress = (data) => {
    if (data) {
      const { zipCode } = data;

      let headOfficeAddress = {
        headOfficeLat: data.lat.toString(),
        headOfficeLongi: data.lng.toString(),
        headOfficeAddress: data.address || "Bangalore",
        headOfficeCountry: data.country,
        headOfficeCity: data.city,
        headOfficeArea: data.area,
      };

      this.setState(
        {
          city: headOfficeAddress.headOfficeCity,
          state: headOfficeAddress.headOfficeCity,
          locality: headOfficeAddress.headOfficeArea,
          currentLat: headOfficeAddress.headOfficeLat,
          currentLong: headOfficeAddress.headOfficeLongi,
          pincode: zipCode,
        },
        () => {
          businessLocationAddress["address"] = data.address;
          businessLocationAddress["country"] = data.country;
          businessLocationAddress["lat"] = data.lat;
          businessLocationAddress["long"] = data.lng;
          businessLocationAddress["city"] = this.state.city;
          businessLocationAddress["state"] = this.state.state;
          businessLocationAddress["areaOrDistrict"] = this.state.locality;
          businessLocationAddress["postCode"] = this.state.pincode;
          businessLocationAddress["addressLine1"] = data.address;
          businessLocationAddress["addressLine2"] = this.state.locality;

          this.setState(
            {
              BusinessAddress: businessLocationAddress,
              isAddressSelected: true,
            },
            () => {
              this.checkIfFormIsValid();
            }
          );
        }
      );
    } else {
      this.setState({ isAddressSelected: false }, () => {
        this.checkIfFormIsValid();
      });
    }
  };

  // User Billing Address Module
  updateUserBillingAddress = (data) => {
    if (data) {
      const { zipCode } = data;

      let headOfficeAddress = {
        headOfficeLat: data.lat.toString(),
        headOfficeLongi: data.lng.toString(),
        headOfficeAddress: data.address || "Bangalore",
        headOfficeCountry: data.country,
        headOfficeCity: data.city,
        headOfficeArea: data.area,
      };

      this.setState(
        {
          city: headOfficeAddress.headOfficeCity,
          state: headOfficeAddress.headOfficeCity,
          locality: headOfficeAddress.headOfficeArea,
          currentLat: headOfficeAddress.headOfficeLat,
          currentLong: headOfficeAddress.headOfficeLongi,
          pincode: zipCode,
        },
        () => {
          billingaddress["address"] = data.address;
          billingaddress["country"] = data.country;
          billingaddress["lat"] = data.lat;
          billingaddress["long"] = data.lng;
          billingaddress["city"] = this.state.city;
          billingaddress["state"] = this.state.state;
          billingaddress["areaOrDistrict"] = this.state.locality;
          billingaddress["postCode"] = this.state.pincode;
          billingaddress["addressLine1"] = data.address;
          billingaddress["addressLine2"] = this.state.locality;

          this.setState(
            {
              BillingAddress: billingaddress,
              isBillingAddressSelected: true,
            },
            () => {
              this.checkIfFormIsValid();
            }
          );
        }
      );
    } else {
      this.setState({ isBillingAddressSelected: false }, () => {
        this.checkIfFormIsValid();
      });
    }
  };

  // Function for inputpayload of phoneNumber-input
  handleOnchangePhone = (status, valuenumber, dialInfo) => {
    this.setState(
      {
        UserNumber: valuenumber,
        cCode: dialInfo.dialCode,
        isPhoneValid: status,
      },
      () => {
        let tempsignUpPayload = this.state.inputpayload;
        tempsignUpPayload["contactPersonMobile"] = this.state.UserNumber;
        tempsignUpPayload["contactPersonCountryCode"] = "+" + this.state.cCode;
        this.setState({ inputpayload: tempsignUpPayload }, () => {
          this.checkIfFormIsValid();
        });
      }
    );
  };

  // Function for the Phone Number Flag
  handleOnchangeflag = (num, country, fullNum, status) => {
    this.handleOnchangePhone(status, num, country);
  };

  // Function for Input Payload
  handleOnchangeInput = (name) => (e) => {
    let inputControl = event.target;
    let validate = requiredValidator(inputControl);

    inputControl.name == "websiteUrl"
      ? validate == 10
        ? this.setState({ errMsg: "Please Enter Valid Website" })
        : this.setState({ errMsg: false })
      : inputControl.name == "facebook"
        ? validate == 5
          ? this.setState({ errMsg1: "Please Enter Valid Facebook Website" })
          : this.setState({ errMsg1: false })
        : inputControl.name == "instagram"
          ? validate == 6
            ? this.setState({ errMsg2: "Please Enter Valid Instagram Website" })
            : this.setState({ errMsg2: false })
          : inputControl.name == "twitter"
            ? validate == 7
              ? this.setState({ errMsg3: "Please Enter Valid Twitter Website" })
              : this.setState({ errMsg3: false })
            : inputControl.name == "google"
              ? validate == 8
                ? this.setState({ errMsg4: "Please Enter Valid Google Website" })
                : this.setState({ errMsg4: false })
              : "";

    this.setState({ [inputControl.name]: validate }, () => {
      let tempsignUpPayload = this.state.inputpayload;
      tempsignUpPayload[[name]] = inputControl.value;
      this.setState(
        {
          inputpayload: tempsignUpPayload,
          // [name]: inputControl.value
        },
        () => {
          this.checkIfFormIsValid();
        }
      );
    });
  };

  // Function for Input Store Name
  handleStoreName = (name) => (e) => {
    let inputControl = event.target.value;

    let payload = {
      storeName: {
        en: inputControl,
      },
    };

    this.setState(
      {
        storeName: inputControl,
        inputpayload: payload,
      },
      () => {
        this.checkIfFormIsValid();
      }
    );
  };

  // Checking Upload Img File Size
  isFileSizeValid = (size) => {
    return size <= FILE_UPLOAD_SIZE;
  };

  // Logo File Upload
  handleLogoUpload = (event) => {
    let fileData = event.target.files;
    let controlId = event.target.id;

    if (
      fileData &&
      fileData[0] &&
      (fileData[0].type == "image/jpeg" ||
        fileData[0].type == "image/png" ||
        fileData[0].type == "image/jpg")
    ) {
      userproductimg.push(event.target.files);
      this.setState({ UserProductImge: userproductimg }, () => {
      });

      let reader = new FileReader();
      reader.onload = function (e) {
        var output = document.getElementById("logoImgHolder");
        output.style.backgroundImage = `url(${e.target.result})`;
      };

      reader.readAsDataURL(event.target.files[0]);

      if (this.isFileSizeValid(fileData[0].size)) {
        this.setState(
          {
            logoFile: event.target.files,
            fileErr: null,
            isLogoValid: true,
          },
          () => {
            this.checkIfFormIsValid();
          }
        );
      } else {
        this.setState(
          {
            fileErr: "File size should be less than 1MB!",
            isLogoValid: false,
          },
          () => {
            this.checkIfFormIsValid();
          }
        );
      }
    } else {
      this.setState(
        {
          fileErr:
            "File format is invalid! Please upload valid image for company logo",
          isLogoValid: false,
        },
        () => {
          this.checkIfFormIsValid();
        }
      );
    }
  };

  // Upload Profile Profile File
  handleProfileUpload = (event) => {
    let fileData = event.target.files;

    if (
      fileData &&
      fileData[0] &&
      (fileData[0].type == "image/jpeg" ||
        fileData[0].type == "image/png" ||
        fileData[0].type == "image/jpg" ||
        fileData[0].type == "application/pdf" ||
        fileData[0].type == "application/msword")
    ) {
      profileimg.push(event.target.files);
      this.setState({ UserProfileImge: profileimg }, () => {
      });

      let reader = new FileReader();
      reader.onload = function (e) {
        var output = document.getElementById("docImgHolder");
        output.style.backgroundImage = `url(${e.target.result})`;
      };

      reader.readAsDataURL(event.target.files[0]);

      if (this.isFileSizeValid(fileData[0].size)) {
        this.setState(
          {
            cmpDocFile: event.target.files,
            filelogoErr: null,
            isDocValid: true,
          },
          () => {
            this.checkIfFormIsValid();
          }
        );
      } else {
        this.setState(
          {
            filelogoErr: "File size should be less than 1MB!",
            isDocValid: false,
          },
          () => {
            this.checkIfFormIsValid();
          }
        );
      }
    } else {
      this.setState(
        {
          filelogoErr:
            "File format is invalid! Company document should be either image or pdf",
          isDocValid: false,
        },
        () => {
          this.checkIfFormIsValid();
        }
      );
    }
  };

  // Upload Function to Upload a Logo File
  uploadFiles = async (file) => {
    return new Promise((resolve, reject) => {
      fileUploadersignup(file)
        .then((data) => {
          this.setState({ UserDocuments: data }, () => {
            return resolve(data);
          });
        })
        .catch((err) => {
          return reject(err);
        });
    });
  };

  // Upload Function to Upload a Profile File
  uploadProfileFiles = async (file) => {
    return new Promise((resolve, reject) => {
      fileUploadersignup(file)
        .then((data) => {
          this.setState({ UserProfile: data }, () => {
            return resolve(data);
          });
        })
        .catch((err) => {
          return reject(err);
        });
    });
  };

  // Funtion for form validation
  checkIfFormIsValid = () => {
    let isFormValid = false;

    isFormValid =
      this.state.storeName &&
        this.state.isAddressSelected &&
        (this.state.isBillingAddressSelected || this.state.SameAs) &&
        this.state.contactPersonName == 1 &&
        this.state.contactPersonEmail == 1 &&
        this.state.isPhoneValid &&
        this.state.designation
        ? true
        : false;
    this.setState({ isFormValid: isFormValid });
  };

  // Main SignUp API Call
  handleuserSignUp = async () => {
    const { UserProductImge, UserProfileImge } = this.state;

    let fileData = {};
    this.setState({ loading: true });

    try {
      if (UserProductImge && UserProductImge) {
        for (let i = 0; i < UserProductImge.length; i++) {
          await this.uploadFiles(UserProductImge);
        }
      }

      if (UserProfileImge && UserProfileImge) {
        for (let i = 0; i < UserProfileImge.length; i++) {
          await this.uploadProfileFiles(UserProfileImge);
        }
      }

      fileData = {
        logoImages: {
          logoImageMobile: "",
          logoImageThumb: "",
          logoImageweb:
            this.state.UserDocuments &&
              this.state.UserDocuments[0] &&
              this.state.UserDocuments[0].data &&
              this.state.UserDocuments[0].data.data
              ? this.state.UserDocuments[0].data.data.imageUrl
              : "",
        },
      };

      fileData["profilePic"] =
        this.state.UserProfile &&
          this.state.UserProfile[0] &&
          this.state.UserProfile[0].data &&
          this.state.UserProfile[0].data.data
          ? this.state.UserProfile[0].data.data.imageUrl
          : "";

      this.setState(
        {
          inputpayload: {
            ...fileData,
            ...this.state.inputpayload,
          },
        },
        () => {
          let Payload = {
            businessaddress: businessLocationAddress,
          };

          let officeNumber = {
            countryCode: this.props.userProfileData
              ? this.props.userProfileData.countryCode
              : "",
            Phone: this.props.userProfileData
              ? this.props.userProfileData.mobile
              : "",
          };

          let UserLatLong = {
            latitude: this.state.BusinessAddress
              ? this.state.BusinessAddress.lat
              : "",
            longitude: this.state.BusinessAddress
              ? this.state.BusinessAddress.long
              : "",
          };

          // Checking that Delivery Address is Same as Business Address or not
          this.state.SameAs
            ? (billingaddress = businessLocationAddress)
            : (billingaddress = billingaddress);

          let SignUpPayload = {
            ...this.props.inputpayload,
            ...this.state.inputpayload,
            ...Payload,
            billingaddress,
            officeNumber,
            ...UserLatLong,
          };

          delete SignUpPayload["address"];
          delete SignUpPayload["city"];
          delete SignUpPayload["city"];
          delete SignUpPayload["Confirm_Password"];
          delete SignUpPayload["country"];
          delete SignUpPayload["lat"];
          delete SignUpPayload["locality"];
          delete SignUpPayload["long"];
          delete SignUpPayload["state"];
          delete SignUpPayload["areaOrDistrict"];
          delete SignUpPayload["postCode"];


          authUserStoreSignUp(SignUpPayload)
            .then((data) => {
              // Calling API to Get Seller Profile Status Data
              authUserStoreSellerdata(getCookie("uid"))
                .then((data) => {


                  let responce =
                    data && data.data && data.data.data && data.data.data[0]
                      ? data.data.data[0].status
                      : "";

                  let Status = { status: responce };
                  this.props.dispatch(setUserProfile(Status)); //------------------ User Profile Dispatch to redux

                  this.setState({
                    open: true,
                    variant: "success",
                    loading: false,
                    usermessage: "Success Created.",
                  });

                  window.location.href = "/";
                })
                .catch((err) => {

                  let Status = { status: 0 };
                  this.props.dispatch(setUserProfile(Status)); //------------------ User Profile Dispatch to redux

                  this.setState({
                    open: true,
                    variant: "error",
                    loading: false,
                  });
                  this.throwError(err.response);
                });
            })
            .catch((err) => {
              this.setState({
                open: true,
                variant: "error",
                loading: false,
              });
              this.throwError(err.response);
            });
        }
      );
    } catch (err) {
      this.setState({
        open: true,
        variant: "error",
        loading: false,
      });
      this.throwError(err.response);
    }
  };

  // Function to show error from the API
  throwError = (errData) => {
    if (errData && errData.status) {
      this.setState({ usermessage: errData.data.message });
    }
  };

  render() {
    const { classes, inputpayload, userProfileData } = this.props;
    const { loading, BusinessAddress, BillingAddress } = this.state;
    const { locality, city, country, pincode } = this.state.inputpayload;

    return (
      <Wrapper>
        <div className="pt-5">
          <div className="row justify-content-center">
            <div className="col-sm-6 col-md-8 col-lg-8 col-xl-8 text-center mx-auto">
              <div className="py-3 SellerInfo_Tabs">
                <ul className="navbar_store">
                  <li className="store_menu">
                    <Link
                      to={`section-1`}
                      smooth={true}
                      offset={-120}
                      duration={1000}
                      style={{ display: "block" }}
                    >
                      Genaral Information
                    </Link>
                  </li>

                  <li className="store_menu">
                    <Link
                      to={`section-2`}
                      smooth={true}
                      offset={-120}
                      duration={1000}
                      style={{ display: "block" }}
                    >
                      Contact Details
                    </Link>
                  </li>

                  <li className="store_menu">
                    <Link
                      to={`section-3`}
                      smooth={true}
                      offset={-120}
                      duration={1000}
                      style={{ display: "block" }}
                    >
                      Company Information
                    </Link>
                  </li>
                </ul>
              </div>

              <form>
                <section id={`section-1`}>
                  {/* Store Name */}
                  <div className="row mb-5">
                    <div className="col-4 text-right from_header">
                      <p className="m-0">
                        Store Name <span>*</span>
                      </p>
                    </div>
                    <div className="col-6 text-left form_input">
                      <input
                        type="text"
                        placeholder="Store name"
                        name={"StoreName"}
                        onChange={this.handleStoreName("storeName")}
                      />
                    </div>
                  </div>

                  {/* Business Address */}
                  <div className="row mb-5">
                    <div className="col-4 text-right from_header">
                      <p className="m-0">
                        Business Address <span>*</span>
                      </p>
                    </div>
                    <div className="col-6 text-left form_input user_location">
                      <LocationSearchInput
                        id="user-address-box"
                        updateLocation={this.updateUserAddress}
                        handleChange={this.updateUserAddress}
                        showOnlyAddress={true}
                        showAddressFromProps={true}
                      ></LocationSearchInput>
                      <div className="m-0 row mb-2 form_input">
                        <div className="pl-0 col-6">
                          <input
                            type="text"
                            value={
                              BusinessAddress
                                ? BusinessAddress.areaOrDistrict
                                : ""
                            }
                            placeholder="Locality"
                          />
                        </div>
                        <div className="p-0 col-6 form_input">
                          <input
                            type="text"
                            value={BusinessAddress ? BusinessAddress.city : ""}
                            placeholder="City"
                          />
                        </div>
                      </div>
                      <div className="m-0 row mb-2">
                        <div className="pl-0 col-6 form_input">
                          <input
                            type="text"
                            value={
                              BusinessAddress ? BusinessAddress.country : ""
                            }
                            placeholder="Country"
                          />
                        </div>
                        <div className="p-0 col-6 form_input">
                          <input
                            type="text"
                            value={
                              BusinessAddress ? BusinessAddress.postCode : ""
                            }
                            placeholder="Pincode"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Billing Address */}
                  <div className="row mb-5">
                    <div className="col-4 text-right from_header">
                      <p className="m-0">
                        Billing Address <span>*</span>
                      </p>
                    </div>
                    <div className="col-6 text-left form_input">
                      <FormControlLabel
                        control={
                          <Checkbox
                            checked={this.state.SameAs}
                            onChange={this.handleChangeCheckbox("SameAs")}
                            value="SameAs"
                          />
                        }
                        label="Same As Business Address"
                      />
                      {this.state.SameAs ? (
                        ""
                      ) : (
                        <Wrapper>
                          <div className="user_location">
                            <LocationSearchInput
                              id="user-address-box"
                              updateLocation={this.updateUserBillingAddress}
                              handleChange={this.updateUserBillingAddress}
                              showOnlyAddress={true}
                              showAddressFromProps={true}
                            ></LocationSearchInput>
                          </div>
                          <div className="m-0 row mb-2 form_input">
                            <div className="pl-0 col-6">
                              <input
                                type="text"
                                value={
                                  BillingAddress
                                    ? BillingAddress.areaOrDistrict
                                    : ""
                                }
                                placeholder="Locality"
                              />
                            </div>
                            <div className="p-0 col-6 form_input">
                              <input
                                type="text"
                                value={
                                  BillingAddress ? BillingAddress.city : ""
                                }
                                placeholder="City"
                              />
                            </div>
                          </div>
                          <div className="m-0 row mb-2">
                            <div className="pl-0 col-6 form_input">
                              <input
                                type="text"
                                value={
                                  BillingAddress ? BillingAddress.country : ""
                                }
                                placeholder="Country"
                              />
                            </div>
                            <div className="p-0 col-6 form_input">
                              <input
                                type="text"
                                value={
                                  BillingAddress ? BillingAddress.postCode : ""
                                }
                                placeholder="Pincode"
                              />
                            </div>
                          </div>
                        </Wrapper>
                      )}
                    </div>
                  </div>

                  {/* Upload Logo */}
                  <div className="row mb-5">
                    <div className="col-4 text-right from_header">
                      <p className="m-0">Upload Logo</p>
                    </div>
                    <div className="col-6 text-left form_input">
                      <div className="m-0 row">
                        <div className="pl-0 col-auto">
                          <div className="logo_file">
                            <label for="cmpLogo">
                              <div className="File_upload" id="logoImgHolder">
                                <input
                                  id="cmpLogo"
                                  type="file"
                                  style={{ display: "none" }}
                                  onChange={this.handleLogoUpload}
                                />
                              </div>
                              {this.state.logoFile ? (
                                ""
                              ) : (
                                <i className="fas fa-plus add_img" />
                              )}
                            </label>
                            {this.state.fileErr ? (
                              <p className="err_file">Upload Valid File</p>
                            ) : (
                              ""
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>

                {/* Contact Details Module */}
                <section id={`section-2`}>
                  <div className="contact_info">
                    <h5>Contact Details</h5>
                  </div>

                  <div className="my-5">
                    {/* First Name */}
                    <div className="row mb-5">
                      <div className="col-4 text-right from_header">
                        <p className="m-0">
                          Name <span>*</span>
                        </p>
                      </div>
                      <div className="col-6 text-left form_input">
                        <input
                          type="text"
                          placeholder="First name"
                          name={"contactPersonName"}
                          onChange={this.handleOnchangeInput(
                            "contactPersonName"
                          )}
                          onKeyPress={PureTextValidator}
                        />
                      </div>
                    </div>

                    {/* Email */}
                    <div className="row mb-5">
                      <div className="col-4 text-right from_header">
                        <p className="m-0">
                          Email <span>*</span>
                        </p>
                      </div>
                      <div className="col-6 text-left form_input">
                        <input
                          type="text"
                          placeholder="Email"
                          name={"contactPersonEmail"}
                          onChange={this.handleOnchangeInput(
                            "contactPersonEmail"
                          )}
                        />

                        {this.state["contactPersonEmail"] == 0 ||
                          this.state["contactPersonEmail"] == 2 ? (
                          <p className="errMessage">Enter Valid Email</p>
                        ) : (
                          ""
                        )}
                      </div>
                    </div>

                    {/* Phone Number Country  */}
                    <div className="row mb-5">
                      <div className="col-4 text-right from_header">
                        <p className="m-0">
                          Phone Number <span>*</span>
                        </p>
                      </div>
                      <div className="col-6 text-left form_input">
                        <IntlTelInput
                          preferredCountries={["ae"]}
                          containerClassName="intl-tel-input"
                          inputClassName="form-control "
                          onSelectFlag={this.handleOnchangeflag}
                          onPhoneNumberChange={this.handleOnchangePhone}
                          formatOnInit={false}
                          separateDialCode
                          fieldId="phoneNum"
                          autocomplete="off"
                        />

                        {this.state.isPhoneValid ? (
                          ""
                        ) : (
                          <p className="errMessage m-0 mt-3">
                            Enter Valid Phone Number
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Role Manager */}
                    <div className="row mb-5">
                      <div className="col-4 text-right from_header">
                        <p className="m-0">
                          Role Manager <span>*</span>
                        </p>
                      </div>
                      <div className="col-6 text-left form_input">
                        <input
                          type="text"
                          placeholder="Role Manager"
                          name={"designation"}
                          onChange={this.handleOnchangeInput("designation")}
                          onKeyPress={PureTextValidator}
                        />
                      </div>
                    </div>

                    {/* Upload Profile Pic */}
                    <div className="row mb-5">
                      <div className="col-4 text-right from_header">
                        <p className="m-0">Upload Profile Pic</p>
                      </div>
                      <div className="col-6 text-left form_input">
                        <div className="m-0 row">
                          <div className="pl-0 col-auto">
                            <div className="logo_file">
                              <label for="cmpRegImage">
                                <div className="File_upload" id="docImgHolder">
                                  <input
                                    id="cmpRegImage"
                                    type="file"
                                    style={{ display: "none" }}
                                    onChange={this.handleProfileUpload}
                                    accept="image/*,application/pdf,.doc,.docx,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                                  />
                                </div>
                                {this.state.cmpDocFile ? (
                                  ""
                                ) : (
                                  <i className="fas fa-plus add_imgother" />
                                )}
                              </label>
                              {this.state.filelogoErr ? (
                                <p className="err_file">Upload Valid File</p>
                              ) : (
                                ""
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>

                {/* Contact Details Module */}
                <section id={`section-3`}>
                  <div className="contact_info">
                    <h5>Company information</h5>
                  </div>

                  <div className="my-5">
                    {/* Company Name */}
                    <div className="row mb-5">
                      <div className="col-4 text-right from_header">
                        <p className="m-0">Company Name</p>
                      </div>
                      <div className="col-6 text-left form_input">
                        <input
                          type="text"
                          placeholder="Company Name"
                          name={"companyName"}
                          onChange={this.handleOnchangeInput("companyName")}
                        />
                      </div>
                    </div>

                    {/* Company Description */}
                    <div className="row mb-5">
                      <div className="col-4 text-right from_header">
                        <p className="m-0">Company Description</p>
                      </div>
                      <div className="col-6 text-left form_input">
                        <textarea
                          placeholder="Company Description"
                          name={"about"}
                          onChange={this.handleOnchangeInput("about")}
                        />
                      </div>
                    </div>

                    {/* Company Website */}
                    <div className="row mb-5">
                      <div className="col-4 text-right from_header">
                        <p className="m-0">Company Website</p>
                      </div>
                      <div className="col-6 text-left form_input">
                        <input
                          type="text"
                          placeholder="Company Website"
                          name={"websiteUrl"}
                          onChange={this.handleOnchangeInput("websiteUrl")}
                        />

                        {this.state.errMsg ? (
                          <p className="errMessage">{this.state.errMsg}</p>
                        ) : (
                          ""
                        )}
                      </div>
                    </div>

                    {/* Facebook Website */}
                    <div className="row mb-5">
                      <div className="col-4 text-right from_header">
                        <p className="m-0">Facebook</p>
                      </div>
                      <div className="col-6 text-left form_input">
                        <input
                          type="text"
                          placeholder="Facebook link"
                          name={"facebook"}
                          onChange={this.handleOnchangeInput("facebook")}
                        />
                        {this.state.errMsg ? (
                          <p className="errMessage">{this.state.errMsg1}</p>
                        ) : (
                          ""
                        )}
                      </div>
                    </div>

                    {/* Instagram Website */}
                    <div className="row mb-5">
                      <div className="col-4 text-right from_header">
                        <p className="m-0">Instagram</p>
                      </div>
                      <div className="col-6 text-left form_input">
                        <input
                          type="text"
                          placeholder="Instagram link"
                          name={"instagram"}
                          onChange={this.handleOnchangeInput("instagram")}
                        />
                        {this.state.errMsg ? (
                          <p className="errMessage">{this.state.errMsg2}</p>
                        ) : (
                          ""
                        )}
                      </div>
                    </div>

                    {/* Twitter Website */}
                    <div className="row mb-5">
                      <div className="col-4 text-right from_header">
                        <p className="m-0">Twitter</p>
                      </div>
                      <div className="col-6 text-left form_input">
                        <input
                          type="text"
                          placeholder="Twitter link"
                          name={"twitter"}
                          onChange={this.handleOnchangeInput("twitter")}
                        />
                        {this.state.errMsg ? (
                          <p className="errMessage">{this.state.errMsg3}</p>
                        ) : (
                          ""
                        )}
                      </div>
                    </div>

                    {/* Google Website */}
                    <div className="row mb-5">
                      <div className="col-4 text-right from_header">
                        <p className="m-0">Google</p>
                      </div>
                      <div className="col-6 text-left form_input">
                        <input
                          type="text"
                          placeholder="Google link"
                          name={"google"}
                          onChange={this.handleOnchangeInput("google")}
                        />
                        {this.state.errMsg ? (
                          <p className="errMessage">{this.state.errMsg4}</p>
                        ) : (
                          ""
                        )}
                      </div>
                    </div>
                  </div>
                </section>

                {/* Btn */}
                <div className="row">
                  <div className="col-4 text-right from_header"></div>
                  <div className="col-6 text-left">
                    <div className="Submit_Btn">
                      <CircularProgressButton
                        buttonText={"Register"}
                        loading={loading}
                        onClick={this.handleuserSignUp}
                        disabled={!this.state.isFormValid}
                      />
                    </div>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Snakbar Components */}
        <Snackbar
          type={this.state.variant}
          message={this.state.usermessage}
          open={this.state.open}
          onClose={this.handleSnackbarClose}
        />

        <style jsx>
          {`
            .contact_info {
              text-align: left;
              border-bottom: 1px solid #ddd;
              padding-bottom: 10px;
            }

            .navbar_store {
              list-style: none;
              display: flex;
              justify-content: space-around;
              z-index: 999;
              box-shadow: rgba(0, 0, 0, 0.16) 0px 1px 7px 0px;
              padding: 15px 0;
              background: white;
            }

            .store_menu {
              width: auto;
              font-size: 15px;
              cursor: pointer;
            }

            :global(.user_location > .locationSearchBox) {
              margin: 0 !important;
            }

            :global(.user_location > .locationSearchBox input) {
              width: 100%;
              height: 40px !important;
              font-size: 13px !important;
              color: rgb(73, 80, 87);
              padding: 0px 10px;
              border-width: 1px;
              border-style: solid;
              border-color: rgb(206, 212, 218);
              box-shadow: none !important;
              font-weight: normal !important;
              border-image: initial;
              border-radius: 3px;
              margin-bottom: 9px !important;
            }

            .contact_info h5 {
              color: #0000a0;
              text-transform: uppercase;
              font-size: 17px;
            }

            .errMessage {
              margin: 0;
              margin-top: 10px;
              font-size: 12px;
              color: red;
            }

            .add_img {
              position: absolute;
              top: 3rem;
              left: 3rem;
            }

            .add_imgother {
              position: absolute;
              top: 3rem;
              left: 3rem;
            }

            :global(#phoneNum) {
              font-size: 13px !important;
            }

            :global(.selected-dial-code) {
              font-size: 13px !important;
            }

            .logo_file {
              width: 110px;
              height: 110px;
              box-shadow: 0px 3px 10px 2px rgba(0, 0, 0, 0.1);
              cursor: pointer;
            }

            .logo_file label {
              width: 110px;
              height: 110px;
              box-shadow: 0px 3px 10px 2px rgba(0, 0, 0, 0.1);
              cursor: pointer;
            }

            :global(#user-address-box) {
              width: 100%;
              margin-bottom: 10px;
            }

            .err_file {
              color: red;
              font-size: 12px;
            }

            :global(.File_upload) {
              box-shadow: none !important;
            }

            :global(.SellerInfo_Tabs
                > div
                > div
                > div
                > div
                > div
                > button
                > span
                p) {
              text-transform: uppercase;
            }

            :global(.SellerInfo_Tabs > div > div > div > div > div > button) {
              width: 180px;
            }

            :global(.Submit_Btn > div > div > button) {
              width: 100%;
            }

            .FormCheckbox {
              padding: 8px 0;
            }

            :global(.FormCheckbox3 label) {
              border-radius: 0.25rem;
              border: 1px solid ${LIGHTGREY_COLOR};
              height: 28px;
              width: 200px;
              margin: 0px;
              padding: 20px 0;
            }

            :global(.intl-tel-input) {
              width: 100%;
            }

            .from_header p {
              font-size: 15px;
              // font-weight: 500;
            }

            .from_header p span {
              color: red;
            }

            .form_input input {
              width: 100%;
              height: 38px;
              padding: 0 10px;
              border: 1px solid #ced4da;
              border-radius: 3px;
              font-size: 13px;
              color: #495057;
            }

            .form_input textarea {
              width: 100%;
              padding: 0 10px;
              border: 1px solid #ced4da;
              border-radius: 3px;
              font-size: 13px;
              color: #495057;
            }

            #logoImgHolder,
            #docImgHolder {
              width: 110px;
              height: 110px;
              background-size: cover;
              background-repeat: no-repeat;
            }

            .form_input input:focus,
            .form_input input:active,
            .form_input textarea:focus,
            .form_input textarea:active {
              border-color: 1px solid ${THEME_COLOR};
              box-shadow: 0 0 0 0.2rem rgba(239, 17, 183, 0.25);
            }

            :global(.selection_btn > div > div > button) {
              width: 100%;
              position: absolute;
              bottom: 0;
            }

            .user_data h4 {
              font-size: 21px;
            }

            .user_data h5 {
              font-size: 13px;
              color: #787878;
            }

            .signup_content {
              border: 1.3px solid #424242;
              align-items: center;
              height: 105px;
              cursor: pointer;
            }

            .Selection {
              display: table-cell;
              width: 385px;
              height: 345px;
              vertical-align: middle;
            }

            .selection_header {
              font-size: 17px;
              //font-weight: 600;
            }

            .selection_close {
              font-size: 17px;
              cursor: pointer;
            }

            .MuiDialog-paperScrollPaper {
              max-width: inherit;
            }

            .MuiDialog-paperScrollPaper {
              max-height: inherit;
            }

            .nav-link.active.nav-link.active {
              background: ${THEME_COLOR};
              color: ${WHITE_COLOR};
            }

            .heading {
              text-transform: uppercase;
              font-size: 19px;
              font-family: "Avenir-Light" !important;
              font-weight: lighter !important;
            }

            .nav-item {
              width: 100%;
            }

            .nav-link {
              width: 100%;
              border-radius: 20px !important;
              border: 1px solid ${LIGHTGREY_COLOR};
              color: ${FONTGREY_COLOR};
              text-transform: uppercase;
              font-size: 12px;
              font-family: "Avenir-Light" !important;
            }

            .nav-link:hover {
              color: ${FONTGREY_COLOR};
            }

            .footer {
              font-size: 12px;
              color: ${FONTGREY_COLOR};
            }

            .footer .SignUp {
              color: ${THEME_COLOR} !important;
              font-size: 15px;
              cursor: pointer;
              //font-weight: 600;
              font-family: "Avenir-Light" !important;
            }

            .footer .SignUp:hover {
              text-decoration: none;
            }

            .CloseBtn {
              font-size: 13px;
              //font-weight: 600;
              display: flex;
              align-items: center;
              cursor: pointer;
            }

            // media query
            @media only screen and (min-width: 768px) and (max-width: 992px) {
              .heading {
                font-size: 16px;
              }
              .nav-link {
                font-size: 12px;
              }
              .footer {
                font-size: 12px;
              }
              .footer .SignUp {
                font-size: 14px;
              }
              .CloseBtn {
                font-size: 12px;
              }
              .CloseBtn img {
                width: 15px;
              }
            }

            @media only screen and (min-width: 993px) and (max-width: 1199px) {
              .heading {
                font-size: 17px;
              }
              .nav-link {
                font-size: 12px;
              }
              .footer {
                font-size: 12px;
              }
              .footer .SignUp {
                font-size: 14px;
              }
              .CloseBtn {
                font-size: 12px;
              }
              .CloseBtn img {
                width: 16px;
              }
            }

            @media only screen and (min-width: 1200px) and (max-width: 1400px) {
              .heading {
                font-size: 17px;
              }
              .nav-link {
                font-size: 12px;
              }
              .footer {
                font-size: 12px;
              }
              .footer .SignUp {
                font-size: 14px;
              }
              .CloseBtn {
                font-size: 12px;
              }
              .CloseBtn img {
                width: 16px;
              }
            }

            @media only screen and (min-width: 1920px) {
              .heading {
                font-size: 20px;
              }
              .nav-link {
                font-size: 13px;
              }
              .footer {
                font-size: 13px;
              }
              .footer .SignUp {
                font-size: 15px;
              }
              .CloseBtn {
                font-size: 13px;
              }
              .CloseBtn img {
                width: 22px;
              }
            }
          `}
        </style>
      </Wrapper>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    userProfileData: state.userProfileData,
  };
};

export default connect(mapStateToProps)(withStyles(styles)(MoreSellerInfo));
