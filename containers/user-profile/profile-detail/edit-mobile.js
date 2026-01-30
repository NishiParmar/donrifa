// Main react Components
import React, { Component } from "react";

// Wrapper Components
import Wrapper from "../../../hoc/wrapper";

// reactstrap Components
import { Form, FormGroup, label } from "reactstrap";

// Imported Components
import InputBox from "../../../components/input-box/input-box";
import ButtonComp from "../../../components/button/button";
import VerfiyOTP from "./verify-otp";

// Img && Color
import {
  BLACK_COLOR,
  WHITE_COLOR,
  FONTGREY_COLOR,
  THEME_COLOR,
  CheckMark,
  CROSS,
  DEFAULT_COUNTRY_CODE
} from "../../../lib/config";

// International-Tel-Input
import IntlTelInput from "react-intl-tel-input";

// Services Components
import {
  validateEmailOrPhone,
  sendOtp,
  EditEmailID,
} from "../../../services/userAuth";
import CircularProgressButton from "../../../components/loader/progress-loader";
import { validatePhoneNumber } from "../../../lib/validation/validation";
import { SHOW_SNACKBAR } from "../../../redux/actions/actionTypes";
import { connect } from "react-redux";

class EditPhoneNumModal extends Component {
  constructor(props) {
    super(props);
    this.state = {
      modal: false,
      inputpayload: {},
      officepayload: {},
      mobile: "",
      countryCode: "",
      isFormValid: false,
    };
    this.toggleModal = this.toggleModal.bind(this);
  }

  componentDidMount = () => {
    this.attachPhoneEvent();
  };

  attachPhoneEvent = () => {
    validatePhoneNumber("phoneNum");
  };

  // toggle login modal
  toggleModal() {
    this.setState((prevState) => ({
      modal: !prevState.modal,
    }));
  }

  // the screen sent as argument to this function will be rendered, or make it false to render default screen
  updateScreen = (screen) => this.setState({ currentScreen: screen });

  handleflag = (number, country) => {
    return country.dialCode;
  };

  // Phone Number OnChange
  handleOnchangePhoneNum = (status, number, dialcodeValue, phonenumber) => {
    this.setState(
      {
        mobile: number,
        countryCode: dialcodeValue.dialCode,
        isPhoneValid: status,
      },
      () => {
        let temppayload = this.state.inputpayload;
        temppayload["mobile"] = this.state.mobile;
        temppayload["countryCode"] = "+" + this.state.countryCode;
        temppayload["type"] = 2;
        this.setState({
          inputpayload: temppayload,
        });
      }
    );
    if (status === true) {
      this.setState({
        isFormValid: !this.state.isFormValid,
      });
    } else {
      this.setState({
        isFormValid: false,
      });
    }
  };

  // Sending OTP APi Call and Screen Chnage
  HandleMobileNumber = (event) => {
    event.stopPropagation();
    event.preventDefault();

    EditEmailID(this.state.inputpayload)
      .then((data) => {
        this.props.dispatch({
          type:SHOW_SNACKBAR,
          data:{
            message: "OTP sent to entered phone number",
          variant: "success",
            timeout: 3000,
            horizontal: "left",
            vertical: "bottom",
            open:true,
          }
        });
        this.setState({
          otpId: data.data.data.otpId,
        });
        this.updateScreen(
          <VerfiyOTP
            Userdata={this.props.Userdata}
            onClose={this.props.onClose}
            otpId={this.state.otpId}
            mobile={this.state.inputpayload.mobile}
            updateScreen={this.updateScreen}
            closephone={this.props.closephone}
            currentphonetype={this.props.currentphonetype}
            countryCode={this.state.countryCode}
            handleUpdatedData={this.props.handleUpdatedData}
          />
        );
      })
      .catch((err) => {
        this.props.dispatch({
          type:SHOW_SNACKBAR,
          data:{
            message: err.response.data.message,
            variant: "error",
            timeout: 3000,
            horizontal: "left",
            vertical: "bottom",
            open:true,
          }
        });
        setTimeout(() => {
          this.clearError();
        }, 2000);
      });
  };

  clearError = () => {
    this.setState({ errMsg: null });
  };

