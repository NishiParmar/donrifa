import React from "react";
import { connect } from "react-redux";
import _JSXStyle from "styled-jsx/style";
import Head from "next/head";

// import React Node-Module for Mobile-Number Components
import VisibilityIcon from "@material-ui/icons/Visibility";
import VisibilityOffIcon from "@material-ui/icons/VisibilityOff";
import Geocode from "react-geocode";
import IntlTelInput from "react-intl-tel-input";
import CloseIcon from "@material-ui/icons/Close";

// Config
import {
  RED_COLOR,
  APP_NAME,
  WHITE_COLOR,
  CROSS,
  RETAIL_CAT_TEXT,
  REFRESH_TOKEN,
  FONT_FAMILY_IM,
  SHOW_PASSWORD,
  HIDE_PASSWORD,
  THEME_COLOR,
  PHONE,
  THEME_BG_COLOR,
  FONT_FAMILY_LIGHT,
  FONT_FAMILY,
  DEFAULT_COUNTRY_CODE,
} from "../../../lib/config";
import {
  requiredValidator,
  validatePhoneNumber,
} from "../../../lib/validation/validation";
import {
  EMAIL,
  PASSWORD,
} from "../../../lib/input-control-data/input-definitions";
import Model from "../../../components/model/model";

// Material-UI Components
import { withStyles } from "@material-ui/core/styles";
import TextField from "@material-ui/core/TextField";

// Components
import CircularProgressButton from "../../../components/loader/progress-loader";
import LinearProgressBar from "../../../components/loader/linear-progress-loader";

//imported Component
import { getMessage } from "../../validation/getMessage";

import Wrapper from "../../../hoc/wrapper";

import {
  setUserProfile,
  getUserProfile,
} from "../../../redux/actions/profile/profile";
import { authUserLogin } from "../../../services/userAuth";

import {
  setupToken,
  setupUserId,
  setupUserLocation,
  setupUserCity,
  setupUserType,
  setupUserFCMTopic,
} from "../../../lib/data-handler/data-handler";

import { NewAccessToken } from "../../../services/refresh-token";

// Google & Facebook Components
import { getCookie, setCookie, removeCookie } from "../../../lib/session";
// import { GoogleLogin } from "react-google-login";
import dynamic from "next/dynamic";
import Link from "next/link";

const GoogleLoginComponent = dynamic(
  () => import("./googleAuth"),
  {
    ssr: false,
  }
);
// import { GoogleLogin } from "@react-oauth/google";
// import { GoogleOAuthProvider } from "@react-oauth/google";

