import React, { Component } from 'react';
import _JSXStyle from "styled-jsx/style";

import {
    checkoutPage_credit_card,
    checkoutPage_home,
    checkoutPage_star,
    checkoutPage_shopping_bag,
    checkoutPage_wallet,
} from "../../lib/config";

class CheckoutSideNav extends Component {
    state = {
        navbarDetail: [
            { name: "Profile", logo: "logo" },
            { name: "Orders", logo: checkoutPage_shopping_bag },
            { name: "Manage Address", logo: checkoutPage_home },
            { name: "Wallet", logo: checkoutPage_wallet },
            { name: "Credit/Debit", logo: checkoutPage_credit_card },
            { name: "Wish List", logo: checkoutPage_star },
        ],
        otherOptions: [
            { name: "Help Center" },
            { name: "LogOut" }
        ],
    };
    render() {
        const { navbarDetail, otherOptions } = this.state;

        return (
            <>
                <div className="checkout-nav-container" style={{ position: "fixed" }}>
                    {
                        navbarDetail.map((item, index) => (
                            <div className="navbar-options d-flex pl-3 align-items-center">
                                <div>
                                    <img src={item.logo} style={{ width: "1.2vw" }} alt=""/>
                                </div>
                                <div className="pl-3">
                                    {item.name}
                                </div>
                            </div>
                        ))
                    }
                    <div className="checkout-other-options pl-3">
                        <span className="fw-5">Others</span>
                        {
                            otherOptions.map((item, index) => (
                                <div className="other-option-hover d-flex align-items-center py-2">
                                    <div className="checked-bulb"></div>
                                    <div className="checkout-option pl-4">{item.name}</div>
                                </div>
                            ))
                        }
                    </div>
                </div>
                <style jsx>
                    {`
                        .fw-5 {
                            // font-weight: 500;
                        }
                        .checkout-option {
                            font-size: 0.7vw;
                        }
                        .checkout-nav-container {
                            width: 12vw;
                            // border: 1px solid black;
                            padding-top: 2.5vw;
                        }
                        .navbar-options {
                            height: 2vw;
                            font-size: 0.9vw;
                            margin: 1vw 0vw;
                        }
                        .navbar-options:hover {
                            // font-weight: 500;
                            background-color: whitesmoke;
                            color: #F7776A;
                        }
                        .checkout-other-options {
                            font-size: 0.9vw;
                        }
                        .checked-bulb {
                            border: 2px solid #b5b5b5;
                            width: 8px;
                            height: 8px;
                            border-radius: 50%;
                        }
                        .other-option-hover:hover > .checked-bulb {
                            background-color: #F7776A;
                        }
                        @media only screen and (min-width: 850px) and (max-width: 1200px) {
                            .checkout-nav-container {
                                width: 16vw;
                            }
                            .navbar-options {
                                height: 3vw;
                                font-size: 1.1vw;
                                margin: 1vw 0vw;
                            }
                            .checkout-option {
                                font-size: 0.9vw;
                            }
                            .checkout-other-options {
                                font-size: 1.1vw;
                            }
                        }
                    `}
                </style>
            </>
        );
    }
}

export default CheckoutSideNav;