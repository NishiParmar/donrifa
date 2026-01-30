import React from "react";
import _JSXStyle from "styled-jsx/style";
import Router from "next/router";
// Redux Components
import { connect } from "react-redux";

import { withStyles } from "@material-ui/core/styles";
import TextField from "@material-ui/core/TextField";
import Grid from "@material-ui/core/Grid";
import AccountCircle from "@material-ui/icons/AccountCircle";

import CircularProgressButton from "../components/loader/progress-loader";
import Image from "../components/image/image";

// Content Components
import Context from "../context/context";
import Wrapper from "../hoc/wrapper";

// Imported Components
import Header from "../containers/header/header";
import ActionResponse from "../containers/action-loaders/action-loader";

import { resetPassword, verifyOtp } from "../services/userAuth";

// Images
import {
  Address,
  WHITE_COLOR,
  RED_COLOR,
  PWD_INPUT_ICON,
  SAD_ACTION_IMG,
  SUCCESS_ICON
} from "../lib/config";
import { getUrlSlugs } from "../lib/url/getSlugs";
import { matchPasswordValidator } from "../lib/validation/validation";
import { setupToken } from "../lib/data-handler/data-handler";

const useStyles = theme => ({
  margin: {
    margin: theme.spacing(1)
  }
});

class ResetPassword extends React.Component {
  static async getInitialProps(ctx) {
    let query = ctx.ctx.query;
    let token = query.oId; // oid refers to OTP ID

    return {
      token
    };
  }

  state = {
    activeLink: null,
    isFormValid: false,
    loadingMsg: true,
    resetPayload: {}
  };

  handleChange = (event, name) => {
    let resetPayload = this.state.resetPayload;
    resetPayload[[name]] = event.target.value;
    this.setState({ resetPayload: resetPayload }, () => {
      this.handleVerifyPass();
    });
  };
  handleVerifyPass = () => {
    let resetPayload = {
      ...this.state.resetPayload,
    };

    if (
      !matchPasswordValidator(
        resetPayload.newPassword,
        resetPayload.confirm_password
      )
    ) {
      if (resetPayload.newPassword || resetPayload.confirm_password) {
        this.setState(
          {
            errMsg: "Password and Confirm Password Must Match",
            isFormValid: false
          },
          () => { }
        );
      }
      return false;
    } else {
      this.setState({ errMsg: false, isFormValid: true });
      return true;
    }
  };

  handleResetPassword = () => {
    let resetPayload = {
      ...this.state.resetPayload,
      resetType: 1

    };

    delete resetPayload["confirm_password"];

    this.setState(
      { successMsg: null, actionErrMsg: null, loadingMsg: "Please Wait ..." },
      () => {
        this.ActionLoader.openDialog();
      }
    );

    resetPassword(resetPayload)
      .then(data => {
        this.setState({
          successMsg: "Password has been changed successfully!",
          actionErrMsg: null,
          loadingMsg: null,
          currentIcon: null
        });

        setTimeout(() => {
          this.handleResponseActions();
        }, 3000);
      })
      .catch(() => {
        this.setState({
          successMsg: null,
          actionErrMsg: null,
          loadingMsg:
            "Failed to change the password. Please try after sometime."
        });
      });
  };

  handleResetPasswordSubmit = event => {
    event.preventDefault();
    this.handleResetPassword();
  };

  handleResponseActions = () => {
    // Router.push("/");

    window.location.href = "/";
  };

  handleErrResponseActions = () => {
    // Router.push("/");
    window.location.href = "/";
  };

  componentDidMount = () => {
    this.setState({
      successMsg: null,
      actionErrMsg: null,
      loadingMsg: "Verifying User..."
    });
    this.ActionLoader.openDialog();

    let { isExpired, token } = this.props;
    this.setState({ isMounted: true });

    let payload = {
      otpId: token,
      verifyType: 1
    };

    verifyOtp(payload)
      .then(data => {
        let newToken = data.data.data.accessToken;
        setupToken(newToken);
        this.ActionLoader.dialogClose();
      })
      .catch(err => {
        setTimeout(() => {
          this.setState({
            successMsg: null,
            actionErrMsg: "Verification link has been expired !",
            loadingMsg: null,
            currentIcon: SAD_ACTION_IMG
          });
        }, 3000);
      });
  };

