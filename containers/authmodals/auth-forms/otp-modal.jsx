import React from "react";
import _JSXStyle from "styled-jsx/style";
import OtpInput from "react-otp-input";
import { connect } from "react-redux";
import Router from "next/router";

// Scss
// import "../../../public/scss/signupmodel.scss";
// import "../../../public/scss/header.scss";
// import "../../../public/scss/search.scss";

// Content Components
import Wrapper from "../../../hoc/wrapper";

// Compoenents
import CircularProgressButton from "../../../components/loader/progress-loader";
import {
  RED_COLOR,
  RESEND_OTP_TRIGGER,
  DEFAULT_OTP_TIMER,
  THEME_COLOR,
  CROSS,
  RETAIL_CAT_TEXT,
  REFRESH_TOKEN,
  BackArrow,
  RIGHTARROW,
  mobileWidth,
  tabletWidth,
  SIGNUP_TRIGGER,
  THEME_BG_COLOR,
} from "../../../lib/config";

// API
import { verifyOtp, authUserSignUpNew } from "../../../services/userAuth";

// Actions
import { initUserSignUp } from "../../../redux/actions/userSignup/userSignup";
import { setUserProfile } from "../../../redux/actions/profile/profile";
import { getCartAction } from "../../../redux/actions/cart/cart";

// Utility
import {
  setupToken,
  setupUserId,
  setupUserLocation,
  setupUserCity,
  setupUserType,
  setupUserFCMTopic,
} from "../../../lib/data-handler/data-handler";
import { sendOtp } from "../../../services/userAuth";

// Resend OTP Components
import Countdown from "react-countdown-now";
import { getCookie, setCookie } from "../../../lib/session";
import { getReferCode } from "../../../services/referralCode";
import CustomSnackbars from "../../../components/snackbar/snackbar";
import { getAddress } from "../../../services/address";
import { SHOW_SNACKBAR } from "../../../redux/actions/actionTypes";

class OtpModal extends React.Component {
  state = {
    otp: null,
    errMsg: null,
    resendBtn: false,
    flag: true,
    date: Date.now() + DEFAULT_OTP_TIMER,
  };

  componentDidMount() {
    this.handleInputAutoFocus();
  }

  // Auto Focus Module
  handleInputAutoFocus = () => {
    setTimeout(() => {
      let OtpInput = document.getElementsByClassName("mobile_otp")[0];
      OtpInput.getElementsByTagName("input")[0].focus();
    }, 700);
  };

  // Resend OTP Module
  resendOtpFunc = () => {
    let resendpayload = {
      mobile: this.props.mobile || this.props.signUpPayload.mobile,
      countryCode:
        this.props.countryCode || this.props.signUpPayload.countryCode,
      email: this.props.signUpPayload.email,
      verifyType: "2",
      triggeredBy: this.props.triggeredBy ? SIGNUP_TRIGGER : RESEND_OTP_TRIGGER,
      type: 3,
    };

    this.props.triggeredBy ? delete resendpayload["type"] : "";

    sendOtp(resendpayload)
      .then((data) => {
        this.setState({
          updatedOtpID:
            data && data.data && data.data.data ? data.data.data.otpId : "",
        });

        this.setState({ resendBtn: false, flag: true });
        this.props.showSnackbar(
          `Verification code sent again to the registered phone number ${resendpayload["mobile"] ? resendpayload["mobile"] : "mobile number"
          }`,
          "success",
          3000
        );
      })
      .catch((err) => { });
  };

  // Resend OTP
  handleOtp = () => {
    this.setState(
      {
        resendBtn: false,
        flag: true,
      },
      () => {
        this.resendOtpFunc();
        this.handleTimer();
        this.handleClearotp();
        this.clearError()
      }
    );
  };

  handleTimer = () => {
    this.setState({
      date: Date.now() + DEFAULT_OTP_TIMER,
    });
  };

  // Go back Module
  handlegoback = () => {
    this.props.isLogin
      ? this.props.updateScreen("showLogin")
      : this.props.updateScreen("showSignUp");
  };

  handleOTPChange = (otp) => {
    if (otp && otp.length == 4) {
      this.setState({ isFormValid: true });

    } else {
      this.setState({ isFormValid: false });
    }
    this.setState({ otp: otp }, () => {
      if (this.state.otp && this.state.otp.length == 4) {
        this.handleVerifyOtp()
      }
    });
  };

