import React, { Component } from "react";
import Wrapper from "../../../hoc/wrapper";
import { Form, FormGroup, label } from "reactstrap";
import InputBox from "../../../components/input-box/input-box";
import {
  BLACK_COLOR,
  WHITE_COLOR,
  FONTGREY_COLOR,
  THEME_COLOR,
  RED_COLOR
} from "../../../lib/config";
import ButtonComp from "../../../components/button/button";
import {
  emailValidator,
  matchPasswordValidator,
  requiredValidator
} from "../../../lib/validation/validation";
import {
  EMAIL,
  PASSWORD,
  OLD_PASSWORD,
  NEW_EMAIL
} from "../../../lib/input-control-data/input-definitions";
import {
  validateEmailOrPhone,
  resetPassword
} from "../../../services/userAuth";
import CircularProgressButton from "../../../components/loader/progress-loader";
import { patchProfileData } from "../../../services/profile";
import { SHOW_SNACKBAR } from "../../../../redux/actions/actionTypes";
import { connect } from "react-redux";

class EditEmailModalRetailer extends Component {
  state = {
    inputpayload: {},
    passpayload: {},
    isFormValid: false
  };

  handleOnchangeInput = name => event => {
    let inputControl = event.target;
    let validate = requiredValidator(inputControl);
    this.setState({ [inputControl.name]: validate }, () => {
      let temppyload = this.state.inputpayload;
      temppyload[[name]] = inputControl.value;
      this.setState({ inputpayload: temppyload }, () => {
        this.checkIfFormValid();
      });
    });
  };

  handleOnchangeInputpass = name => event => {
    let inputControl = event.target;
    let validate = requiredValidator(inputControl);
    this.setState({ [inputControl.name]: validate }, () => {
      let temppyload = this.state.passpayload;
      temppyload[[name]] = inputControl.value;
      this.setState({ passpayload: temppyload }, () => {
        this.checkIfFormValid();
      });
    });
  };

  checkIfFormValid = () => {
    let isFormValid = false;
    isFormValid =
      this.state[NEW_EMAIL] == 1 && this.state[OLD_PASSWORD] == 1
        ? true
        : false;
    this.setState({ isFormValid: isFormValid });
  };

  EmailApi = () => {
    let temppyload = this.state.inputpayload;
    delete temppyload["oldPassword"];
    temppyload["verifyType"] = 1;

    return new Promise((resolve, reject) => {
      validateEmailOrPhone(temppyload)
        .then(data => {
          this.setState({ emailid: true });
          return resolve(1);
          // return true;
        })
        .catch(err => {
          this.throwError(err.response);
          this.props.dispatch({
            type:SHOW_SNACKBAR,
            data:{
              message: "Email Already Registered",
            variant: "error",
              timeout: 3000,
              horizontal: "left",
              vertical: "bottom",
              open:true,
            }
          });
          return reject(err);
          // return false;
        });
    });
  };

  PassWordApi = () => {
    let temppyload = this.state.passpayload;
    temppyload["resetType"] = 3;
    resetPassword(temppyload)
      .then(data => {
        return true;
      })
      .catch(err => {
        this.throwError(err.response);
        this.props.dispatch({
          type:SHOW_SNACKBAR,
          data:{
            message: "Invalid Password",
          variant: "error",
            timeout: 3000,
            horizontal: "left",
            vertical: "bottom",
            open:true,
          }
        });
        return false;
      });
  };

  handleSubmitEmail = async () => {
    this.EmailApi()
      .then(async () => {
        // if (this.EmailApi) {
        let email = await this.PassWordApi();
        // }

        // if (this.PassWordApi) {
        this.UpdateProfile();
        // }
      })
      .catch(() => {});
  };

  UpdateProfile = () => {
    let Apiresponse = this.props.Userdata;
    let {
      name,
      mobile,
      email,
      storeName,
      storeLogo,
      officeNumber,
      websiteUrl,
      headOffice,
      citiesOfOperation,
      profilePic
    } = Apiresponse;

    let finalpayload = {
      name: name,
      mobile: mobile,
      email: email,
      storeName: storeName,
      storeLogo: storeLogo,
      officeNumber: officeNumber,
      websiteUrl: websiteUrl,
      headOffice: headOffice,
      citiesOfOperation: citiesOfOperation,
      profilePic: profilePic,
      ...this.state.inputpayload
    };

    delete finalpayload["verifyType"];
    patchProfileData(finalpayload)
      .then(data => {
        this.props.dispatch({
          type:SHOW_SNACKBAR,
          data:{
            message: "Successfully Updated Email",
            variant: "success",
            timeout: 3000,
            horizontal: "left",
            vertical: "bottom",
            open:true,
          }
        });
        this.props.handleUpdatedData();
        this.props.onClose();
      })
      .catch(err => {
        this.throwError(err.response);
        this.props.dispatch({
          type:SHOW_SNACKBAR,
          data:{
            message: "Invalid Password",
          variant: "error",
            timeout: 3000,
            horizontal: "left",
            vertical: "bottom",
            open:true,
          }
        });
        return false;
      });
  };

