// Main react Components
import React, { Component } from "react";

// Wrapper Components
import Wrapper from "../../hoc/wrapper";

// Services Components
import { parseStringToHtml } from "../../lib/parsers/html-parser";
import MobileHeader from "../../components/mobile-header/header";
import _JSXStyle from "styled-jsx/style";
import { GoBackURL } from "../../lib/redirection/redirection";
import { FONT_FAMILY_IM } from "../../lib/config";

class GeneralTerms extends Component {
  render() {
    const { TermsData, isMobileView } = this.props;

    return (
      <Wrapper>
        {isMobileView ? (
          <Wrapper>
            <MobileHeader
                Headername="Terms & Conditions"
                icon="fa fa-arrow-left"
                onClose={() => GoBackURL()}
            />
            <div className="px-4">
              {TermsData &&
                TermsData.termsBannerImages &&
                TermsData.termsBannerImages.webUrl && (
                  <div className="col-12 px-0">
                    <img
                      src={
                        TermsData &&
                        TermsData.termsBannerImages &&
                        TermsData.termsBannerImages.webUrl
                      }
                      width="100%"
                      height="100%"
                      alt=""
                    />
                  </div>
                )}

              <div className="col-12">
                <div className="row py-2">
                  <div className="tabContent py-3">
                    {TermsData ? parseStringToHtml(TermsData.termsObj) : ""}
                  </div>
                </div>
              </div>
            </div>
          </Wrapper>
        ) : (
          <Wrapper>
            {TermsData &&
            TermsData.termsBannerImages &&
            TermsData.termsBannerImages.webUrl && (
              <div className="col-12 px-0">
                <img
                  src={
                    TermsData &&
                    TermsData.termsBannerImages &&
                    TermsData.termsBannerImages.webUrl
                  }
                  width="100%"
                  height="250px"
                  alt=""
                />
              </div>
            )}

          <div className="col-12">
            <div className="row py-2">
              <div className="tabContent py-3">
                {TermsData ? parseStringToHtml(TermsData.termsObj) : ""}
              </div>
            </div>
          </div>
          </Wrapper>    
        )}
        

        <style jsx>
          {`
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

export default GeneralTerms;