  render() {
    const { classes, locale } = this.props;
    const { loading, errMsg, isFormValid, isMounted } = this.state;
    const { handleChange } = this;

    return (
      <Wrapper>
        <Context.Provider value={{ locale: locale }}>
          {/* Header Module */}
          <Header />

          {/* Body Module */}
          {isMounted ? (
            <div className="col-12 justify-content-center px-0">
              <form
                className="passForm"
                onSubmit={this.handleResetPasswordSubmit}
              >
                <div className="passContainer">
                  <h5 className="mt-2">Change Your Password</h5>
                  <div className={classes.margin}>
                    <div style={{ margin: "10px 0" }}>
                      <Grid container spacing={1} alignItems="flex-end">
                        <Grid item>
                          <AccountCircle />
                        </Grid>
                        <Grid item>
                          <TextField
                            id="newPass"
                            type="password"
                            label="New Password"
                            onChange={event =>
                              handleChange(event, "newPassword")
                            }
                          />
                        </Grid>
                      </Grid>
                    </div>

                    <div style={{ margin: "10px 0" }}>
                      <Grid container spacing={1} alignItems="flex-end">
                        <Grid item>
                          <AccountCircle />
                          {/* <Image src={PWD_INPUT_ICON} /> */}
                        </Grid>
                        <Grid item>
                          <TextField
                            id="repeatNewPass"
                            type="password"
                            label="Repeat New Password"
                            onChange={event =>
                              handleChange(event, "confirm_password")
                            }
                          />
                        </Grid>
                      </Grid>
                    </div>
                  </div>

                  <div className="resetButton">
                    <CircularProgressButton
                      buttonText={"Reset Password"}
                      onClick={this.handleResetPassword}
                      loading={loading}
                      disabled={!isFormValid}
                      type={"submit"}
                    />
                  </div>

                  {errMsg ? <p className="errMessage">{errMsg}</p> : ""}
                </div>
              </form>
            </div>
          ) : (
              ""
            )}

          <ActionResponse
            onRef={ref => (this.ActionLoader = ref)}
            handleResponseActions={this.handleResponseActions}
            handleErrResponseActions={this.handleErrResponseActions}
            loadingMsg={this.state.loadingMsg}
            actionErrMsg={this.state.actionErrMsg}
            successMsg={this.state.successMsg}
            top={65}
            currentIcon={this.state.currentIcon}
          />

          <style jsx>{`
            .passForm {
              display: flex;
              -webkit-box-pack: center;
              justify-content: center;
              -webkit-box-align: center;
              align-items: center;
              flex-direction: column;
              height: 85vh;
              background: #f3f3f3;
            }

            .passContainer {
              width: 40%;
              background: ${WHITE_COLOR};
              height: 350px;
              display: flex;
              flex-direction: column;
              justify-content: center;
              align-items: center;
            }

            .resetButton {
              display: flex;
              margin: 15px 0;
              margin-top: 25px;
            }

            .errMessage {
              text-transform: capitalize;
              font-weight: 400;
              font-size: 12px;
              color: ${RED_COLOR};
              line-height: 15px;
              margin: 0;
              margin-top: 15px;
            }

            @media only screen and (max-width: 580px) {
              .passContainer {
                width: 90%;
              }

              .resetButton {
                margin-top: 30px;
              }
            }
          `}</style>
        </Context.Provider>
      </Wrapper>
    );
  }
}

const mapStateToProps = state => {
  return {
    selectedLang: state.selectedLang,
    locale: state.locale
  };
};

export default connect(mapStateToProps)(withStyles(useStyles)(ResetPassword));
