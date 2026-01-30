import React from "react";
import _JSXStyle from "styled-jsx/style";
import Router from "next/router";

// Content Components
import Context from "../../../../context/context";
import Wrapper from "../../../../hoc/wrapper";

// Material-UI Components
import { withStyles } from "@material-ui/core/styles";
import TextField from "@material-ui/core/TextField";

// Imported Components
import MobileHeader from "../../../../components/mobile-header/header";
import CircularProgressButton from "../../../../components/loader/progress-loader";
import { resetPassword } from "../../../../services/userAuth";
import {
  CONF_PASS,
  OLD_PASSWORD,
  NEW_PASSWORD,
} from "../../../../lib/input-control-data/input-definitions";
import {
  passwordValidator,
  matchPasswordValidator,
} from "../../../../lib/validation/validation";
import StaticMobileHeader from "../../../../containers/header/static-mobile-header";
import {
  THEME_COLOR,
  HIDE_PASSWORD,
  SHOW_PASSWORD,
} from "../../../../lib/config";

// Redux Components
import { connect } from "react-redux";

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

class ChangePassword extends React.Component {
  state = {
    password: "*************",
    newpassword: "*************",
    newpassword: "*************",
    inputpayload: {},
    sucessPass: "",
    loading: false,
    currentPass: false,
    currentPassShow: false,
    newPass: false,
    newPassShow: false,
    confrimPass: false,
    confrimPassShow: false,
    WrongPass: false,
  };

  // OnChange Module
  handleOnchangeInput = (name) => (event) => {
    if (name == "oldPassword") {
      this.setState({
        currentPass: true,
      });
    }

    if (name == "newPassword") {
      this.setState({
        newPass: true,
      });
    }

    if (name == "confirm_password") {
      this.setState({
        confrimPass: true,
      });
    }
    this.setState({ WrongPass: false });

    let inputControl = event.target.value;
    let isFormValid = false;
    let validate = passwordValidator(inputControl);
    this.setState({ [inputControl.name]: validate }, () => {
      this.checkIfFormValid();

      let temppyload = this.state.inputpayload;
      temppyload[[name]] = inputControl;
      this.setState(
        {
          inputpayload: temppyload,
        },
        () => {
          this.setState({
            isFormValid: this.handleVerifyPass(),
          });
        }
      );
    });
  };

  checkIfFormValid = () => {
    let isFormValid = false;
    isFormValid =
      this.state[OLD_PASSWORD] == 1 &&
      this.state[NEW_PASSWORD] == 1 &&
      this.state[CONF_PASS] == 1
        ? true
        : false;
    this.setState({ isFormValid: isFormValid });
  };

  // Show Current Pass
  handleCurrentPassword = () => {
    this.setState({ currentPassShow: !this.state.currentPassShow });
  };

  // Show New Pass
  handleNewPassword = () => {
    this.setState({ newPassShow: !this.state.newPassShow });
  };

  // Show Confrim Pass
  handleConfrimPassword = () => {
    this.setState({ confrimPassShow: !this.state.confrimPassShow });
  };

  // Validation Module
  handleVerifyPass = () => {
    let inputpayload = this.state.inputpayload;
    const {locale} = this.props;
    if (
      !matchPasswordValidator(
        inputpayload.newPassword,
        inputpayload.confirm_password
      )
    ) {
      if (inputpayload.newPassword || inputpayload.confirm_password) {
        this.setState({ errMsg: locale?.PassMustMatch });
      }
      return false;
    } else {
      this.setState({ errMsg: false });
      return true;
    }
  };

  // Password Change API Call
  updatePassword = () => {
    this.setState({ loading: true });

    delete this.state.inputpayload["confirm_password"];
    this.state.inputpayload["resetType"] = 2;

    resetPassword(this.state.inputpayload)
      .then((data) => {
        this.setState({ loading: false });
        const {locale} = this.props;
        this.props.Isopen("Success", "", { successMsg: locale?.PasswordChanged });
        setTimeout(() => {
          this.props.onClose("Success");
          this.props.onClose("Password");

          window.location.href = "/";
        }, 2000);
      })
      .catch((err) => {
        this.setState(
          {
            sucessPass: err.response && err.response.data.message,
            loading: false,
            WrongPass: true,
            isFormValid: false,
            inputpayload: {},
          },
          () => {
            setTimeout(() => {
              this.clearError();
            }, 3500);
          }
        );
      });
  };

  // Clear Error
  clearError = () => {
    this.setState({ sucessPass: null });
  };

