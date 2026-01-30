// Main react Components
import React, { Component } from "react";

// Wrapper Components
import Wrapper from "../../hoc/wrapper";

// Services Components
import { BLACK_COLOR, FONT_FAMILY_IM } from "../../lib/config";
import { parseStringToHtml } from "../../lib/parsers/html-parser";
import MobileHeader from "../../components/mobile-header/header";
import _JSXStyle from "styled-jsx/style";
import { GoBackURL } from "../../lib/redirection/redirection";

class PrivacyPolicy extends Component {
  render() {
    const { TermsData, isMobileView } = this.props;

    
    return (
      <Wrapper>
        {isMobileView ? (
          <Wrapper>
            <MobileHeader
                Headername="Privacy Policy"
                icon="fa fa-arrow-left"
                onClose={() => GoBackURL()}
            />
            <div className="px-4">
              <div className="col-12 px-0">
                <img
                  src={
                    TermsData &&
                    TermsData.privacyBannerImages &&
                    TermsData.privacyBannerImages.webUrl
                  }
                  width="100%"
                  height="100%"
                  alt=""
                />
              </div>
              <div className="col-12">
                <div className="row py-2">
                  <div className="tabContent py-3">
                    {TermsData ? parseStringToHtml(TermsData.privacyObj) : ""}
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
                  TermsData &&
                  TermsData.privacyBannerImages &&
                  TermsData.privacyBannerImages.webUrl
                }
                width="100%"
                height="250px"
                alt=""
              />
            </div>
            <div className="col-12">
              <div className="row py-2">
                <div className="tabContent py-3">
                  {TermsData ? parseStringToHtml(TermsData.privacyObj) : ""}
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
              opacity: 0.8;
              font-family:${FONT_FAMILY_IM};
              color: ${BLACK_COLOR};
              margin: 0;
            }
            :global(.tabContent p) {
              font-family:${FONT_FAMILY_IM};
              font-size: 12px !important;
              margin:0 !important;
            }
          `}
        </style>
      </Wrapper>
    );
  }
}

export default PrivacyPolicy;
