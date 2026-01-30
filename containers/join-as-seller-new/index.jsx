import React, { useState, useEffect, useRef } from "react";
import { connect } from "react-redux";
import Context from "../../context/context";
import _JSXStyle from "styled-jsx/style";
import Router from "next/router";
import { useDispatch } from "react-redux";

// Phone Number Module
import IntlTelInput from "react-intl-tel-input";

// react-otp from npm package
import OtpInput from "react-otp-input";

// Imported Components
import Wrapper from "../../hoc/wrapper";
import CircularProgressButton from "../../components/button-loader/button-loader";
import CustomHead from "../../components/html/head";
import Snackbar from "../../components/snackbar/snackbar";
import JoinAsSeller from './join-as-seller'
// Img && Color
import {
  Roadyo_Logo,
  // Home_Image,
  FONTGREY_COLOR,
  THEME_COLOR,
  RESEND_OTP_TRIGGER,
  DEFAULT_OTP_TIMER,
  CDN_IMAGE,
  loginSeller,
} from "../../lib/config";

// validation Module
import {
  requiredValidator,
  validatePhoneNumber,
} from "../../lib/validation/validation";
// import {
//   setupSellerToken,
//   setupUserFCMTopic,
//   setupUserId,
//   setupUserLocation,
//   setupUserType,
// } from "../../lib/Data_Handler/Data_Handler";
import { setCookie } from "../../lib/session";

// Services Components
// import {
//   authManagerLogin,
//   forgotManagerPass,
//   sendManagerOtp,
//   verifyManagerOtp,
// } from "../../services/manager";
import { setupSignUpData } from "../../redux/actions/userSignup/userSignup";

// Resend OTP Components
import Countdown from "react-countdown-now";
import Authmodals from "../authmodals";
import Image from "../../components/image/image";

