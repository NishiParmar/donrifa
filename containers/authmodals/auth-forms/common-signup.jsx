import React from "react";
import _JSXStyle from "styled-jsx/style";
import Head from "next/head";

// Scss
// import "../../../public/scss/signupmodel.scss";

// ReUse Components
import InputBox from "../../../components/input-box/input-box";
import CircularProgressButton from "../../../components/loader/progress-loader";
import MainDrawer from "../../../components/Drawer/Drawer";
import { EMAIL, PASSWORD, CONF_PASS, NAME, REFERRAL, MALE_LABEL, FEMALE_LABEL, OTHER_LABEL } from "../../../lib/input-control-data/input-definitions";

// Material-UI Components
import { withStyles } from "@material-ui/core/styles";
import TextField from "@material-ui/core/TextField";
import FormLabel from "@material-ui/core/FormLabel";
import FormControl from "@material-ui/core/FormControl";
import SelectInput from "../../../components/selectInput/selectInput";
import FormGroup from "@material-ui/core/FormGroup";
import FormControlLabel from "@material-ui/core/FormControlLabel";
import FormHelperText from "@material-ui/core/FormHelperText";
import Checkbox from "@material-ui/core/Checkbox";

// imported Components
import LoginSelection from "./login-selection";
import Retailerlogin from "./login";
import OtpModal from "./otp-modal";
import TermsCondition from "../../static-pages-mobile/terms-conidtion";
import PrivacyPolicy from "../../static-pages-mobile/privacy-policy";

// import React Node-Module for Mobile-Number Components
import IntlTelInput from "react-intl-tel-input";

// Images
// import "../../../public/scss/header.scss";
// import "../../../public/scss/search.scss";
import {
  USER_PROFILE,
  GREY_VARIANT_3,
  GREY_VARIANT_4,
  RED_COLOR,
  APP_NAME,
  CROSS,
  SIGNUP_TRIGGER,
  THEME_COLOR,
  RIGHT_CHECKMARK,
  SHOW_PASSWORD,
  HIDE_PASSWORD,
  NameIcon,
  EmailIcon,
  PasswordIcon,
  ConPasswodIcon,
  PhoneIcon,
  ReferelIcon,
  CROSS_ICON,
  THEME_BG_COLOR,
  FONT_FAMILY_LIGHT,
  FONT_FAMILY,
  DEFAULT_COUNTRY_CODE,
} from "../../../lib/config";

// Content Components
import Context from "../../../context/context";
import Wrapper from "../../../hoc/wrapper";

// Redux Components
import { connect } from "react-redux";
import { initUserSignUp, setupSignUpData } from "../../../redux/actions/userSignup/userSignup";

// Validations
import { PureTextValidator, requiredValidator, matchPasswordValidator, validatePhoneNumber } from "../../../lib/validation/validation";
import { getMessage } from "../../validation/getMessage";
import { sendOtp, validateEmailOrPhone } from "../../../services/userAuth";
import { validateReferral } from "../../../services/referralCode";
import Link from "next/link";
import { DEFAULT_FEMALE_TYPE, DEFAULT_MALE_TYPE, DEFAULT_OTHER_GENDER_TYPE } from "../../../fixtures/address/labels";
import { getCurrency } from "../../../services/search";
import { getCookie } from "../../../lib/session";
import moment from "moment/moment";

const styles = (theme) => ({
  container: {
    display: "flex",
    flexWrap: "wrap",
  },
  textField: {
    marginLeft: 0,
    marginRight: 0,
    width: 450,
    marginTop: 15,
    marginBottom: 0,
  },
});

let placeholder = "";

