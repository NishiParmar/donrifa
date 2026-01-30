import React, { Component } from "react";
import Wrapper from "../../../hoc/wrapper";
import {
  BLACK_COLOR,
  CROSS,
  WHITE_COLOR,
  FONTGREY_COLOR,
  THEME_COLOR,
  DEFAULT_OTP_TIMER,
  RESEND_OTP_TRIGGER,
} from "../../../lib/config";
import OtpInput from "react-otp-input";
import ButtonComp from "../../../components/button/button";
import CircularProgressButton from "../../../components/loader/progress-loader";
import { verifyOtp, ProfileVerifyOtp } from "../../../services/userAuth";
import { patchProfileData } from "../../../services/profile";
import { sendOtp } from "../../../services/userAuth";

// Resend OTP Components
import Countdown from "react-countdown-now";
import { SHOW_SNACKBAR } from "../../../redux/actions/actionTypes";
import { connect } from "react-redux";

let temppayload = {};
let contactPersonMobile = " ";
let contactPersonCountryCode = "";
let temppayloadmobile = {};

class VerifyOTP extends Component {
  state = {
    otp: null,
    errMsg: null,
    resendBtn: false,
    flag: true,
    date: Date.now() + DEFAULT_OTP_TIMER,
    isFormValid: false,
    inputpayload: {},
  };

  handleOTPChange = (otp) => {
    if (otp && otp.length == 4) {
      this.setState({ isFormValid: true });
    } else {
      this.setState({ isFormValid: false });
    }

    this.setState({ otp: otp });
  };

  HandleVerifyOtp = () => {
    temppayload["otpCode"] = this.state.otp;
    temppayload["otpId"] = this.props.otpId;
    temppayload["type"] = 2;
    temppayload["mobile"] = this.props.mobile;
    temppayload["countryCode"] = "+" + this.props.countryCode;

    ProfileVerifyOtp(temppayload)
      .then((data) => {
        this.props.dispatch({
          type: SHOW_SNACKBAR,
          data: {
            message: "OTP successfully verified",
            variant: "success",
            timeout: 3000,
            horizontal: "left",
            vertical: "bottom",
            open: true,
          }

        });
        if (this.props.currentphonetype == "mobile") {
          this.handlemobile();
        }

        if (this.props.currentphonetype == "officeNumber") {
          this.handleofficenumber();
        }

        if (this.props.currentphonetype == "headOfficeNumber") {
          this.handleHeadOfficeNumber();
        }

        if (this.props.currentphonetype == "contactPersonMobile") {
          this.handlePersonalNumber();
        }

        this.props.Userdata && this.props.Userdata.userType == 1
          ? this.updateRetailer()
          : "";
      })
      .catch((err) => {
        this.stopLoader();
        this.throwError(err.response);
      });
  };

  // Functio for Simple Mobile
  handlemobile = () => {
    let temppayload = this.state.inputpayload;
    temppayload["mobile"] = this.props.mobile;
    this.setState({
      inputpayload: temppayload,
    });
  };