const SellerIndex = (props) => {
  const AuthRef = useRef('');
  const [scrren, setScrren] = React.useState(true);
  const [payload, setPayload] = React.useState({});
  const [validate, setValidate] = React.useState(true);
  const [btnvalidate, setBtnvalidate] = React.useState(false);
  const [otpValidate, setotpValidate] = React.useState(true);
  const [loading, setloading] = React.useState(false);
  const [showOtp, setshowOtp] = React.useState(false);
  const [flag, setflag] = React.useState(true);
  const [resendBtn, setresendBtn] = React.useState(true);
  const [cCode, setcCode] = React.useState(true);
  const [mobile, setmobile] = React.useState(true);
  const [isLogin, setisLogin] = useState(false);
  const [otpbtn, setotpbtn] = React.useState(false);
  const [forgotPass, setforgotPass] = React.useState(false);
  const [otpId, setotpId] = React.useState(false);
  const [date, setdate] = React.useState(Date.now() + DEFAULT_OTP_TIMER);
  const [state, setState] = useState({
    open: false,
    variant: "default",
    usermessage: "",
    isPhoneValid: true,
    otpCode: "",
  });
  const dispatch = useDispatch();

  useEffect(() => {
    attachPhoneEvent();
  }, []);

  // Function for phoneNumber validation
  const attachPhoneEvent = () => {
    validatePhoneNumber("sellerloginPhoneInput");
  };

  // update screen Module
  const updateScreen = () => {
    setScrren(false);
    setBtnvalidate(false);
    setforgotPass(false);
  };

  // Show Email Login Screen Module
  const updateEmailScreen = () => {
    setScrren(true);
    setBtnvalidate(false);
    setforgotPass(false);
  };

  // OnChange Module
  const handleInputChange = (e, name) => {
    if (name == "email") {
      let expression = new RegExp(
        /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,15}/g
      ).test(e.target.value);

      setValidate(expression);
    }

    let tempPayload = payload;
    tempPayload[[name]] = e.target.value;
    tempPayload["verifyType"] = 1;
    setPayload(tempPayload);

    checkValidation();
  };

  // Check Email Validation Module
  const checkValidation = () => {
    let formValid = false;

    formValid = payload.email && payload.password ? true : false;

    setBtnvalidate(formValid);
  };

  // Email Login Button Module
  const handleLogin = () => {
    setloading(true);

    authManagerLogin(payload).then((res) => {
      if (res.status == 200) {
        let response = res && res.data && res.data.data;
        dispatch(setupSignUpData(response));

        if (response) {
          setCookie("token", response.authToken.accessToken);

          let storeId = response && response.storeData;
          setupUserId(storeId._id);
          // setupUserCity(res.city);
          setupUserType(1);
          // setupUserId(response.sid || response.userId);
          setupUserFCMTopic(response.fcmTopic);
          let userLocation = response.location;
          setupUserLocation(userLocation.latitude, userLocation.longitude);
          setCookie("authPass", true);
          setCookie(
            "storeCategoryId",
            response.storeData && response.storeData.categoryId
          );

          setState({
            open: true,
            variant: "success",
            usermessage: "Login successfully.",
          });
          setloading(false);

          let ecommerce = response.storeData && response.storeData.ecommerce;
          let hyperlocal = response.storeData && response.storeData.hyperlocal;

          if (ecommerce == true && hyperlocal == false) {
            Router.push("/seller-dashboard/dashboard");
            // window.location.href = "/seller-dashboard/dashboard";
          } else {
            setState({
              open: true,
              variant: "error",
              usermessage:
                "The store business portal currently only supports e-commerce type stores and not others , support for other types will be added soon",
            });
          }
        }
      } else {
        setState({
          open: true,
          variant: "error",
          usermessage: res.data.message,
        });
        setloading(false);
      }
    });
  };

  // Close Snakbar Module
  const handleSnackbarClose = () => {
    setState({
      open: false,
      variant: "error",
      usermessage: "",
    });
  };

  // Function for the Phone Number Flag
  const handleOnchangeflag = (num, country, fullNum, status) => {
    handleOnchangePhone(status, num, country);
  };

  // Phone Numer Change Module
  const handleOnchangePhone = (status, valuenumber, dialInfo) => {
    setcCode(dialInfo && dialInfo.dialCode);
    setmobile(valuenumber);

    setState({
      isPhoneValid: status,
    });

    state.isPhoneValid ? checkPhoneValidation() : "";
  };

  // Check Phone Number Validation Module
  const checkPhoneValidation = () => {
    let formValid = false;

    formValid = state.isPhoneValid ? true : false;

    setBtnvalidate(formValid);
  };

  // Verify OTP Call Module
  const VerifyOtp = () => {
    let Payload = {
      otpCode: state.otpCode,
      otpId: otpId,
      verifyType: 2,
    };

    setloading(true);

    verifyManagerOtp(Payload).then((res) => {
      if (res.status == 200) {
        let response = res && res.data && res.data.data;

        dispatch(setupSignUpData(response));


        if (response) {
          setCookie("token", response.authToken.accessToken);

          let storeId = response && response.storeData;
          setupUserId(storeId._id);
          // setupUserCity(res.city);
          setupUserType(1);
          // setupUserId(response.sid || response.userId);
          setupUserFCMTopic(response.fcmTopic);
          let userLocation = response.location;
          setupUserLocation(userLocation.latitude, userLocation.longitude);
          setCookie("authPass", true);
          setCookie(
            "storeCategoryId",
            response.storeData && response.storeData.categoryId
          );
          setState({
            open: true,
            variant: "success",
            usermessage: "Login successfully.",
          });
          setloading(false);
        }

        let ecommerce = response.storeData && response.storeData.ecommerce;
        let hyperlocal = response.storeData && response.storeData.hyperlocal;

        if (ecommerce == true && hyperlocal == false) {
          Router.push("/seller-dashboard/dashboard");
        } else {
          setState({
            open: true,
            variant: "error",
            usermessage:
              "The store business portal currently only supports e-commerce type stores and not others , support for other types will be added soon",
          });
        }
      } else {
        setState({
          open: true,
          variant: "error",
          usermessage: res.data.message,
        });
        setloading(false);
      }
    });
  };

  // Phone Login Button Module
  const handlePhoneLogin = () => {
    let Payload = {
      countryCode: "+" + cCode,
      mobile: mobile,
      verifyType: 2,
    };

    setloading(true);

    authManagerLogin(Payload).then((res) => {
      if (res.status == 200) {
        setState({
          open: true,
          variant: "success",
          usermessage: "OTP Send successfully.",
        });
        setotpId(res && res.data && res.data.data ? res.data.data.otpId : "");
        setloading(false);
        setshowOtp(true);
        setotpbtn(true);
      } else {
        setState({
          open: true,
          variant: "error",
          usermessage: res.data.message,
        });
        setloading(false);
        setshowOtp(false);
      }
    });
  };

  // Function for otppayload
  const handleOTPChange = (otp) => {
    if (otp && otp.length == 4) {
      setState({
        otpCode: otp,
      });
      setotpValidate(false);
    } else {
      setState({
        otpCode: otp,
      });
      setotpValidate(true);
    }
  };

  // Resend OTP
  const handleOtp = () => {
    setflag(true);
    setresendBtn(false);
    resendOtpFunc();
    handleTimer();
  };

  // Timer Module
  const handleTimer = () => {
    setdate(Date.now() + DEFAULT_OTP_TIMER);
  };

  // Resend OTP API Call Module
  const resendOtpFunc = () => {
    let resendpayload = {
      mobile: mobile,
      countryCode: "+" + cCode,
      triggeredBy: "resendOtp",
      type: 3,
      verifyType: 2,
    };

    sendManagerOtp(resendpayload).then((res) => {
      handleTimer();

      if (res.status == 201) {
        setState({
          open: true,
          variant: "success",
          usermessage: "OTP Send successfully.",
        });
        setotpId(res && res.data && res.data.data ? res.data.data.otpId : "");
        setloading(false);
      } else {
        setState({
          open: true,
          variant: "error",
          usermessage: res.data.message,
        });
        setloading(false);
      }
    });
  };

  // Render OTP Timer Module
  const renderer = ({ hours, minutes, seconds, completed }) => {
    if (completed) {
      setresendBtn(true);
      setflag(false);

      return null;
    } else {
      // Render a countdown
      return (
        <h6 className="timer">
          {minutes}:{seconds}
        </h6>
      );
    }
  };

  // Reset Password Module
  const handleEmailChange = (e, name) => {
    let expression = new RegExp(
      /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,15}/g
    ).test(e.target.value);

    setValidate(expression);

    let tempPayload = payload;
    tempPayload[[name]] = e.target.value;
    setPayload(tempPayload);
  };

  // Send Forgot Password API Call
  const handlePass = () => {
    delete payload["password"];

    forgotManagerPass(payload).then((res) => {
      if (res.status == 200) {
        setState({
          open: true,
          variant: "success",
          usermessage: "Reset password link has sent in your email account.",
        });
        setforgotPass(false);
        setloading(false);
      } else {
        setState({
          open: true,
          variant: "error",
          usermessage: res.data.message,
        });
        setforgotPass(true);
        setloading(false);
      }
    });
  };

  // Forgot Password Screen Change Module
  const handleforgotPass = () => {
    setforgotPass(true);
  };

  // Terms and Condition Pages
  const handleTerms = (status) => {
    if (status == "terms") {
      Router.push("/customer-service/Terms-Conditions");
    } else {
      Router.push("/customer-service/Privacy-Policy");
    }
  };

  // Function to open a Model
  const handleClickOpen = () => {
    if(props.userProfileData){
      handlLogin();
    } else {
      handleAuthOpen();
    }
  };

  const handleSignOpen = () => {
    AuthRef.current.openSignUpModal();
  };


  const handleSignClose = () => {
    AuthRef.current.closeSignUpModal();
  };
  // Function to close a Model
  const handleClose = () => {
    setState({ open: false });
  };

  // Function to open a Model
  const handleAuthOpen = () => {
    AuthRef.current.openAuthmodal();
  };

  // Function to close a Model
  const handleAuthClose = () => {
    AuthRef.current.closeAuthmodal();
  };

  const accountVerfiyHandler = () => {
    AccountVerfiy.openmodal();
  };

  const handlLogin = () => {
    setisLogin(!isLogin);
  }

  return (
    <Wrapper>
      {/* header Module */}
      <CustomHead />
      {isLogin ? (
        <Wrapper>
          <JoinAsSeller />
        </Wrapper>
      ) : (
      <Context.Provider value={{ locale: props.locale }}>
        <div className="col-12 mainPadding">
          <div className="row cred__sec">
            <div className="col-md-12 col-lg scroll__sec">
              <div className="px-xl-4 col-6 offset-6 col-lg-4 offset-lg-7 col-md-5 offset-md-7 text-center">
                <div className="login__container">
                  <h6 className="hdrOne__title">
                    <div className="my-2">
                      <Image
                        src={CDN_IMAGE + "website-logo.png"}
                        className={THEME_COLOR}
                        width="160px"
                        alt="website-logo"
                        onClick={handlLogin}
                        priority
                      />
                    </div>
                    {/* {forgotPass
                      ? "Forgot Your Password"
                      : "Welcome to Meolaa's Seller Portal"} */}
                    {forgotPass
                      ? "Forgot Your Password"
                      : "Login to Seller Portal"}
                  </h6>
                  <p className="title__desc mb-4">
                    {forgotPass
                      ? "Please enter registered email to get password reset link."
                      : ""}
                  </p>
                  <div className="row">
                    <div className="col-lg-auto inner__form__sec">
                      {/* Email Login Module */}
                      <div className="mb-1">
                        {scrren ? (
                          <Wrapper>
                            <div className="form-group">
                              <input
                                type="text"
                                placeholder="Enter Email"
                                className="form-control"
                                onChange={
                                  forgotPass
                                    ? (e) => handleEmailChange(e, "email")
                                    : (e) => handleInputChange(e, "email")
                                }
                              />

                              {validate ? (
                                ""
                              ) : (
                                <p className="m-0 pt-2 text-danger">
                                  Enter Valid Email Id
                                </p>
                              )}
                            </div>

                            {forgotPass ? (
                              ""
                            ) : (
                              <div className="form-group">
                                <input
                                  type="password"
                                  placeholder="Enter Password"
                                  className="form-control"
                                  onChange={(e) =>
                                    handleInputChange(e, "password")
                                  }
                                />
                              </div>
                            )}

                            {forgotPass ? (
                              ""
                            ) : (
                              <div className="form-group text-right">
                                <a onClick={handleforgotPass}>
                                  <p>Forgot Password ?</p>
                                </a>
                              </div>
                            )}
                          </Wrapper>
                        ) : (
                          <Wrapper>
                            <label className="clr__lite__gray__base">
                              Phone Details *
                            </label>
                            <div className="form-group">
                              <IntlTelInput
                                preferredCountries={["ae"]}
                                css={["intl-tel-input", "form-control"]}
                                utilsScript={"libphonenumber.js"}
                                onSelectFlag={handleOnchangeflag}
                                onPhoneNumberChange={handleOnchangePhone}
                                formatOnInit={false}
                                separateDialCode
                                //   autoFocus
                                autoComplete="off"
                                fieldId={"sellerloginPhoneInput"}
                              />
                            </div>

                            {showOtp ? (
                              <div className="row">
                                <div className="col-12">
                                  <label className="clr__lite__gray__base">
                                    Enter Verification Code *
                                  </label>

                                  <div className="otpInput">
                                    <OtpInput
                                      onChange={(otp) => handleOTPChange(otp)}
                                      numInputs={4}
                                      separator={<span className="mx-2"></span>}
                                      shouldAutoFocus={true}
                                      isInputNum={true}
                                    />
                                  </div>

                                  {flag ? (
                                    <div className="p-0 col-12 text-right">
                                      <Countdown
                                        date={date}
                                        intervalDelay={0}
                                        precision={1}
                                        zeroPadTime={1}
                                        renderer={renderer}
                                      />
                                    </div>
                                  ) : (
                                    <div className="p-0 col-12 text-right">
                                      <p
                                        className="m-0 resend_otp"
                                        onClick={handleOtp}
                                      >
                                        Resend
                                      </p>
                                    </div>
                                  )}
                                </div>
                              </div>
                            ) : (
                              ""
                            )}
                          </Wrapper>
                        )}

                        {/* btn Module */}
                        {forgotPass ? (
                          <div className="sub_btn">
                            <CircularProgressButton
                              buttonText={"Reset Password"}
                              // disabled={!btnvalidate}
                              onClick={handlePass}
                              loading={loading}
                            />
                          </div>
                        ) : (
                          ""
                        )}

                        {forgotPass ? (
                          ""
                        ) : (
                          <div className="sub_btn">
                            {otpbtn ? (
                              <CircularProgressButton
                                buttonText={"Continue"}
                                disabled={otpValidate}
                                onClick={VerifyOtp}
                                loading={loading}
                              />
                            ) : (
                              <CircularProgressButton
                                buttonText={scrren ? "Login" : "Continue"}
                                disabled={true}
                                // disabled={!btnvalidate}
                                onClick={scrren ? handleLogin : handlePhoneLogin}
                                loading={loading}
                              />
                            )}
                          </div>
                        )}

                        {/* Mobile Login Module */}
                        <div className="col-12 text-center">
                          <button
                            className="phone_login"
                            onClick={scrren ? updateScreen : updateEmailScreen}
                          >
                            {scrren ? "sign in with Phone Number" : "Email"}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-12 mb-3">
                  <div className="d-flex titleText">
                    <label>Using</label>
                    <label className="EmporiumPadding">Emporium</label>
                    <label>to sell is now simple!</label>
                  </div>
                  <div>
                    <lable className="EmporiumDisc">Begin selling for no cost. All you have to do now is sign up, list your catalogue, and start selling your goods.</lable>
                  </div>
                  <div>
                    <CircularProgressButton
                      buttonText={"START SELLING"}
                      // disabled={!btnvalidate}
                      onClick={handleClickOpen}
                      loading={loading}
                      btnClass="sellingButton"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Context.Provider>
      )}
      {/* Body Module */}

      
      {/* Login Auth Model */}
      <Authmodals onRef={(ref) => (AuthRef.current = ref)} />

      {/* Snakbar Components */}
      <Snackbar
        type={state.variant}
        message={state.usermessage}
        open={state.open}
        onClose={handleSnackbarClose}
      />

      <style jsx>{`
        .mainPadding{
          padding-top:101px;
        }
        .cred__sec {
          // height: 100vh;
          // overflow: hidden;
          // background: #f4f5f7;
          background: url(${loginSeller}) no-repeat fixed center;
          display: flex;
          height: calc(100vh);
          background-repeat: no-repeat;
          background-attachment: inherit;
          background-size: cover!important;
          /* background-size: 100% 100%!important; */
          background-position: center;
          align-items: center;
          justify-content: center;
        }

        :global(.intl-tel-input) {
          width: 100% !important;
        }

        :global(.MuiDialog-paperScrollPaper) {
          max-height: calc(100% - 64px)!important;
        }

        :global(.sellingButton, .sellingButton:hover, .sellingButton:focus, .sellingButton:active){
          width: 100%;
          border: 1px solid #B68150;
          background-color: #f4f5f7 !important;
          color: #B68150!important;
          // font-weight: 500;
        }

        .titleText{
          font-size: 15px;
          align-items: center;
          justify-content: center;
          //font-weight: 600;
        }

        .EmporiumPadding{
          padding: 1px 4px;
          color: #b68150;
        }

        .EmporiumDisc{
          color: #9ca6b1;
        }

        :global(.intl-tel-input.allow-dropdown .flag-container) {
          right: auto;
          left: 0;
          width: 100%;
        }

        :global(#sellerloginPhoneInput) {
          width: 100%;
          height: 45px;
          border: 1px solid #c1ccd3;
        }

        :global(#sellerloginPhoneInput:focus, #sellerloginPhoneInput:active) {
          border: 1px solid #c1ccd3;
        }

        .banner__sec {
          background-repeat: no-repeat;
          background-size: cover;
          background-position: 100% 0;
          position: relative;
          height: 100%;
          width: 100%;
          max-width: 530px;
        }

        .anch__underline__base,
        .anch__underline__base:hover {
          color: #9ea4c3 !important;
          font-size: 14px;
          text-decoration: underline;
        }

        .page_terms {
          color: #9ea4c3 !important;
          font-size: 15px;
          text-decoration: underline !important;
        }

        :global(.otpInput > div) {
          justify-content: space-between;
          margin-bottom: 20px;
        }

        :global(.otpInput > div > div input) {
          width: 80px !important;
          height: 30px !important;
          color: black !important;
          font-size: 12px;
          border: 1px solid ${FONTGREY_COLOR} !important;
          border-radius: 3px;
        }

        .timer {
          cursor: pointer;
        }

        :global(.otpInput > div > div input:active, .otpInput
            > div
            > div
            input:focus) {
          outline: none;
          color: black !important;
          border: 2px solid ${THEME_COLOR} !important;
        }

        .clr__lite__gray__base,
        .connect__txt {
          color: #9ea4c3;
          font-size: 16px;
        }

        .inner__form__sec {
          width: 100%;
          max-width: 500px;
        }

        .hdrOne__title {
          font-size: 12px;
          color: #b7bfc9;
        }

        .title__desc {
          font-size: 18px;
        }

        .login__container{
          margin: 23px 0px;
          background: #fff;
          padding: 15px 21px;
          border-radius: 9px;
        }

        .clr__lite__gray__base,
        .connect__txt {
          color: #9ea4c3;
          font-size: 16px;
        }

        .form-group {
          margin-bottom: 1rem;
        }

        .form-control {
          display: block;
          width: 100%;
          padding: 0.375rem 1rem;
          font-size: 1rem;
          font-weight: 300;
          line-height: 1.5;
          background-color: #fff;
          background-clip: padding-box;
          border: 1px solid #c1ccd3;
          color: #242424;
          height: 48px;
          border-radius: 0.3rem;
        }

        .anch__custom,
        .anch__custom:hover {
          font-size: 16px;
          color: #0027ff;
          font-family: Gotham-Book;
        }

        :global(.sub_btn > div > div > button) {
          width: 100%;
        }

        .connect__txt {
          left: 50%;
          transform: translate(-50%, -50%);
          background: #fff;
          padding: 0 10px;
        }

        .connect__txt,
        .setPosRight {
          position: absolute;
          top: 50%;
          z-index: 1;
        }

        .phone_login {
          border: none;
          padding: 5px 30px;
          font-size: 15px;
          color: ${THEME_COLOR};
          // font-weight: 500;
          text-transform: uppercase;
          text-decoration: none;
          height: 48px;
          background: #fff;
          cursor: pointer;
        }

        .phone_login:focus {
          outline: none;
        }

        :global(input:-webkit-autofill,
          input:-webkit-autofill:hover, 
          input:-webkit-autofill:focus, 
          input:-webkit-autofill:active){
              -webkit-box-shadow: 0 0 0 30px #fff inset !important;
        }
      `}</style>
    </Wrapper>
  );
};

const mapStateToProps = (state) => {
  return {
    selectedLang: state.selectedLang,
    locale: state.locale,
    menuCategories: state.menuCategories,
    cartProducts: state.cartProducts,
    userProfileData: state.userProfileData,
    currentLocation: state.currentLocation,
  };
};

export default connect(mapStateToProps)(SellerIndex);
