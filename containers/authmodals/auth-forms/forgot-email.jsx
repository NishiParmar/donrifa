import React from "react";
import _JSXStyle from "styled-jsx/style";
import { connect } from "react-redux";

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
  THEME_COLOR,
  CROSS,
  RIGHTARROW,
  FONT_FAMILY_LIGHT
} from "../../../lib/config";

// Content Components
import Context from "../../../context/context";
import Wrapper from "../../../hoc/wrapper";

// Services
import { forgotPassword } from "../../../services/userAuth";

// Validations
import {
  PureTextValidator,
  requiredValidator,
  matchPasswordValidator
} from "../../../lib/validation/validation";
import { getMessage } from "../../validation/getMessage";

const styles = theme => ({
  container: {
    display: "table-cell",
    flexWrap: "wrap",
    width: "385px",
    height: "161px"
  },
  textField: {
    marginLeft: 0,
    marginRight: 0,
    width: 450,
    marginTop: 15,
    marginBottom: 0
  }
});

const TextFields = withStyles({
  root: {
    '& label.Mui-focused': {
      color: '#cccccc'
    },
    '& .MuiInput-underline:after': {
      borderBottomColor: '#cccccc'
    },
    '& .MuiOutlinedInput-root': {
      '& fieldset': {
        borderColor: '#cccccc',
        border: '1px solid'
      },
      '& .MuiInputBase-input': {
        padding: '0px 7px',
        fontSize: '12px'
      },
      '&:hover fieldset': {
        borderColor: '#cccccc'
      },
      '&.Mui-focused fieldset': {
        borderColor: '#cccccc',
        border: '1px solid'
      }
    }
  }
})(TextField);

class ForgotEmail extends React.Component {
  state = {
    open: false,
    forgotPasswordEmail: {
      verifyType: 1
    },
    isFormValid: false
  };

  // Function for input type
  handleChange = name => event => {
    let inputControl = event.target;
    let validate = requiredValidator(inputControl);
    let isFormValid = false;
    this.setState({ [inputControl.name]: validate }, () => {
      let tempforgotPasswordEmail = this.state.forgotPasswordEmail;
      tempforgotPasswordEmail[[name]] = inputControl.value;
      this.setState({
        forgotPasswordEmail: tempforgotPasswordEmail,
        isFormValid: this.state[EMAIL] === 1
      });
    });
  };

  handleForgotPassword = () => {
    this.startLoading();
    forgotPassword(this.state.forgotPasswordEmail)
      .then(data => {
        this.stopLoading();
        this.props.showBackIcon ? "": this.props.updateScreen("showLogin");  
        this.props.showSnackbar(
          this.props.locale?.EmailVerificationMsg,
          "success",
          5000
        );
        this.setState({
          successMsg: this.props.locale?.EmailVerificationMsg,
        }, () => this.props.handleClose());
      })
      .catch(err => {
        this.stopLoading();

        this.throwError(err.response);
      });
  };

