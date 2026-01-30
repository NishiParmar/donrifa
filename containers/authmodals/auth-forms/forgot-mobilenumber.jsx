import React from "react";
import { connect } from "react-redux";
import _JSXStyle from "styled-jsx/style";

// import React Node-Module for Mobile-Number Components
import IntlTelInput from "react-intl-tel-input";

// Config
import { RED_COLOR, APP_NAME, CROSS, RIGHTARROW, DEFAULT_COUNTRY_CODE } from "../../../lib/config";
import {
  requiredValidator,
  validatePhoneNumber,
} from "../../../lib/validation/validation";
import {
  EMAIL,
  PASSWORD,
} from "../../../lib/input-control-data/input-definitions";

// Scss
// import "../../../public/scss/signupmodel.scss";

// Material-UI Components
import { withStyles } from "@material-ui/core/styles";
import TextField from "@material-ui/core/TextField";

// Images
// import "../../../public/scss/header.scss";
// import "../../../public/scss/search.scss";

// Components
import CircularProgressButton from "../../../components/loader/progress-loader";

//imported Component
import RetailerSignUp from "./common-signup";
import LoginSelection from "./login-selection";
import { getMessage } from "../../validation/getMessage";

// Content Components
import Context from "../../../context/context";
import Wrapper from "../../../hoc/wrapper";

// Actions
import { initUserLogin } from "../../../redux/actions/userAuth/userAuth";
import { forgotPassword } from "../../../services/userAuth";

import ForgotPwdOtpModal from "./forgot-password-otp";
import { getCookie } from "../../../lib/session";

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

class ForgotMobileNumber extends React.Component {
  state = {
    open: false,
    isFormValid: false,
    forgotPasswordMobile: {
      verifyType: 2,
    },
  };

  // Function for the Phone Number Flag
  handleflag = (num, country, status, isValid) => {
    this.setState({
      isFormValid: isValid,
    });
  };

  // Function for the Phone Number Value
  handlephone = (mobile, countryCode) => (
    status,
    valuenumber,
    number,
    phonenumber
  ) => {
    this.setState({ UserNumber: valuenumber, cCode: number.dialCode }, () => {
      let tempforgotPasswordMobile = this.state.forgotPasswordMobile;
      tempforgotPasswordMobile[[mobile]] = this.state.UserNumber;
      tempforgotPasswordMobile[[countryCode]] = "+" + this.state.cCode;
      this.setState({
        forgotPasswordMobile: tempforgotPasswordMobile,
        isFormValid: status,
      });
    });
  };

  throwError = (errData) => {
    const { locale } = this.props;

    switch (errData ? errData.status : "DEFAULT") {
      case 410:
        this.setState({ errMsg: errData.data.message });
        break;
      case 404:
        this.setState({
          errMsg:
            "It seems like your number is not registered with us ,please sign up or try again.",
          // errMsg: locale.invalidMobile
        });
        break;
      default:
        if (errData.status === 500)
          this.setState({ errMsg: "Something went wrong" });
        else this.setState({ errMsg: errData.data.message });

        break;
    }

    setTimeout(() => {
      this.clearError();
    }, 10000);
  };

