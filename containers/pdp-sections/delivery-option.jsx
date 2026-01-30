import React from "react";
import _JSXStyle from "styled-jsx/style";
import { CROSS, THEME_COLOR, WHITE_COLOR } from "../../lib/config";
import ManageAddress from "./choose-address";
import CloseIcon from "@material-ui/icons/Close";
import { isUserLoggedIn } from "../../lib/user-actions/isUserLoggedIn";
import Authmodals from "../authmodals";
import { NumberValidator } from "../../lib/validation/validation";
class DeliveryOption extends React.Component {
  state = {
    Addressmodel: false,
  };

  handleAddressModule = () => {
    if (isUserLoggedIn()) {
      this.setState({ Addressmodel: true });
    } else {
      this.handleAuthOpen();
    }
  };

  handleAuthOpen = () => {
    this.AuthRef.openAuthmodal();
  };

  handleSelectedAddress = (data) => {
    this.setState({
      addressid: data._id,
      selectedAddress: data,
    });
  };

  handleChnage = (e) => {
    this.setState({ pinValue: e.target.value });
  };

  render() {
    return (
      <>
        {this.state.Addressmodel ? (
          <div className="main_container">
            <div className="cross_icon">
              <CloseIcon
                style={{ color: WHITE_COLOR, fontSize: "30px" }}
                onClick={this.props.onClose}
              />
              {/* <img src={CROSS} width="15px" onClick={this.props.onClose} style={{ cursor: "pointer" }} /> */}
            </div>
            <div className="content_module">
              <h5>Choose Your Location</h5>
              <p className="m-0 ptag">
                Select a delivery location to check delivery time & Pay on
                delivery Availability
              </p>
            </div>
            <ManageAddress
              handleSelectedAddress={this.handleSelectedAddress}
              addressid={this.state.addressid}
            />
            <div className="final_button mt-4">
              <button
                className={
                  this.state.selectedAddress
                    ? "final_button_style"
                    : "disable_button"
                }
                onClick={() =>
                  this.props.handlePinModule(this.state.selectedAddress)
                }
              >
                APPLY
              </button>
            </div>
          </div>
        ) : (
          <div className="main_container">
            <div className="cross_icon">
              {/* <img src={CROSS} width="15px" onClick={this.props.onClose} style={{ cursor: "pointer" }} /> */}
              <CloseIcon
                style={{ color: WHITE_COLOR, fontSize: "30px" }}
                onClick={this.props.onClose}
              />
            </div>
            <div className="content_module">
              <h5>Choose Your Location</h5>
              <p className="m-0 ptag">
                Select a delivery location to check delivery time & Pay on
                delivery Availability
              </p>
            </div>
            <div className="button_container pt-4">
           
              <button className="button_css" onClick={this.handleAddressModule}>
                 {isUserLoggedIn() ? "YOUR SAVED ADDRESSES" : "SIGN IN TO SEE YOUR ADDRESSES"}
              </button>
            </div>
            <div className="py-3 text-center">
              <h6 className="m-0 orWrapper" style={{ fontSize: "12px" }}>
                OR
              </h6>
            </div>
            <div className="input_filled">
              <input
                className="input_style"
                placeholder="Enter a PIN code"
                onChange={this.handleChnage}
                onKeyPress={NumberValidator}
              />
            </div>
            <div className="final_button mt-4">
              <button
                className={
                  this.state.pinValue?.length > 4
                    ? "final_button_style"
                    : "disable_button"
                }
                onClick={() =>
                  this.props.handlePinCodeModule(this.state.pinValue)
                }
              >
                APPLY
              </button>
            </div>
          </div>
        )}

        {/* Auth Model */}
        <Authmodals onRef={(ref) => (this.AuthRef = ref)} />

        <style jsx>
          {`
            .final_button_style {
              border: none;
              width: 150px;
              height: 40px;
              color: white;
              border-radius: 24px;
              background: ${THEME_COLOR};
            }
            .disable_button {
              border: none;
              width: 150px;
              height: 40px;
              color: white;
              border-radius: 24px;
              background: ${"#999"};
            }
            .main_container {
              width: 600px;
              padding: 35px;
            }
            .ptag {
              color: #707070;
            }
            .button_css {
              background: 0% 0% no-repeat padding-box padding-box
                rgb(255, 255, 255);
              border: 1px solid ${THEME_COLOR};
              border-radius: 35px;
              opacity: 1;
              font-size: 13px;
              height: 40px;
              -webkit-box-pack: center;
              justify-content: center;
              -webkit-box-align: center;
              align-items: center;
              display: flex;
              //font-weight: 600;
              text-transform: uppercase;
              color: ${THEME_COLOR};
              width: 100%;
            }
            .orWrapper {
              display: flex;
              align-items: center;
            }
            .orWrapper:before {
              content: "";
              height: 1px;
              background-color: #999;
              width: 46%;
              margin-right: 10px;
            }
            .orWrapper:after {
              content: "";
              background-color: #999;
              height: 1px;
              width: 46%;
              margin-left: 10px;
            }

            .input_style {
              width: 100%;
              height: 40px;
              border-radius: 24px;
              border: 1px solid #999;
              padding-left: 20px;
            }
            .cross_icon {
              position: absolute;
              right: -33px;
              top: 0px;
              cursor: pointer;
            }
            :global(.MuiDialog-paper) {
              overflow-y: inherit !important;
            }
          `}
        </style>
      </>
    );
  }
}
export default DeliveryOption;
