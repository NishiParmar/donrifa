import React from "react";
import _JSXStyle from "styled-jsx/style";

// Content Components
import Context from "../../../../context/context";
import Wrapper from "../../../../hoc/wrapper";

// Material-UI Components
import { withStyles } from "@material-ui/core/styles";
import TextField from "@material-ui/core/TextField";

// Imported Components
import CircularProgressButton from "../../../../components/loader/progress-loader";
import {
  passwordValidator,
  matchPasswordValidator,
} from "../../../../lib/validation/validation";
import StaticMobileHeader from "../../../header/static-mobile-header";
import { THEME_COLOR } from "../../../../lib/config";
import {
  PureTextValidator,
  validatePhoneNumber,
} from "../../../../lib/validation/validation";
import {
  validateEmailOrPhone,
  resetPassword,
  EditEmailID,
} from "../../../../services/userAuth";

// Redux Components
import { connect } from "react-redux";

// Services Components
import { STORE_EMAIL } from "../../../../lib/input-control-data/input-definitions";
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

class ChangeEmail extends React.Component {
  state = {
    isAddressFormValid: false,
    inputpayload: {},
  };

  // Function for input type
  handleChange = (name) => (event) => {
    let inputControl = event.target;
    tempsignUpPayload[[name]] =
      event.target.value && event.target.value.length > 0
        ? event.target.value
        : " ";
    this.checkIfAddressFormValid();
    this.setState({
      inputpayload: tempsignUpPayload,
      [inputControl.name]: true,
    });
  };

  // Checking Validation
  checkIfAddressFormValid = () => {
    let isAddressFormValid = false;

    isAddressFormValid = this.state[STORE_EMAIL] == true ? true : false;

    this.setState({ isAddressFormValid: isAddressFormValid });
  };

  // Uploding Images to the AWS Module && API Call Module
  handleSaveUserName = () => {

    let Payload = {
      email: this.state.inputpayload && this.state.inputpayload.email,
      type: 1,
    };

    EditEmailID(Payload)
      .then((data) => {
        const {locale} = this.props;
        this.props.dispatch({
          type:SHOW_SNACKBAR,
          data:{
            message:  locale.EmailConfirmationMsg2,
            variant: "success",
            timeout: 3000,
            horizontal: "left",
            vertical: "bottom",
            open:true,
          }
          
        });

        this.props.onClose();
      })
      .catch((err) => {
        this.props.dispatch({
          type:SHOW_SNACKBAR,
          data:{
            message: err && err.response && err.response.data.message,
          variant: "error",
            timeout: 3000,
            horizontal: "left",
            vertical: "bottom",
            open:true,
          }
          
        });

        this.props.onClose();
      });
  };

  render() {
    const { classes, UserProfiledata, locale } = this.props;
    const { handleChange } = this;
    const { email } = this.state.inputpayload;

    return (
      <Context.Consumer>
        {(context) => {
          return (
            <Wrapper>
              <div className="password_container">
                {/* Header Module */}
                <StaticMobileHeader
                  HeaderName={locale?.ChangeEmail}
                  onClose={this.props.onClose}
                />

                {/* Heading Profile Module */}
                <div className="py-4 col-12" style={{ marginTop: "50px" }}>
                  <from>
                    <TextField
                      id="standard-name"
                      label={
                        <Wrapper>
                          {locale?.NewEmail} <span className="redcir">*</span>
                        </Wrapper>
                      }
                      className={"c_textField"}
                      value={
                        email || (UserProfiledata && UserProfiledata.email)
                      }
                      onChange={handleChange("email")}
                      margin="normal"
                      name={STORE_EMAIL}
                    />

                    {/* btn Module */}
                    <div className="change_btn">
                      <CircularProgressButton
                        buttonText={locale?.ChangeEmail}
                        onClick={this.handleSaveUserName}
                        disabled={!this.state.isAddressFormValid}
                      />
                    </div>
                  </from>

                  <div className="col-12 text-center">
                    <p className="m-0">
                      {locale?.EmailConfirmationMsg}
                    </p>
                  </div>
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

export default connect(mapStateToProps)(withStyles(styles)(ChangeEmail));
