import React, { Component } from "react";
import Wrapper from "../../hoc/wrapper";
import { BLACK_COLOR, FONT_FAMILY_IM, LIGHTGREY_COLOR } from "../../lib/config";
import { parseStringToHtml } from "../../lib/parsers/html-parser";
import MobileHeader from "../../components/mobile-header/header";
import _JSXStyle from "styled-jsx/style";
import { GoBackURL } from "../../lib/redirection/redirection";

class ReturnRefunds extends Component {
  render() {
    const { ReturnsData, isMobileView } = this.props;

    return (
      <Wrapper>
        {isMobileView ? (
          <Wrapper>
            <MobileHeader
                Headername="Returns & Refunds"
                icon="fa fa-arrow-left"
                onClose={() => GoBackURL()}
            />
            <div className="col-12 px-3">
              <img
                src={
                  ReturnsData &&
                  ReturnsData.returnsBannerImages &&
                  ReturnsData.returnsBannerImages.webUrl
                }
                width="100%"
                height="100%"
                alt=""
              />
            </div>
            <div className="col-12 px-3 w-100">
              <div className="row py-2 m-0 pl-3 w-100">
                <div className="tabContent mobileContaint py-3 w-100">
                  {ReturnsData ? parseStringToHtml(ReturnsData.returnsObj) : ""}
                </div>
              </div>
            </div>
          </Wrapper>
        ) : (
          <Wrapper>
            <div className="col-12 px-0">
              <img
                src={
                  ReturnsData &&
                  ReturnsData.returnsBannerImages &&
                  ReturnsData.returnsBannerImages.webUrl
                }
                width="100%"
                height="250px"
                alt=""
              />
            </div>
            <div className="col-12">
              <div className="row py-2">
                <div className="tabContent py-3">
                  {ReturnsData ? parseStringToHtml(ReturnsData.returnsObj) : ""}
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
            .mobileContaint :global(ol){
              padding: 0;
            }
            .mobileContaint ol{
              padding: 0;
            }
          `}
        </style>
      </Wrapper>
    );
  }
}

export default ReturnRefunds;
