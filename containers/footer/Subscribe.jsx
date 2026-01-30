import React from "react";
import _JSXStyle from "styled-jsx/style";

// Imported Components
import { connect } from "react-redux";
import Image from "../../components/image/image";
import InputBox from "../../components/input-box/input-box";
import Button from "../../components/button/button";
import Context from "../../context/context";
import Wrapper from "../../hoc/wrapper";
import Model from "../../components/model/model";
import { EMAIL } from "../../lib/input-control-data/input-definitions";
import { requiredValidator } from "../../lib/validation/validation";
import { getMessage } from "../validation/getMessage";
import { NewsLetter } from "../../services/newsletter";
import CustomSnackbar from "../../components/snackbar/snackbar";
import { getCookie } from "../../lib/session";

// Img && Color
import {
  THEME_COLOR_Opacity,
  WHITE_COLOR,
  THEME_COLOR,
  LIGHTGREY_COLOR,
  FONTGREY_COLOR,
  BLACK_COLOR,
} from "../../lib/config";

// Material-UI Components
import { withStyles } from "@material-ui/core/styles";
import { SHOW_SNACKBAR } from "../../redux/actions/actionTypes";

const styles = () => ({
  container: {
    display: "flex",
    flexWrap: "wrap",
  },
  textField: {
    marginLeft: 0,
    marginRight: 0,
    width: "100%",
    border: "1px solid",
    marginTop: 15,
    marginBottom: 0,
    padding: "0 15px",
  },
});

class Footer extends React.Component {
  state = {
    email: false,
    loginPayload: {},
    errMsg: false,
  };

  handleOpenSubscribe = () => {
    this.setState({ email: true });
  };

  handleCloseSubscribe = () => {
    this.setState({ email: false });
  };

  // Function for input type
  handleChange = (name) => (event) => {
    let inputControl = event.target;
    let validate = requiredValidator(inputControl);
    this.setState(
      { [inputControl.name]: validate, emailValue: inputControl.value },
      () => {
        this.setState({
          loginPayload: inputControl.value,
        });
      }
    );
  };

  // API Call For NewsLetter
  handleNewsletterData = () => {
    event.stopPropagation();
    event.preventDefault();

    let NewsPayload = {
      emailAddress: this.state.loginPayload,
    };

    if (!this.state.emailValue || this.state[EMAIL] != 1) return;

    NewsLetter(NewsPayload)
      .then((data) => {
        this.setState({ loginPayload: {} });
        this.handleOpenSubscribe();
        let emptyinput = (document.getElementById("newsleteremail").value =
          " ");
      })
      .catch((err) => {
        this.throwError(err.response);
        let emptyinput = (document.getElementById("newsleteremail").value =
          " ");
      });
  };

  throwError = (errData) => {
    switch (errData ? errData.status : "DEFAULT") {
      case 410:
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
      case 404:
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
      case 411:
        this.props.dispatch({
          type:SHOW_SNACKBAR,
          data:{
            message: "This Verification Code Is Already Verified Or Verification Code Is Invalid",
            variant: "error",
            timeout: 3000,
            horizontal: "left",
            vertical: "bottom",
            open:true,
          }
        });

        break;
      default:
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
    }
  };

