import React from "react";
import _JSXStyle from "styled-jsx/style";

// Scss
// import "../../../public/scss/signupmodel.scss";

// ReUse Components
import InputBox from "../../../components/input-box/input-box";
import CircularProgressButton from "../../../components/loader/progress-loader";

import {
  EMAIL,
  PASSWORD,
  CONF_PASS,
  NAME
} from "../../../lib/input-control-data/input-definitions";

// Material-UI Components
import { withStyles } from "@material-ui/core/styles";
import TextField from "@material-ui/core/TextField";

// imported Components
import LoginSelection from "./login-selection";
import Retailerlogin from "./login";
import OtpModal from "./otp-modal";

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
  GREEN_COLOR,
  APP_NAME,
  CROSS,
  THEME_COLOR,
  FONT_FAMILY_LIGHT
} from "../../../lib/config";

// Content Components
import Context from "../../../context/context";
import Wrapper from "../../../hoc/wrapper";

// Redux Components
import { connect } from "react-redux";
import {
  initUserSignUp,
  setupSignUpData
} from "../../../redux/actions/userSignup/userSignup";

// Validations
import {
  PureTextValidator,
  requiredValidator,
  matchPasswordValidator
} from "../../../lib/validation/validation";
import { getMessage } from "../../validation/getMessage";

import { resetPassword } from "../../../services/userAuth";

const styles = theme => ({
  container: {
    display: "flex",
    flexWrap: "wrap"
  },
  textField: {
    marginLeft: 0,
    marginRight: 0,
    width: 450,
    marginTop: 15,
    marginBottom: 0
  }
});

class ResetPassword extends React.Component {
  state = {
    open: false,
    resetPwdPayload: {},
    isFormValid: false
  };

  // Function for input type
  handleChange = name => event => {
    let inputControl = event.target;
    let validate = requiredValidator(inputControl);
    let isFormValid = false;
    this.setState({ [inputControl.name]: validate }, () => {
      this.checkIfFormValid();

      let tempresetPwdPayload = this.state.resetPwdPayload;
      tempresetPwdPayload[[name]] = inputControl.value;
      this.setState(
        {
          resetPwdPayload: tempresetPwdPayload
        },
        () => {
          this.handleVerifyPass();
        }
      );
      this.props.handleSignUpData(name, event);
    });
  };

  checkIfFormValid = () => {
    let isFormValid = false;

    // this.setState({ [inputControl.name]: validate }, () => {
    isFormValid =
      this.state[PASSWORD] === 1 && this.state.isPhoneValid ? true : false;

    this.setState({ isFormValid: isFormValid });
    // });
  };

  handleVerifyPass = () => {
    let resetPwdPayload = this.state.resetPwdPayload;

    if (
      !matchPasswordValidator(
        resetPwdPayload.password,
        resetPwdPayload.confirm_password
      )
    ) {
      this.setState({ errMsg: "Password and Confirm Password Must Match" });
      return;
    } else {
      this.setState({ errMsg: false, isFormValid: true });
    }
  };

  startLoading = () => {
    this.setState({ loading: true });
  };

  stopLoading = () => {
    this.setState({ loading: false });
  };

  throwError = errData => {
    const { locale } = this.props;

    switch (errData ? errData.status : "DEFAULT") {
      default:
        if (errData && errData.status === 500)
          this.setState({
            errMsg:
              "Something went wrong while updating the password. Please try again later"
          });
        else
          this.setState({
            errMsg:
              "Something went wrong while updating the password. Please try again later"
          });

        break;
    }

    setTimeout(() => {
      this.clearError();
    }, 10000);
  };

  clearError = () => {
    this.setState({ errMsg: null });
  };

  handleResetSubmit = () => {
    event.preventDefault(); // prevent from refreshing the page on enter
    this.state.isFormValid ? this.handleResetPwd() : ""; // call API if form is validated
  };

  handleResetPwd = () => {
    let resetPwdPayload = {
      newPassword: this.state.resetPwdPayload.password,
      resetType: 1
    };

    resetPassword(resetPwdPayload)
      .then(data => {
        this.setState({
          successMsg: "Password has been changed successfully.",
          isFormValid: false
        });
        if(this.props.profileForgotPassword){
          setTimeout(() => {
            this.props.onClose();
          }, 4000);
        } else {
          setTimeout(() => {
            this.props.updateScreen("showLogin");
          }, 4000);
        }
      })
      .catch(err => {
        this.throwError(err.response);
      });
  };