  // Resend OTP API Call
  resendOtpFunc = () => {
    let resendpayload = {
      mobile: this.props.mobile,
      countryCode: this.props.countryCode,
      email: "demo@demo.com",
      verifyType: "3",
      triggeredBy: RESEND_OTP_TRIGGER,
    };

    sendOtp(resendpayload)
      .then((data) => {
        this.setState({ resendBtn: false, flag: true });

      })
      .catch((err) => {
      });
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
      }
    );
  };

  handleTimer = () => {
    this.setState({
      date: Date.now() + DEFAULT_OTP_TIMER,
    });
  };

  // Function for Office Number
  handleofficenumber = () => {
    let temppayload = {
      officeNumber: { ...this.state.inputpayload },
    };

    temppayload["officeNumber"]["Phone"] = this.props.mobile;
    temppayload["officeNumber"]["countryCode"] = this.props.countryCode;
    this.setState({
      inputpayload: temppayload,
    });
  };

  // Function for HeadOffice Number
  handleHeadOfficeNumber = () => {
    let temppayload = {
      headOffice: {
        ...this.props.Userdata.headOffice,
        headOfficeNumber: { ...this.state.inputpayload },
      },
    };

    temppayload["headOffice"]["headOfficeNumber"] = this.props.mobile;
    temppayload["headOffice"]["headOfficeCountryCode"] = this.props.countryCode;
    this.setState({
      inputpayload: temppayload,
    });
  };

  // Personal Number payload
  handlePersonalNumber = () => {
    temppayloadmobile = {
      contactPersonMobile: this.props.mobile,
      contactPersonCountryCode: this.props.countryCode,
    };
  };

  // Retailer API Call
  updateRetailer = () => {
    this.startLoader();
    let Apiresponse = this.props.Userdata;
    let { firstName, mobile, email, profilePic } = Apiresponse;

    let finalpayload = {
      mobile: mobile,
      firstName: firstName,
      email: email,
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
        this.stopLoader();
        this.props.handleUpdatedData();
        this.props.dispatch({
          type: SHOW_SNACKBAR,
          data: {
            message: "Successfully updated phone number",
            variant: "success",
            timeout: 3000,
            horizontal: "left",
            vertical: "bottom",
            open: true,
          }
        });
        this.props.closephone();
      })
      .catch((err) => {
        this.stopLoader();
        this.throwError(err.response);
      });
  };

  // Show Error Module
  throwError = (errData) => {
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
      case 410:
        this.setState({ errMsg: errData.data.message });
        break;
      case 411:
        this.setState({
          errMsg:
            "This Verification Code Is Already Verified Or Verification Code Is Invalid",
        });
        break;
      default:
        // this.setState({ errMsg: errData.data.message });
        break;
    }

    setTimeout(() => {
      this.clearError();
    }, 3000);
  };

  clearError = () => {
    this.setState({ errMsg: null });
  };

  // Start loader
  startLoader = () => {
    this.setState({ loading: true });
  };

  // Stop Loader
  stopLoader = () => {
    this.setState({ loading: false });
  };

  render() {
    const { errMsg, loading, otp } = this.state;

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

    return (
      <Wrapper>
        <div className="editModal text-center">
          <div className="m-0 row pb-4">
            <div className="p-0 col-11 text-left">
              <h6 className="mb-2">Mobile Number Verification</h6>
              <span>{`A verification code has been sent via text message to +${this.props.countryCode} ${this.props.mobile}, please enter the 4 digit code below to verify your phone number.`}</span>{" "}
            </div>
            <div className="p-0 col-1 text-right">
              <img
                src={CROSS}
                alt="Close Icon"
                className="fas fa-times closeBtn"
                onClick={this.props.closephone}
              />
            </div>
          </div>

          {/* Body Module */}
          <div className="row justify-content-center">
            <div className="otp_content pt-3">
              {/* OTP input Module */}
              <div className="otpInput py-3">
                <OtpInput
                  value={this.state.otp}
                  onChange={(otp) => this.handleOTPChange(otp)}
                  numInputs={4}
                  separator={<span> </span>}
                  defaultValue="will focus"
                  shouldAutoFocus={true}
                  isInputNum={true}
                />

                {/* Error Module */}
                {errMsg ? (
                  <p className="text-center pt-2 m-0 errMessage">
                    {this.state.errMsg}
                  </p>
                ) : (
                  ""
                )}

                {/* Count Down Module */}
                <div className="m-0 row justify-content-center col-12 text-center resend_mobile">
                  {this.state.flag ? (
                    <span className="d-flex m-0 pt-2 resned_otp">
                      Resend Code in:{" "}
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
                    <h6 className="m-0" style={{ fontSize: "13px" }}>
                      Didn't Receive a OTP ?{" "}
                      <span className="resend_number" onClick={this.handleOtp}>
                        Resend
                      </span>
                    </h6>
                  </div>
                ) : (
                  ""
                )}
              </div>

              {/* Btn Module */}
              <div className="submit_modelbtn">
                <CircularProgressButton
                  buttonText={"Verify OTP"}
                  onClick={this.HandleVerifyOtp}
                  loading={loading}
                  disabled={!this.state.isFormValid}
                />
              </div>
            </div>
          </div>
        </div>
        <style>
          {`
            .editModal{
              width: 450px;
            }
            .resned_otp {
              font-size:13px;
            }
            .timer {
              color: red;
              margin-left: 5px;
              font-size: 13px;
            }
            .closeBtn{
              width: 0.987vw;
            }
            .otp_content{
              margin: 0 auto;
            }
            .otp_content button{
              background: ${FONTGREY_COLOR};
              color: #2F2F2F;
              font-size: 14px;
              text-transform: capitalize;
              width: 200px;
              height: 35px;
              margin: 25px 0;
            }
            .otpInput { 
              display: table-cell;
             
              vertical-align: middle;
            }
            .otpInput > div{
              justify-content: center;
            }
            .otpInput > div > div input{
                border: none !important;
                margin: 10px;
                width: 30px !important;
                height: 45px;
                border-bottom: 2px solid #000000 !important;
                //font-weight: 600;
                font-size: 18px;
                margin-right: 5px;
                color: ${THEME_COLOR};
            }
            .otpInput > div > div input:active, .otpInput > div > div input:focus{
              outline: none;
              border-bottom: 2px solid ${THEME_COLOR} !important;
            }
            .resend_number {
              color: ${THEME_COLOR};
              font-size: 13px;
              cursor: pointer;
            }
            `}
        </style>
      </Wrapper>
    );
  }
}

export default connect()(VerifyOTP);