const TextFields = withStyles({
  root: {
    width: "100%",
    margin: "0",
    "& lable": {
      color: "#2F2F2F !important",
    },
    "& label.Mui-focused": {
      color: "#9599B9 !important",
      borderRadius: "4px",
    },
    "& label.MuiFormLabel-filled":{
      color: "#9599B9 !important",
    },
    "& .MuiInput-underline:after": {
      borderBottomColor: "#C9CBDB !important",
      borderRadius: "4px",
    },
    "& .Mui-focused": {
      color: "#A7A7A7 !important",
    },
    "& .MuiInputLabel-outlined": {
      transform: "translate(15px, 14px) scale(1)",
      fontSize: "13px",
      color: "#2F2F2F !important",
    },
    "& .MuiInputLabel-outlined.MuiInputLabel-shrink": {
      transform: "translate(14px, -6px) scale(0.75)",
      backgroundColor: "var(--background-light) !important",
    },
    "& .MuiOutlinedInput-root": {
      backgroundColor: "var(--background-light)",
      borderRadius: "4px",
      color: "#2F2F2F !important",
      "& .MuiInputBase-input": {
        padding: "14px",
        fontSize: "13px",
      },
      "& fieldset": {
        borderColor: "#C9CBDB !important",
        border: "1px solid",
        borderRadius: "4px",
        color: "#2F2F2F !important",
        // backgroundColor:"var(--background-light)",
      },
      "&:hover fieldset": {
        borderColor: "#C9CBDB !important",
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

class RetailerSignUp extends React.Component {
  state = {
    open: false,
    signUpPayload: {
      email: this.props.setSocialEmail ? this.props.setSocialEmail : "",
    },
    email: this.props.setSocialEmail ? 1 : "",
    isEmailValid: this.props.setSocialEmail ? true : false,
    cCode: "",
    valuenumber: "",
    UserNumber: this.props.UserNumber ? this.props.UserNumber : "",
    isFormValid: false,
    validateType: 1,
    Terms: false,
    checkterms: false,
    validnumber: true,
    referCode: true,
    show: false,
    confShow: false,
    passwordShow: false,
    confPasswordShow: false,
    confirmPass: false,
    numRegister: "",
    key: 1,
    selectedDate: new Date(),
    referralCode: "",
    gender: DEFAULT_MALE_TYPE,
    passwordValid: {
      cap: true,
      small: true,
      digit: true,
      spac: true,
      len: true,
    },
  };

  componentDidMount = () => {
    this.attachPhoneEvent();
    this.handleGetCurrency();
  };

  setInitialCountry = () => {
    const { nationalityData } = this.state;
    const defaultCountryData =
      nationalityData &&
      nationalityData.length > 0 &&
      nationalityData.filter((data) => {
        if (data.ioc === "PAN") {
          return data;
        }
      });
    const tempsignUpPayload = this.state.signUpPayload;
    tempsignUpPayload["nationality"] = defaultCountryData?.[0]?.name;
    tempsignUpPayload["gender"] = DEFAULT_MALE_TYPE;

    const CurrentCurrency = {
      value: defaultCountryData?.[0]?.currencyCode,
      label: defaultCountryData?.[0]?.name,
      currencyCode: defaultCountryData?.[0]?.currencyCode,
      currencySymbol: defaultCountryData?.[0]?.currencySymbol,
      currencyCountryCode: defaultCountryData?.[0]?.countryCode,
    };

    this.setState(
      {
        signUpPayload: tempsignUpPayload,
        ["nationality"]: CurrentCurrency,
      },
      () => this.checkIfFormValid()
    );
  };

  showIcon = () => {
    this.setState({ passwordShow: true });
  };

  confShowIcon = () => {
    this.setState({ confPasswordShow: true });
  };
  handleChangeEmail = (event) => {
    let validate = requiredValidator(event.target);
    this.setState({ email: validate }, () => {
      this.checkIfFormValid();
    });
    let tempsignUpPayload = this.state.signUpPayload;
    tempsignUpPayload.email = event.target.value;
    this.setState(
      {
        signUpPayload: tempsignUpPayload,
        key: 2,
      },
      () => {
        this.handleVerifyPass();
      }
    );
    this.props.handleSignUpData("email", event);
  };

  // Get Nationality API Call
  handleGetCurrency = () => {
    getCurrency()
      .then((data) => {
        const res = data && data.data && data.data.data ? data.data.data : [];
        this.setState(
          {
            nationalityData: res,
            loading: false,
          },
          () => {
            this.state.nationalityData.length && this.setInitialCountry();
          }
        );
      })
      .catch((err) => {
        this.setState({
          nationalityData: [],
        });
      });
  };

  // Function for input type
  handleChange = (name) => (event) => {
    if (name == "password") {
      this.passwordChecker(event.target.value);
      this.showIcon();
    } else if (name == "confirm_password") {
      this.confShowIcon();
    } else if (["firstName", "lastName"].includes(name)) {
      this.setState({
        [name]: event.target.value.replace(/[^a-zA-Z ]/g, "").trim(" "),
      });
    }
    let inputControl = event.target;
    let validate = requiredValidator(inputControl);

    let isFormValid = false;
    this.setState({ [inputControl.name]: validate }, () => {
      this.checkIfFormValid();

      let tempsignUpPayload = this.state.signUpPayload;
      tempsignUpPayload[[name]] = ["firstName", "lastName"].includes(name) ? this.state[name] : inputControl.value;
      this.setState(
        {
          signUpPayload: tempsignUpPayload,
          key: 2,
        },
        () => {
          this.handleVerifyPass();
        }
      );
      this.props.handleSignUpData(name, event);
    });
  };

  // Managing gender type selection change
  radioChange = (event) => {
    let tempsignUpPayload = this.state.signUpPayload;
    // the input box in which users will enter "other" gender

    // send tagged as label, if user has selected other, then send the text which user has entered in input box
    // tempsignUpPayload["taggedAs"] = event.target.value;

    // get the selected gender id, if any
    // tempsignUpPayload["genderId"] = this.props.selectedgender && this.props.selectedgender._id;

    // based on the gender type selection, manage the flow and api payload
    switch (event.target.value) {
      case MALE_LABEL:
        tempsignUpPayload["gender"] = DEFAULT_MALE_TYPE;
        break;
      case FEMALE_LABEL:
        tempsignUpPayload["gender"] = DEFAULT_FEMALE_TYPE;
        break;
      case OTHER_LABEL:
        tempsignUpPayload["gender"] = DEFAULT_OTHER_GENDER_TYPE;
        break;
    }
    // this.checkIfgenderFormValid()
    this.setState(
      {
        signUpPayload: tempsignUpPayload,
        gender: tempsignUpPayload["gender"],
      },
      () => this.checkIfFormValid()
    );
  };

  handleChangeNationality = (event) => {
    let tempsignUpPayload = this.state.signUpPayload;
    tempsignUpPayload["nationality"] = event && event.label ? event.label : event.target.value;
    
    let CurrentCurrency = {
      // value: event && event.value,
      // label: event && event.label,
      
      value: event && event.value,
      label: event && event.label,
      currencyCode: event && event.currencyCode,
      currencySymbol: event && event.currencySymbol,
      currencyCountryCode: event && event.countryCode,
    };
    
    this.setState(
      {
        signUpPayload: tempsignUpPayload,
        ["nationality"]: CurrentCurrency,
      },
      () => this.checkIfFormValid()
    );
  };

  // Password Checking
  passwordChecker = (value) => {
    let smal = false;
    let cap = false;
    let digit = false;
    let spacial = false;
    let len = false;
    if (value.match(`(?=.*[a-z])`)) {
      smal = true;
    }

    if (value.match(`(?=.*?[A-Z])`)) {
      cap = true;
    }

    if (value.match(`(?=.*?[0-9])`)) {
      digit = true;
    }

    if (value.match(`(?=.*?[#?!@$%^&*-])`)) {
      spacial = true;
    }

    if (value.match(`.{8,}`)) {
      len = true;
    }
    let passvalidate = cap && smal && digit && spacial && len ? true : false;
    this.setState({
      passwordValidate: passvalidate,
      passwordValid: {
        cap: cap,
        small: smal,
        digit: digit,
        spac: spacial,
        len: len,
      },
    });
  };

  // Function for the Phone Number Flag
  handleflag = (num, country) => {
    if (!country || !country.dialCode) return;

    const dialCode = "+" + country.dialCode;
    const iso = country.iso2;

    this.setState(
      {
        cCode: country.dialCode,
        iso: iso,
      },
      () => {
        const tempsignUpPayload = { ...this.state.signUpPayload };

        // ✅ SAME keys as handlephone
        tempsignUpPayload.countryCode = dialCode;
        tempsignUpPayload.sortCountryCode = iso;

        this.setState({ signUpPayload: tempsignUpPayload }, () => {
          // validate only if mobile already exists
          if (tempsignUpPayload.mobile) {
            this.props.handlegetPhoneNumber(
              tempsignUpPayload.countryCode,
              tempsignUpPayload.mobile
            );

            const validatePayload = {
              countryCode: tempsignUpPayload.countryCode,
              mobile: tempsignUpPayload.mobile,
              verifyType: 2,
              email: tempsignUpPayload.email,
            };

            validateEmailOrPhone(validatePayload)
              .then(() => {
                this.setState(
                  {
                    validateType: this.state.validateType === 1 ? 2 : 1,
                  },
                  () => this.checkIfFormValid()
                );
              })
              .catch((err) => {
                this.setState(
                  {
                    numRegister: err?.response?.data?.message,
                    isPhoneValid: false,
                    errorMessage: err?.response?.data?.message,
                  },
                  () => this.checkIfFormValid()
                );
              });
          }
        });
      }
    );
  };


  checkIfFormValid = () => {
    let isFormValid = false;
    // this.setState({ [inputControl.name]: validate }, () => {
    isFormValid =
      this.state[NAME] == 1 &&
      this.state[EMAIL] == 1 &&
      this.state[PASSWORD] === 1 &&
      (this.props.IsMobile ? this.state.passwordValidate : true) &&
      // (this.props.IsMobile ? this.state.confirmPass : true) &&
      // (this.state.checkterms) &&
      // (this.state.gender ? true : false) &&
      (this.state.nationality ? true : false) &&
      (this.state.isPhoneValid ? true : false) &&
      (this.state.isEmailValid ? true : false);
    this.setState({ isFormValid: isFormValid });
  };

  // Function for the Phone Number Value
  handlephone = (mobile, countryCode) => (status, valuenumber, number, phonenumber) => {
    // Taking PlaceHolder With JS Module
    const filteredVal = valuenumber.replace(/\D/g, "");
    placeholder = document.getElementById("regPhoneInput").getAttribute("placeholder");
    placeholder = placeholder.replace(/ /g, "");
    if (filteredVal.length <= placeholder.length) {
      // filteredVal = filteredVal.substring(0, placeholder);
      this.setState(
        {
          UserNumber: filteredVal,
          cCode: number.dialCode,
          isPhoneValid: status,
          validnumber: status,
          errorMessage: "Enter Valid Phone Number",
          phone: phonenumber,
          iso: number.iso2,
        },
        () => {
          this.checkIfFormValid();
          let tempsignUpPayload = this.state.signUpPayload;
          tempsignUpPayload[[mobile]] = this.state.UserNumber;
          tempsignUpPayload["sortCountryCode"] = this.state.iso;
          tempsignUpPayload[[countryCode]] = "+" + this.state.cCode;
          this.setState({ signUpPayload: tempsignUpPayload }, () => {
            this.props.handlegetPhoneNumber(this.state.signUpPayload["countryCode"], this.state.signUpPayload["mobile"]);
            let validatePayload = {
              countryCode: this.state.signUpPayload["countryCode"],
              mobile: this.state.signUpPayload["mobile"],
              verifyType: 2,
              email: this.state.signUpPayload["email"],
            };

            validateEmailOrPhone(validatePayload)
              .then((data) => {
                this.setState(
                  {
                    validateType: this.state.validateType == 1 ? 2 : 1,
                    // isPhoneValid: true,
                  },
                  () => this.checkIfFormValid()
                );
              })
              .catch((err) => {
                this.setState(
                  {
                    numRegister: err.response.data.message,
                    isPhoneValid: "false",
                    // validnumber: false,
                    errorMessage: err.response.data.message,
                  },
                  () => this.checkIfFormValid()
                );
              });
          });
        }
      );
    } else {
      this.setState({
        // validnumber: false,
        errorMessage: "Enter Valid Phone Number",
      });
    }
  };

  //validate phone and email if already registered
  handlevalidate = (type) => {
    //type 2-phonenumber 1-email 3-both
    let temp = type;
    let validatePayload = {
      countryCode: this.state.signUpPayload["countryCode"],
      mobile: this.state.signUpPayload["mobile"],
      verifyType: type,
      email: this.state.signUpPayload["email"],
    };
    validateEmailOrPhone(validatePayload)
      .then((data) => {
        this.setState(
          {
            validateType: this.state.validateType == 1 ? 2 : 1,
            // emailRegister:""
            isEmailValid: true,
          },
          () => this.checkIfFormValid()
        );
      })
      .catch((err) => {
        if (temp == 1) {
          this.setState(
            {
              emailRegister: err && err.response && err.response.data && err.response.data.message,
              isEmailValid: false,
            },
            () => this.checkIfFormValid()
          );
        } else {
          this.setState(
            {
              numRegister: err && err.response && err.response.data && err.response.data.message,
              isPhoneValid: false,
            },
            () => this.checkIfFormValid()
          );
        }
      });
  };

  // Open Drawer
  openDrawer = (name) => {
    this.setState({ [name]: true });
  };

  // Close Drawer
  closeDrawer = (name) => {
    this.setState({ [name]: false });
  };

  handleVerifyPass = () => {
    let signUpPayload = this.state.signUpPayload;

    if (!matchPasswordValidator(signUpPayload.password, signUpPayload.confirm_password)) {
      // if (signUpPayload.password || signUpPayload.confirm_password) {
      //   this.setState(
      //     {
      //       errMsg: "Password and Confirm Password Must Match",
      //       confirmPass: false,
      //     },
      //     () => this.checkIfFormValid()
      //   );
      // }
      // return false;
    } else {
      this.setState({ errMsg: false, confirmPass: true }, () => this.checkIfFormValid());
      return true;
    }
  };

  startLoading = () => {
    this.setState({ loading: true });
  };

  stopLoading = () => {
    this.setState({ loading: false });
  };

  throwError = (errData) => {
    const { locale } = this.props;
    const isValidEmail = errData?.data?.message?.includes("email");
    switch (errData ? errData.status : "DEFAULT") {
      default:
        if (errData && errData.status === 500) this.setState({ errMsg: "Something went wrong" });
        else {
          if (isValidEmail) {
            this.setState({
              [EMAIL]: 4,
            });
          }
          this.setState({
            errMsg: errData.data.message,
          });
        }
        break;
    }

    setTimeout(() => {
      // this.clearError();
    }, 10000);
  };

  clearError = () => {
    this.setState({ errMsg: null });
  };

  handleSignUpSubmit = (event) => {
    event.preventDefault();
    this.handleUserSignUp();
  };

  attachPhoneEvent = () => {
    validatePhoneNumber("regPhoneInput");
  };

  isPhoneAndEmailValid = () => {
    return new Promise((resolve, reject) => {
      let validatePayload = {
        countryCode: this.state.signUpPayload["countryCode"],
        mobile: this.state.signUpPayload["mobile"],
        verifyType: 3,
        email: this.state.signUpPayload["email"],
      };

      validateEmailOrPhone(validatePayload)
        .then((data) => {
          this.setState({ validateType: this.state.validateType == 1 ? 2 : 1 }), () => {};
          return resolve(1);
        })
        .catch((err) => {
          this.throwError(err.response);
          return reject(0);
        });
    });
  };

  handleChangevalue = (name) => (event) => {
    this.setState({ name: event.target.checked }, () => { });
    if (event.target.checked) {
      this.setState({ checkterms: true }, () => this.checkIfFormValid());
    } else {
      this.setState({ checkterms: false }, () => this.checkIfFormValid());
    }
  };

  // Main Button Click Module
  handleUserSignUp = () => {
    let signUpPayload = this.state.signUpPayload;

    // if (
    //   !matchPasswordValidator(
    //     signUpPayload.password,
    //     signUpPayload.confirm_password
    //   )
    // ) {
    //   if (signUpPayload.password || signUpPayload.confirm_password) {
    //     this.setState({ errMsg: "Password and Confirm Password Must Match" });
    //   }
    //   return false;
    // }

    this.setState({ errMsg: null });

    this.isPhoneAndEmailValid().then(() => {
      let payload = {
        countryCode: signUpPayload.countryCode,
        mobile: signUpPayload.mobile,
        email: signUpPayload.email,
        verifyType: 2,
        triggeredBy: SIGNUP_TRIGGER,
      };

      this.startLoading();

      sendOtp(payload)
        .then((data) => {
          this.stopLoading();
          this.props.dispatch(setupSignUpData(this.state.signUpPayload));
          let extraData = {
            otpId: data && data.data && data.data.data ? data.data.data.otpId : "",
            triggeredBy: true,
          };
          this.props.updateScreen("showOtpForm", extraData);
        })
        .catch((err) => {
          this.stopLoading();
          this.throwError(err.response);
        });
    });
    return;

    // this.props.dispatch(initUserSignUp(this.state.signUpPayload));
  };

  handleScreen = () => {
    // this.props.updateScreen("showLogin", "");
    this.props.MobileClose();
  };

  handleShowPassword = () => {
    this.setState({ show: !this.state.show });
  };

  handleConfShowPassword = () => {
    this.setState({ confShow: !this.state.confShow });
  };

  //validate whether a referral code is valid or not
  validateReferral = () => {
    let params = {
      referralCode: this.state.signUpPayload["referralCode"],
    };
    validateReferral(params)
      .then((res) => {
        this.setState({
          referCode: true,
        });
      })
      .catch((err) => {
        this.setState({
          referCode: false,
        });
      });
  };

  handleDateChange = (e) => {
    this.setState(
      {
        selectedDate: e.target.value,
      },
      () => {
        const tempsignUpPayload = this.state.signUpPayload;
        tempsignUpPayload["dateOfBirth"] = this.state.selectedDate;
      }
    );
  };

  render() {
    const { classes, updateScreen, selectedType, locale } = this.props;
    const { handleChange, handleflag, handlephone } = this;
    const { errMsg, loading, Terms, show, passwordShow, confPasswordShow, confShow, nationality, nationalityData } = this.state;

    const nationalityOptions =
      nationalityData && nationalityData.length > 0
        ? nationalityData.map((currency, currencyIndex) => ({
            value: currency.currencyCode,
            label: currency.name,
            currencyCode: currency.currencyCode,
            currencySymbol: currency.currencySymbol,
            currencyCountryCode: currency.countryCode,
          }))
        : "";
    return (
      <Wrapper>
        <Head>
          <link rel="stylesheet" href="/css/other/phone-input.css" />
        </Head>

        {/* Mobile View */}
        {this.props.IsMobile ? (
          <div className="py-3 col-12 loginselection_content">
            {/* Header Module */}


            <div className="py-3 MCmn_header d-flex justify-content-between align-items-center">
              <h4 className="m-0">{locale?.SIGNUP}</h4>
              <div className="" onClick={this.handleScreen}>
                <img src={CROSS_ICON} width="13px" alt=""/>
              </div>
            </div>

            {/* body Module */}
            <div className="signup_form">
              <form className="mobile_form">
              <div className="col-12 p-0">
                    <div className="row">
                      {/* First Name Input Module */}
                      <div className="col-6">
                        <div className="inputControlGroup">
                          <TextFields
                            id="standard-name"
                            type="text"
                            label={locale?.FristName}
                            autoFocus={true}
                            margin="normal"
                            placeholder={locale.FristName}
                            variant="outlined"
                            onChange={handleChange("firstName")}
                            onKeyPress={PureTextValidator}
                            name={NAME}
                            value={this.state.firstName}
                          />
                        </div>
                      </div>
                      {/* Last Name Module */}
                      <div className="col-6 ">
                        <div className="inputControlGroup">
                          <TextFields
                            onChange={handleChange("lastName")}
                            onKeyPress={PureTextValidator}
                            label={locale?.LastNamec}
                            name={NAME}
                            id="filled-lastName-input"
                            margin="normal"
                            autofocus={false}
                            placeholder={locale.LastNamec}
                            variant="outlined"
                            value={this.state.lastName}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Date of Birth Input Module */}
                  <div className="inputControlGroup">
                    <label className="inputLabel m-0">{locale?.DOB}</label>
                    <TextFields
                      onChange={(e) => this.handleDateChange(e)}
                      value={moment(this.state.selectedDate).format("YYYY-MM-DD")}
                      inputProps={{ max: `${moment(this.state.selectedDate).format("YYYY-MM-DD")}` }}
                      name={"dob"}
                      type="date"
                      id="Date-0f-birth"
                      margin="normal"
                      autofocus={false}
                      variant="outlined"
                    />
                  </div>
                  {/* Email Input Module */}
                  <div className="inputControlGroup mt-4">
                    <TextFields
                      onChange={this.handleChangeEmail}
                      value={this.state.signUpPayload.email}
                      onKeyUp={() => this.handlevalidate(1)}
                      label={locale?.EmailAddress}
                      name={EMAIL}
                      id="filled-email-input"
                      margin="normal"
                      autofocus={false}
                      placeholder={locale?.Email + "*"}
                      variant="outlined"
                    />
                    {this.state[EMAIL] != undefined && this.state[EMAIL] != 0 && this.state[EMAIL] != 2 && this.state[EMAIL] != 4 ? (
                      <div className="checkTic">
                        <img src={RIGHT_CHECKMARK} alt=""/>
                      </div>
                    ) : (
                      ""
                    )}

                    {this.state.email == "" ? (
                      " "
                    ) : this.state[EMAIL] == 0 || this.state[EMAIL] == 2 ? (
                      getMessage(locale?.validemail)
                    ) : this.state.isEmailValid ? (
                      <div className="checkTic">
                        <img src={RIGHT_CHECKMARK} alt=""/>
                      </div>
                    ) : this.state.emailRegister ? (
                      getMessage(this.state.emailRegister)
                    ) : (
                      ""
                    )}

                  </div>
                  {/* Phone Number Input Module */}
                  <div className="inputControlGroup mt-4">
                    <IntlTelInput
                      defaultCountry={getCookie("countryCode")?.toLowerCase() || "pr"}
                      preferredCountries={[getCookie("countryCode") || DEFAULT_COUNTRY_CODE, DEFAULT_COUNTRY_CODE]}
                      css={["intl-tel-input", "form-control"]}
                      utilsScript={"libphonenumber.js"}
                      onPhoneNumberBlur={this.handleflag}
                      onPhoneNumberFocus={this.handleflag}
                      onSelectFlag={handleflag}
                      onPhoneNumberChange={handlephone("mobile", "countryCode")}
                      autoComplete="off"
                      formatOnInit={false}
                      value={this.state.UserNumber}
                      separateDialCode
                      placeholder={locale?.EnterPhone}
                      maxLength="10"
                      fieldId={"regPhoneInput"}
                    />

                    {this.state.validnumber && this.state.isPhoneValid ? (
                      <div className="checkTicPhone">
                        <img src={RIGHT_CHECKMARK} alt=""/>
                      </div>
                    ) : !this.state.validnumber ? (
                      getMessage(locale?.EnterValidPhone)
                    ) : this.state.numRegister ? (
                      getMessage(this.state.numRegister)
                    ) : (
                      ""
                    )}
                  </div>
                   {/* Country Input Module */}
                  <div className="inputControlGroup position-relative mt-4">
                    <label className="inputLabel m-0">{locale?.SelectCountry}</label>
                    <div className="col-12 p-0 d-flex justify-content-between">
                      <SelectInput 
                        confirmInput={true} 
                        placeholder={locale?.selectCountry + " * "} 
                        options={nationalityOptions} 
                        className="w-100 select_mobile" 
                        value={this.state.nationality} 
                        onChange={this.handleChangeNationality} 
                        name="country"
                      />
                    </div>
                  </div>
                      
                <div className="inputControlGroup position-relative mt-4">
                  <TextFields 
                    label={locale?.EnterPass + " * "} 
                    onChange={this.handleChange("password")} 
                    name={PASSWORD} 
                    type={show ? "text" : "password"} 
                    margin="normal" 
                    autofocus={false} 
                    placeholder={locale.Password + "*"} 
                    variant="outlined" 
                    id="filled-email-input"
                  />

                  {passwordShow && (
                    <div className="show_passowrdmobile" onClick={this.handleShowPassword}>
                      <img src={show ? SHOW_PASSWORD : HIDE_PASSWORD} alt=""/>
                    </div>
                  )}
                </div>
                
                {/* Confirm Password Input Module */}
                {/* <div className=""> */}
                {/* <img
                          src={ConPasswodIcon}
                          width="20px"
                          height="20px"
                          alt="name icon"
                          className="imageMargin"
                        /> */}
                {/* <label className="inputLabel mb-0 mt-1">Confirm Password</label>
                        <div className="Mobile_pass">
                          <input
                            id="filled-email-input"
                            label="Confirm Password *"
                            className={`${classes.textField} my-1 signUpInput`}
                            type={confShow ? "text" : "Password"}
                            // name="ConfirmPassword"
                            // className="my-1 signUpInput"
                            style={{ width: "100%" }}
                            onChange={handleChange("confirm_password")}
                            name={CONF_PASS}
                          />
                          {confPasswordShow && (
                            <div
                              className="mobilepass_show"
                              onClick={this.handleConfShowPassword}
                            >
                              <img
                                src={confShow ? SHOW_PASSWORD : HIDE_PASSWORD}
                              />
                            </div>
                          )}
                        </div>
                      </div> */}

                <div className="d-flex flex-column px-0 py-2 col-12 pt-3">
                  {!this.state.passwordValid.cap ? <span className="errMessage"> {locale?.OneUpperCase} </span> : ""}
                  {!this.state.passwordValid.small ? <span className="errMessage"> {locale?.OneLowerCase} </span> : ""}
                  {!this.state.passwordValid.digit ? <span className="errMessage"> {locale?.OneDigit}</span> : ""}
                  {!this.state.passwordValid.spac ? <span className="errMessage"> {locale?.oneSpecial} </span> : ""}
                  {!this.state.passwordValid.len ? <span className="errMessage"> {locale?.MiniLenght} </span> : ""}
                  {errMsg ? <span className="errMessage"> {"* " + this.state.errMsg}</span> : ""}
                </div>

                {/*errMsg ? (
                        <p className="m-0 py-2 errMessage">{errMsg}</p>
                      ) : (
                        ""
                      )*/}

                <div className="d-flex align-items-center">
                  <FormControl component="fieldset" className={classes.formControl}>
                    <FormGroup className="terms_mobile">
                      <FormControlLabel control={<Checkbox checked={this.state.name} onChange={this.handleChangevalue("Terms")} value="Terms" />} />
                    </FormGroup>
                  </FormControl>

                  <p className="terms_text">
                    {locale?.ByClicking}{" "}
                    <Link href="/customer-service/static/pages/Terms-Conditions">
                      <u style={{ cursor: "pointer", color: `${THEME_COLOR}` }}>{locale?.TermsandConditions}</u>
                    </Link>{" "}
                    {locale?.AND}{" "}
                    <Link href="/customer-service/static/pages/Privacy-Policy">
                      <u style={{ cursor: "pointer", color: `${THEME_COLOR}` }}>{locale?.privacyPolicies}</u>
                    </Link>
                  </p>
                </div>
              </form>
            </div>

            {/* Footer Module */}
            <div className="px-0 py-2 col-12 pt-3 text-center Loginmobile_btn">
              <CircularProgressButton buttonText={locale?.CONTINUE} onClick={this.handleUserSignUp} loading={loading} disabled={!this.state.isFormValid} />
            </div>
            <div className="py-3 login_accont">
              <div className="button_container col-12" onClick={updateScreen.bind(this, "showLogin")}>
                {locale?.haveAccountMsg} <span style={{ color: THEME_COLOR, paddingLeft: "8px" }}>{locale?.SIGNIN}</span>
              </div>
            </div>
          </div>
        ) : (
          // Web View
          <div className="col-12 Signup_model singleModal">
            <div className="row">
              <p className="create_account_section m-0 my-3 col">{locale?.CreateAccount}</p>
            </div>
            <div className="pt-2">
              <div className="signup_form">
                <form className={classes.container} noValidate autoComplete="off" onSubmit={this.handleSignUpSubmit}>
                  <div className="col-12 p-0">
                    <div className="row">
                      <div className="col-6">
                        <div className="inputControlGroup">
                          <TextFields
                            id="standard-name"
                            type="text"
                            label={locale?.FristName}
                            autoFocus={true}
                            margin="normal"
                            placeholder={locale.Name + "*"}
                            variant="outlined"
                            onChange={handleChange("firstName")}
                            onKeyPress={PureTextValidator}
                          />
                        </div>
                      </div>
                      <div className="col-6 ">
                        <div className="inputControlGroup">
                          <TextFields
                            onChange={handleChange("lastName")}
                            onKeyPress={PureTextValidator}
                            label={locale?.LastNamec}
                            name={NAME}
                            id="standard-Lastname"
                            margin="normal"
                            autofocus={false}
                            placeholder={locale.Name + "*"}
                            variant="outlined"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="inputControlGroup">
                    <TextFields
                      onChange={this.handleChangeEmail}
                      value={this.state.signUpPayload.email}
                      onKeyUp={() => this.handlevalidate(1)}
                      label={locale?.EmailAddress}
                      name={"email"}
                      id="standard-Lastname"
                      margin="normal"
                      autofocus={false}
                      placeholder={locale?.Email + "*"}
                      variant="outlined"
                    />
                    {this.state[EMAIL] != undefined && this.state[EMAIL] != 0 && this.state[EMAIL] != 2 && this.state[EMAIL] != 4 ? (
                      <div className="checkTic">
                        <img src={RIGHT_CHECKMARK} alt=""/>
                      </div>
                    ) : (
                      ""
                    )}

                    {this.state.email == "" ? (
                      " "
                    ) : this.state[EMAIL] == 0 || this.state[EMAIL] == 2 ? (
                      getMessage(locale?.validemail)
                    ) : this.state.isEmailValid ? (
                      <div className="checkTic">
                        <img src={RIGHT_CHECKMARK} alt=""/>
                      </div>
                    ) : this.state.emailRegister ? (
                      getMessage(this.state.emailRegister)
                    ) : (
                      ""
                    )}
                  </div>

                  <div className="inputControlGroup">
                    <label className="inputLabel m-0">{locale?.DOB}</label>
                    <TextFields
                      onChange={(e) => this.handleDateChange(e)}
                      value={moment(this.state.selectedDate).format("YYYY-MM-DD")}
                      inputProps={{ max: `${moment(this.state.selectedDate).format("YYYY-MM-DD")}` }}
                      name={"email"}
                      type="date"
                      id="Date-0f-birth"
                      margin="normal"
                      autofocus={false}
                      variant="outlined"
                    />
                  </div>

                  <div className="inputControlGroup">
                    <IntlTelInput
                      defaultCountry={getCookie("C_code")?.toLowerCase() || "pr"}
                      preferredCountries={[getCookie("C_code") || DEFAULT_COUNTRY_CODE, DEFAULT_COUNTRY_CODE]}
                      css={["intl-tel-input", "form-control"]}
                      utilsScript={"libphonenumber.js"}
                      onPhoneNumberBlur={this.handleflag}
                      onPhoneNumberFocus={this.handleflag}
                      onSelectFlag={handleflag}
                      onPhoneNumberChange={handlephone("mobile", "countryCode")}
                      autoComplete="off"
                      formatOnInit={false}
                      value={this.state.UserNumber}
                      separateDialCode
                      placeholder={locale?.EnterPhone}
                      maxLength="10"
                      fieldId={"regPhoneInput"}
                    />
                    {this.state.validnumber && this.state.isPhoneValid ? (
                      <div className="checkTicPhone">
                        <img src={RIGHT_CHECKMARK} alt=""/>
                      </div>
                    ) : !this.state.validnumber ? (
                      getMessage(locale?.EnterValidPhone)
                    ) : this.state.numRegister ? (
                      getMessage(this.state.numRegister)
                    ) : (
                      ""
                    )}
                  </div>

                  <div className="inputControlGroup position-relative">
                    <label className="inputLabel">{locale?.SelectCountry}</label>
                    <div className="col-12 p-0 d-flex justify-content-between">
                      {/* if you want to add default option select just enable [nationality] state in setInitialCountry funcation */}
                      <SelectInput confirmInput={true} placeholder="Select Country *" options={nationalityOptions} className="w-100" value={this.state.nationality} onChange={this.handleChangeNationality} name="country" />
                    </div>
                  </div>

                  <div className="inputControlGroup position-relative">
                    <TextFields label={locale?.EnterPass} onChange={this.handleChange("password")} name={PASSWORD} type={show ? 'text' : 'password'} margin="normal" autofocus={false} placeholder={locale.Password + "*"} variant="outlined" />

                    {passwordShow && (
                      <div className="show_passowrdmobile" onClick={this.handleShowPassword}>
                        <img src={show ? SHOW_PASSWORD : HIDE_PASSWORD} alt=""/>
                      </div>
                    )}
                  </div>

                  {/* <div className="inputControlGroup position-relative">
                            <label className="inputLabel">
                              Confirm Password *
                            </label>
                            <InputBox
                              className="inputFields"
                              type={confShow ? "text" : "password"}
                              onChange={this.handleChange("confirm_password")}
                              name={CONF_PASS}
                            />
                            {confPasswordShow && (
                              <div
                                className="show_passowrdmobile"
                                onClick={this.handleConfShowPassword}
                              >
                                <img
                                  src={confShow ? SHOW_PASSWORD : HIDE_PASSWORD}
                                />
                              </div>
                            )}
                          </div> */}

                  {/* <div className="inputControlGroup position-relative">
                          <label className="inputLabel">
                           Gender *
                          </label>
                          <div className="col-12 px-0 d-flex justify-content-between">
                            <div className="d-flex justify-content-between w-100">
                              <div className="col-4 pl-0 gender_radio_btn d-flex justify-content-center">
                                <div className="position-relative">
                                  <InputBox
                                    checked={this.state.gender === DEFAULT_MALE_TYPE}
                                    type="radio"
                                    id="male"
                                    value={MALE_LABEL}
                                    className="genderRadio"
                                    name="radio-group"
                                    onChange={this.radioChange}
                                    style={{ visibility: "hidden", padding: '9px 9px 9px 0px' }}
                                  />
                                  <label className="radioText" htmlFor="male">{'Male'}</label>
                                </div>
                              </div>
                              <div className="col-4 gender_radio_btn d-flex justify-content-center">
                                <div className="position-relative">
                                  <InputBox
                                    checked={this.state.gender === DEFAULT_FEMALE_TYPE}
                                    type="radio"
                                    id="female"
                                    value={FEMALE_LABEL}
                                    name="radio-group"
                                    onChange={this.radioChange}
                                    className="genderRadio"
                                    style={{ visibility: "hidden", padding: '9px' }}
                                  />
                                  <label className="radioText" htmlFor="female">{'Female'}</label>
                                </div>
                              </div>
                              <div className="col-4 pr-0 gender_radio_btn d-flex justify-content-center">
                                <div className="position-relative">
                                  <InputBox
                                    checked={this.state.gender === DEFAULT_OTHER_GENDER_TYPE}
                                    type="radio"
                                    id="other"
                                    className="genderRadio"
                                    value={OTHER_LABEL}
                                    name="radio-group"
                                    onChange={this.radioChange}
                                    style={{ visibility: "hidden", padding: '9px' }}
                                  />
                                  <label className="radioText" htmlFor="other">Other</label>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div> */}

                  {/* <div className="inputControlGroup">
                          <label className="inputLabel">Referral Code</label>
                          <InputBox
                            className="inputFields"
                            onChange={handleChange("referralCode")}
                            onKeyPress={PureTextValidator}
                            name={REFERRAL}
                            onBlur={this.validateReferral}
                          />
                          {this.state.referralCode == "" ? "" : this.state.referCode
                            ? ""
                            : getMessage("Referral code is not valid")}
                        </div> */}
                </form>
              </div>

              <div className="d-flex flex-column px-0 py-2 col-12 pt-3">
                {!this.state.passwordValid.cap ? <span className="errMessage"> {locale?.OneUpperCase} </span> : ""}
                {!this.state.passwordValid.small ? <span className="errMessage"> {locale?.OneLowerCase} </span> : ""}
                {!this.state.passwordValid.digit ? <span className="errMessage"> {locale?.OneDigit} </span> : ""}
                {!this.state.passwordValid.spac ? <span className="errMessage"> {locale?.oneSpecial} </span> : ""}
                {!this.state.passwordValid.len ? <span className="errMessage"> {locale?.MiniLenght} </span> : ""}
                {errMsg ? <span className="errMessage"> {"* " + this.state.errMsg}</span> : ""}
              </div>

              <div className="d-flex align-items-center">
                {/* <FormControl
                        component="fieldset"
                        className={classes.formControl}
                      >
                        <FormGroup className="terms_mobile">
                          <FormControlLabel
                            control={
                              <Checkbox
                                checked={this.state.name}
                                onChange={this.handleChangevalue("Terms")}
                                value="Terms"
                              />
                            }
                          />
                        </FormGroup>
                      </FormControl> */}

                <p className="terms_text">
                  {locale?.ByClicking}{" "}
                  <a target="_blank" href="/customer-service/static/pages/Terms-Conditions">
                    <u style={{ cursor: "pointer", color: `${THEME_COLOR}` }}>{locale?.TermsandConditions}</u>
                  </a>{" "}
                  {locale?.AND}{" "}
                  <a target="_blank" href="/customer-service/static/pages/Privacy-Policy">
                    <u style={{ cursor: "pointer", color: `${THEME_COLOR}` }}>{locale?.privacyPolicies}</u>
                  </a>
                </p>
              </div>
              <div className="px-0 py-2 col-12 text-center Login_btn pt-3">
                <CircularProgressButton buttonText={locale?.CONTINUE} onClick={this.handleUserSignUp} loading={loading} disabled={!this.state.isFormValid} />
              </div>

              <div className="py-3 login_accont">
                <div className="button_container col-12" onClick={updateScreen.bind(this, "showLogin")}>
                  {locale?.EXISTINGUSER} <span style={{ color: THEME_COLOR, paddingLeft: "8px" }}>{locale?.SIGNIN}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Terms and Codition Drawer */}
        <MainDrawer open={this.state.Terms}>
          <TermsCondition onClose={this.closeDrawer} isOpen={this.openDrawer} termsData={this.props.termsData} privacyData={this.props.privacyData} />
        </MainDrawer>

        {/* Privacy Policy Drawer */}
        <MainDrawer open={this.state.Privacy}>
          <PrivacyPolicy onClose={this.closeDrawer} isOpen={this.openDrawer} termsData={this.props.termsData} privacyData={this.props.privacyData} />
        </MainDrawer>

        <style jsx>{`
          :global(.css-160cfh9-control) {
            box-shadow: none !important;
          }
          .create_account_section{
            font-family: ${FONT_FAMILY};
          }
          .Mobile_pass {
            position: relative;
            width: 100%;
          }

          :global(.genderRadio) {
            position: absolute;
            cursor: pointer;
          }
          .signUpInput {
            width: 100%;
            border-radius: 22px;
            padding: 9px;
            outline: none;
            border: 1px solid #c9cbdd;
          }
          .mobilepass_show {
            position: absolute;
            right: 12px;
            bottom: 15px;
            cursor: pointer;
          }
          :global(.css-g1d714-ValueContainer) {
            padding: 2px 14px !important;
            font-family: ${FONT_FAMILY_LIGHT};
          }
          .checkTicPhone {
            position: absolute;
            right: 6px;
            margin-top: -28px;
            margin-right: 30px;
          }
          .checkTic {
            position: absolute;
            right: 6px;
            margin-top: -25px;
            margin-right: 30px;
          }
          .checkTicPhone img {
            height: 15px;
          }
          .checkTic img {
            height: 15px;
          }
          .mobile_form .checkTicPhone {
            position: absolute;
            right: 0px;
            margin-top: -31px;
            margin-right: 30px;
          }
          .mobile_form .checkTic {
            position: absolute;
            right: 0px;
            margin-top: -31px;
            margin-right: 30px;
          }
          .mobile_form .checkTicPhone img {
            height: 20px;
          }
          .mobile_form .checkTic img {
            height: 20px;
          }
          .terms_con {
            font-size: 12px;
            letter-spacing: 1.13px;
            opacity: 1;
            padding-top: 9px;
          }
          a:hover {
            background-color: transparent;
            text-decoration: none;
          }
          :global(.show_passowrdmobile) {
            position: absolute;
            right: 12px;
            bottom: 9px;
            cursor: pointer;
          }
          .signup_form :global(.inputFields) {
            width: 100% !important;
            border-radius: 2px !important;
            border: 1px solid rgb(226, 226, 226) !important;
            padding: 5px 15px !important;
            font-size: 14px !important;
          }

          .radioText {
            cursor: pointer;
          }

          .gender_radio_btn :global([type="radio"]:checked + label:before),
          :global([type="radio"]:not(:checked) + label:before) {
            content: "";
            position: absolute;
            left: -24px;
            top: 0px;
            width: 17px;
            cursor: pointer;
            height: 17px;
            border: 2px solid #b68150;
            border-radius: 100%;
            background: #fff;
          }

          .gender_radio_btn :global([type="radio"]:checked + label:after),
          :global([type="radio"]:not(:checked) + label:after) {
            content: "";
            width: 9px;
            height: 9px;
            background: #b68150;
            cursor: pointer;
            position: absolute;
            top: 4px;
            left: -20px;
            border-radius: 100%;
            transition: all 0.2s ease;
          }

          .Signup_model {
            overflow-y: auto;
          }
          .Signup_model > div .login_accont > div p span {
            font-family: ${FONT_FAMILY_LIGHT};
            font-size: 14px;
            color: ${THEME_COLOR};
            //font-weight: 700;
            cursor: pointer;
            
          }

          .close_btn {
            font-size: 24px;
          }

          :global(.selected-flag) {
            background: #fff;
            border-bottom: none;
          }

          .terms_text {
            margin:1px;
            margin-left: 5px;
            font-size: 12px;
            font-family: ${FONT_FAMILY_LIGHT};
            color: #9599B9;
            // font-weight: 500;
          }

          .gender_radio_btn label {
            margin: 0;
          }

          :global(.selected-flag:focus) {
            outline: none;
          }

          :global(.selected-dial-code) {
            background: #fff;
          }

          .Loginmobile_btn {
            // position: fixed;
            // bottom: 40px;
            width: 92vw;
            background: #fff;
          }

          .Loginmobile_btn:focus {
            outline: none;
          }

          .mobile_form:focus {
            outline: none;
          }

          .back_arr {
            font-size: 17px;
            cursor: pointer;
          }

          :global(.MuiInput-underline:after) {
            border-bottom: 2px solid ${THEME_COLOR} !important;
          }

          :global(.MuiFormLabel-root.Mui-focused) {
            color: ${THEME_COLOR} !important;
          }

          :global(.terms_mobile > label > span > span > svg) {
            color: ${THEME_COLOR};
          }

          :global(.Loginmobile_btn > div > div > button) {
            height: 40px;
            border-radius: 25px;
            width: 100%;
            box-shadow:none;
          }

          :global(.Loginmobile_btn > div > div > button:focus) {
            outline: none;
          }

          :global(.mobilesignup_input > div input) {
            border: none !important;
            border-bottom: 1px solid !important;
          }

          :global(.mobilesignup_input .selected-flag) {
            border-radius: 33px;
          }

          :global(.mobilesignup_input > div input:focus) {
            outline: none;
          }

          :global(.mobilesignup_input > div > div > div) {
            background: #fff !important;
          }
          .button_container {
            background: #ffffff 0% 0% no-repeat padding-box;
            border: 1px solid ${THEME_COLOR};
            border-radius: 4px;
            opacity: 1;
            font-size: 13px;
            height: 40px;
            justify-content: center;
            align-items: center;
            display: flex;
            cursor: pointer;
            // font-weight: 500;
          }
          .inputControlGroup {
            display: block;
            width: 100%;
            margin-top: 8px;
            margin-bottom: 8px;
          }
          .inputControlGroup placeholder{
            font-family: ${FONT_FAMILY_LIGHT};
          }

          .signup_form :global(.inputFields:focus) {
            outline: none;
          }

          .signup_form :global(.inputLabel) {
            font-size: 12px !important;
            color: ${GREY_VARIANT_3};
            text-align: left;
            // font: normal normal bold 18px/21px clanpro-medium;
            font-family: ${FONT_FAMILY_LIGHT};
            letter-spacing: 0.36px;
            color: #b6b8ce !important;
            opacity: 1;
          }

          .imageMargin {
            margin-top: 17px;
            margin-right: 10px;
          }
          .submitBtn {
            letter-spacing: 3px !important;
            font-weight: 500 !important;
          }

          .signup_form :global(.intl-tel-input) {
            width: 100%;
          }

          .signup_form :global(.intl-tel-input input) {
            padding-top: 9px !important;
            padding-bottom: 9px !important;
            border-radius: 4px !important;
            border: 1px solid ${GREY_VARIANT_4} !important;
            width: 100% !important;
          }
          .signup_form .mobile_form :global(.intl-tel-input input) {
            padding-top: 12px !important;
            padding-bottom: 12px !important;
            border-radius: 4px !important;
            border: 1px solid #C9CBDD !important;
            width: 100% !important;
          }
          .signup_form .mobile_form :global(.intl-tel-input input::placeholder) {
            color:#2F2F2F;
          }
          .signup_form .mobile_form :global(.select__value-container) {
            padding:8px 14px !important;
          }
          .mobile_form :global(.select__control) {
            border-color:#C9CBDD !important;
          }
          :global(.intl-tel-input.allow-dropdown.separate-dial-code .selected-dial-code) {
            border-radius: 12px;
          }

          :global(.intl-tel-input.allow-dropdown.separate-dial-code .selected-flag) {
            background-color: transparent !important;
            // display: table;
          }

          .loginselection_content {
            // height: 100vh !important;
            border-top:18px solid ${THEME_BG_COLOR}
          }

          .loginselection_content:focus {
            outline: none !important;
          }

          .errMessage {
            text-transform: capitalize;
            font-weight: 400;
            font-size: 12px;
            color: ${RED_COLOR};
            line-height: 15px;
          }

          .signup_form :global(.inputFields:focus) {
            outline: none;
          }

          .signup_form :global(.inputLabel) {
            font-size: 14px;
            color: ${GREY_VARIANT_3};
          }

          .signup_form :global(.intl-tel-input) {
            width: 100%;
          }


          .MCmn_header h4 {
            font-size: 30px;
            color: #2F2F2F;
            //font-weight: 700;
          }

          .MCmn_header p {
            font-size: 12px;
            color: #aaa9a9;
            font-weight: normal;
          }

          :global(.terms_mobile > label) {
            margin: 0 !important;
          }

          :global(.terms_mobile > label > span) {
            padding-left: 0 !important;
          }

          :global(.terms_mobile > label span) {
            font-size: 13px !important;
          }

          .sel_name {
            font-size: 16px;
            color: #29292a;
            margin: 0;
          }

          .sel_content {
            font-size: 13px;
            color: #8a8a8a;
          }
        `}</style>
      </Wrapper>
    );
  }
}

const mapStateToProp = (state) => {
  return {
    locale: state.locale,
  };
};

export default connect(mapStateToProp, null)(withStyles(styles)(RetailerSignUp));
