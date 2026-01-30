import React from "react";
import _JSXStyle from "styled-jsx/style";

// Content Components
import Context from "../../../../context/context";
import Wrapper from "../../../../hoc/wrapper";

// Material-UI Components
import { withStyles } from "@material-ui/core/styles";
import TextField from "@material-ui/core/TextField";

// Imported Components
import MobileHeader from "../../../../components/mobile-header/header";
import CircularProgressButton from "../../../../components/loader/progress-loader";
import { validateEmailOrPhone, sendOtp } from "../../../../services/userAuth";
import { validatePhoneNumber } from "../../../../lib/validation/validation";
import VerifyOTP from "./verifyotp-drawer";
import StaticMobileHeader from "../../../../containers/header/static-mobile-header";

// International-Tel-Input
import IntlTelInput from "react-intl-tel-input";

// Redux Components
import { connect } from "react-redux";
import { DEFAULT_COUNTRY_CODE } from "../../../../lib/config";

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

class ChangeMobile extends React.Component {
  state = {
    inputpayload: {},
    officepayload: {},
    mobile: "",
    countryCode: "",
    isFormValid: false,
    loading: false,
  };

  componentDidMount = () => {
    this.attachPhoneEvent();
  };

  attachPhoneEvent = () => {
    validatePhoneNumber("regPhoneInput");
  };

  startloading = () => {
    this.setState({ loading: true });
  };

  stoploading = () => {
    this.setState({ loading: false });
  };

  // Back Module
  handleback = () => {

    switch (this.props.currentPhoneType) {
      case 0:
        this.props.onClose("MobileNumber");
        break;

      case 1:
        this.props.onClose("OfficeNumber");
        break;

      case 2:
        this.props.onClose("OfficeNumber");
        break;

      case 3:
        this.props.onClose("ContactNumber");
        break;
    }
  };

  // the screen sent as argument to this function will be rendered, or make it false to render default screen
  updateScreen = (screen) => this.setState({ currentScreen: screen });

  handleflag = (number, country) => {
    return country.dialCode;
  };

  // OnChange Module
  handleOnchangePhoneNum = (status, number, dialcodeValue, phonenumber) => {
    this.setState(
      {
        mobile: number,
        countryCode: dialcodeValue.dialCode,
      },
      () => {
        let temppayload = this.state.inputpayload;
        temppayload["mobile"] = this.state.mobile;
        temppayload["countryCode"] = "+" + this.state.countryCode;
        temppayload["verifyType"] = 2;
        this.setState({
          inputpayload: temppayload,
        });
      }
    );
    if (status === true) {
      this.setState({
        isFormValid: true,
      });
    }
  };

  // Send OTP API Call
  HandleMobileNumber = () => {
    this.startloading();
    let phonepayload = this.state.inputpayload;
    validateEmailOrPhone(phonepayload)
      .then((data) => {
        let temppayload = this.state.inputpayload;
        const {locale} = this.props;
        temppayload["verifyType"] = 3;
        temppayload["triggeredBy"] = locale?.ChangePhoneNumber;
        this.setState({
          inputpayload: temppayload,
        });
        sendOtp(this.state.inputpayload)
          .then((data) => {
            this.stoploading();
            this.setState(
              {
                otpId: data.data.data.otpId,
              },
              () => {
                this.updateScreen(
                  <VerifyOTP
                    UserProfiledata={this.props.UserProfiledata}
                    otpId={this.state.otpId}
                    mobile={this.state.inputpayload.mobile}
                    updateScreen={this.updateScreen}
                    countryCode={this.state.countryCode}
                    handleUpdatedData={this.props.handleUpdatedData}
                    CloseDrawer={this.props.CloseDrawer}
                    currentPhoneType={this.props.currentPhoneType}
                    onClose={this.props.onClose}
                    Isopen={this.props.Isopen}
                    isProfileInfo={this.props.isProfileInfo}
                    locale={this.props.locale}
                  />
                );
              }
            );
          })
          .catch((err) => {
          });
      })
      .catch((err) => {
        this.throwError(err.response);
      });
  };

  // Show Error
  throwError = (errData) => {
    const {locale} = this.props;
    switch (errData ? errData.status : "DEFAULT") {
      default:
        if (errData && errData.status === 500)
          this.setState({ errMsg: locale?.SomethingWrong });
        else this.setState({ errMsg: errData.data.message });
        break;
    }

    setTimeout(() => {
      this.clearError();
    }, 2500);
  };

  // Clear Error
  clearError = () => {
    this.setState({ errMsg: null });
  };

  render() {
    const { handleflag, handleOnchangePhoneNum, loading } = this;
    const { UserProfiledata, currentPhoneType, locale } = this.props;

    return (
      <Context.Consumer>
        {(context) => {
          return (
            <Wrapper>
              {!this.state.currentScreen ? (
                <div className="password_container">
                  {/* Header Module */}
                  <StaticMobileHeader
                    HeaderName={locale?.ChangeNumber}
                    onClose={this.handleback}
                  />

                  {/* {this.props.currentphonetype == "mobile" ? ( */}
                  <div className="py-4 col-12" style={{ marginTop: "50px" }}>
                    <form>
                      <div className="pb-3 input_mobile">
                        <label className="mob_number" for="phoneNum">
                          {locale?.phoneNumber}
                        </label>
                        <IntlTelInput
                          name="new_phoneNum"
                          preferredCountries={DEFAULT_COUNTRY_CODE}
                          containerClassName="intl-tel-input"
                          inputClassName="form-control phoneinputBox"
                          onSelectFlag={handleflag}
                          onPhoneNumberChange={handleOnchangePhoneNum}
                          formatOnInit={true}
                          separateDialCode
                          fieldId={"regPhoneInput"}
                          placeholder={locale?.EnterNewPhoneNumber}
                          // value={this.props.mobile && this.props.mobile}
                        />
                      </div>

                      <p className="errmsg">
                        {this.state.errMsg && this.state.errMsg}
                      </p>

                      <div className="change_btn">
                        <CircularProgressButton
                          buttonText={locale?.UpdateNumber}
                          onClick={this.HandleMobileNumber}
                          disabled={!this.state.isFormValid}
                          loading={loading}
                        />
                      </div>
                    </form>
                  </div>
                </div>
              ) : (
                this.state.currentScreen
              )}

              <style jsx>{`
                .password_container {
                  width: 100vw;
                  height: 100vh;
                }

                .errmsg {
                  font-size: 13px;
                  color: red;
                }

                :global(.change_btn > div > div > button) {
                  background: #393d7f;
                  color: #2F2F2F;
                  width: 100%;
                  text-transform: none;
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

export default connect(mapStateToProps)(withStyles(styles)(ChangeMobile));