  render() {
    const { classes, newEcom } = this.props;

    return (
      <Wrapper>
        <div className="container-fluid">
          <div className="col-12 col-md-12 col-lg-12 col-xl-12 p-0">
            <div className="row FooterHead align-items-center">
              <div className="col-6 col-md-6 col-lg-6 col-xl-6">
                <h6 className="mb-2">Be The First To Know</h6>
                <p className="mb-2">SUBSCRIBE FOR THE LATEST UPDATES</p>
              </div>
              <div className="col-6 col-md-6 col-lg-6 col-xl-6">
                <form className="form-inline subscribeForm" id="EmailUser">
                  <div className="form-group">
                    <InputBox
                      type="email"
                      className="inputBox form-control"
                      placeholder="Enter Email"
                      onChange={this.handleChange("email")}
                      name={EMAIL}
                      id="newsleteremail"
                      autoComplete="off"
                      // autoFocus
                    />
                  </div>
                  <Button
                    className="btn btn-lg SubscribeBtn"
                    onClick={this.handleNewsletterData}
                  >
                    Subscribe
                  </Button>
                </form>
                {this.state[EMAIL] == 0 || this.state[EMAIL] == 2 ? (
                  <p className="errMessage">Enter Valid Email</p>
                ) : (
                  ""
                )}
                {this.state.errMsg ? (
                  <p className="errMessage">{this.state.errMsg}</p>
                ) : (
                  ""
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Email Dialog */}
        <Model open={this.state.email}>
          <div className="Chart_cotainer">
            <div className="col-12 text-center py-3">
              <h5 className="sucess_text">
                Thank you registering to our newsletter. We will send you some
                really interesting content which we hope you will love.
              </h5>
              <button
                onClick={this.handleCloseSubscribe}
                className="email_close"
              >
                Close
              </button>
            </div>
          </div>
        </Model>
        <style jsx>
          {`
            .errMessage {
              color: ${WHITE_COLOR};
              margin: 0 0 0 5px;
              font-size: 12px;
            }
            :global(.FooterHead) {
              background: ${THEME_COLOR};
              min-height: 160px;
            }
            .FooterHead > div {
              padding: 0 75px;
            }
            .FooterHead > div > span {
              color: ${WHITE_COLOR};
              font-size: 15px;
              letter-spacing: 1px;
              text-transform: uppercase;
            }
            .email_close {
              border: 1px solid ${THEME_COLOR};
              background: #fff;
              padding: 6px;
              width: 35%;
              color: ${THEME_COLOR};
              margin-top: 10px;
              // font-weight: 500;
            }
            .FooterHead > div > h6 {
              color: ${WHITE_COLOR};
              font-size: 2.2rem;
              font-weight: 100;
              text-transform: capitalize;
            }
            .FooterHead > div > p {
              color: ${WHITE_COLOR};
              font-size: 15px;
              letter-spacing: 1px;
              text-transform: uppercase;
            }
            :global(.subscribeForm > .form-group) {
              width: 60%;
            }
            .sucess_text {
              font-size: 17px;
              font-weight: 400;
            }
            :global(.subscribeForm > .form-group > .inputBox) {
              width: 100%;
              height: 39px;
              font-size: 15px;
              color: ${BLACK_COLOR} !important;
              text-transform: initial;
              display: block;
              line-height: 1.5;
              background-color: #fff;
              background-clip: padding-box;
              border: 1px solid ${LIGHTGREY_COLOR};
              border-radius: 0.25rem;
              transition: border-color 0.15s ease-in-out,
                box-shadow 0.15s ease-in-out;
              margin: 20px 5px;
              padding: 10px;
            }
            :global(.subscribeForm > .form-group > .inputBox::placeholder) {
              color: ${FONTGREY_COLOR};
              font-size: 15px;
            }
            :global(.subscribeForm > .form-group > .inputBox:focus) {
              color: ${FONTGREY_COLOR};
              background-color: #fff;
              border-color: ${THEME_COLOR};
              outline: 0;
              box-shadow: 0 0 0 0.2rem ${THEME_COLOR_Opacity};
            }
            .subscribeForm :global(.SubscribeBtn) {
              font-size: 15px;
              height: 39px;
              padding: 7px 35px;
              text-transform: initial;
              background: ${WHITE_COLOR};
            }
            .subscribeForm :global(.SubscribeBtn:focus),
            .subscribeForm :global(.SubscribeBtn:active) {
              outline: none;
              box-shadow: none;
            }

            @media only screen and (min-width: 960px) and (max-width: 1024px) {
              .FooterHead > div > div {
                padding: 0 20px;
              }
            }

            @media only screen and (min-width: 600px) and (max-width: 1000px) {
              .FooterHead > div > div {
                padding: 0 20px;
              }
            }
          `}
        </style>
      </Wrapper>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    locale: state.locale,
  };
};

export default connect(mapStateToProps)(withStyles(styles)(Footer));