  handleClearotp = () => {
    this.setState({ otp: "", isFormValid: false }, () => {
      this.handleOTPChange(this.state.otp)
    });
  };



  startLoading = () => {
    this.setState({ loading: true });
  };

  stopLoading = () => {
    this.setState({ loading: false });
  };

  throwError = (errData) => {
    const { locale } = this.props;

    switch (errData ? errData.status : "DEFAULT") {
      default:
        if (errData) {
          this.setState({ errMsg: errData.data.message });
          this.props.dispatch({
            type:SHOW_SNACKBAR,
            data:{
              message: errData.data.message,
              variant: "error",
              timeout: 3000,
              horizontal: "left",
              vertical: "bottom",
              open:true,
            }
          });
          return;
        }
        break;
    }

    setTimeout(() => {
      this.clearError();
    }, 3000);
  };

  clearError = () => {
    this.setState({ errMsg: null });
  };

  closeDialog = () => {
    this.props.handleClose();
  };

  makeActionsAfterLogin = (loginResponse) => {
    // setup the login response into redux to get access in any component
    this.props.dispatch(setUserProfile(loginResponse)); // set the user profile
    this.props.dispatch(getCartAction()); // get the user cart
    // this.closeDialog();
  };

  // To User Referal Code API Call
  handleUserReferal = () => {
    getReferCode()
      .then((data) => {
        let UserRef =
          data && data.data && data.data.data
            ? data.data.data.referralCode
            : "";
        setCookie("UserRef", UserRef);
      })
      .catch((err) => {
        setCookie("UserRef", "");
      });
  };
  handleAddress = () => {
    getAddress()
      .then((data) => {
        this.setState({
          UserAddress:
            data && data.data && data.data.data ? data.data.data : [],
          addressLength:
            data && data.data && data.data.data ? data.data.data.length : [],
          addressLoad: false,
        },()=>{
          let DefaultAddress =
          this.state.UserAddress && this.state.UserAddress.length > 0
            ? this.state.UserAddress.find((address, index) => {
              return address.default ? address : null;
            })
            : "";
            this.state.UserAddress.length > 0 ? setCookie("addressid", DefaultAddress?._id) : setCookie("addressid", "");
        });
      })
      .catch((err) => {
        this.setState({
          UserAddress: [],
          addressLoad: false,
        });
      });
  }
  // Verify OTP API Call
  handleVerifyOtp = () => {
    let otpPayload = {
      // otpCode: this.state.otp,
      otpCode: this.state.otp,
      // otpId: this.props.otpId,
      verifyType: 2,
      otpId: this.state.updatedOtpID
        ? this.state.updatedOtpID
        : this.props.otpId,
    };

    this.startLoading();

    verifyOtp(otpPayload)
      .then((data) => {
        this.closeDialog()
        // check if the user has request OTP for login
        if (this.props.isLogin) {

          
          let loginResponse = data.data.data;

          if (loginResponse) {
            setupToken(loginResponse.token.accessToken);
            setupUserId(loginResponse.userId);
            setupUserType(loginResponse.userType);
            setupUserFCMTopic(loginResponse.fcmTopic);
            setCookie(REFRESH_TOKEN, loginResponse.token.refreshToken);
          } // save new token to cookie
          this.handleAddress()
          this.handleUserReferal();
          setTimeout(()=>{
            this.makeActionsAfterLogin(loginResponse); // perform actions after login
          },1500)
          this.props.updateScreen("showLoginSuccess", "");

          if (this.props.IsMobile) {
            setTimeout(() => {
              window.location.reload();
            }, 3500);
          } else {
            window.location.reload();
          }
        } else {
          let signUpPayload = {
            ...this.props.userSignUpPayload,
            userType: this.props.selectedType,
            signUpType: this.props.allowing
              ? this.props.savingFb
                ? 2
                : this.props.savingGoogle
                  ? 3
                  : 1
              : 1,
            customerType: 1,
            googleId: this.props.savingGoogle ? this.props.savingGoogle : "",
            facebookId: this.props.savingFb ? this.props.savingFb : "",
          };

          // rmeove the confirm password field
          delete signUpPayload["confirm_password"];

          authUserSignUpNew(signUpPayload)
            .then((data) => {
              this.handleUserReferal();

              let regResponse = data.data.data;
              if (regResponse) {
                setupToken(regResponse.token.accessToken);
                setupUserId(regResponse.userId);
                let userLocation = regResponse.location;
                setupToken(regResponse.token.accessToken);
                setupUserId(regResponse.sid || regResponse.userId);
                setupUserType(regResponse.userType);
                setupUserFCMTopic(regResponse.fcmTopic);
              } // save new token to cookie
              this.handleAddress()
              // setup the login response into redux to get access in any component
              this.props.dispatch(setUserProfile(regResponse));

              if (this.props.IsMobile) {
                this.props.updateScreen("showSuccess", "");

                setTimeout(() => {
                  window.location.href = "/";
                }, 3000);

                return;
              }

              window.location.reload();
              this.closeDialog();
            })
            .catch((err) => {
              this.stopLoading();
              this.throwError(err.response);
            });
        }
      })
      .catch((err) => {
        this.stopLoading();
        this.throwError(err.response);
      });
  };