  render() {
    const { errMsg, loading } = this.state;
    const { Userdata,locale} = this.props;

    return (
      <Wrapper>
        {!this.state.currentScreen ? (
          <div className="editModal text-center">
            <div className="m-0 row pb-4 align-items-center">
              <div className="p-0 col-6 text-left ">
                <h6 className="m-0 h6tag">{locale.ChangePhoneNumber}</h6>
              </div>
              <div className="p-0 col-6 text-right">
                {/* <i
                  className="fas fa-times closeBtn"
                  onClick={this.props.closephone}
                /> */}
                <img src={CROSS} onClick={this.props.closephone} style={{cursor:"pointer", width : "0.987vw"}} alt=""/>
              </div>
            </div>
            <div className="cmn_spacemodel">
            <label className="inputLabel">{locale.NewNumber} </label>
              <div className="Form">
                <form onSubmit={this.HandleMobileNumber}>
                
                  <FormGroup>
                    <IntlTelInput
                      name="new_phoneNum"
                      preferredCountries={DEFAULT_COUNTRY_CODE}
                      containerClassName="intl-tel-input"
                      inputClassName="form-control phoneinputBox"
                      onSelectFlag={this.handleflag}
                      onPhoneNumberChange={this.handleOnchangePhoneNum}
                      formatOnInit={true}
                      separateDialCode
                      fieldId="phoneNum"
                      placeholder={locale.EnterNewPhoneNumber}
                      defaultCountry={Userdata && Userdata.sortCountryCode ? Userdata.sortCountryCode : "pr"}
                    />
                  </FormGroup>
                {this.state.isPhoneValid ? (
                  <div className="checkTic">
                    <img src={CheckMark} width="15px"  alt=""/>
                  </div>
                ) : (
                  ""
                )}
                </form>

                {/* Error Module */}

                {/* btn Module */}
                <div className="submit_modelbtn">
                  <CircularProgressButton
                    buttonText={locale.ChangeNumber}
                    onClick={(e) => this.HandleMobileNumber(e)}
                    loading={loading}
                    disabled={!this.state.isFormValid}
                  />
                </div>
              </div>
            </div>
          </div>
        ) : (
          this.state.currentScreen
        )}

        <style>
          {`
            .form-control {
              width:auto!important;
            }
            .cmn_tablecell {
              display: table-cell;
              width: 385px;
              height: 345px;
            }    

            .checkTic {
              position: absolute;
              right: 1rem;
              top: 10px;
          
            }
            .cmn_spacemodel{
              position: relative;
            }
            .form-group{
              margin-bottom: 1rem;
              border: 1px solid #ced4da !important;
              border-radius: 4px !important;
            }
            .error_phone {
              font-size: 12px;
              color: #dc3545;
              margin: 0;
              text-align: left;
            }

            .submit_modelbtn > div{
            
            }
            .inputLabel{
              text-align: left;
              width: 100%;
              color:#B6B8CE;
              font-weight:500;
            }
            .submit_modelbtn > div > div {
              margin: 0;
            }

            .submit_modelbtn > div > div button {
              width: 100%;
              background-color: ${THEME_COLOR} !important;
              border-radius:4px !important;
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
          }
            .closeBtn{         
                font-size: 19px;     
                cursor: pointer;
            }
            .Form{
              position: relative;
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
                background-color: #fff;
                border-color: #80bdff;
                outline: 0;
                box-shadow: 0 0 0 0.2rem rgba(0,123,255,.25);
              }

              .Form .phoneinputBox{
            
                padding-left: 1px !important;
                width: 77%;
                border-radius: 4px;
                border: none;
                position: inherit !important;
              }
              .intl-tel-input .selected-flag{
                padding: 0 0 0 15px !important;
              }
              .intl-tel-input .selected-flag:focus{
                box-shadow:none;
              }
              .intl-tel-input.allow-dropdown.separate-dial-code .selected-flag{
                background-color: transparent !important;
              }
              .Form .phoneinputBox:focus{
                box-shadow: none !important;
              }

              .Form .selected-dial-code{
                padding-left: 12px !important;
              }

              .Form .intl-tel-input{
                width: 100% !important;
              }

              .Form label{
                  float: left;
                  font-size: 0.856vw;
                  color: ${BLACK_COLOR};
              }

              .Form button{
                  background: ${FONTGREY_COLOR};
                  color: #2F2F2F;
                  font-size: 14px;
                  text-transform: capitalize;
                  width: 200px;
                  height: 35px;
                  margin: 25px 0;
              }
            `}
        </style>
      </Wrapper>
    );
  }
}

export default connect() (EditPhoneNumModal);