  render() {
    const { classes } = this.props;
    const { errMsg, loading, successMsg } = this.state;

    return (
      <Context.Consumer>
        {context => {
          return (
            <Wrapper>
              {this.props.IsMobile ? (
                <div className="py-3 col-12 mobile_content">
                  {/* Header Module */}
                  <div className="close_btn" onClick={this.handleScreen}>
                    <img src={CROSS} alt=""/>
                  </div>

                  {/* Header Module */}
                  <div className="pt-4 pb-3 MCmn_header">
                    <h4 className="mb-1">Enter New Password</h4>
                  </div>

                  <form onSubmit={this.handleResetSubmit}>
                    {/* Password Input Module */}
                    <TextField
                      id="filled-email-input"
                      label="New Password"
                      className={classes.textField}
                      type="password"
                      // name="Password"
                      autoComplete="email"
                      // className="my-2"
                      style={{ width: "100%" }}
                      onChange={this.handleChange("password")}
                      name={PASSWORD}
                      autoFocus
                    />

                    {/* Show Password Module */}
                    <div className="position-relative">
                      <div className="show_passwor">
                        <span>Show</span>
                      </div>
                    </div>

                    {/* Conform Password Input Module */}
                    <TextField
                      id="filled-email-input"
                      label="Reset New Password"
                      className={classes.textField}
                      type="password"
                      // name="Password"
                      autoComplete="email"
                      // className="my-2"
                      style={{ width: "100%" }}
                      onChange={this.handleChange("confirm_password")}
                      name={CONF_PASS}
                    />

                    {/* Show Password Module */}
                    <div className="position-relative">
                      <div className="show_passwor">
                        <span>Show</span>
                      </div>
                    </div>

                    {/* Footer Module */}
                    <div className="pt-3 px-0 col-12 text-center resetmob_btn">
                      {errMsg ? (
                        <p className="text-left m-0 mb-2 errMessage">
                          {this.state.errMsg}
                        </p>
                      ) : (
                        ""
                      )}
                      {successMsg ? (
                        <p className="text-left m-0 mb-2 successMessage">
                          {successMsg}
                        </p>
                      ) : (
                        ""
                      )}

                      <CircularProgressButton
                        buttonText={"Reset"}
                        onClick={this.handleResetPwd}
                        loading={loading}
                        disabled={!this.state.isFormValid}
                      />

                      {/* <button onClick={this.verifyOtp}>Finish</button> */}
                    </div>
                  </form>
                </div>
              ) : (
                <div className="col-12 Signup_model">
                  <div>
                    <p className="">Enter New Password </p>
                    <span>Please enter new password</span>
                  </div>
                  <div className="pt-2">
                    <div className="signup_form">
                      <form
                        className={classes.container}
                        noValidate
                        autoComplete="off"
                        onSubmit={this.handleResetSubmit}
                      >
                        <div className="inputControlGroup">
                          <label className="inputLabel">New Password</label>
                          <InputBox
                            className="inputFields"
                            type="password"
                            onChange={this.handleChange("password")}
                            name={PASSWORD}
                            autoFocus={true}
                          />
                        </div>

                        <div className="inputControlGroup">
                          <label className="inputLabel">
                            Repeat New Password
                          </label>
                          <InputBox
                            className="inputFields"
                            type="password"
                            onChange={this.handleChange("confirm_password")}
                            name={CONF_PASS}
                          />
                        </div>
                      </form>
                    </div>
                    <div className="px-0 py-2 col-12 text-center Login_btn">
                      {errMsg ? (
                        <p className="errMessage">{this.state.errMsg}</p>
                      ) : (
                        ""
                      )}
                      {successMsg ? (
                        <p className="successMessage">{successMsg}</p>
                      ) : (
                        ""
                      )}
                      <CircularProgressButton
                        buttonText={"Finish"}
                        onClick={this.handleResetPwd}
                        loading={loading}
                        disabled={!this.state.isFormValid}
                      />
                    </div>
                  </div>
                </div>
              )}

              <style jsx>{`
                .signup_form :global(.inputFields) {
                  width: 100%;
                  border-radius: 4px;
                  border: 1px solid ${GREY_VARIANT_4};
                  padding: 5px 3px;
                  font-size: 14px;
                }

                .mobile_content {
                  height: 100vh;
                  width: 100vw;
                }

                .signup_form {
                  display: table-cell;
                  width: 385px;
                  height: 345px;
                  // vertical-align: middle;
                }

                .show_passwor {
                  position: absolute;
                  bottom: 20px;
                  right: 10px;
                  font-size: 10px;
                }

                :global(.resetmob_btn > div > div button) {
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
                .Signup_model {
                  padding: 18px 25px;
                }
                .Signup_model > div .login_accont > div p span {
                  font-size: 14px;
                  color: ${THEME_COLOR};
                  //font-weight: 700;
                  cursor: pointer;
                  font-family: ${FONT_FAMILY_LIGHT};
                }

                .inputControlGroup {
                  display: block;
                  width: 100%;
                  margin: 2px 0px;
                }

                .signup_form :global(.inputFields:focus) {
                  outline: none;
                }

                .signup_form :global(.inputLabel) {
                  font-size: 14px;
                  color: ${GREY_VARIANT_3};
                }

                .submitBtn {
                  letter-spacing: 3px !important;
                  font-weight: 500 !important;
                }

                .errMessage {
                  text-transform: capitalize;
                  font-weight: 400;
                  font-size: 12px;
                  color: ${RED_COLOR};
                  line-height: 15px;
                }

                .successMessage {
                  text-transform: capitalize;
                  font-weight: 400;
                  font-size: 12px;
                  color: ${GREEN_COLOR};
                  line-height: 15px;
                }
              `}</style>
            </Wrapper>
          );
        }}
      </Context.Consumer>
    );
  }
}

const mapStateToProp = state => {
  return {};
};

export default connect(mapStateToProp, null)(withStyles(styles)(ResetPassword));