  throwError = errData => {
    switch (errData ? errData.status : "DEFAULT") {
      case 401:
        this.setState({ errMsg: errData.data.message });
        break;
      case 410:
        this.setState({ errMsg: errData.data.message });
        break;
      case 404:
        this.setState({ errMsg: errData.data.message });
        break;
      case 411:
        this.setState({
          errMsg:
            "This Verification Code Is Already Verified Or Verification Code Is Invalid"
        });
        break;
      default:
        this.setState({ errMsg: errData.data.message });
        break;
    }
  };

  render() {
    const { Userdata } = this.props;
    const { handleOnchangeInput, handleOnchangeInputpass } = this;
    const { errMsg } = this.state;

    return (
      <Wrapper>
        <div className="editModal text-center">
          <i className="fas fa-times closeBtn" onClick={this.props.onClose} />
          <div className="">
            <h6 className="py-2">New Email</h6>
            <div className="cmn_tablecell">
              <div className="Form cmn_tablecell">
                <form>
                  <FormGroup>
                    <label for="Email">Current Email Address</label>
                    <InputBox
                      className="inputBox"
                      type="email"
                      value={Userdata && Userdata.email}
                      disabled
                    />
                  </FormGroup>
                  <FormGroup>
                    <label for="Email">New Email Address</label>
                    <InputBox
                      className="inputBox"
                      type="email"
                      name={NEW_EMAIL}
                      placeholder="Enter your new email address"
                      onChange={handleOnchangeInput("email")}
                      autocomplete="off"
                    />
                    {this.state[NEW_EMAIL] == 0 ||
                    this.state[NEW_EMAIL] == 2 ? (
                      <p className="errMessage">Enter Valid Email</p>
                    ) : (
                      ""
                    )}
                  </FormGroup>
                  <FormGroup>
                    <label for="Password">Password</label>
                    <InputBox
                      className="inputBox"
                      type="password"
                      name={OLD_PASSWORD}
                      onChange={handleOnchangeInputpass("oldPassword")}
                      placeholder="Enter Password"
                    />
                  </FormGroup>

                  {errMsg ? (
                    <p className="errMessage">{this.state.errMsg}</p>
                  ) : (
                    ""
                  )}
                </form>
              </div>

              <div className="submit_modelbtn">
                <CircularProgressButton
                  buttonText={"Update Email"}
                  onClick={this.handleSubmitEmail}
                  // loading={loading}
                  disabled={!this.state.isFormValid}
                />
              </div>
            </div>
          </div>
        </div>
        <style>
          {`
          .submit_modelbtn > div  > div {          
            margin: 0;
          }
          .submit_modelbtn > div  > div > button {          
            width: 100%;
            height: auto;
            margin: 0;
          }          
          .cmn_tablecell{
            display: table-cell;
            width: 385px;
            height: 375px;
          }
            .editModal{
              padding: 15px 25px;
              min-width: 430px;
              max-width: 400px;
              min-height: 495px;
              height: 495px;
            }
            .closeBtn{
                position: absolute;
                right: 20px;
                top: 20px;
                cursor: pointer;
            }
            .Form .inputBox{
                display: block;
                width: 100%;
                padding: .375rem .75rem;
                font-size: 1rem;
                line-height: 1.5;
                color: #495057;
                background-color: #fff;
                background-clip: padding-box;
                border: 1px solid gray;
                border-radius: 4px;
                transition: border-color .15s ease-in-out,box-shadow .15s ease-in-out;
                margin: 20px auto;
                font-size: 12px;
              }
              .Form .inputBox:focus{
                color: #495057;
                border-color: ${THEME_COLOR};
                background-color: #fff;
                outline: 0;
                box-shadow:none;
              }
              .Form label{
                  float: left;
                  font-size: 13px;
                  color: ${BLACK_COLOR};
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
                color: ${RED_COLOR};
              }
            `}
        </style>
      </Wrapper>
    );
  }
}

export default connect() (EditEmailModalRetailer);
