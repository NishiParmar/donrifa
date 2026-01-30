import React from "react";
import _JSXStyle from "styled-jsx/style";
import OtpInput from "react-otp-input";

// Content Components
import Context from "../../../../context/context";
import Wrapper from "../../../../hoc/wrapper";

// Material-UI Components
import { withStyles } from "@material-ui/core/styles";
import TextField from "@material-ui/core/TextField";

// Imported Components
import MobileHeader from "../../../../components/mobile-header/header";
import CircularProgressButton from "../../../../components/loader/progress-loader";
import { verifyOtp } from "../../../../services/userAuth";
import { patchProfileData } from "../../../../services/profile";
import ChangeMobile from "./changenumber-drawer";
import {
  DEFAULT_OTP_TIMER,
  RESEND_OTP_TRIGGER,
  THEME_COLOR,
  CROSS,
} from "../../../../lib/config";
import { sendOtp } from "../../../../services/userAuth";
import { getUserProfile } from "../../../../redux/actions/profile/profile";

// Redux Components
import { connect } from "react-redux";

// Resend OTP Components
import Countdown from "react-countdown-now";

let temppayloadmobile = {};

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
});

class VerifyOTP extends React.Component {
  state = {
    isFormValid: false,
    inputpayload: {},
    resendBtn: false,
    flag: true,
    date: Date.now() + DEFAULT_OTP_TIMER,
    loading: false,
  };

