import React from "react";
import _JSXStyle from "styled-jsx/style";
import OtpInput from "react-otp-input";
import { connect } from "react-redux";

// Scss
// import "../../../public/scss/signupmodel.scss";

// Images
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
  RIGHTARROW
} from "../../../lib/config";

// API
import { verifyOtp } from "../../../services/userAuth";

// Actions
import { setUserProfile } from "../../../redux/actions/profile/profile";
import { getCartAction } from "../../../redux/actions/cart/cart";

// Utility
import { setupToken } from "../../../lib/data-handler/data-handler";

import { sendOtp } from "../../../services/userAuth";

// Resend OTP Components
import Countdown from "react-countdown-now";

class ForgotPwdOtpModal extends React.Component {
  state = {
    otp: null,
    errMsg: null,
    resendBtn: false,
    flag: true,
    date: Date.now() + DEFAULT_OTP_TIMER
  };

  resendOtpFunc = () => {
    let resendpayload = {
      mobile: this.props.mobile,
      countryCode: this.props.cCode,
      verifyType: "2",
      triggeredBy: RESEND_OTP_TRIGGER
    };

    sendOtp(resendpayload)
      .then(data => {
        const { otpId } = data.data.data;

        this.setState({
          resendBtn: false,
          flag: true,
          otpId: otpId
        });
      })
      .catch(err => {});
  };

  // Resend OTP
  handleOtp = () => {
    this.setState(
      {
        // resendBtn: false,
        // flag: true
      },
      () => {
        this.resendOtpFunc();
        this.handleTimer();
      }
    );
  };

  handleTimer = () => {
    this.setState({
      date: Date.now() + DEFAULT_OTP_TIMER
    });
  };

  handlegoback = () => {
    this.props.isLogin
      ? this.props.updateScreen("showLogin")
      : this.props.updateScreen("showSignUp");
    // this.props.updateScreen(
    //   <RetailerSignUp updateScreen={this.props.updateScreen} />
    // );
  };

  handleOTPChange = (otpVal) => {
    this.setState({ otp: otpVal}, () => {
      if(otpVal && otpVal.length == 4){
        this.setState({ isFormValid: true });
      } else {
        this.setState({ isFormValid: false });
      }
    });
  };