  // GO Back Module
  handlegoback = () => {
    this.props.onClose("Password");
  };

  render() {
    const { classes, locale } = this.props;
    const { handleOnchangeInput } = this;
    const { errMsg, sucessPass, loading, WrongPass } = this.state;
    const { pass, new_pass, conf_pass } = this.state.inputpayload;

    return (
      <Context.Consumer>
        {(context) => {
          return (
            <Wrapper>
              <div className="password_container">
                {/* Header Module */}
                <StaticMobileHeader
                  HeaderName={locale?.ChangePwd}
                  onClose={this.handlegoback}
                />

                {/* Heading Profile Module */}
                <div className="py-4 col-12" style={{ marginTop: "50px" }}>
                  <from>
                    {/* Current Password Module */}
                    <div className="pb-4 position-relative">
                      <TextField
                        id="standard-name"
                        label={locale?.CurrentPassword + " *"}
                        className={classes.textField}
                        type={this.state.currentPassShow ? "text" : "password"}
                        name={OLD_PASSWORD}
                        onChange={handleOnchangeInput("oldPassword")}
                        margin="normal"
                        value={WrongPass ? "" : pass}
                      />

                      {this.state.currentPass ? (
                        <div
                          className="password_eye"
                          onClick={this.handleCurrentPassword}
                        >
                          <img
                            src={
                              this.state.currentPassShow
                                ? SHOW_PASSWORD
                                : HIDE_PASSWORD
                            }
                            alt=""
                          />
                        </div>
                      ) : (
                        ""
                      )}
                    </div>

                    {/* New Password Module */}
                    <div className="pb-4 position-relative">
                      <TextField
                        id="standard-name"
                        label={locale?.NewPassword + " *"} 
                        className={classes.textField}
                        value={WrongPass ? "" : new_pass}
                        type={this.state.newPassShow ? "text" : "password"}
                        name={NEW_PASSWORD}
                        onChange={handleOnchangeInput("newPassword")}
                        margin="normal"
                      />

                      {this.state.newPass ? (
                        <div
                          className="password_eye"
                          onClick={this.handleNewPassword}
                        >
                          <img
                            src={
                              this.state.newPassShow
                                ? SHOW_PASSWORD
                                : HIDE_PASSWORD
                            }
                            alt=""
                          />
                        </div>
                      ) : (
                        ""
                      )}
                    </div>

                    {/* Confrom Password Module */}
                    <div className="pb-4 position-relative">
                      <TextField
                        id="standard-name"
                        label={locale?.confirmPassword+" *"}
                        className={classes.textField}
                        value={WrongPass ? "" : conf_pass}
                        type={this.state.confrimPassShow ? "text" : "password"}
                        name={CONF_PASS}
                        onChange={handleOnchangeInput("confirm_password")}
                        margin="normal"
                      />

                      {this.state.confrimPass ? (
                        <div
                          className="password_eye"
                          onClick={this.handleConfrimPassword}
                        >
                          <img
                            src={
                              this.state.confrimPassShow
                                ? SHOW_PASSWORD
                                : HIDE_PASSWORD
                            }
                            alt=""
                          />
                        </div>
                      ) : (
                        ""
                      )}
                    </div>

                    {errMsg ? (
                      <p className="errMessage">{this.state.errMsg}</p>
                    ) : (
                      ""
                    )}

                    {sucessPass ? (
                      <p className="errMessage">{this.state.sucessPass}</p>
                    ) : (
                      ""
                    )}

                    <div className="change_btn">
                      <CircularProgressButton
                        buttonText={locale?.ChangePwd}
                        onClick={this.updatePassword}
                        loading={loading}
                        disabled={!this.state.isFormValid}
                      />
                    </div>
                  </from>
                </div>
              </div>

              <style jsx>{`
                .password_container {
                  width: 100vw;
                }

                .errMessage {
                  font-size: 12px;
                  color: red;
                }

                :global(.change_btn > div > div > button) {
                  background: ${THEME_COLOR};
                  border-radius: 25px;
                  height: 40px;
                  color: #f2F2F2Ff;
                  width: 100%;
                  text-transform: none;
                }

                .password_eye {
                  position: absolute;
                  top: 20px;
                  right: 15px;
                }

                .new_passowrd {
                  position: absolute;
                  top: 20px;
                  right: 0;
                }

                .confrim_password {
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
  };
};

export default connect(mapStateToProps)(withStyles(styles)(ChangePassword));