  handleForgotPasswordSubmit = (event) => {
    event.preventDefault(); // prevent from refreshing the page on enter
    this.state.isFormValid ? this.handleForgotPassword() : ""; // call API if form is validated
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

  handleForgotPassword = () => {
    this.startLoading();
    forgotPassword(this.state.forgotPasswordMobile)
      .then((data) => {
        this.stopLoading();
        this.setState({
          successMsg: "The Verification link has been sent to your email id.",
          showOtpForm: true,
          otpId:
            data && data.data && data.data.data ? data.data.data.otpId : "",
          currentCC: this.state.cCode,
        });
        // this.props.updateScreen("showForgotPassOtp");
      })
      .catch((err) => {
        this.stopLoading();

        this.throwError(err.response);
      });
  };

  attachPhoneEvent = () => {
    validatePhoneNumber("forgotPwdPhoneInput");
  };

  componentDidMount = () => {
    this.attachPhoneEvent();
  };

  handleClose = () => {
    this.props.updateScreen("showForgotPassword", "");
  };

  render() {
    const { classes, updateScreen, locale } = this.props;
    const { handleflag, handlephone } = this;
    const { errMsg, loading } = this.state;

    return !this.state.showOtpForm ?
       (
            <Wrapper>
              {this.props.IsMobile ? (
                <div className="py-3 col-12 mobilereset_content">
                  <div className="close_btn" onClick={this.handleClose}>
                    <img src={RIGHTARROW} className="py-2" alt=""/>
                  </div>

                  {/* Header Module */}
                  <div className="pt-4 pb-3 MCmn_header">
                    <h4 className="mb-1">{locale?.yourPhoneNum}</h4>
                    <p className="m-0">
                      {locale?.ResetPassMsg1}
                    </p>
                  </div>

                  <form
                    className={classes.container}
                    noValidate
                    autoComplete="off"
                    onSubmit={this.handleForgotPasswordSubmit}
                  >
                    {/* <div className="pb-4 inputControlGroup">
                      <label className="inputLabel">Phone Number *</label>
                      <IntlTelInput
                        preferredCountries={["ae"]}
                        css={["intl-tel-input", "form-control"]}
                        utilsScript={"libphonenumber.js"}
                        onSelectFlag={handleflag}
                        onPhoneNumberChange={handlephone(
                          "mobile",
                          "countryCode"
                        )}
                        formatOnInit={false}
                        separateDialCode
                        placeholder="Please enter your phone number"
                        autoFocus
                        fieldId={"forgotPwdPhoneInput"}
                      />
                    </div> */}
                    <div className="pb-3 inputControlGroup loginmobile">
                          <label className="inputLabel">
                            {locale?.EnterMobileNumber}
                          </label>
                          <IntlTelInput
                            preferredCountries={[
                              getCookie("countryCode") || "AE", "AE"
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
                            placeholder={locale?.EnterPhone}
                            autoFocus
                            autoComplete="off"
                            fieldId={"loginPhoneInput"}
                          />
                        </div>
                  </form>

                  <div className="px-0 col-12 pt-1 text-center Login_btn">
                    {errMsg ? (
                      <p className="text-left errMessage mbl">{errMsg}</p>
                    ) : (
                      ""
                    )}
                    <CircularProgressButton
                      buttonText={locale?.continue}
                      onClick={this.handleForgotPassword}
                      loading={loading}
                      disabled={!this.state.isFormValid}
                    />
                  </div>
                </div>
              ) : (
                <div className="col-12 Signup_model">
                  <div>
                   
                     <img src={RIGHTARROW} className="py-4"  onClick={updateScreen.bind(this, "showForgotPassword")}
                      style={{ cursor: "pointer" }} alt=""/>
                    <p className="">{locale?.yourPhoneNum}</p>
                    <span>
                      {locale?.MobileNoMsg}
                    </span>
                  </div>
                  <div className="forgot_mobcontent">
                    <form
                      className={classes.container}
                      noValidate
                      autoComplete="off"
                      onSubmit={this.handleForgotPasswordSubmit}
                    >
                      <div className="inputControlGroup">
                        <label className="inputLabel">{locale?.PhoneNumber}</label>
                        <IntlTelInput
                          preferredCountries={DEFAULT_COUNTRY_CODE}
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
                          fieldId={"forgotPwdPhoneInput"}
                        />
                      </div>
                    </form>
                  </div>
                  <div className="px-0 col-12 text-center Login_btn">
                    {errMsg ? <p className="errMessage">{errMsg}</p> : ""}
                    <CircularProgressButton
                      buttonText={locale?.next}
                      onClick={this.handleForgotPassword}
                      loading={loading}
                      disabled={!this.state.isFormValid}
                    />
                  </div>
                </div>
              )}
              <style jsx>
                {`
                  .inputControlGroup {
                    padding: 16px 0;
                    width: 100%;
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

                  .close_btn {
                    font-size: 24px;
                  }

                  .mobilereset_content {
                    height: 100vh;
                  }

                  :global(.inputControlGroup > div) {
                    width: 100%;
                    border: 1px solid rgb(212, 213, 217);
                    padding: 12px 2px;
                    border-radius: 4px;
                  }

                  :global(.selected-flag) {
                    background: #fff;
                  }

                  :global(.selected-dial-code) {
                    background: #fff;
                  }
                  .inputLabel{
                    text-align: left;
                    width: 100%;
                    color:#B6B8CE;
                    font-weight:500;
                  }
                  :global(.inputControlGroup > div input) {
                    width: 100% !imporatant;
                    border: none;
                    border-bottom: none;
                    width: 100%;
                  }
                  :global(.intl-tel-input.allow-dropdown.separate-dial-code .selected-flag){
                    background-color: transparent !imporatant;
                  }
                  :global(.intl-tel-input .selected-flag){
                    padding: 0 0 0 16px !imporatant;
                  }
                  :global(.inputControlGroup > div input:focus) {
                    outline: none;
                  }

                  .loginWithBtn:hover {
                    cursor: pointer;
                  }

                  .errMessage {
                    text-transform: capitalize;
                    font-weight: 400;
                    font-size: 12px;
                    color: ${RED_COLOR};
                    line-height: 15px;
                  }

                  .forgot_mobcontent {
                    display: table-cell;
                    width: 385px;
                    height: ${errMsg ? "111px" :"172px"};
                  }
                  .inputControlGroup :global(.intl-tel-input),
                  .inputControlGroup :global(.intl-tel-input input) {
                    width: 100%;
                  }
                  .inputControlGroup :global(.intl-tel-input.allow-dropdown .flag-container:hover .selected-flag) {
                    box-shadow: none;
                    background: none;
                  }
                  :global(.intl-tel-input.allow-dropdown .flag-container ) {
                    width:98%!important;
                  }
                `}
              </style>
            </Wrapper>
          ) : (
            <Wrapper>
              {this.props.IsMobile ? (
                <ForgotPwdOtpModal
                  otpId={this.state.otpId}
                  mobile={this.state.forgotPasswordMobile.mobile}
                  updateScreen={this.props.updateScreen}
                  cCode={this.state.cCode}
                  IsMobile={this.props.IsMobile}
                />
              ) : (
                <ForgotPwdOtpModal
                  otpId={this.state.otpId}
                  mobile={this.state.forgotPasswordMobile.mobile}
                  updateScreen={this.props.updateScreen}
                  cCode={this.state.cCode}
                  IsMobile={this.props.IsMobile}
                />
              )}
            </Wrapper>
          );
        
   
  }
}

const mapStateToProp = (state) => {
  return {
    locale: state.locale,
  };
};

export default connect(
  mapStateToProp,
  null
)(withStyles(styles)(ForgotMobileNumber));
