import React from "react";
import _JSXStyle from "styled-jsx/style";

// Content Components
import Context from "../../context/context";
import Wrapper from "../../hoc/wrapper";

// Redux Components
import { connect } from "react-redux";
import CustomLink from "../link/link";
import CustomizedBadges from "../badge/badge";
import { CART_URL } from "../../fixtures/path/path";
import { CART_MOBILE, RIGHTARROW, HOMEICON, MOBILE_LEFTARROW_LIGHT, BebasNeue_REGULAR, FONT_FAMILY3_BOLD } from "../../lib/config";
import { getCookie } from "../../lib/session";
import { GoBackURL } from "../../lib/redirection/redirection";
import { Router } from "next/router";

class MobileHeader extends React.Component {
  handleRoute = () => {
    !getCookie("catId") ? Router.push("/") : GoBackURL();
  };
  render() {
    let { cartProducts, Cart, isBorderNone } = this.props;
    return (
      <>
            <Wrapper>
              <div
                className={`py-3 px-0 col-12 ${
                  isBorderNone ? "" : "border-bottom"
                }`}
                style={{
                  position: "sticky",
                  top: 0,
                  background: "#fff",
                  zIndex: 999,
                }}
              >
                <div className="m-0 align-items-center row">
                  <div
                    className="backoption col-auto"
                  >
                    <img 
                      className="ml-1" 
                      onClick={this.props.onClose} 
                      src={MOBILE_LEFTARROW_LIGHT} 
                      width="15px" 
                      alt="go-back-icon" 
                    />
                    {/* <a className='mar-left-5' onClick={() => this.handleRoute('home')}>
                        <img
                          src={HOMEICON}
                          width={"18px"}
                        // onClick={GoBackURL}
                        />
                      </a> */}
                  </div>
                  <div
                    className={`col text-center p-0 heading text-uppercase ${
                      this.props.isTruncated ? "text-truncate" : ""
                    }`}
                  >
                    {this.props.Headername}
                  </div>
                  <div className="cart col-auto" onClick={this.props.onClose}>
                    {Cart && (
                      <CustomLink href={`/${CART_URL}`}>
                        <a>
                          <CustomizedBadges
                            boxMargin={"0"}
                            classNames="p-0 m-0"
                            buttonStyle={{ padding: "0" }}
                            badgeContent={
                              cartProducts && cartProducts.length > 0
                                ? cartProducts.length
                                : 0
                            }
                          >
                            <img src={CART_MOBILE} alt=""/>
                          </CustomizedBadges>
                        </a>
                      </CustomLink>
                    )}
                  </div>
                </div>
              </div>

              <style jsx>{`
              .mar-left-5 {
                margin-left: 5px;
              }
                .backoption {
                  font-size: 15px;
                }
                .heading {
                  font-size: 18px;
                  margin-left: -12px;
                  font-family: ${FONT_FAMILY3_BOLD};
                }
              `}</style>
            </Wrapper>
      </>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    selectedLang: state.selectedLang,
    locale: state.locale,
    cartProducts: state.cartProducts,
  };
};

export default connect(mapStateToProps)(MobileHeader);