  handleScreen = () => {
    this.props.updateScreen("showLogin", "");
  };

  render() {
    const { errMsg, loading, otp } = this.state;
    const { userSignUpPayload } = this.props;
    const renderer = ({ hours, minutes, seconds, completed }) => {
      if (completed) {
        this.setState({
          resendBtn: true,
          flag: false,
        });
        return null;
      } else {
        // Render a countdown
        return (
          <h6 className={this.props.IsMobile ? "redcircle mt-1" : "redcircle"}>
            {minutes}:{seconds}
          </h6>
        );
      }
    };
          const { locale } = this.props;
          return (
            <Wrapper>
              {this.props.IsMobile ? (
                <div
                  className="py-4 col-12 otpmodal"
                  style={{ width: "100vw", height:"100vh" }}
                >
            <div className="d-flex align-items-top">
              {/* Header Module */}
              <div className="close_btn" onClick={() => this.handleScreen()}>
                <img src={RIGHTARROW} alt=""/>
              </div>

              <div className="otp-module ml-3 mt-1">
                {/* Header Module */}
                <div className="pb-3 pb-md-4 MCmn_header">
                  <h4>{locale?.VerifyPhone}</h4>
                  <p className="mb-0">{`${locale?.SentVerificationMsg}`} <span>{`${this.props.countryCode && this.props.countryCode} `}
                      {`${this.props.mobile && this.props.mobile}`}</span>, {`${locale?.EnterVerificationMsg}`}</p>
                </div>

                {/* body Module */}
                <div classes="otp_inputmobile">
                  <div className="row justify-content-center">
                    <div className="col-12 mobile_otp position-relative">
                      <OtpInput
                        onChange={this.handleOTPChange}
                        numInputs={4}
                        defaultValue="will focus"
                        shouldAutoFocus={true}
                        value={this.state.otp}
                        placeholder={true}
                        inputStyle="inputStyle"
                        isInputNum={true}
                      // isDisabled={true}
                      />
                    </div>
                    {/* <div className="row">
                        <span className="col-3">
                          <div className="hardcode_Otp">1</div>
                        </span>
                        <span className="col-3">
                          <div className="hardcode_Otp">1</div>
                        </span>
                        <span className="col-3">
                          <div className="hardcode_Otp">1</div>
                        </span>
                        <span className="col-3">
                          <div className="hardcode_Otp">1</div>
                        </span>
                      </div> */}
                  </div>
                  {/* resend Module */}
                  {this.state.resendBtn ? (
                    <div className="col-12 pl-3 mt-3 resend_otp">
                      <h6 className="m-0">
                        {locale?.NotReceiveCodeMsg}{" "}
                        <span
                          className="resend_number"
                          onClick={this.handleOtp}
                        >
                          {locale?.ResendCode}
                        </span>
                      </h6>
                    </div>
                  ) : (
                    ""
                  )}
                </div>               
              </div>
            </div>
            <div className="pt-3 pt-md-4 change_btn">
                  {errMsg ? (
                    <p className="text-center pt-2 m-0 errMessage">
                      {this.state.errMsg}
                    </p>
                  ) : (
                    ""
                  )}

                  <CircularProgressButton
                    buttonText={locale?.countinue}
                    onClick={this.handleVerifyOtp}
                    loading={loading}
                  // disabled={!this.state.isFormValid}
                  />  
                </div>

                  {/* Count Down Module */}
                  <div className="row justify-content-center col-12 text-center resend_mobile">
                    {this.state.flag ? (
                      <span className="d-flex m-0 resned_otp">
                        {locale?.ResendCodeIn}:{" "}
                        <div className="timer">
                          <Countdown
                            date={this.state.date}
                            intervalDelay={0}
                            precision={1}
                            zeroPadTime={1}
                            renderer={renderer}
                            className="mt-1"
                          />
                        </div>
                      </span>
                    ) : null}
                  </div>
                </div>
              ) : (
                <div className="col-12 Signup_model">
                  {/* Header Module */}
                  <div>
                    <img
                      src={RIGHTARROW}
                      className="back_arrow py-2"
                      onClick={() => this.handlegoback()}
                      alt=""
                    />
                    <p className="mt-4 mb-3">{locale?.VerificationCode}</p>
                    <span>{`${locale?.EnterOtpMsg} ${this.props.countryCode && this.props.countryCode
                      }
                     ${this.props.mobile && this.props.mobile}`}</span>{" "}
                    <span
                      style={{ color: THEME_COLOR, cursor: "pointer" }}
                      onClick={() => this.handlegoback()}
                    >
                      {locale?.change}
                    </span>
                  </div>

                  {/* Body Module */}
                  <div className="otp_content">
                    <div className="row justify-content-center">
                      <div className="col-12 mobile_otp position-relative">
                        <OtpInput
                          onChange={this.handleOTPChange}
                          numInputs={4}
                          defaultValue="will focus"
                          shouldAutoFocus={true}
                          value={this.state.otp}
                          placeholder={""}
                          inputStyle="inputStyle"
                          isInputNum={true}
                        />
                        {/* <span className="webotp_number1">1</span>
                        <span className="webotp_number2">1</span>
                        <span className="webotp_number3">1</span>
                        <span className="webotp_number4">1</span> */}
                      </div>
                    </div>

                    {/* Otp Send Module */}
                    {this.state.flag ? (
                      <div className="col-12 text-center mt-3 resend_otp p-0">
                        <h6 className="m-0 d-flex ">
                          {locale?.ResendCodeIn} :{" "}
                          <Countdown
                            date={this.state.date}
                            intervalDelay={0}
                            precision={1}
                            zeroPadTime={1}
                            renderer={renderer}
                          />
                        </h6>
                      </div>
                    ) : null}

                    {/* Resend OTP Module */}
                    {this.state.resendBtn ? (
                      <div className="col-12 text-left mt-3 resend_otp p-0">
                        <h6 className="m-0">
                          {locale?.DidnotReceiveOtp}{" "}
                          <span onClick={this.handleOtp}>{locale?.Resend}</span>
                        </h6>
                      </div>
                    ) : (
                      ""
                    )}
                  </div>

                  {/* Footer Module */}
                  <div className="p-0 col-12 text-center Signup_btn">
                    {errMsg ? (
                      <p className="errMessage">{this.state.errMsg}</p>
                    ) : (
                      ""
                    )}

                    <CircularProgressButton
                      buttonText={locale?.Verify}
                      onClick={this.handleVerifyOtp}
                      loading={loading}
                      disabled={!this.state.isFormValid}
                    />
                  </div>
                </div>
              )}
              <style jsx>{`
                .otpmodal{
                  border-top:18px solid ${THEME_BG_COLOR}
                }
                :global(.otp_inputmobile .resend_otp > h6){
                  color:#9599B9 !important;
                  font-size: 14px;
                }
                .resend_otp h6 {
                  font-size: 12px;
                  color: #aaa9a9;
                  // font-weight: 500;
                }

                :global(.MuiSnackbarContent-root) {
                  flex-wrap: inherit !important;
                }

                .Signup_btn {
                  margin-bottom: 10px;
                }

                :global(.redcircle) {
                  color: ${THEME_COLOR};
                  font-size: 12px;
                  margin-left: 5px;
                }

                .back_arrow {
                  font-size: 27px;
                  cursor: pointer;
                }

                .resend_otp h6 span {
                  color: ${THEME_COLOR};
                  // font-weight: 500;
                  cursor: pointer;
                }

                .errMessage {
                  text-transform: capitalize;
                  font-weight: 400;
                  font-size: 12px;
                  color: ${RED_COLOR};
                  line-height: 15px;
                }

                .otp_content {
                  height: 165px;
                }

                .otp_content > div:nth-child(1) {
                  padding-top: 20px;
                }

                .MCmn_header h4 {
                  // font-size: 22px;
                  color: #2F2F2F;
                  //font-weight: 700;
                  margin-bottom:8px;
                  text-transform:uppercase;
                }

                @media screen and (max-width: ${tabletWidth}) {
                  .MCmn_header h4 {
                    font-size: 31px;
                  }
                  .MCmn_header span {
                    font-size: 18px;
                  }
                  .mobile_otp div {
                    justify-content: center;
                  }
                }

                @media screen and (max-width: ${mobileWidth}) {
                  .MCmn_header h4 {
                    font-size: 22px;
                  }
                  .MCmn_header span {
                    font-size: 12px;
                  }
                  .mobile_otp div {
                    justify-content: start;
                  }
                }

                .close_btn {
                  font-size: 24px;
                }

                .MCmn_header p {
                  font-size: 14px;
                  color: #9599B9;
                  font-weight: normal;
                }
                .MCmn_header span{
                  color:#2F2F2F;
                }

                :global(.mobile_otp > div > div input){
                  border: 1px solid #C9CBDD !important;
                  border-radius:4px;
                  margin-right:16px;
                }
                .hardcode_Otp {
                  border: 1px solid #ddd;
                  padding: 10px 20px;
                  color: ${THEME_COLOR};
                  font-size: 17px;
                }

                .webotp_number1 {
                  position: absolute;
                  top: 10px;
                  left: 8%;
                  font-size: 18px;
                }

                .webotp_number2 {
                  position: absolute;
                  top: 10px;
                  left: 20%;
                  font-size: 18px;
                }

                .webotp_number3 {
                  position: absolute;
                  top: 10px;
                  left: 33%;
                  font-size: 18px;
                }

                .webotp_number4 {
                  position: absolute;
                  top: 10px;
                  left: 45%;
                  font-size: 18px;
                }

                .otp_inputmobile {
                  display: table-cell;
                  width: 345px;
                  vertical-align: middle;
                  height: 420px;
                  text-align: center;
                }

                .resned_otp {
                  font-size: 14px;
                }

                .timer {
                  display: contents;
                  color: red;
                }

                .resend_number {
                  color: ${THEME_COLOR};
                }

                .profile_info {
                  //font-weight: 600;
                }

                .send_mob {
                  font-size: 14px;
                }

                .errmsg {
                  font-size: 14px;
                  color: red;
                  padding-top: 15px;
                  margin: 0;
                }
                .otp_number1 {
                  position: absolute;
                  left: 8rem;
                  bottom: 5px;
                  color: ${THEME_COLOR};
                  font-size: 20px;
                }

                .otp_number2 {
                  position: absolute;
                  left: 11rem;
                  bottom: 5px;
                  color: ${THEME_COLOR};
                  font-size: 20px;
                }

                .otp_number3 {
                  position: absolute;
                  left: 14rem;
                  bottom: 5px;
                  color: ${THEME_COLOR};
                  font-size: 20px;
                }

                .otp_number4 {
                  position: absolute;
                  left: 17rem;
                  bottom: 5px;
                  color: ${THEME_COLOR};
                  font-size: 20px;
                }

                :global(.change_btn > div > div > button) {
                  background: ${THEME_COLOR};
                  color: #2F2F2F;
                  width: 100%;
                  text-transform: none;
                  border-radius: 4px;
                  height: 48px;
                  text-transform:uppercase;
                }
              `}</style>
            </Wrapper>
          );
              }
}

const mapStateToProps = (state) => {
  return {
    userSignUpPayload: state.userSignUpPayload,
    locale: state.locale,
    
  };
};

export default connect(mapStateToProps)(OtpModal);
