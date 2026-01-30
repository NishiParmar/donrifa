import React, { Component } from 'react';
import _JSXStyle from "styled-jsx/style";

import { checkoutPage_flag, THEME_COLOR } from "../../lib/config";

class CheckoutHeader extends Component {
    render() {
        return (
            <>
                <div className="checkout-header-container d-flex justify-content-between font-color">
                    <div className="left-containt d-flex justify-content-center align-items-center" style={{ height: "100%" }}>
                        <div className="round-white-circle"></div>
                        <div className="secure-checkout">Secure Checkout</div>
                    </div>
                    <div className="right-containt d-flex justify-content-center align-items-center">
                        <div className="pr-1">
                            <img src={checkoutPage_flag} style={{ width: "1.3vw" }} alt=""/>
                        </div>
                        <div>ENG-USA</div>
                        <div className="user-profile-icon">img</div>
                    </div>
                </div>
                <style jsx>
                    {`
                        .checkout-header-container {
                            height: 4.5vw;
                            background-color: ${THEME_COLOR};
                            padding: 0vw 5vw;
                        }
                        .font-color {
                            color: white;
                        }
                        .round-white-circle {
                            background-color: white;
                            height: 3vw;
                            width: 3vw;
                            border-radius: 50%;
                        }
                        .secure-checkout {
                            padding-left: 5vw;
                            // font-weight: 500;
                            font-size: 1.2vw;
                        }
                        .right-containt {
                            font-size: 0.7vw;
                        }
                        .user-profile-icon {
                            padding-left: 3vw;
                        }
                        @media only screen and (min-width: 850px) and (max-width: 1200px) {
                            .checkout-header-container {
                                height: 5.2vw;
                                background-color: ${THEME_COLOR};
                                padding: 0vw 5vw;
                            }
                            .round-white-circle {
                                background-color: white;
                                height: 3vw;
                                width: 3vw;
                                border-radius: 50%;
                            }
                            .right-containt {
                                font-size: 0.8vw;
                            }
                        }
                    `}
                </style>
            </>
        );
    }
}

export default CheckoutHeader;