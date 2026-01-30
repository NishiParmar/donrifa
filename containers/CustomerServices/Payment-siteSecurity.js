import React, { Component } from "react";
import Wrapper from "../../hoc/wrapper";
import { BLACK_COLOR, LIGHTGREY_COLOR } from "../../lib/config";
import { parseStringToHtml } from "../../lib/parsers/html-parser";
import _JSXStyle from "styled-jsx/style";
import MobileHeader from "../../components/mobile-header/header";
import { GoBackURL } from "../../lib/redirection/redirection";

class PaymentSiteSecurity extends Component {
  render() {
    const { PaymentData, isMobileView } = this.props;

    return (
      <Wrapper>
        {isMobileView ? (
          <Wrapper>
            <MobileHeader
                Headername="Payment & Pricing"
                icon="fa fa-arrow-left"
                onClose={() => GoBackURL()}
            />
            <div className="col-12 px-4">
              <img
                src={
                  PaymentData &&
                  PaymentData.paymentsBannerImages &&
                  PaymentData.paymentsBannerImages.webUrl
                }
                width="100%"
                height="100%"
                alt=""
              />
            </div>
            <div className="col-12 px-4">
              <div className="row py-2">
                <div className="tabContent py-3">
                  {PaymentData ? parseStringToHtml(PaymentData.paymentsObj) : ""}
                </div>
              </div>
            </div>
          </Wrapper>
        ) : (
          <Wrapper>
            <div className="col-12 px-0">
              <img
                src={
                  PaymentData &&
                  PaymentData.paymentsBannerImages &&
                  PaymentData.paymentsBannerImages.webUrl
                }
                width="100%"
                height="250px"
                alt=""
              />
            </div>
            <div className="col-12">
              <div className="row py-2">
                <div className="tabContent py-3">
                  {PaymentData ? parseStringToHtml(PaymentData.paymentsObj) : ""}
                </div>
              </div>
            </div>
          </Wrapper>
        )}

        <style jsx>
          {`
            #Heading {
              font-size: 14px;
              text-transform: uppercase;
              letter-spacing: 0.5px;
              //font-weight: 600;
              opacity: 0.8;
              color: ${BLACK_COLOR};
              margin: 0;
            }
            :global(.tabContent p) {
              font-size: 12px !important;
            }
          `}
        </style>
      </Wrapper>
    );
  }
}

export default PaymentSiteSecurity;
