import React from "react";
import Link from "next/link";
import Router from "next/router";

import _JSXStyle from "styled-jsx/style";
import {
  CAT_FLOW,
  CAT_ID,
  OFFER_BANNER_COLOR,
  STORE_TYPE,
} from "../../lib/config";
import { getCookie, setCookie, setLocalStorage } from "../../lib/session";
import { HOME_URL } from "../../fixtures/path/path";
import { FONT_FAMILY } from "../../lib/config";
import CircularProgress from "@material-ui/core/CircularProgress";
import Wrapper from "../../hoc/wrapper";

class Category extends React.Component {
  state = {
    large: false,
  };

  // Select Category Module
  handleCategory = (data) => {
    this.props.handleloader(true);
    const { categoryName, _id, storeListing, type } = data || {};

    setCookie(STORE_TYPE, data.type);
    setCookie("service", categoryName);
    setCookie(CAT_ID, _id);
    setLocalStorage(CAT_FLOW, JSON.stringify(data));

    switch (storeListing) {
      case 0: // store listing false
        if (type == 10) {
          Router.push("/meat");
        } else {
          Router.push(`${HOME_URL}`);
        }
        break;
      case 1: // store listing true
        if (type == 1) {
          Router.push(`/food/${getCookie("ucity")}/${data.categoryName}`);
        } else {
          Router.push(`/stores/${getCookie("service")}`);
        }
        break;
      default:
        Router.push(`/stores/${getCookie("service")}`);
        break;
    }
  };

  render() {

    return (
      <Wrapper>
        <div className="row pt-md-5 bg-color">
          <div className="container">
            <h3 className="boldness">Categories</h3>
            <div className="row servicesRow justify-content-start">
              {this.props.services && this.props.services.length > 0 ? (
                this.props.services.map((item, index) => (
                  <div className="col-auto category-card">
                    <div
                      className="position-relative"
                      onClick={this.handleCategory.bind(this, item)}
                    >
                      {item.featured && (
                        <div
                          className="trendStatus d-flex justify-content-center align-items-center"
                          style={
                            this.state.largeItem === index
                              ? {
                                  transform: "scale(1.05)",
                                  right: "-2px",
                                  top: "-3px",
                                }
                              : { transform: "scale(1)" }
                          }
                        >
                          Featured
                        </div>
                      )}
                      <img
                        src={item.mobileGIF ? item.mobileGIF : item.logoImage}
                        style={
                          this.state.largeItem === index
                            ? {
                                transform: "scale(1.05)",
                                backgroundColor: `#${item.colorCode}`,
                                padding: "20px",
                              }
                            : {
                                transform: "scale(1)",
                                backgroundColor: `#${item.colorCode}`,
                                padding: "20px",
                              }
                        }
                        className="servicesImg"
                        onMouseEnter={() => this.setState({ largeItem: index })}
                        onMouseLeave={() => this.setState({ largeItem: -1 })}
                        alt="Restaurant"
                      />
                      <p className="img-para img-paraCustom">
                        {item.categoryName}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <h5>No Services Found.</h5>
              )}
            </div>
          </div>
        </div>

        <style jsx>
          {`
            .boldness {
              font-family: ${FONT_FAMILY};
              //font-weight: 700;
              padding-bottom: 20px;
            }
            .bg-color {
              background-color: #f7faff;
            }
            .container {
              max-width: 1200px;
              position: relative;
            }
            .category-card {
              cursor: pointer;
              text-decoration: none !important;
              margin-right: 10px;
              margin-bottom: 25px !important;
            }
            @media (min-width: 992px) and (max-width: 1199.98px) {
              .container {
                max-width: 100%;
              }
            }
            @media (min-width: 576px) and (max-width: 991.98px) {
              .container {
                max-width: 860px;
              }
            }
            .servicesRow .col-md-2.col-lg-auto {
              padding-right: 25px;
              padding-bottom: 20px;
            }
            .servicesRow .bg-white {
              padding: 10px 15px;
              cursor: pointer;
            }
            .trendStatus {
              background: ${OFFER_BANNER_COLOR};
              color: #fff;
              padding: 3px 4px;
              border-radius: 2px;
              font-size: 12px;
              text-transform: uppercase;
              position: absolute;
              right: 0;
              letter-spacing: 0.6px;
              z-index: 1;
              height: 20px;
              width: 80px;
            }
            .servicesImg {
              border-radius: 25px;
              width: 160px;
              height: 160px;
              display: block;
              margin: auto;
              margin-bottom: 10px;
            }
            .img-para {
              margin: 0;
              text-align: center;
              color: #333333;
              opacity: 0.8;
            }
            .img-paraCustom {
              //font-weight: 700;
              opacity: 1 !important;
              text-transform: uppercase !important;
              font-size: 13px !important;
              letter-spacing: 0.6px;
            }
          `}
        </style>
      </Wrapper>
    );
  }
}

export default Category;
