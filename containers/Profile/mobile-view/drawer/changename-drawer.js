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
import { THEME_COLOR } from "../../../../lib/config";
import {
  PureTextValidator,
  validatePhoneNumber,
} from "../../../../lib/validation/validation";

// Redux Components
import { connect } from "react-redux";

// Services Components
import {
  NAME,
  L_NAME,
} from "../../../../lib/input-control-data/input-definitions";
import { patchProfileData } from "../../../../services/profile";
import { SHOW_SNACKBAR } from "../../../../redux/actions/actionTypes";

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

let tempsignUpPayload = {};

class ChangeName extends React.Component {
  state = {
    isAddressFormValid: false,
    inputpayload: {},
  };

  // Function for input type
  handleChange = (name) => (event) => {
    let inputControl = event.target;
    if(["firstName", "lastName"].includes(name)) {
      tempsignUpPayload[[name]] =
      event.target.value && event.target.value.length > 0
        && event.target.value.replace(/[^a-zA-Z ]/g, "").trim(" ");
    } else {
        tempsignUpPayload[[name]] =
        event.target.value && event.target.value.length > 0
          && event.target.value
    }

    this.setState(
      {
        inputpayload: tempsignUpPayload,
        [inputControl.name]: true,
      },
      () => {
        this.checkIfAddressFormValid();
      }
    );
  };

  // Checking Validation
  checkIfAddressFormValid = () => {
    let isAddressFormValid = false;
    isAddressFormValid =
      this.state.inputpayload.firstName?.trim(" ") || this.state.inputpayload.lastName?.trim(" ")
        ? true
        : false;


    this.setState({ isAddressFormValid: isAddressFormValid });
  };

  // Uploding Images to the AWS Module && API Call Module
  handleSaveUserName = async () => {
    let ProPic = "";

    // Profile Pic AWS Upload
    if (this.state.profilepic) {
      ProPic = await this.uploadFilesProfile(this.state.profilepic);
    }

    // Profile Pic Object
    let profilepicImg = {
      profilePic: ProPic,
    };

    let Apiresponse = this.props.UserProfiledata;
    let { firstName, mobile, email, profilePic, lastName,dateOfBirth,nationality } = Apiresponse;

    let finalpayload = {
      mobile: mobile,
      firstName:
        this.state.inputpayload && this.state.inputpayload.firstName
          ? this.state.inputpayload.firstName
          : firstName,
      lastName:
        this.state.inputpayload && this.state.inputpayload.lastName
          ? this.state.inputpayload.lastName
          : lastName,
      nationality: this.state.inputpayload && this.state.inputpayload.nationality
                ? this.state.inputpayload.nationality : nationality,
      email: email,
      storeName: {},
      logoImages: {},
      profilePic: profilePic || "",
      officeNumber: {},
      websiteUrl: "",
      headOffice: {},
      citiesOfOperation: {},
      dateOfBirth:dateOfBirth,
    };

    // Profile Pic Key Value for API
    profilepicImg["profilePic"]
      ? (finalpayload["profilePic"] = profilepicImg["profilePic"])
      : (finalpayload["profilePic"] = profilePic);

    patchProfileData(finalpayload)
      .then((data) => {
        this.props.dispatch({
          type:SHOW_SNACKBAR,
          data:{
            message: "User Profile Updated Succesfully.",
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
      .catch((err) => {
        this.throwError(err.response);
        this.props.onClose();
      });
  };

  // Showing Error
  throwError = (errData) => {
    switch (errData ? errData.status : "DEFAULT") {
      case 400:
        this.props.dispatch({
          type:SHOW_SNACKBAR,
          data:{
            message: errData.data.message,
            variant: "error",
            timeout: 3000,
            horizontal: "left",
            vertical: "bottom",
            open:true,
          }
        });
        break;
      default:
        if (errData && errData.status === 500) {
          this.props.dispatch({
            type:SHOW_SNACKBAR,
            data:{
              message: errData.data.message,
              variant: "error",
              timeout: 3000,
              horizontal: "left",
              vertical: "bottom",
              open:true,
            }
          });
        } else {
          this.props.dispatch({
            type:SHOW_SNACKBAR,
            data:{
              message: errData.data.message,
              variant: "error",
              timeout: 3000,
              horizontal: "left",
              vertical: "bottom",
              open:true,
            }
          });
        }
        break;
    }

    setTimeout(() => {
      this.clearError();
    }, 10000);
  };

  // To Clear the error Message
  clearError = () => {
    this.setState({ errMsg: null });
  };

  render() {
    const { classes, UserProfiledata, locale } = this.props;
    const { handleChange } = this;
    const { firstName, lastName } = this.state.inputpayload;

    return (
      <Context.Consumer>
        {(context) => {
          return (
            <Wrapper>
              <div className="password_container">
                {/* Header Module */}
                <StaticMobileHeader
                  HeaderName={locale?.ChangeName}
                  onClose={this.props.onClose}
                />

                {/* Heading Profile Module */}
                <div className="py-4 col-12" style={{ marginTop: "50px" }}>
                  <from>
                    <div className="row">
                      <div className="col-6">
                        <TextField
                          id="standard-name"
                          label={
                            <Wrapper>
                              {locale?.FirstName}<span className="redcir">*</span>
                            </Wrapper>
                          }
                          className={"c_textField"}
                          defaultValue={(UserProfiledata && UserProfiledata.firstName)}
                          value={firstName}
                          onChange={handleChange("firstName")}
                          margin="normal"
                          onKeyPress={PureTextValidator}
                          name={NAME}
                        />
                      </div>

                      <div className="col-6">
                        <TextField
                          id="standard-name"
                          label={
                            <Wrapper>
                              {locale?.LastName} <span className="redcir">*</span>
                            </Wrapper>
                          }
                          className={"c_textField"}
                          defaultValue={(UserProfiledata && UserProfiledata.lastName)}
                          value={lastName}
                          onKeyPress={PureTextValidator}
                          onChange={handleChange("lastName")}
                          margin="normal"
                          name={L_NAME}
                        />
                      </div>
                    </div>

                    {/* btn Module */}
                    <div className="change_btn">
                      <CircularProgressButton
                        buttonText={locale?.ChangeName}
                        onClick={this.handleSaveUserName}
                        disabled={!this.state.isAddressFormValid}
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

export default connect(mapStateToProps)(withStyles(styles)(ChangeName));
