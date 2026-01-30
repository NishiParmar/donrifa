import React from "react";
import _JSXStyle from "styled-jsx/style";
import { connect } from "react-redux";

import { THEME_COLOR } from "../../lib/config";
// Scss
// import "../../public/scss/common.scss";
// import "../../public/scss/signupmodel.scss";

// ReUse Components
import Context from "../../context/context";

// Containers
import Wrapper from "../../hoc/wrapper";

// Material-UI Components
import { withStyles } from "@material-ui/core/styles";

// Card Components
import CreditCardInput from "react-credit-card-input";

const styles = () => ({});

class AddCart extends React.Component {
  render() {
    return (
      <Context.Consumer>
        {context => {
          const { locale } = context;
          return (
            <Wrapper>
              <div className="address_checkout">
                <div className="px-4">
                  {/* Header Module */}
                  <div className="py-3 px-0 col-12">
                    <div className="align-items-center deliver_address">
                      <i
                        className="fas fa-long-arrow-alt-left"
                        onClick={this.props.onClose}
                        style={{ fontSize: "20px", cursor: "pointer" }}
                      />
                      <span className="pl-3">{locale.addnewcard}</span>
                    </div>
                  </div>
                  {/* Body Module */}
                  <div className="py-3 px-0 col-12 cardnumber">
                    <CreditCardInput
                      onError={({ inputName, err }) =>
                       {}
                      }
                      cardCVCInputProps={{
                        onChange: e => {}
                      }}
                      cardExpiryInputProps={{
                        onChange: e =>
                          {}
                      }}
                      cardNumberInputProps={{
                        onChange: e =>
                          {}
                      }}
                    />

                    {/* <div className="User_card">
                      <form>
                        <div className="form-group mx-0 row">
                          <input
                            type="text"
                            className="col-12"
                            placeholder="Enter your 15/16 digit card no."
                          />
                          <div className="card-type-image">
                            <i className="far fa-id-card" />
                          </div>
                        </div>
                        <div className="form-group-card mb-3 row">
                          <div className="col-9 pr-0">
                            <input
                              type="text"
                              className="card_input"
                              placeholder="Valid through (MM/YY)"
                            />
                          </div>
                          <div className="col-3">
                            <input
                              type="text"
                              className="card_input"
                              placeholder="CVV"
                            />
                          </div>
                        </div>
                      </form>
                    </div> */}
                  </div>

                  <div className="p-0 col-12">
                    <div className="row">
                      <div className="col-6">
                        <button className="cart_add">{locale.savebtn}</button>
                      </div>
                      <div className="col-6">
                        <button
                          onClick={this.props.onClose}
                          className="cart_checkoutbtn"
                        >
                          {locale.cancelbtn}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <style jsx>{`
                .address_checkout {
                  width: 490px;
                  height: 100vh;
                }

                .User_card p {
                  font-size: 14px;
                  // font-weight: 500;
                }

                .form-group {
                  position: relative;
                }

                .form-group input {
                  position: unset;
                  opacity: 1;
                  border: 1px solid rgb(206, 212, 218);
                  display: block;
                  width: 60%;
                  font-size: 14px;
                  line-height: 1.5;
                  color: rgb(73, 80, 87);
                  background-color: rgb(255, 255, 255);
                  padding: 5px 15px;
                }

                .form-group .card-type-image {
                  position: absolute;
                  bottom: 5px;
                  right: 10px;
                }

                .form-group-card input {
                  position: unset;
                  opacity: 1;
                  border: 1px solid rgb(206, 212, 218);
                  display: block;
                  width: 100%;
                  font-size: 14px;
                  line-height: 1.5;
                  color: rgb(73, 80, 87);
                  background-color: rgb(255, 255, 255);
                  padding: 5px 15px;
                }

                .cart_add {
                  height: 35px;
                  border: none;
                  padding: 1px 15px;
                  font-size: 12px;
                  color: #fff;
                  background: ${THEME_COLOR};
                  width: 100%;
                }

                .cart_checkoutbtn {
                  height: 35px;
                  border: 1px solid ${THEME_COLOR};
                  padding: 1px 15px;
                  font-size: 12px;
                  color: ${THEME_COLOR};
                  background: rgb(255, 255, 255) none repeat scroll 0% 0%;
                  width: 100%;
                }

                .address_checkout :global(.cardnumber > div > div) {
                  border: 1px solid #5a5a5a !important;
                }

                .address_checkout :global(.cardnumber > div) {
                  width: 100%;
                }
              `}</style>
            </Wrapper>
          );
        }}
      </Context.Consumer>
    );
  }
}

const mapStateToProp = () => {
  return {};
};

export default connect(mapStateToProp)(withStyles(styles)(AddCart));
