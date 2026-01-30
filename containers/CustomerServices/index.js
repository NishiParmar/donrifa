import React, { Component } from "react";
import { connect } from "react-redux";
import Router from "next/router";
import _JSXStyle from "styled-jsx/style";

// Wrapper component
import Wrapper from "../../hoc/wrapper";

// Color and Assets
import { BLACK_COLOR, MOBILE_SIZE, THEME_COLOR } from "../../lib/config";

// Imported Components
import { getUrlSlugs } from "../../lib/url/getSlugs";

import FrequentlyAskedQuestions from "./Faq";
import PrivacyPolicy from "./PrivacyPolicy";
import PaymentSiteSecurity from "./Payment-siteSecurity";
import ReturnRefunds from "./Return-Refunds";
import Orders from "./Orders";
import GeneralTerms from "./GeneralTerms";

class customerServiceIndex extends Component {
  constructor(props) {
    super(props);
    this.state = {
      activeLink: " ",
    };
  }

  // On Component load this called
  componentDidMount = () => {
    let slugData = getUrlSlugs();

    let activeLink = slugData[3].replace(/-/g, " ");
    let tabheading = slugData[3].replace(/-/g, " ").replace(/ and /g, " & ");
    this.setState({
      activeLink: activeLink,
      tabheading: tabheading,
      openProfile: true,
      slugData: slugData,
    });
  };

  //   // Used to get Current Slug
  handelTabClick = (slug) => {
    let Slug = slug.replace(/ /g, "-");
    Router.push(`/customer-service/static/pages/${Slug}`);
  };

  render() {
    const { tabheading } = this.state;
    const { FaqData, TermsData, OrderData, PaymentData, ReturnsData,FaqBanner, windowSize, isMobileView } =
      this.props;

    let pageContent = <PaymentSiteSecurity PaymentData={PaymentData} />;

    switch (this.state.activeLink) {
      case "payment and site security":
        pageContent = <PaymentSiteSecurity PaymentData={PaymentData}  isMobileView={isMobileView} />;
        break;

      case "returns and refund":
        pageContent = <ReturnRefunds ReturnsData={ReturnsData}  isMobileView={isMobileView} />;
        break;

      case "orders":
        pageContent = <Orders OrderData={OrderData}  isMobileView={isMobileView} />;
        break;

      case "FAQ":
        pageContent = <FrequentlyAskedQuestions FaqData={FaqData}  FaqBanner={FaqBanner} isMobileView={isMobileView}/>;
        break;

      case "Privacy Policy":
        pageContent = <PrivacyPolicy TermsData={TermsData} isMobileView={isMobileView} />;
        break;

      case "Terms Conditions":
        pageContent = <GeneralTerms TermsData={TermsData} isMobileView={isMobileView} />;
        break;

      default:
        pageContent = "";
    }

    return (
      <Wrapper>
        {windowSize > MOBILE_SIZE ? (
          <div className="m-0 row justify-content-center">
            <div className="col-12 col-sm-12 col-md-12 col-lg-12 col-xl-11">

              <div className="row px-5">
                <div className="col-3 col-sm-3 col-md-3 col-lg-3 col-xl-3  p-0">
                  <h6 id="tabHeading">Customer Service</h6>
                  <div className="tabCol">
                    <ul className="list-unstyled custServicesTabs customSticky">
                      <li onClick={this.handelTabClick.bind(this, "orders")}>
                        <p
                          className={
                            "orders" === this.state.activeLink ? "activeLink" : ""
                          }
                        >
                          Orders & Shipping
                        </p>
                      </li>
                      <li
                        onClick={this.handelTabClick.bind(
                          this,
                          "payment and site security"
                        )}
                      >
                        <p
                          className={
                            "payment and site security" === this.state.activeLink
                              ? "activeLink"
                              : ""
                          }
                        >
                          Payment & Pricing
                        </p>
                      </li>
                      <li
                        onClick={this.handelTabClick.bind(
                          this,
                          "returns and refund"
                        )}
                      >
                        <p
                          className={
                            "returns and refund" === this.state.activeLink
                              ? "activeLink"
                              : ""
                          }
                        >
                          Returns & Refunds
                        </p>
                      </li>
                      <li onClick={this.handelTabClick.bind(this, "FAQ")}>
                        <p
                          className={
                            "FAQ" === this.state.activeLink ? "activeLink" : ""
                          }
                        >
                          Frequently Asked Questions
                        </p>
                      </li>
                      <li
                        onClick={this.handelTabClick.bind(this, "Privacy Policy")}
                      >
                        <p
                          className={
                            "Privacy Policy" === this.state.activeLink
                              ? "activeLink"
                              : ""
                          }
                        >
                          Privacy Policy
                        </p>
                      </li>

                      <li
                        onClick={this.handelTabClick.bind(this, "Terms Conditions")}
                      >
                        <p
                          className={
                            "Terms Conditions" === this.state.activeLink
                              ? "activeLink"
                              : ""
                          }
                        >
                          Terms & Conditions
                        </p>
                      </li>
                    </ul>
                  </div>

                </div>
                <div className="col-9 col-sm-9 col-md-9 col-lg-9 col-xl-9">
                  <div className="px-4">
                    {/* <h6 id="tabcontentHeader" className="m-0">
                      {tabheading}
                    </h6> */}
                  </div>
                  <div className="px-4">{pageContent}</div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="m-0 row justify-content-center">
            <div className="col-12 col-sm-12 col-md-12 col-lg-12 col-xl-11 p-0">
              <div className="m-0">
                  {/* <div className="px-4"> */}
                    <h1 id="tabcontentHeader" className="m-0">
                      {this.props.handleChangeTitle}
                    </h1>
                  {/* </div> */}
                  <div className="px-0">{pageContent}</div>
              </div>
            </div>
          </div>
        )}

        <style jsx>
          {`
            #tabHeading {
              text-transform: uppercase;
              font-size: 17px;
              padding: 15px 0px;
              margin: 0px;
              //font-weight: 600;
            }
           p{
             margin:0px;
           }

            .list-unstyled {
                padding-top: 15px;
            }

          

            #tabcontentHeader {
              color: ${THEME_COLOR};
              text-transform: capitalize;
              font-size: 15px;
              //font-weight: 600;
              opacity: 0.8;
              letter-spacing: 0.5px;
              display:none;
            }

            .tabCol {
              background: #FAFAFA};
            }

            .customSticky{
              position: sticky;
              top: 100px;
              z-index: 10;
            }
           

            .custServicesTabs li {
              font-size: 13px;
             
              color: ${BLACK_COLOR};
              //font-weight: 600;
              opacity: 0.8;
            }

            .custServicesTabs li p {
                font-size: 13px;
                cursor: pointer;
                padding: 15px 25px;
              
            }

            .activeLink {
              color: ${THEME_COLOR};
              
              padding: 1px 0;
              //font-weight: 600;
              background: #F7E6DE;
            }

            .activeLinkList {
              border-bottom: 1px solid ${THEME_COLOR};
              width: 60% !important;
            }

            .activeLinkList p {
              color: ${THEME_COLOR};
              padding: 3px 0;
            }
          `}
        </style>
      </Wrapper>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    selectedLang: state.selectedLang,
    locale: state.locale,
  };
};

export default connect(mapStateToProps)(customerServiceIndex);
