import React, { Component } from "react";
import Wrapper from "../../../hoc/wrapper";
import { Form, FormGroup, Label } from "reactstrap";
import InputBox from "../../../components/input-box/input-box";
import Context from "../../../context/context";
import {
  BLACK_COLOR,
  WHITE_COLOR,
  FONTGREY_COLOR,
  THEME_COLOR,
  SHOW_PASSWORD,
  HIDE_PASSWORD,
  CROSS,
  FONT_FAMILY,
} from "../../../lib/config";
import ButtonComp from "../../../components/button/button";
import {
  CONF_PASS,
  OLD_PASSWORD,
  NEW_PASSWORD,
} from "../../../lib/input-control-data/input-definitions";
import {
  passwordValidator,
  matchPasswordValidator,
} from "../../../lib/validation/validation";
import CircularProgressButton from "../../../components/loader/progress-loader";
import { resetPassword } from "../../../services/userAuth";
import { logOut } from "../../../lib/user-actions/logout-user";
import { connect } from "react-redux";
import Authmodals from  "../../../containers/authmodals";
import { SHOW_SNACKBAR } from "../../../redux/actions/actionTypes";

class EditPassModal extends Component {
  state = {
    inputpayload: {},
    isFormValid: false,
    WrongPass: false,
    currentPass: false,
    currentPassShow: false,
    newPass: false,
    newPassShow: false,
    confrimPass: false,
    confrimPassShow: false,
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

  // Forgot Password
  handleForgotPassword = () => {
    const profileForgotPassword = true;
    this.AuthRef.openForgotPassword(profileForgotPassword);
  }


  // Check Password Same or Not
  handleVerifyPass = () => {
    let inputpayload = this.state.inputpayload;

    if (
      !matchPasswordValidator(
        inputpayload.newPassword,
        inputpayload.confirm_password
      )
    ) {
      if (inputpayload.newPassword || inputpayload.confirm_password) {
        this.setState({ errMsg: "Password and Confirm Password Must Match" });
      }
      return false;
    } else {
      this.setState({ errMsg: false });
      return true;
    }
  };

  // Validation Check
  checkIfFormValid = () => {
    let isFormValid = false;
    isFormValid =
      this.state[NEW_PASSWORD] == 1 && this.state[CONF_PASS] == 1
        ? true
        : false;
    this.setState({ isFormValid: isFormValid });
  };

  // Main Submit Button Module
  handleSubmitPassword = (event) => {
    event.stopPropagation();
    event.preventDefault();

    this.handlePassword();
  };

  // API Call
  handlePassword = () => {
    this.startLoader();
    delete this.state.inputpayload["confirm_password"];
    this.state.inputpayload["resetType"] = 2;
    this.state.inputpayload["logoutAfterChange"] = 0;

    resetPassword(this.state.inputpayload)
      .then((data) => {
        this.stopLoader();
        this.props.handleUpdatedData();
        this.props.dispatch({
          type:SHOW_SNACKBAR,
          data:{
            message: "Successfully Updated Password",
          variant: "success",
            timeout: 3000,
            horizontal: "left",
            vertical: "bottom",
            open:true,
          }
        });
        this.props.onClose();
        // logOut();
      })
      .catch((err) => {
        this.stopLoader();
        this.setState(
          {
            inputpayload: {},
            WrongPass: true,
            isFormValid: false,
          },
          () => {
            this.throwError(err.response);
          }
        );
      });
  };

  // Start loader
  startLoader = () => {
    this.setState({ loading: true });
  };

  // Stop Loader
  stopLoader = () => {
    this.setState({ loading: false });
  };

  // Show Error
  throwError = (errData) => {
    switch (errData ? errData.status : "DEFAULT") {
      case 410:
        this.setState({ errMsg: errData.data.message });
        break;
      case 500:
        this.setState({ errMsg: "Enter the New Password" });
        break;
      case 404:
        this.setState({ errMsg: errData.data.message });
        break;
      case 401:
        this.setState({ errMsg: errData.data.message });
        break;
      case 408:
        this.setState({
          errMsg:
            "The Password Entered Does Not Match The Current Account, Try Again or Sign Up As A New User",
        });
        break;
      case 411:
        this.setState({
          errMsg: "Enter Valid Password",
        });
        break;
      default:
        this.setState({ errMsg: errData.data.message });
        break;
    }

    setTimeout(() => {
      this.clearError();
    }, 5000);
  };

  clearError = () => {
    this.setState({ errMsg: null });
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

  render() {
    const { handleOnchangeInput } = this;
    const { errMsg, loading, WrongPass } = this.state;
    const { pass, new_pass, conf_pass } = this.state.inputpayload;
    const {locale}= this.props;

    return (
      <Wrapper>
        <Context.Provider value={{ locale: locale }}>
          <div className="editModal text-center">
            <div className="m-0 row pb-3">
              <div className="p-0 col-11 text-left">
                <h6 className="mb-2 h6tag">{locale.CreateNewPassword}</h6>
              </div>
              <div className="p-0 col-1 text-right">
                <img src={CROSS} onClick={this.props.onClose} style={{ cursor: "pointer",width : "0.987vw" }} alt=""/>
              </div>
            </div>

            {/* Body Mdoule */}
            <div className="Form">
              <form
                className="cmn_tablecell"
                onSubmit={this.handleSubmitPassword}
              >
                <FormGroup className="position-relative">
                  <Label for="oldPassword">
                    {locale.CurrentPassword} <span className="redcir">*</span>
                  </Label>
                  <InputBox
                    className="inputBox"
                    type={this.state.currentPassShow ? "text" : "password"}
                    name={OLD_PASSWORD}
                    value={WrongPass ? "" : pass}
                    placeholder={locale.Enteryourcurrentpassword}
                    onChange={handleOnchangeInput("oldPassword")}
                  />

                  {this.state.currentPass ? (
                    <div
                      className="curr_passowrd"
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
                </FormGroup>

                <FormGroup className="position-relative">
                  <Label for="newPassword">
                    {locale.NewPassword} <span className="redcir">*</span>
                  </Label>
                  <InputBox
                    className="inputBox"
                    type={this.state.newPassShow ? "text" : "password"}
                    name={NEW_PASSWORD}
                    value={WrongPass ? "" : new_pass}
                    placeholder={locale.Enteryournewpassword}
                    onChange={handleOnchangeInput("newPassword")}
                  />
                  {this.state.newPass ? (
                    <div
                      className="curr_passowrd"
                      onClick={this.handleNewPassword}
                    >
                      <img
                        src={
                          this.state.newPassShow ? SHOW_PASSWORD : HIDE_PASSWORD
                        }
                        alt=""
                      />
                    </div>
                  ) : (
                    ""
                  )}
                </FormGroup>

                <FormGroup className="position-relative">
                  <Label for="confirm_password">
                    {locale.ConfirmNewPassword} <span className="redcir">*</span>
                  </Label>

                  <InputBox
                    className="inputBox"
                    type={this.state.confrimPassShow ? "text" : "password"}
                    name={CONF_PASS}
                    value={WrongPass ? "" : conf_pass}
                    onChange={handleOnchangeInput("confirm_password")}
                    placeholder={locale.ConfirmNewPassword}
                  />

                  {this.state.confrimPass ? (
                    <div
                      className="curr_passowrd"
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
                </FormGroup>
                <div className="col-12">
                  <p className="forgot_pwd text-right m-0" onClick={this.handleForgotPassword}>{locale.ForgotPassword}</p>
                </div>

                {errMsg ? (
                  <p className="errMessage">{this.state.errMsg}</p>
                ) : (
                  ""
                )}
              </form>

              <div className="submit_modelbtn">
                <CircularProgressButton
                  buttonText={locale.UpdatePasswordBNT}
                  onClick={(e) => this.handleSubmitPassword(e)}
                  loading={loading}
                  disabled={!this.state.isFormValid}
                />
              </div>
            </div>
          </div>
          {/* Login Auth Model */}
          <Authmodals onClose={this.props.onClose} onRef={(ref) => (this.AuthRef = ref)} />
          <style>
            {`
             .submit_modelbtn > div  > div {
              margin: 0;
            }
            .submit_modelbtn > div  > div > button {          
              width: 100%;
            
              margin-top: 20px;
              background-color: ${THEME_COLOR} !important;
              border-radius:24px !important;
              height: 2.502vw;
              font-size : 0.856vw;
            }       
            .editModal{
              padding: 0.987vw 1.646vw;
              min-width: 28.308vw;
              max-width: 26.333vw;
             
            }
            .h6tag{
              font-size : 1.053vw;
              font-family: ${FONT_FAMILY};
          }
            .cmn_tablecell{
              display: table-cell;
              width: 385px;
              
            }
            .redcir {
              color: red;
            }
            .closeBtn{
              font-size: 19px;
              cursor: pointer;
            }
            .curr_passowrd {
              position: absolute;
              top: 35px;
              right: 15px;
              cursor: pointer;
            }
            .Form .inputBox{
              display: block;
              width: 100%;
              padding: .375rem 1rem !important;
              font-size: 1rem;
              line-height: 1.5;
              color: #495057;
              background-color: #fff;
              background-clip: padding-box;
              border: 1px solid gray;
              border-radius: 4px;
              transition: border-color .15s ease-in-out,box-shadow .15s ease-in-out;
              margin: 15px auto;
              font-size: 0.79vw;
              height : 2.502vw;
              font-family: ${FONT_FAMILY}; 
            }
            .Form .inputBox:focus{
              color: #495057;
              background-color: #fff;
              border-color: ${THEME_COLOR};
              outline: 0;
              box-shadow: none;
            }
            .Form label{
              float: left;
              font-size: 0.856vw;
              text-align: left;
              width: 100%;
              color:#B6B8CE;
              font-weight:500;
              font-family: ${FONT_FAMILY};
            }
            .Form button{
                background: ${FONTGREY_COLOR};
                color: ${WHITE_COLOR};
                font-size: 14px;
                text-transform: capitalize;
                width: 200px;
                height: 35px;
                margin: 25px 0;
            }
            .errMessage{
              font-size: 12px;
              color: red;
            }
            .forgot_pwd {
              color: rgb(102, 102, 102);
              font-size: 13px;
              cursor: pointer;
            }
            `}
          </style>
        </Context.Provider>
      </Wrapper>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    selectedLang: state.selectedLang,
    locale: state.locale,
  };
};

export default connect(mapStateToProps)(EditPassModal);
