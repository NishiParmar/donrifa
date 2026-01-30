import React from "react";
import {FONT_FAMILY} from "../../lib/config"
import _JSXStyle from "styled-jsx/style";
import { newBannerScooterIcon } from "../../lib/config";

class Banner extends React.Component {
    state = {};

    render() {
        return (
            <>
                <div className="row align-items-center servicesListBanner">
                    <div className="container">
                        <img src={newBannerScooterIcon} className="scootyImg" alt="" />
                        <h1 className="fontSize">We make your</h1>
                        <h2 className="mb-4 life-easier">life easier</h2>
                        <div className="row">
                            <div className="col-lg-6">
                                <div className="form-group align-items-center mb-lg-4 mb-3">
                                    <input type="service location" className="form-control searchBox shadow-sm"
                                        id="service location" placeholder="What are you looking for" 
                                        onChange={this.props.searchServiceData} />
                                    <span className="searchBtnCustomSec">
                                        <button className="btn btn-default searchBtnCustom">Search</button>
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <style jsx>
                    {`
                        .fontSize {
                            font-family: ${FONT_FAMILY};
                            font-size: 50px;
                        }
                        .life-easier {
                            font-family: ${FONT_FAMILY};
                            font-size: 45px;
                        }
                        .servicesListBanner {
                            background-color: #EFF4FF; 
                            height: 350px;
                            position: relative;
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
                        .scootyImg {
                            width: 300px;
                            position: absolute;
                            z-index: 1;
                            right: 15%;
                            top: 50%;
                            transform: translateY(-50%);
                        }
                        .form-group {
                            position: relative;
                        }
                        .searchBox {
                            width: 100%;
                            height: 52px;
                            border-radius: 2px;
                            padding-bottom: 10px !important;
                            border: none !important;
                        }
                        .searchBtnCustomSec{
                            position: absolute;
                            right: 15px;
                            top: 50%;
                            transform: translateY(-50%);
                            z-index: 1;
                        }
                        button.btn.btn-default {
                            border: 1px solid #9FAAB7;
                        }
                        .btn.focus, .btn:focus {
                            outline: 0;
                            box-shadow: none;
                        }
                        .searchBtnCustom, .searchBtnCustom:hover{
                            background: #ffcd00;
                            color: #541871;
                            font-size: 12px;
                            //font-weight: 600;
                            width: 100px;
                            border: none !important;
                            padding: 10px 0 !important;
                        }
                    `}
                </style>
            </>
        );
    }
}

export default Banner;