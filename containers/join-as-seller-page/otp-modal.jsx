// React Component
import React, { Component } from "react";

// wrapper hoc
import Wrapper from "../../hoc/wrapper";

// jsx style component
import _JSXStyle from "styled-jsx/style";

// Config components
import {
  BG_LightGREY_COLOR_2,
  Close_icon,
  DEFAULT_OTP_TIMER,
  FONT_FAMILY,
  GREY_VARIANT_9,
  THEME_COLOR,
  YelloW_Color_1,
} from "../../lib/config";

// react Otp component
import OtpInput from "react-otp-input";
import Countdown from "react-countdown-now";

// reusable components
import CircularProgressButton from "../../components/button-loader/button-loader";

class OtpModal extends Component {
  state = {
    isFormValid: false,
    flag: true,
    date: Date.now() + DEFAULT_OTP_TIMER,
  };

  componentDidMount() {
    this.handleInputAutoFocus();
  }

  // Function to AutoFocus otp input
  handleInputAutoFocus = () => {
    window.onload = function () {
      let OtpInput = document.getElementsByClassName("mobile_otp");
      OtpInput.getElementsByTagName("input:first").focus();
    };
  };

  // Function to handle otp input
  handleOTPChange = (otp) => {
    if (otp && otp.length == 4) {
      this.setState({ isFormValid: true });
    } else {
      this.setState({ isFormValid: false });
    }

    this.setState({ otp: otp });
  };

  render() {
    const { onClose, handleVerifyOtp } = this.props;
    const { isFormValid, date, flag } = this.state;
    const { handleOTPChange } = this;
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
          <h6>
            {minutes}:{seconds}
          </h6>
        );
      }
    };
    return (
      <Wrapper>
        <div className="OtpModelPage p-3 py-4 text-center">
          <img src={Close_icon} className="closeIcon" onClick={onClose} alt=""></img>
          <h4 className="heading">Mobile Verification</h4>
          <p className="caption">
            Verification Code has been sent to your number +919876543210
          </p>
          <div className="row m-0 my-3">
            <div className="col-12 mobile_otp">
              <OtpInput
                onChange={(otp) => handleOTPChange(otp)}
                numInputs={4}
                defaultValue="will focus"
                shouldAutoFocus={true}
                isInputNum={true}
              />
            </div>
          </div>
          <div className="row m-0 mt-3 align-items-center justify-content-center">
            <div className="col-10 p-0">
              <div className={!isFormValid ? "inactive_btn" : "active_btn"}>
                <CircularProgressButton
                  buttonText={"OTP"}
                  disabled={!isFormValid}
                  onClick={handleVerifyOtp}
                  // loading={loading}
                />
              </div>
            </div>
          </div>
          <div className="row m-0 mt-3 align-items-center justify-content-center">
            {flag ? (
              <span className="d-flex align-items-center m-0">
                Resend Code in:{"  "}
                <div className="timer">
                  <Countdown
                    date={date}
                    intervalDelay={0}
                    precision={1}
                    zeroPadTime={1}
                    renderer={renderer}
                  />
                </div>
              </span>
            ) : null}
          </div>
        </div>
        <style jsx>
          {`
            .heading {
              text-transform: capitalize;
              color: #1d1a1a;
              font-family: ${FONT_FAMILY};
              font-size: 1.61vw;
              letter-spacing: 0px;
            }

            .caption {
              text-transform: capitalize;
              color: #040404;
              margin: 0 auto;
              font-size: 0.951vw;
              letter-spacing: 0px;
              max-width: 70%;
            }

            .closeIcon {
              position: absolute;
              top: 1.098vw;
              right: 1.098vw;
              width: 0.732vw;
              cursor: pointer;
            }

            :global(.OtpModelPage .active_btn button) {
              width: 100%;
              margin: 0.366vw 0;
              text-transform: initial;
              background: ${YelloW_Color_1} !important;
              color: ${THEME_COLOR} !important;
              font-size: 1.098vw;
              border-radius: 1.464vw;
            }

            :global(.OtpModelPage .active_btn button:hover) {
              background: ${YelloW_Color_1} !important;
              opacity: 1;
            }

            :global(.OtpModelPage .active_btn button:focus),
            :global(.OtpModelPage .active_btn button:active) {
              background: ${YelloW_Color_1} !important;
              outline: none;
            }

            :global(.OtpModelPage .active_btn button span),
            :global(.OtpModelPage .inactive_btn button span) {
              //font-weight: 600;
              letter-spacing: 0.0322vw;
            }

            :global(.OtpModelPage .inactive_btn button) {
              width: 100%;
              margin: 0.366vw 0;
              text-transform: initial;
              background: ${BG_LightGREY_COLOR_2} !important;
              color: ${GREY_VARIANT_9} !important;
              font-size: 1.098vw;
              border-radius: 1.464vw;
            }

            :global(.timer) {
              padding: 0 0.366vw;
            }

            :global(.timer h6) {
              font-size: 1.024vw;
              color: red;
              margin: 0 !important;
            }
          `}
        </style>
      </Wrapper>
    );
  }
}
export default OtpModal;