  throwError = errData => {
    const { locale } = this.props;

    switch (errData ? errData.status : "DEFAULT") {
      case 410:
        this.setState({ errMsg: errData.data.message });
        break;
      case 404:
        this.setState({ errMsg: errData.data.message });
        break;
      case 411:
        this.setState({
          errMsg:
            locale?.invalidverifaction
        });
        break;
      default:
        this.setState({ errMsg: errData.data.message });
        break;
    }

    setTimeout(() => {
      this.clearError();
    }, 10000);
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

  clearError = () => {
    this.setState({ errMsg: null });
  };

  closeDialog = () => {
    this.props.handleClose();
  };

  makeActionsAfterLogin = loginResponse => {
    // setup the login response into redux to get access in any component
    this.props.dispatch(setUserProfile(loginResponse)); // set the user profile
    this.props.dispatch(getCartAction()); // get the user cart
    this.closeDialog();
  };

  verifyOtp = () => {
    let otpPayload = {
      otpCode: this.state.otp,
      otpId: this.state.otpId || this.props.otpId,
      verifyType: 2
    };

    this.startLoading();

    verifyOtp(otpPayload)
      .then(data => {
        // check if the user has request OTP for login
        // this.setState({ showNewPasswordForm: true });
        setupToken(data.data.data.accessToken);
        this.props.updateScreen("showResetPassword");
      })
      .catch(err => {
        this.stopLoading();
        // this.throwError(err.response);
      });
  };

  handleScreen = () => {
    this.props.updateScreen("showForgotMobileNumber", "");
  };

  render() {
    const { errMsg, loading, otp } = this.state;
    const renderer = ({ hours, minutes, seconds, completed }) => {
      if (completed) {
        this.setState({
          resendBtn: true,
          flag: false
        });
        return null;
      } else {
        // Render a countdown
        return (
          <h6>
            {minutes}:{seconds}
          </h6>
        );
      }
    };

    
          const { locale } = this.props;
          return (
            <Wrapper>
              {this.props.IsMobile ? (
                <div className="py-3 col-12 mobile_content">
                  {/* Header Module */}
                  <div className="close_btn" onClick={this.handleScreen}>
                    <i className="fa fa-arrow-left" />
                  </div>

                  {/* Header Module */}
                  <div className="pt-4 pb-3 MCmn_header">
                    <h4 className="mb-1">Mobile Verification</h4>
                    <p className="m-0">
                      Verification Code has been sent to your number{" "}
                   +{this.props.cCode}
                      {this.props.mobile}
                    </p>
                  </div>

                  {/* body Module */}
                  <div classes="otp_inputmobile">
                    <div className="row justify-content-center">
                      <div className="col-12 mobile_otp">
                        <OtpInput
                          onChange={this.handleOTPChange}
                          isInputNum={true}
                          value={this.state.otp}
                          numInputs={4}
                          // separator={<span> - </span>}
                          defaultValue="will focus"
                          shouldAutoFocus={true}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 change_btn">
                    {errMsg ? (
                      <p className="text-left errMessage">
                        {this.state.errMsg}
                      </p>
                    ) : (
                      ""
                    )}

                    <CircularProgressButton
                      buttonText={"Next"}
                      onClick={this.verifyOtp}
                      loading={loading}
                      disabled={!this.state.isFormValid}
                    />
                  </div>

                  {/* Count Down Module */}
                  <div className="row justify-content-center col-12 text-center resend_mobile">
                    {this.state.flag ? (
                      <span className="m-0 d-flex resned_otp">
                        Resend Code in : &nbsp; {" "}
                        <div className="timer">
                          <Countdown
                            date={this.state.date}
                            intervalDelay={0}
                            precision={1}
                            zeroPadTime={1}
                            renderer={renderer}
                          />
                        </div>
                      </span>
                    ) : null}
                  </div>

                  {/* resend Module */}
                  {this.state.resendBtn ? (
                    <div className="col-12 text-center mt-3 resend_otp">
                      <h6 className="m-0">
                        Didn't Receive a OTP ?{" "}
                        <span
                          className="resend_number"
                          onClick={this.handleOtp}
                        >
                          Resend
                        </span>
                      </h6>
                    </div>
                  ) : (
                    ""
                  )}
                </div>
              ) : (
                <div className="col-12 Signup_model">
                  {/* Header Module */}
                  <div className="pt-3">

                  <img src={RIGHTARROW} className="py-4"   onClick={this.handlegoback}
                    style={{ cursor: "pointer" }} alt=""/>
          
                    <p className="pt-2">{locale.mobiVerification}</p>
                    <span>
                      {locale?.codeSent} {this.props.mobile}
                    </span>

                    <div className="forgototp_timer">
                      {this.state.flag ? (
                        <Countdown
                          date={this.state.date}
                          intervalDelay={0}
                          precision={1}
                          zeroPadTime={1}
                          renderer={renderer}
                        />
                      ) : null}
                    </div>
                  </div>

                  {/* Body Module */}
                  <div className="otp_content">
                    <div className="row justify-content-center">
                      <div className="col-12 mobile_otp">
                        <OtpInput
                          onChange={this.handleOTPChange}
                          isInputNum={true}
                          value={this.state.otp}
                          numInputs={4}
                          // separator={<span> - </span>}
                          defaultValue="will focus"
                          shouldAutoFocus={true}
                        />
                      </div>
                    </div>

                    {this.state.resendBtn ? (
                      <div className="col-12 text-center mt-3 resend_otp">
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
                  <div className="p-0 col-12 text-center">
                    {errMsg ? (
                      <p className="errMessage">{this.state.errMsg}</p>
                    ) : (
                      ""
                    )}

                    <CircularProgressButton
                      buttonText={locale?.next}
                      onClick={this.verifyOtp}
                      loading={loading}
                      disabled={!this.state.isFormValid}
                    />

                    {/* <button onClick={this.verifyOtp}>Finish</button> */}
                  </div>
                </div>
              )}

              <style jsx>{`
                .Signup_model{
                  display: flex;
                  flex-wrap: wrap;
                  align-items: space-between;
                }

                .forgototp_timer {
                  position: absolute;
                  right: 12px;
                  top: 37px;
                }

                .close_btn {
                  font-size: 24px;
                }

                .resend_otp h6 {
                  font-size: 12px;
                  color: #aaa9a9;
                  // font-weight: 500;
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
                  display: table-cell;
              
                  vertical-align: middle;
                }

                .MCmn_header h4 {
                  font-size: 22px;
                  color: #000;
                  //font-weight: 700;
                }

                .MCmn_header p {
                  font-size: 12px;
                  color: #aaa9a9;
                  font-weight: normal;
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
                }

                .timer {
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

                .mobile_content {
                  height: 100vh;
                  width: 100vw;
                }

                .errmsg {
                  font-size: 14px;
                  color: red;
                  padding-top: 15px;
                  margin: 0;
                }

                :global(.change_btn > div > div > button) {
                  background: #393d7f;
                  color: #2F2F2F;
                  width: 100%;
                  text-transform: none;
                }
                :global(.makeStyles-wrapper-19 > button) {
                  background: ${THEME_COLOR};
                  color: #fff !important;
                  width: 100%;
                  text-transform: none;
                  border-radius: 25px;
                  height: 40px;
                }
                :global(.makeStyles-wrapper-19 > button > .MuiButton-label){
                  color: white !important;
                  font-size: 18px !important;
                }
              `}</style>
            </Wrapper>
          );
        }}
     

const mapStateToProps = state => {
  return {
    locale: state.locale,
  };
};


export default connect(mapStateToProps)(ForgotPwdOtpModal);
