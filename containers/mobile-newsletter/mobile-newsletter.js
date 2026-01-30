import React, { Component } from "react";
import _JSXStyle from "styled-jsx/style";

// assets and colors
import {
  THEME_COLOR,
  Ecom_Newsletter,
  EMAIL,
  RED_COLOR,
  WHITE_CROSS,
  FONT_FAMILY,
} from "../../lib/config";

// Imported Components
import Wrapper from "../../hoc/wrapper";
import BottomDrawer from "../../components/Drawer/bottom-drawer";
import { NewsLetter } from "../../services/newsletter";
import { emailValidatorNew } from "../../lib/validation/validation";

import Model from "../../components/model/model";
import { SHOW_SNACKBAR } from "../../redux/actions/actionTypes";
import { connect } from "react-redux";

class MobileNewsletter extends Component {
  state = {
    open: false,
    vakidation: true,
    buttonvalidation: false
  };
  // Open Model
  handleOpenModel = () => {
    this.setState({
      open: true,
    });
  };

  // Close Model
  handleCloseModel = () => {
    this.setState({
      open: false,
    });
  };

  handleChange = (name) => (event) => {
    let inputControl = event.target;
    let validate = inputControl.value.length > 0 ? emailValidatorNew(inputControl) : true;
    this.setState(
      { vakidation: validate, buttonvalidation: validate, emailValue: inputControl.value },
      () => {
        this.setState({
          loginPayload: inputControl.value,
        });
      }
    );
  };
  handleOpenSubscribe = () => {
    this.setState({ email: true });
  };
  handleCloseSubscribe = () => {
    this.setState({ email: false });
  };
  handleNewsletterData = () => {
    event.stopPropagation();
    event.preventDefault();

    let NewsPayload = {
      emailAddress: this.state.loginPayload,
    };

    // if (!this.state.emailValue || this.state[EMAIL] != 1) return;

    NewsLetter(NewsPayload)
      .then((data) => {
        this.setState({ loginPayload: {} });
        this.handleOpenSubscribe();
        this.handleCloseModel();
      })
      .catch((err) => {
        this.throwError(err.response);
      });
  };
  // Error Toster
  throwError = (errData) => {
    switch (errData ? errData.status : "DEFAULT") {
      case 404:
        this.props.dispatch({
          type:SHOW_SNACKBAR,
          data:{
            message: "Sorry! We don't serve at your location currently.",
            variant: "error",
            timeout: 3000,
            horizontal: "left",
            vertical: "bottom",
            open:true,
          }
        });
        break;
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
      case 412:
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
      case 500:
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
    }
  };
  render() {
    const { open } = this.state;
    return (
      <Wrapper>
        <div className="newsletter_container text-center">
          <button
            className="banner_details_button w-100"
            onClick={this.handleOpenModel}
          >
            SUBSCRIBE TO NEWSLETTER
          </button>
        </div>

        {/* Bottom Drawer */}
        <BottomDrawer open={open} onClose={this.handleCloseModel}>
          <div className="newsletter_bottom_container">
            <div className="row m-0 d-flex justify-content-end">
              <div className="col-3 text-right">
                <img
                  src={WHITE_CROSS}
                  className="close_icon"
                  onClick={this.handleCloseModel}
                  alt=""
                />
              </div>
            </div>
            <div className="row d-flex m-0 justify-content-center">
              <div className="newsletter_image">
                <img src={Ecom_Newsletter} width={"100%"} alt=""/>
              </div>
            </div>

            <div className="row d-flex m-0 justify-content-center">
              <div className="newsletter_text">
                <h4>Don't miss new updates from us</h4>
              </div>
            </div>

            <div className="inputContainer mt-1">
              <input
                type="text"
                placeholder="Enter Email"
                autoFocus
                className="form-control"
                onChange={this.handleChange("email")}
              />
            </div>
            {!this.state.vakidation ? (
              <p className="errMessage">Enter Valid Email</p>
            ) : (
              ""
            )}
            {this.state.errMsg ? (
              <p className="errMessage">{this.state.errMsg}</p>
            ) : (
              ""
            )}
            <button
              className="subscribe_button"
              onClick={this.handleNewsletterData}
              disabled={!this.state.buttonvalidation}
            >
              SUBSCRIBE
            </button>
          </div>
        </BottomDrawer>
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
            .newsletter_container {
              margin-top: -15px !important;
              padding: 19px 15px 15px 15px;
            }
            .inputContainer {
              padding: 15px;
            }
            .inputContainer input::placeholder {
              font-size: 13px;
            }

            .inputContainer input {
              font-size: 13px !important;
              height: 40px;
            }

            .banner_details_button {
              padding: 0 10px;
              margin-top: 0px !important;
              height: 40px;
              background-color: ${THEME_COLOR};
              color: white;
              font-size: 14px;
              text-transform: uppercase;
              // font-weight: 500;
              border: none;
            }
            .errMessage {
              color: ${RED_COLOR};
              margin: 0 0 0 15px;
              font-size: 12px;
            }
            .subscribe_button {
              padding: 0 10px;
              margin: 10px 15px;
              height: 40px;
              background-color: ${THEME_COLOR};
              color: white;
              font-size: 13px;
              text-transform: uppercase;
              font-weight: 400;
              border: none;
              width: 92%;
              border-radius: 24px;
            }
            // :global(.MuiDrawer-paper) {
            //   overflow: visible !important;

            //  }
            .email_close {
              border: 1px solid ${THEME_COLOR};
              background: #fff;
              padding: 6px;
              width: 35%;
              color: ${THEME_COLOR};
              margin-top: 10px;
              // font-weight: 500;
            }

            .border-theme {
              border: 1px solid ${THEME_COLOR};
            }
            .sucess_text {
              font-size: 17px;
              font-weight: 400;
            }
            .newsletter_image {
              display: flex;
              justify-content: center;
              margin: 0px 0px 8px 0;
              width: 100%;
            }

            .newsletter_text {
              width: 247px;
              text-align: center;
              padding: 5px 0px;
            }

            .newsletter_text h4 {
              font-size: 18px !important;
              font-family: ${FONT_FAMILY};
              line-height: 24px !important;
              letter-spacing: 0.9px !important;
            }

            .newsletter_bottom_container {
              padding: 0px;
              width: 100%;
              height: auto;
            }

            .close_icon {
              cursor: pointer;
              position: absolute;
              right: 11px;
              top: 13px;
            }

            // media query for iPad
            @media only screen and (min-width: 768px) and (max-width: 1024px) {
              .newsletter_bottom_container {
                padding: 0px;
                width: 100%;
                height: auto;
              }

              .newsletter_image {
                width: 100%;
              }
            }

            //media query for iPad-pro
            @media only screen and (min-width: 1024px) and (max-width: 1366px) {
              .newsletter_bottom_container {
                padding: 15px;
                width: 100%;
                height: auto;
              }
              .newsletter_image {
                width: 100%;
              }
            }
          `}
        </style>
      </Wrapper>
    );
  }
}

export default connect() (MobileNewsletter);
