import React from 'react';

import {
    newBannerAppleIcon,
    newBannerGoogleIcon,
    newFooterFacebookIcon,
    newFooterInstagramIcon,
    newFooterLinkedinIcon,
    newFooterTwitterIcon,
} from "../../lib/config";
import Logos from "../Logos/logos";
import Followus from "../followus/followus";
import UsefulLinks from "../usefullinks/usefullinks";
import _JSXStyle from "styled-jsx/style";
import {FONT_FAMILY} from "../../lib/config"

class Footer extends React.Component {
    render() {
        return (
            <>
                <div className="row py-lg-4 py-3">
                    <div className="container">
                        <div className="row">
                            <div className="col-3">
                                <h6 className="links">Download Pedija App</h6>
                                <div className="row paddingClass">
                                    <Logos />
                                </div>
                            </div>
                            <UsefulLinks />
                            {/* <div className="col-3">
                                <h6 className="links">Quick Links</h6>
                                
                                <ul className="nav flex-column footerULCustom">
                                    <li className="nav-item">
                                        <a className="nav-link" href="#">About us</a>
                                    </li>
                                    <li className="nav-item">
                                        <a className="nav-link" href="#">blog</a>
                                    </li>
                                    <li className="nav-item">
                                        <a className="nav-link" href="#">contact us</a>
                                    </li>
                                </ul>
                            </div> */}
                            {/* <div className="col-3">
                                <h6 className="links">Company</h6>
                                <ul className="nav flex-column footerULCustom">
                                    <li className="nav-item">
                                        <a className="nav-link" href="#">join as a store</a>
                                    </li>
                                    <li className="nav-item">
                                        <a className="nav-link" href="#">privacy policy</a>
                                    </li>
                                    <li className="nav-item">
                                        <a className="nav-link" href="#">terms and conditions</a>
                                    </li>
                                </ul>
                            </div> */}
                            <div className="col-3">
                                <h6 className="links">Follow Us</h6>
                                <Followus />
                            </div>
                        </div>

                    </div>
                </div>
                <div className="row bg-color">
                    <div className="col-12">
                      <p className="mb-0 text-center py-2">© 1999-2020 pedija. All rights reserved.</p>
                    </div>
                </div>
                <style jsx>
                    {`
                        .paddingClass {
                            padding-left: 15px !important;
                        }
                        .bg-color {
                            background-color: #F7FAFF;
                        }
                        .links {
                            font-family: ${FONT_FAMILY};
                            //font-weight: 700;
                            font-size: 13px;
                        }
                        .container {
                            /* max-width: 1080px; */
                            max-width: 1200px;
                            position: relative;
                        }
                        @media (min-width: 992px) and (max-width: 1199.98px) {
                            .container {
                                /* max-width: 860px; */
                                max-width: 100%;
                            }
                        }
                        @media (min-width: 576px) and (max-width: 991.98px) {
                            .container {
                                max-width: 860px;
                            }
                        }
                        .appIconImCustom {
                            width: 100px;
                            height: 30px;
                        }
                        .footerULCustom li a {
                            padding-left: 0px;
                            /* padding-right: 0px; */
                            color: #aaa;
                            padding-top: 0;
                            text-transform: capitalize;
                        }
                    `}
                </style>
            </>
        );
    }
}

export default Footer;