const styles = () => ({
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


const TextFields = withStyles({
  root: {
    width: '100%',
    margin: '0',
    "& lable": {
      color: "#2F2F2F !important",
    },
    "& label.Mui-focused": {
      color: "#9599B9 !important",
      borderRadius: "4px",
    },
    "& label.MuiFormLabel-filled": {
      color: "#9599B9 !important",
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
      color: "#2F2F2F !important",
      marginBottom: 0
    },
    "& .MuiInputLabel-outlined.MuiInputLabel-shrink": {
      transform: 'translate(14px, -6px) scale(0.75)',
      backgroundColor: 'var(--background-light) !important',
    },
    "& .MuiOutlinedInput-root": {
      backgroundColor: "var(--background-light)",
      borderRadius: "4px",
      color: "#2F2F2F !important",
      "& .MuiInputBase-input": {
        padding: "15px",
        fontSize: '14px',
        height: "18px"
      },
      "& fieldset": {
        borderColor: "#C9CBDB !important",
        border: "1px solid",
        borderRadius: "4px",
        color: "#9599B9 !important",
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

const TextFieldsnew = withStyles({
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

class Retailerlogin extends React.Component {
  state = {
    open: false,
    loginType: 1,
    IpDetectCountry: "AE",
    UserNumber: "",
    isFormValid: false,
    isLoggedIn: false,
    ShowErrorModel: false,
    passwordShow: false,
    loginPayload: {
      verifyType: 1,
      loginType: 1,
    },
  };

  refreshSession = () => {
    setCookie("userType", 1);

    removeCookie("token");
    removeCookie("authPass");
    removeCookie("uid");
    NewAccessToken()
      .then((data) => {
        let UserData =
          data && data.data && data.data.data && data.data.data.token
            ? data.data.data.token.accessToken
            : "";
        let RefreshToken =
          data && data.data && data.data.data && data.data.data.token
            ? data.data.data.token.refreshToken
            : "";
        setupToken(UserData);
        setCookie(REFRESH_TOKEN, RefreshToken);
      })
      .catch((err) => { });
  };

  componentDidMount = () => {
    if(!getCookie("token") || getCookie("token") == undefined || getCookie("token") == 'undefined' ){
      this.refreshSession();
    }
    validatePhoneNumber("loginPhoneInput");
    // gapi.load("client:auth2", this.startGoogle());
  };

  // startGoogle = () => {
  //   gapi.client.init({
  //     clientId: GOOGLE_CLIENT_ID,
  //     scope: "email",
  //   });
  // }

  // Function for the Phone Number Flag
  handleflag = (num, country, status, isValid) => {
    this.setState(
      {
        isFormValid:
          this.state.loginType == 2 ? isValid : this.state.isFormValid,
      },
      () => {
        let temploginPayload = this.state.loginPayload;
        temploginPayload[["countryCode"]] = "+" + country.dialCode;
        this.setState({
          loginPayload: temploginPayload,
        });
      }
    );
  };

  // Location Address API Call from IP
  handleIpLocation = () => {
    navigator.geolocation.getCurrentPosition((position) => {
      Geocode.fromLatLng(position.coords.latitude, position.coords.longitude)
        .then((response) => {
          const countryObj = response.results[0];
          const addressComponentsObj = countryObj.address_components;
          const countryNameObj =
            addressComponentsObj[addressComponentsObj.length - 1];

          this.setState({
            IpDetectCountry: countryNameObj.short_name,
          });
        })
        .catch((err) => { });
    });
  };

  // Function for the Phone Number Value
  handlephone =
    (mobile, countryCode) => (status, valuenumber, number, phonenumber) => {
      const filteredVal = valuenumber.replace(/\D/g, '');
      this.setState({ UserNumber: filteredVal, cCode: number.dialCode }, () => {
        let temploginPayload = this.state.loginPayload;
        temploginPayload[[mobile]] = this.state.UserNumber;
        temploginPayload[[countryCode]] = "+" + this.state.cCode;
        this.setState({
          loginPayload: temploginPayload,
          phoneValid: status,
          isFormValid:
            this.state.loginType == 2 ? status : this.state.isFormValid,
        });
      });
      if (!this.state.isFormValid) {
        this.setState({ errMsg: "" });
      }
    };
  handleSignUpNavigation = () => {
    let extraS = {
      UserNumber: this.state.UserNumber,
      cCode: this.state.cCode,
    };
    this.props.updateScreen("showSelection", extraS);
    this.props.handleSetKey();
  };
  // Function for input type
  handleChange = (name) => (event) => {
    if (name == "password") {
      this.showIcon();
    }

    let inputControl = event.target;
    let validate = requiredValidator(inputControl);
    this.setState({ [inputControl.name]: validate }, () => {
      let temploginPayload = this.state.loginPayload;
      temploginPayload[[name]] = inputControl.value;

      let isFormValid =
        this.state[EMAIL] == 1 && this.state[PASSWORD] == 1 ? true : false;

      this.props.updateLoginData
        ? this.props.updateLoginData(temploginPayload)
        : "";
      this.state[PASSWORD] == 0
        ? this.setState({ errMsg: "" }, () => this.hideIcon())
        : "";
      this.setState(
        {
          loginPayload: temploginPayload,
          isFormValid: isFormValid,
        },
        () => { }
      );
    });
  };

  // Error Module
  throwError = (errData) => {
    this.state.loginType && this.state.loginType == 2
      ? this.OpenErrorModel()
      : "";

    if (errData) {
      const { locale } = this.props;

      switch (errData ? errData.status : "DEFAULT") {
        case 410:
          this.setState({ errMsg: errData.data.message });
          break;

        case 404:
          this.setState({ errMsg: errData.data.message });
          break;

        default:
          if (errData.status === 500)
            this.setState({ errMsg: "Something went wrong" });
          else this.setState({ errMsg: errData.data.message });

          break;
      }
    } else {
      setTimeout(() => {
        this.clearError();
      }, 10000);
    }
  };

  // Open Error Model
  OpenErrorModel = () => {
    this.setState({ ShowErrorModel: true });
  };

  // Close Error Model
  CloseErrorModel = () => {
    this.setState({ ShowErrorModel: false });
  };

  clearError = () => {
    this.setState({ errMsg: null });
  };

  startLoading = () => {
    this.setState({ loading: true });
  };

  stopLoading = () => {
    this.setState({ loading: false });
  };

  // Login API Call
  handleLogin = () => {
    // dispatch the login action with the login payload

    const { loginPayload } = this.state;
    this.startLoading();

    authUserLogin(loginPayload)
      .then((data) => {
        if (this.state.loginType == 1) {
          let regResponse = data.data.data;
          if (regResponse) {
            let userLocation = regResponse.location;

            setupToken(regResponse.token.accessToken);
            setCookie(REFRESH_TOKEN, regResponse.token.refreshToken);
            setupUserId(regResponse.sid || regResponse.userId);
            if (RETAIL_CAT_TEXT === getCookie("service")) {
              setupUserLocation(userLocation.lat, userLocation.long);
              setupUserCity(regResponse.city);
            }
            setupUserType(regResponse.userType);
            setupUserFCMTopic(regResponse.fcmTopic);
          } // save new token to cookie

          // setup the login response into redux to get access in any component
          this.props.dispatch(getUserProfile());
          this.props.handleClose();
          // window.location.reload();
          this.props.showSnackbar(
            `Logged in successfully as ${regResponse.name} !`,
            "success"
          );
          window.location.reload();

          return;
        }

        // Show OTP Form, if user is logging in using mobile number
        let extraData = {
          otpId:
            data && data.data && data.data.data ? data.data.data.otpId : "",
          isLogin: true,
          mobile: loginPayload["mobile"],
          countryCode: loginPayload["countryCode"],
        };
        this.stopLoading();
        this.props.updateScreen("showOtpForm", extraData);
        this.props.showSnackbar(
          `${this.props.locale?.SuccessfullVerificationCodeMsg} ${loginPayload["mobile"] ? loginPayload["mobile"] : ""
          }`,
          "success",
          3000
        );
      })
      .catch((err) => {
        this.stopLoading();
        this.throwError(err.response);
      });
  };

  // Checking Login Type
  handleLoginType = (type) => {
    this.setState(
      {
        loginType: type,
        loginPayload: {
          ...this.state.loginPayload,
          verifyType: type,
          loginType: 1,
        },
        isFormValid: false,
        errMsg: false,
        [EMAIL]: 9,
        [PASSWORD]: 9,
      },
      () => {
        this.attachPhoneEvent();
      }
    );
  };

  // Submit Btn Click
  handleLoginSubmit = (event) => {
    event.preventDefault();
    this.handleLogin();
  };

  // Facebook Responce
  responseFacebook = (response) => {
    let fbResponse = response;

    let fbLoinPayload = {
      facebookId: fbResponse.userID,
      verifyType: 1,
      loginType: 2,
      email: fbResponse.email,
      // name: fbResponse.name
    };

    this.props.handleSaveFb(fbResponse.userID);

    authUserLogin(fbLoinPayload)
      .then((data) => {
        let regResponse = data.data.data;
        regResponse ? setupToken(regResponse.token.accessToken) : ""; // save new token to cookie

        // setup the login response into redux to get access in any component
        this.props.dispatch(setUserProfile(regResponse));

        this.props.handleClose();
        this.handleCloseLogin();
      })
      .catch((err) => {
        this.stopLoading();
        if (err.response && err.response.status == 404) {
          this.throwError(err.response);
          return;
        }
        this.throwError(err.response);
      });
  };

  // Google Response
  onSuccess = (response) => {
    let googleResponse = response;
    let googleLoinPayload = {
      googleId: googleResponse.googleId,
      verifyType: 1,
      loginType: 3,
      email: googleResponse?.profileObj?.email,
    };

    this.props.handleSaveEmail(
      googleResponse?.profileObj?.email,
      googleResponse.googleId
    );

    authUserLogin(googleLoinPayload)
      .then((data) => {
        let regResponse = data.data.data;
        regResponse ? setupToken(regResponse.token.accessToken) : ""; // save new token to cookie
        setupToken(regResponse.token.accessToken);
        setupUserId(regResponse.userId);
        setupUserType(regResponse.userType);
        setupUserFCMTopic(regResponse.fcmTopic);
        setCookie(REFRESH_TOKEN, regResponse.token.refreshToken);
        this.props.dispatch(setUserProfile(regResponse));
        this.handleHomepage();
        this.props.handleClose();
      })
      .catch((err) => {
        this.stopLoading();
        if (err.response && err.response.status == 404) {
          this.throwError(err.response);
          return;
        }
        this.throwError(err.response);
      });
    // }
    // else {
    // }
  };

  // New Google Response
  // onSuccess = (response) => {
  //   const token = response?.credential;
  //   const base64Url = token.split(".")[1];
  //   const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
  //   const buff = new Buffer(base64, "base64");
  //   const payloadinit = buff.toString("ascii");
  //   const payload = JSON.parse(payloadinit);
  //   console.log("Payload1111111111", payload);

  //   let googleLoinPayload = {
  //     googleId: payload?.sub,
  //     verifyType: 1,
  //     loginType: 3,
  //     email: payload?.email,
  //   };

  //   this.props.handleSaveEmail(payload?.email, payload?.sub);

  //   authUserLogin(googleLoinPayload)
  //     .then((data) => {
  //       let regResponse = data.data.data;
  //       regResponse ? setupToken(regResponse.token.accessToken) : ""; // save new token to cookie
  //       setupToken(regResponse.token.accessToken);
  //       setupUserId(regResponse.userId);
  //       setupUserType(regResponse.userType);
  //       setupUserFCMTopic(regResponse.fcmTopic);
  //       setCookie(REFRESH_TOKEN, regResponse.token.refreshToken);
  //       this.props.dispatch(setUserProfile(regResponse));
  //       this.handleHomepage();
  //       this.props.handleClose();
  //     })
  //     .catch((err) => {
  //       this.stopLoading();
  //       if (err.response && err.response.status == 404) {
  //         this.throwError(err.response);
  //         return;
  //       }
  //       this.throwError(err.response);
  //     });
  // };

  // to go back from Login to Profile
  handleCloseLogin = () => {
    if (this.props.IsMobile) {
      this.props.MobileClose();
    }
  };

  attachPhoneEvent = () => {
    validatePhoneNumber("loginPhoneInput");
  };

  // Go back Home Page
  handleHomepage = () => {
    // Router.push("/");
    window.location.reload();
  };

  //hide and show password
  handleShowPassword = () => {
    this.setState({ show: !this.state.show });
  };

  showIcon = () => {
    this.setState({ passwordShow: true });
  };
  hideIcon = () => {
    this.setState({ passwordShow: false });
  };

  render() {
    const { classes, updateScreen, locale } = this.props;
    const { handleChange, handleflag, handlephone } = this;
    const {
      loginType,
      errMsg,
      loading,
      startLinearProgress,
      isFormValid,
      show,
      passwordShow,
    } = this.state;

    return (

      <Wrapper>
        <Head>
          <link rel="stylesheet" href="/css/other/phone-input.css" />
        </Head>

        {this.props.IsMobile ? (
          <div className="pb-3 px-0 col-12 mobile_content">
            {/* Header Module */}
            {this.props.MobileView ? (
              <Wrapper>
                <div
                  className="close_btn text-right px-3 py-2 closeDrawer"
                  onClick={this.handleCloseLogin}
                >
                  <img src={CROSS} alt=""/>
                </div>
              </Wrapper>
            ) : (
              <div
                className="close_btn  45"
                onClick={this.handleHomepage}
              >
                <img src={CROSS} alt=""/>
              </div>
            )}
            <div className="px-3 py-4">
              {/* Mobile Logo Module */}
              <div className="mb-3 justify-content-start signTitle">
                {locale?.SIGNIN}
              </div>

              {loginType == 1 ? (
                <>
                  <form onSubmit={this.handleLoginSubmit}>
                    <div className="mb-4">
                      <TextFields
                        onChange={this.handleChange("email")}
                        label={locale?.EmailAddress}
                        name={EMAIL}
                        className={`${classes.textField} mt-0`}
                        id="filled-email-input"
                        margin="normal"
                        autoComplete="email"
                        style={{ width: "100%" }}
                        autofocus={false}
                        placeholder={locale?.Email + " * "}
                        variant="outlined"
                      />

                      {this.state[EMAIL] == 0 || this.state[EMAIL] == 2
                        ? getMessage(locale?.validemail)
                        : ""}
                    </div>

                    <div>
                      <TextFields
                        id="filled-email-input"
                        label={locale?.Password + " * "}
                        className={`${classes.textField} mt-1`}
                        type={show ? "text" : "password"}
                        variant="outlined"
                        autoComplete="password"
                        placeholder={locale?.Password + " * "}
                        style={{ width: "100%" }}
                        onChange={this.handleChange("password")}
                        name={PASSWORD}
                      />

                      {this.state[PASSWORD] == 0 ||
                        this.state[PASSWORD] == 2
                        ? getMessage(locale?.validpass)
                        : ""}

                      {/* Show Password Module */}
                      <div className="position-relative">
                        <div className="show_passwor">
                          <span onClick={this.handleShowPassword}>
                            {show ? (
                              <VisibilityOffIcon
                                style={{
                                  color: "#C9CBDD",
                                  fontSize: "17px",
                                }}
                              />
                            ) : (
                              <VisibilityIcon
                                style={{
                                  color: "#C9CBDD",
                                  fontSize: "17px",
                                }}
                              />
                            )}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Forgot Password Module */}
                    <div className="pt-3 row">
                      <div className="col-12 text-right">
                        <p
                          className="m-0 forgot_pass"
                          onClick={updateScreen.bind(
                            this,
                            "showForgotPassword"
                          )}
                        >
                          {locale?.ForgotPassword}
                        </p>

                        {errMsg ? (
                          <p className="pt-3 text-left errMessage">
                            {this.state.errMsg}
                          </p>
                        ) : (
                          ""
                        )}
                      </div>
                    </div>
                  </form>
                </>
              ) : (
                <form
                  className={classes.container}
                  noValidate
                  autoComplete="off"
                  onSubmit={this.handleLoginSubmit}
                >
                  <div className="pb-3 inputControlGroup loginmobile">
                    <label className="inputLabel">
                      {locale?.EnterMobileNumber}
                    </label>
                    <IntlTelInput
                      defaultCountry={getCookie("countryCode")?.toLowerCase() || "pr"}
                      preferredCountries={[getCookie("countryCode") || DEFAULT_COUNTRY_CODE, DEFAULT_COUNTRY_CODE]}
                      // geoIpLookup={(success, failure) => {
                      //   fetch('https://ipinfo.io').then(() =>{

                      //   })
                      // }}
                      css={["intl-tel-input", "form-control"]}
                      utilsScript={"libphonenumber.js"}
                      onSelectFlag={handleflag}
                      onPhoneNumberChange={handlephone(
                        "mobile",
                        "countryCode"
                      )}
                      formatOnInit={false}
                      separateDialCode
                      placeholder={locale?.EnterPhone}
                      autoFocus
                      autoComplete="off"
                      fieldId={"loginPhoneInput"}
                      value={this.state.UserNumber}
                    />
                  </div>
                </form>
              )}

              {/* Button Module */}
              <div className="mt-2 login_mobile">
                <CircularProgressButton
                  buttonText={locale?.SIGNIN}
                  onClick={this.handleLogin}
                  loading={loading}
                  disabled={!this.state.isFormValid}
                />
              </div>


              {/* Social Media new Module */}
              <div className="py-2 pb-3 row d-flex justify-content-around">
                {/* <div className="facebook_Option">
                        <FacebookLogin
                          appId={FB_APP_ID}
                          // appId="1225879407616030"
                          autoLoad={false}
                          fields="name,email,picture"
                          callback={this.responseFacebook}
                          disableMobileRedirect={true}
                          textButton={
                            <Wrapper>
                              <Image
                                src={FACEBOOKICON}
                                className="socialIcon tempMargin"
                              />
                            </Wrapper>
                          }
                          cssClass={"loginWithFB"}
                        />
                      </div> */}
                {/* <div className="d-flex align-items-center loginWithBtnGoogleMobile">
                         <GoogleLoginComponent
                            isLoginSection={true}
                            onSuccess={this.onSuccess}
                            buttonText={
                              <Wrapper>
                                <Image src={GOOGLE} className="socialIcon" />
                              </Wrapper>
                            }
                          />
                      </div> */}
                {/* <GoogleOAuthProvider clientId="319413770297-1k33alqolgvqv19q9t3ecvol1lpo020d.apps.googleusercontent.com">
                          <GoogleLogin
                            onSuccess={(credentialResponse) =>
                              this.onSuccess(credentialResponse)
                            }
                            onError={() => {
                              console.log("Login Failed");
                            }}
                            auto_select={false}
                            shape={'circle'}
                            type='icon'
                            theme="filled_blue"
                            size="large"
                            // width="407px"
                            // text={'fssalse'}
                            useOneTap={true}
                          />
                        </GoogleOAuthProvider> */}
                {/* <div>
                        {loginType == 1 ? (
                          <div onClick={this.handleLoginType.bind(this, 2)}>
                            <Image src={PHONEICON} className="socialIcon tempMargin" />
                          </div>
                        ) : (
                          <div onClick={this.handleLoginType.bind(this, 1)}>
                            <Image src={EMAILICON} className="socialIcon tempMargin" />
                          </div>
                        )}
                      </div> */}

                <div className="col-12 d-flex justify-content-center">
                  {loginType == 1 ? (
                    <button
                      className="background_css_button mobileSpacingButton"
                      onClick={this.handleLoginType.bind(this, 2)}
                    >
                      <div>
                        <img src={PHONE} width={15} alt=""/>
                      </div>
                      <div className="pl-3">
                        {locale?.LOGINWITHNUMBER}
                      </div>
                    </button>
                  ) : (
                    <button
                      className="background_css_button mobileSpacingButton"
                      onClick={this.handleLoginType.bind(this, 1)}
                    >
                      <div>
                        <i
                          className="fa fa-envelope"
                          style={{
                            color: THEME_COLOR,
                            fontSize: "15px",
                          }}
                        />
                      </div>
                      <div className="pl-3">
                        {locale?.LOGINWITHEMAIL}
                      </div>
                    </button>
                  )}
                </div>
              </div>

              <div className="pt-0">
                <div className="agreemeola">
                  {locale?.ByClicking} {" "}
                  <Link href="/customer-service/static/pages/Terms-Conditions" prefetch={false}>
                    <span className="fontColor">{locale?.TERMSOFUSE}</span>
                  </Link>{" "}
                  {locale?.AND}{" "}
                  <Link href="/customer-service/static/pages/Privacy-Policy" prefetch={false}>
                    <span className="fontColor">{locale?.PrivacyPolicy}</span>
                  </Link>
                </div>
              </div>

              {/* Create New Account Module */}
              <div className="pt-2 signupOption">
                <div className="col-12 text-center new_account">
                  {/* <h5
                    onClick={this.OpenErrorModel}
                    className="m-0 text-uppercase"
                  >
                    {locale?.NEWTO} ?
                  </h5> */}
                  <p
                    className="m-0 text-uppercase pl-2"
                    onClick={updateScreen.bind(this, "showSelection")}
                  >
                    {locale?.SIGNUP}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <>
            <div className="col-12 Signup_model position-relative">
              <div className="row">
                <div className="col-10 p-0">
                  <p className="m-0 my-3 col headerStyle">{locale?.SIGNIN}</p>
                </div>
              </div>

              <div className="pt-1">
                {/* Login Module */}
                <div className="login_form">
                  {loginType == 1 ? (
                    <form
                      className={classes.container}
                      noValidate
                      autoComplete="off"
                      onSubmit={this.handleLoginSubmit}
                    >
                      <TextFieldsnew
                        onChange={this.handleChange("email")}
                        label={locale?.EmailAddress}
                        name={EMAIL}
                        id="standard-email"
                        margin="normal"
                        autofocus={false}
                        placeholder={locale?.Email + "*"}
                        variant="outlined"
                      />
                      {this.state[EMAIL] == 0 || this.state[EMAIL] == 2
                        ? getMessage(locale?.validemail)
                        : ""}

                      <div
                        className="position-relative mt-3"
                        style={{ width: "100%" }}
                      >
                        <TextFieldsnew
                          label={locale?.EnterPass}
                          id="standard-name"
                          onChange={this.handleChange("password")}
                          name={PASSWORD}
                          type={show ? "text" : "password"}
                          margin="normal"
                          autofocus={false}
                          placeholder={locale.Password + "*"}
                          variant="outlined"

                        />
                        {passwordShow && (
                          <div
                            className="show_passowrdmobile"
                            onClick={this.handleShowPassword}
                          >
                            <img
                              src={show ? SHOW_PASSWORD : HIDE_PASSWORD}
                              width={16}
                              alt=""
                            />
                          </div>
                        )}
                      </div>

                      {this.state[PASSWORD] == 0 ||
                        this.state[PASSWORD] == 2
                        ? getMessage(locale?.validpass)
                        : ""}

                      {/* Dummy Button to Submit the Email/Password Form on Pressing Enter Key */}
                      <button type="submit" style={{ display: "none" }}>
                        {locale?.Submit}
                      </button>
                    </form>
                  ) : (
                    <form
                      className={classes.container}
                      noValidate
                      autoComplete="off"
                      onSubmit={this.handleLoginSubmit}
                    >
                      <div className="inputControlGroup number-input-box w-100">
                        <label className="inputLabel">
                          {locale?.EnterValidPhone}
                        </label>
                        <IntlTelInput
                          preferredCountries={[
                            getCookie("countryCode") || DEFAULT_COUNTRY_CODE, DEFAULT_COUNTRY_CODE
                          ]}
                          css={["intl-tel-input", "form-control"]}
                          utilsScript={"libphonenumber.js"}
                          onSelectFlag={handleflag}
                          onPhoneNumberChange={handlephone(
                            "mobile",
                            "countryCode"
                          )}
                          formatOnInit={false}
                          separateDialCode
                          autoFocus
                          placeholder={locale?.EnterPhone}
                          autoComplete="off"
                          fieldId={"loginPhoneInput"}
                          value={this.state.UserNumber}
                        />
                      </div>
                      {
                        !this.state.phoneValid && this.state.UserNumber && getMessage(locale?.EnterValidPhone)
                      }
                    </form>
                  )}
                </div>

                {/* Forgot Password Module */}
                {loginType == 1 ? (
                  <div className="py-2 no_password ml-auto">
                    <div className="p-0 col-12 text-right">
                      <h6
                        className="py-2 m-0 Forgot_password_secton"
                        onClick={updateScreen.bind(
                          this,
                          "showForgotPassword"
                        )}
                        style={{ color: "#666666" }}
                      >
                        {locale?.ForgotPassword}
                      </h6>
                    </div>
                  </div>
                ) : (
                  ""
                )}

                {/* Error Module */}
                <div className="px-0 py-3 col-12 text-center Login_btn">
                  {this.state[EMAIL] == 0 || this.state[EMAIL] == 2
                    ? getMessage(locale?.validemail)
                    : ""}

                  {isFormValid && errMsg ? (
                    <p className="errMessage">{this.state.errMsg}</p>
                  ) : (
                    ""
                  )}

                  {startLinearProgress ? <LinearProgressBar /> : ""}

                  <CircularProgressButton
                    buttonText={
                      loginType == 1
                        ? locale?.SIGNIN
                        : locale?.varificationcode
                    }
                    onClick={this.handleLogin}
                    loading={loading}
                    disabled={!this.state.isFormValid}
                    type={"submit"}
                  />
                </div>

                <div className="py-3 text-center">
                  <h6
                    className="m-0 orWrapper"
                    style={{ fontSize: "12px" }}
                  >
                    {locale?.ORCONNECTWITH}
                  </h6>
                </div>

                <div className="py-2 social_login">
                  {/* <div className="p-0 col-10" style={{ margin: "auto" }}> */}
                  <div className="p-0 col-12">
                    <div className="row m-0">
                      <div className="col-12 d-flex justify-content-center px-0">
                        {loginType == 1 ? (
                          <button
                            className="background_css_button webSpacingButton"
                            onClick={this.handleLoginType.bind(this, 2)}
                          >
                            <div>
                              <img src={PHONE} width={15} alt=""/>
                            </div>
                            <div className="pl-3">
                              {locale?.LOGINWITHNUMBER}
                            </div>
                          </button>
                        ) : (
                          <button
                            className="background_css_button webSpacingButton"
                            onClick={this.handleLoginType.bind(this, 1)}
                          >
                            <div>
                              <i
                                className="fa fa-envelope"
                                style={{
                                  color: THEME_COLOR,
                                  fontSize: "15px",
                                }}
                              />
                            </div>
                            <div className="pl-3">
                              {locale?.LOGINWITHEMAIL}
                            </div>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="pt-2 new_accont pb-3">
                  <div
                    className="button_container col-12"
                    onClick={updateScreen.bind(this, "showSignUp")}
                  >
                    {/* {locale?.NEWTO} {APP_NAME} ?{" "} */}
                    <span
                      style={{ color: THEME_COLOR, paddingLeft: "8px" }}
                    >
                      {locale?.SIGNUP}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Phone Number Login Error Model */}
        <Model
          open={this.state.ShowErrorModel}
          onClose={this.CloseErrorModel}
        >
          <div className="col-12 text-left error_content">
            {errMsg && errMsg ? (
              <p className="text-center pt-3 mb-2 text-left errMessage">
                {this.state.errMsg}
              </p>
            ) : (
              ""
            )}

            <div className="m-0 row">
              <div className="text-center col-6">
                <CircularProgressButton
                  buttonText={locale?.SIGNUP}
                  onClick={this.handleSignUpNavigation}
                />
              </div>
              <div className="text-center col-6">
                <div className="cancle_btnerror">
                  <CircularProgressButton
                    buttonText={locale?.cancelbtn}
                    onClick={this.CloseErrorModel}
                  />
                </div>
              </div>
            </div>
          </div>
        </Model>

        <style jsx>
          {`
                .Login_btn{
                  font-family: ${FONT_FAMILY_LIGHT};
                }
                  .loginWithBtnGoogle > :global(.loginWithGoogle){
                    height: 50px !important;
                    width: 50px!important;
                    margin-top: -7px;
                  }
                  .Forgot_password_secton{
                    font-family: ${FONT_FAMILY_LIGHT};
                  }

                  .loginWithBtnGoogleMobile > :global(.loginWithGoogle){
                    height: 62px !important;
                    width: 62px!important;
                    margin-top: -7px;
                  }

                  :global(.tempMargin){
                    margin-top: -5px;
                  }
                :global(.intl-tel-input .selected-flag .iti-arrow){
                 diplay:none !important;
                 }
                :global(.selected-dial-code){
                 pointer-events: none !important;
                 }
                  :global(.number-input-box .allow-dropdown) {
                    height: 38px;
                    border: 1px solid #c9cbdd;
                    border-radius: 4px;
                  }
                  .agreemeola {
                    padding-left: 13px;
                    padding-right: 10px;
                  }

                  :global(.errMessage) {
                    margin: 0px !important;
                  }

                  .closeDrawer {
                    position: absolute;
                    top: 35px;
                    right: 0px;
                  }

                  .signupOption {
                    // position: absolute;
                    width: 100%;
                    bottom: 0;
                  }

                  :global(.google_Option) {
                    box-shadow: none !important;
                  }
                  :global(.google_Option > span) {
                    padding: 0px !important;
                  }
                  :global(.facebook_Option > span > button) {
                    background: transparent;
                    border: none;
                  }

                  .separator {
                    display: flex;
                    align-items: center;
                    text-align: center;
                    width: 100%;
                  }

                  .separator::before,
                  .separator::after {
                    content: "";
                    flex: 1;
                    border-bottom: 1px solid #c9cbdd;
                  }

                  .separator:not(:empty)::before {
                    margin-right: 1.25em;
                    margin-left: 25px;
                  }

                  .separator:not(:empty)::after {
                    margin-left: 1.25em;
                    margin-right: 25px;
                  }
                  .signTitle {
                    font-size: 30px;
                    // font-weight: 800;
                    text-transform:uppercase;
                    font-family: ${FONT_FAMILY};
                  }
                  .orWrapper {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                  }
                  .orWrapper:before {
                    content: "";
                    height: 1px;
                    background-color: black;
                    width: 30%;
                    margin-right: 10px;
                  }
                  .orWrapper:after {
                    content: "";
                    background-color: black;
                    height: 1px;
                    width: 30%;
                    margin-left: 10px;
                  }
                  :global(.number-input-box .allow-dropdown div div) {
                    bottom: 2px;
                    margin-top: 1px;
                  }
                  .no_password{
                    width: fit-content;
                  }

                  :global(.number-input-box .allow-dropdown input) {
                    border: none;
                    border-bottom: none;
                    padding: 6px 0px 6px 0px;
                    background: transparent;
                    top: 3px;
                    font-family: ${FONT_FAMILY_LIGHT};

                  }
                  :global(.intl-tel-input .selected-flag .iti-flag) {
                    left: 12px;
                  }
                  :global(.number-input-box .allow-dropdown input:focus) {
                    border-bottom: none;
                    font-family: ${FONT_FAMILY_LIGHT};
                  }
                  .background_css {
                    width: 50px;
                    height: 50px;
                    box-shadow: 0px 3px 6px #00000029;
                    border-radius: 35px;
                    opacity: 1;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    border: none;
                    background: white;
                    
                  }
                  .background_css_button{
                    width: 100%;
                    box-shadow: 0px 3px 6px #00000029;
                    border-radius: 4px;
                    opacity: 1;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    border: none;
                    font-size: 14px;
                    letter-spacing: 1px;
                    background: white;
                  }

                  .webSpacingButton{
                    height: 45px;
                  }
                  .mobileSpacingButton{
                    height: 38px;
                  }

                  :global(.intl-tel-input.allow-dropdown.separate-dial-code.iti-sdc-3
                      .selected-flag) {
                    width: 74px !important;
                  }
                  :global(.number-input-box .allow-dropdown input:hover) {
                    border-bottom: none;
                    font-family: ${FONT_FAMILY_LIGHT};
                  }
                  :global(.intl-tel-input.allow-dropdown.separate-dial-code
                      .selected-flag) {
                    background-color: transparent !important;
                    display: table;
                  }
                  :global(.MuiDialog-paper) {
                    margin: 0;
                  }
                  .Signup_model {
                    overflow-y: auto;
                    border-top: 10px solid ${THEME_BG_COLOR};
                    border-bottom:10px solid ${THEME_BG_COLOR};

                  }
                  :global(.input_filed) {
                    width: 100%;
                    border: 1px solid rgb(212, 213, 217);
                    padding: 8px 16px;
                    font-size: 13px;
                    color: rgb(0, 0, 0);
                    // font-weight: 500;
                    border-radius: 5px;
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
                    //font-weight: 600;
                    text-transform: uppercase;
                    font-family: ${FONT_FAMILY};
                  }
                  :global(.show_passowrdmobile) {
                    position: absolute;
                    right: 10px;
                    bottom: 9px;
                    cursor: pointer;
                  }

                  .inputControlGroup {
                    width: 100%;
                    mar: 15px 0;
                  }

                  .fontColor {
                    color: ${THEME_COLOR};
                  }
                  .terms_con {
                    font-size: 12px;
                    letter-spacing: 1.13px;
                    opacity: 1;
                    padding-top: 9px;
                  }
                  .error_content {
                    width: 80vw;
                    padding: 20px;
                  }
                  .subHeaderStyle {
                    color: #5c5a5a;
                    font-size: 12px;
                    font-family: ${FONT_FAMILY};
                  }
                  .inputControlGroup :global(.intl-tel-input),
                  .inputControlGroup :global(.intl-tel-input input) {
                    width: 100%;
                  }

                  :global(.cancle_btnerror > div > div button) {
                    background-color: #e0e0e0 !important;
                    color: #fff !important;
                  }
                  .inputLabel {
                    text-align: left;
                    // font: normal normal bold 18px/21px clanpro-medium;
                   font-family: ${FONT_FAMILY_LIGHT};
                    letter-spacing: 0.36px;
                    color: #b6b8ce;
                    opacity: 1;
                    font-size: 12px;
                  }
                  :global(.mobile_google > button) {
                    background: rgb(221, 75, 57) !important;
                    color: #fff !important;
                    width: 100% !important;
                    height: 100% !important;
                    border: none !important;
                    border-radius: 81px !important;
                    display: initial !important;
                    margin: 0px;
                    font-size: 12px !important;
                    align-items: center;
                    font-family: "Poppins", "clanpro-medium", sans-serif !important;
                  }

                  :global(.mobile_google > button > span) {
                    display: flex !important;
                    align-items: center;
                    height: 100%;
                  }

                  :global(.mobile_google > button:focus) {
                    outline: none;
                  }

                  :global(.facebook_mobile > span > button) {
                    width: 100% !important;
                    height: 100% !important;
                    border: none !important;
                    padding: 10px;
                    background: rgb(59, 89, 152) !important;
                    color: rgb(255, 255, 255) !important;
                    border-radius: 81px;
                    display: flex;
                    margin: 0px;
                    align-items: center;
                    box-shadow: rgb(0 0 0 / 24%) 0px 2px 2px 0px,
                      rgb(0 0 0 / 24%) 0px 0px 1px 0px;
                  }

                  .close_btn {
                    padding-left: 5px;
                  }

                  :global(.facebook_mobile > span > button:focus) {
                    outline: none;
                  }

                  .Social_login_icon {
                    height: 38px;
                    margin: 5px 26px;
                  }

                  .errlogin {
                    color: red;
                    font-size: 12px;
                  }

                  .show_passwor {
                    position: absolute;
                    bottom: 15px;
                    right: 13px;
                    font-size: 10px;
                  }

                  :global(.login_mobile > div > div > button) {
                    // color: #2F2F2F !important;
                    width:100%;
                    box-shadow:none;
                  }

                  :global(.email_button > button) {
                    background: #55acee !important;
                    width: 100% !important;
                    height: 100% !important;
                    border: none !important;
                    border-radius: 81px !important;
                    display: initial !important;
                    margin: 0px;
                    padding: 4px;
                    color: rgb(255, 255, 255);
                    font-size: 12px !important;
                    align-items: center;
                    box-shadow: rgb(0 0 0 / 24%) 0px 2px 2px 0px,
                      rgb(0 0 0 / 24%) 0px 0px 1px 0px;
                  }

                  :global(.email_button > button > span) {
                    display: flex !important;
                    align-items: center;
                    height: 100%;
                  }

                  :global(.MuiPaper-root) {
                    overflow: visible !important;
                  }

                  :global(.email_button > button:focus) {
                    outline: none;
                  }

                  .forgot_pass {
                    font-size: 12px;
                    color:#2F2F2F;
                  }

                  :global(.selected-flag) {
                    background: transparent;
                  }

                  :global(.selected-dial-code) {
                    background: transparent;
                  }

                  :global(.loginmobile > div input) {
                    width: 100% !imporatant;
                    border: none;
                    border-bottom: 1px solid rgba(0, 0, 0, 0.42);
                    width: 100%;
                  }

                  :global(.loginmobile .intl-tel-input) {
                    border: 1px solid #c9cbdd;
                    border-radius: 4px;
                    padding: 14px;
                  }

                  :global(.loginmobile .intl-tel-input > input) {
                    border-radius: 20px;
                    border: none !important;
                  }

                  :global(.loginmobile > div > div) {
                    background: transparent;
                  }

                  :global(.loginmobile > div input:focus) {
                    outline: none;
                  }

                  :global(.phone_login > div input) {
                    width: 113% !important;
                    height: 35px !important;
                  }

                  .cmn_btn > button {
                    background: #6d6de6;
                    width: 100%;
                    border: none;
                    border-radius: 22px;
                    padding: 10px 0;
                    color: #fff;
                    //font-weight: 600;
                  }

                  .cmn_btn > button:focus {
                    outline: none !important;
                  }

                  .cmn_btn > button img {
                    position: absolute;
                    right: 10px;
                    top: 7px;
                  }

                  .Social_login {
                    justify-content: center;
                  }

                  .Social_login img {
                    width: 35px;
                    height: 35px;
                    margin: 0 5px;
                  }

                  .new_account h5 {
                    font-size: 12px;
                    color: #2F2F2F;
                  }

                  .new_account {
                    display: flex;
                    padding: 10px;
                    justify-content: center;
                    align-items: center;
                    border: 1px solid #2F2F2F;
                    border-radius: 4px;
                  }

                  .new_account p {
                    font-size: 12px;
                    color: ${THEME_COLOR};
                  }
                  a:hover {
                    background-color: transparent;
                    text-decoration: none;
                  }
                  .loginWithBtn:hover {
                    cursor: pointer;
                  }
                  .loginWithBtn {
                    background: #55acee !important;
                    color: white !important;
                  }

                  .errMessage {
                    text-transform: capitalize;
                    font-weight: 400;
                    font-size: 12px;
                    color: ${RED_COLOR};
                    line-height: 15px;
                  }
                  .mobile_content {
                    height: ${this.props.pdpLogin ? "65vh" : "100%"};
                    width: 100vw;
                    border-top: 18px solid ${THEME_BG_COLOR};
                  }
                  .headerStyle {
                    color: ${THEME_COLOR};
                    //font-weight: 600;
                    font-size: 22px;
                    font-family: ${FONT_FAMILY};
                  }

                  .loginWithBtnFB :global(.loginWithFB) {
                    background: white !important;

                    justify-content: center;
                    width: 50px;
                    height: 50px;
                    box-shadow: 0px 3px 6px #00000029 !important;
                    border-radius: 35px !important;
                    opacity: 1;
                    display: flex;
                    align-items: center;
                    border: none !important;
                  }

                  .loginWithBtnFB :global(span) {
                    opacity: 1!important;
                  }

                  .loginWithBtnFB :global(.loginWithFB i) {
                    color: ${WHITE_COLOR};
                    padding: 7px !important;
                    font-size: 14px !important;
                  }
                  :global(.c_textField) {
                    width: 100%;
                  }
                  :global(.c_textField label) {
                    font-family: ${FONT_FAMILY_IM} !important;
                  }
                  :global(.c_textField div input) {
                    font-family: ${FONT_FAMILY_IM} !important;
                  }
                `}
        </style>
      </Wrapper>

    );
  }
}

const mapStateToProp = (state) => {
  return {
    locale: state.locale,
  };
};

export default connect(mapStateToProp, null)(withStyles(styles)(Retailerlogin));
