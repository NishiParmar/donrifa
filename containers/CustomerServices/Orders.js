import React, { Component } from "react";
import Wrapper from "../../hoc/wrapper";
import { BLACK_COLOR, FONT_FAMILY_IM, LIGHTGREY_COLOR } from "../../lib/config";
import { parseStringToHtml } from "../../lib/parsers/html-parser";
import _JSXStyle from "styled-jsx/style";
import MobileHeader from "../../components/mobile-header/header";
import { GoBackURL } from "../../lib/redirection/redirection";

class Orders extends Component {
  render() {
    const { OrderData,  isMobileView } = this.props;

    return (
      <Wrapper>
        {isMobileView ? (
          <Wrapper>
            <MobileHeader
                Headername="Orders & Shipping"
                icon="fa fa-arrow-left"
                onClose={() => GoBackURL()}
            />
            <div className="px-3">
              <div className="col-12 px-0">
                <img
                  src={
                    OrderData &&
                    OrderData.ordersBannerImages &&
                    OrderData.ordersBannerImages.webUrl
                  }
                  width="100%"
                  height="100%"
                  alt=""
                />
              </div>
      
              <div className="col-12">
                <div className="row py-2">
                  <div className="tabContent py-3">
                    {OrderData ? parseStringToHtml(OrderData.ordersObj) : ""}
                  </div>
                </div>
              </div>
            </div>

          </Wrapper>
        ) : (
          <Wrapper>
            <div className="col-12 px-0">
              <img
                src={
                  OrderData &&
                  OrderData.ordersBannerImages &&
                  OrderData.ordersBannerImages.webUrl
                }
                width="100%"
                height="250px"
                alt=""
              />
            </div>
    
            <div className="col-11 m-0 col-sm-11 col-md-11 col-lg-11">
              <div className="row py-2">
                <div className="tabContent py-3">
                  {OrderData ? parseStringToHtml(OrderData.ordersObj) : ""}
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
              font-family:${FONT_FAMILY_IM};
              opacity: 0.8;
              color: ${BLACK_COLOR};
              margin: 0;
            }
            :global(.tabContent p) {
              font-size: 12px !important;
              font-family:${FONT_FAMILY_IM};
            }
          `}
        </style>
      </Wrapper>
    );
  }
}

export default Orders;