  // Resend OTP Module
  resendOtpFunc = () => {
    let resendpayload = {
      mobile: this.props.mobile,
      countryCode: this.props.countryCode,
      verifyType: "3",
      type: 1,
      triggeredBy: RESEND_OTP_TRIGGER,
    };

    sendOtp(resendpayload)
      .then((data) => {
        const { otpId } = data.data.data;

        this.setState({
          resendBtn: false,
          flag: true,
          otpId: otpId,
        });
      })
      .catch((err) => {});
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
      date: Date.now() + DEFAULT_OTP_TIMER,
    });
  };

  handleOTPChange = (otp) => {
    if (otp && otp.length == 4) {
      this.setState({ isFormValid: true });
    } else {
      this.setState({ isFormValid: false });
    }

    this.setState({ otp: otp });
  };

  startloading = () => {
    this.setState({ loading: true });
  };

  stoploading = () => {
    this.setState({ loading: false });
  };

  // Functio for Simple Mobile
  handlemobile = () => {
    let temppayload = this.state.inputpayload;
    temppayload["mobile"] = this.props.mobile;
    this.setState({
      inputpayload: temppayload,
    });
  };

  // Send OTP API Call
  HandleVerifyOtp = () => {
    let temppayload = {};
    temppayload["otpCode"] = this.state.otp;
    temppayload["otpId"] = this.props.otpId;
    temppayload["verifyType"] = 2;

    verifyOtp(temppayload)
      .then((data) => {
        switch (this.props.currentPhoneType) {
          case 0:
            this.handlemobile();
            break;
        }

        this.updateProfile();
      })
      .catch((err) => {
        this.throwError(err.response);
      });
  };

  // Update Profile API Call
  updateProfile = () => {
    this.startloading();
    let Apiresponse = this.props.UserProfiledata;
    let { firstName, mobile, email, profilePic } = Apiresponse;

    let finalpayload = {
      mobile: mobile,
      firstName: firstName,
      email: email,
      storeName: {},
      logoImages: {},
      profilePic: profilePic || "",
      officeNumber: {},
      websiteUrl: "",
      headOffice: {},
      citiesOfOperation: {},
      ...this.state.inputpayload,
    };


    delete finalpayload["verifyType"];
    delete finalpayload["otpCode"];
    delete finalpayload["otpId"];

    patchProfileData(finalpayload)
      .then((data) => {
        this.stoploading();
        this.props.dispatch(getUserProfile());
        this.props.Isopen("Success", "", {
          successMsg: "Phone Number Changed",
        });

        setTimeout(() => {
          this.props.onClose("Success");
          this.props.onClose("MobileNumber");
          this.props.onClose("OfficeNumber");
          this.props.onClose("ContactNumber");
        }, 1000);

        this.props.handleUpdatedData();
      })
      .catch((err) => {
        this.throwError(err.response);
      });
  };

  // Show Error
  throwError = (errData) => {
    const {locale} = this.props;
    switch (errData ? errData.status : "DEFAULT") {
      case 410:
        this.setState({ errMsg: errData.data.message });
        break;
      case 404:
        this.setState({ errMsg: errData.data.message });
        break;
      case 401:
        this.setState({ errMsg: errData.data.message });
        break;
      case 411:
        this.setState({
          errMsg:
           locale?.invalidverifaction,
        });
        break;
      default:
        break;
    }

    setTimeout(() => {
      this.clearError();
    }, 3000);
  };

  // Clear Error
  clearError = () => {
    this.setState({ errMsg: null });
  };

  handleback = () => {
    this.props.updateScreen(
      <ChangeMobile
        updateScreen={this.props.updateScreen}
        countryCode={this.props.countryCode}
        handleUpdatedData={this.props.handleUpdatedData}
        CloseDrawer={this.props.CloseDrawer}
        currentPhoneType={this.props.currentPhoneType}
        onClose={this.props.onClose}
        Isopen={this.props.Isopen}
        mobile={this.props.mobile}
        locale={this.props.locale}
      />
    );
  };

  render() {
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
          <span>
            {minutes}:{seconds}
          </span>
        );
      }
    };
    const { loading } = this.state;
    const {locale} = this.props;
    return (
      <Context.Consumer>
        {(context) => {
          return (
            <Wrapper>
              <div className="password_container">
                {/* Header Module */}
                <div className="py-3 col-12 border-bottom phone_header">
                  <div className="m-0 align-items-center row">
                    <div className="col=auto" onClick={this.handleback}>
                      <img src={CROSS} alt=""/>
                    </div>
                  </div>
                </div>

                <div className="col-12">
                  <h5 className="py-3 m-0 profile_info">{`${
                    this.props.isProfileInfo
                      ? locale?.mobiVerification
                      : locale?.mobileVerification
                  }`}</h5>

                  {/* OTP Module */}
                  <p className="send_mob">
                    {locale?.SuccessfullVerificationCodeMsg}{" "}
                    {"+" + this.props.countryCode + this.props.mobile}
                  </p>

                  <div className="row justify-content-center">
                    <div className="col-12 mobile_otp">
                      <OtpInput
                        onChange={(otp) => this.handleOTPChange(otp)}
                        numInputs={4}
                        defaultValue="will focus"
                        shouldAutoFocus={true}
                        isInputNum={true}
                        value={this.state.otp}
                      />
                    </div>
                  </div>

                  <p className="errmsg">
                    {this.state.errMsg && this.state.errMsg}{" "}
                  </p>

                  <div className="change_btn">
                    <CircularProgressButton
                      buttonText={locale?.Done}
                      loading={loading}
                      onClick={this.HandleVerifyOtp}
                      disabled={!this.state.isFormValid}
                    />
                  </div>

                  {/* Count Down Module */}
                  <div className="col-12 text-center resend_mobile">
                    {this.state.flag ? (
                      <span className="m-0 resned_otp">
                        {locale?.ResendCodeIn} :{" "}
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
                       {locale?.NotReceiveOTP}{" "}
                        <span
                          className="resend_number"
                          onClick={this.handleOtp}
                        >
                          {locale?.Resend}
                        </span>
                      </h6>
                    </div>
                  ) : (
                    ""
                  )}
                </div>
              </div>

              <style jsx>{`
                .password_container {
                  width: 100vw;
                  height: 100vh;
                }

                .phone_header {
                  position: sticky;
                  top: 0;
                  background: #fff;
                  zindex: 999;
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
              `}</style>
            </Wrapper>
          );
        }}
      </Context.Consumer>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    selectedLang: state.selectedLang,
    locale: state.locale,
    UserProfiledata: state.userProfileData,
  };
};

export default connect(mapStateToProps)(withStyles(styles)(VerifyOTP));