  handleForgotPasswordSubmit = event => {
    event.preventDefault(); // prevent from refreshing the page on enter
    this.state.isFormValid ? this.handleForgotPassword() : ""; // call API if form is validated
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
        if (errData.status === 500)
          this.setState({
            errMsg:
              locale?.WrongEmial
          });
        else
          this.setState({
            errMsg:
              locale?.EmialNotRegister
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

  handleClose = () => {
    this.props.updateScreen("showForgotPassword", "");
  };

  render() {
    const { classes, updateScreen,showBackIcon,locale} = this.props;
    const { handleChange } = this;

    const { errMsg, loading, successMsg } = this.state;

    return (
      <Wrapper>
              {this.props.IsMobile ? (
                <div className="py-3 col-12 emailreset_content">
                  <div className="close_btn" onClick={this.handleClose}>
                    <i className="fa fa-arrow-left" />
                  </div>

                  {/* Header Module */}
                  <div className="pt-4 pb-3 MCmn_header">
                    <h4 className="mb-1">{locale?.whatIsYourMailId}</h4>
                    <p className="m-0">
                    {locale?.emailMsg}
                    </p>
                  </div>

                  <form>
                    {/* Email Input Module */}
                    <label className="inputLabel m-0 pt-2">{locale?.email}</label>
                    <TextFields
                      id="filled-email-input"
                      // label="Email *"
                      className={`${classes.textField} mt-1`}
                      type="email"
                      variant="outlined"

                      autoComplete="email"
                      style={{ width: "100%" }}
                      onChange={this.handleChange("email")}
                      name={EMAIL}
                      autoFocus

                      InputProps={{
                        style: {
                          height: '35px',
                          padding: '0 8px',
                          borderRadius: '4px'
                        },
                      }}
                      // placeholder=""
                    />

                    {this.state[EMAIL] == 0 || this.state[EMAIL] == 2
                      ? getMessage(locale?.validemail)
                      : ""}
                  </form>

                  <div className="px-0 col-12 pt-3 text-center resetemail_btn">
                    {errMsg ? (
                      <p className="text-left errMessage">{errMsg}</p>
                    ) : (
                      ""
                    )}

                    {successMsg ? (
                      <p className="text-left successMessage">{successMsg}</p>
                    ) : (
                      ""
                    )}
                    <CircularProgressButton
                      buttonText={locale?.SendResetLink}
                      onClick={this.handleForgotPassword}
                      loading={loading}
                      btnCss="resetLinkBtn"
                      disabled={!this.state.isFormValid}
                    />
                  </div>
                </div>
              ) : (
                <div className="col-12 Signup_model">
                  <div>
                    
                    <img src={RIGHTARROW} className="py-4" onClick={updateScreen.bind(this, "showForgotPassword")}
                      style={{ cursor: "pointer" }} alt=""/>
                    <p className="mb-3">{locale?.whatIsYourMailId} </p>
                    <span>
                      {locale?.emailMsg}
                    </span>
                  </div>
                  <div className="signup_form">
                    <form
                      className={classes.container}
                      noValidate
                      autoComplete="off"
                      onSubmit={this.handleForgotPasswordSubmit}
                    >
                      <div className="inputControlGroup">
                        <label className="inputLabel">{locale?.email}</label>
                        <InputBox
                          className="inputFields"
                          onChange={handleChange("email")}
                          name={EMAIL}
                          autoFocus={true}
                        />
                        {this.state[EMAIL] == 0 || this.state[EMAIL] == 2
                          ? getMessage(locale?.validemail)
                          : ""}
                      </div>
                    </form>
                    <div className="px-0 col-12 text-center Login_btn">
                      {errMsg ? <p className="errMessage">{errMsg}</p> : ""}
                      {successMsg ? (
                        <p className="successMessage">{successMsg}</p>
                      ) : (
                        ""
                      )}
                      <CircularProgressButton
                        buttonText={locale?.SendResetLink}
                        onClick={this.handleForgotPassword}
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
                  border: 1px solid rgb(226, 226, 226);
                  padding: 8px 15px;
                  font-size: 14px;
                }

                :global(.resetemail_btn > div > div button) {
                  width: 100%;
                }

                .emailreset_content {
                  height: 100vh;
                }

                .signup_form {
                  display: table-cell;
                  width: 385px;
                  
                  // vertical-align: middle;
                }

                .Signup_model > div .login_accont > div p span {
                  font-size: 14px;
                  color: ${THEME_COLOR};
                  //font-weight: 700;
                  cursor: pointer;
                  font-family: ${FONT_FAMILY_LIGHT};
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

                .inputControlGroup {
                  display: block;
                  width: 100%;
                  margin: 6px 0px;
                  padding: 10px 0;
                }

                .close_btn {
                  font-size: 24px;
                }

                .inputLabel{
                  text-align: left;
                  // font: normal normal bold 18px/21px clanpro-medium;
                  font-family: ${FONT_FAMILY_LIGHT};
                  letter-spacing: 0.36px;
                  color: #B6B8CE;
                  opacity: 1;
                  font-size: 12px;
                }

                .signup_form :global(.inputFields:focus) {
                  outline: none;
                }

                .signup_form :global(.inputLabel) {
                  text-align: left;
                  width: 100%;
                  color:#B6B8CE;
                  // font-weight:500;
                  font-family: ${FONT_FAMILY_LIGHT};
                }

                .submitBtn {
                  letter-spacing: 3px !important;
                  font-weight: 500 !important;
                }

                :global(.resetLinkBtn){
                  border-radius: 4px!important;
                }

                .errMessage {
                  text-transform: capitalize;
                  font-weight: 400;
                  font-size: 12px;
                  color: ${RED_COLOR};
                  margin: 0;
                  line-height: 15px;
                }

                .successMessage {
                  text-transform: capitalize;
                  font-weight: 400;
                  font-size: 12px;
                  color: ${GREEN_COLOR};
                  line-height: 15px;
                }

                .forgot_emilcontent {
                }
              `}</style>
            </Wrapper>
    );
  }
}

const mapStateToProp = state => {
  return {
    locale: state.locale,
  };
};

export default connect(mapStateToProp, null)(withStyles(styles)(ForgotEmail));
