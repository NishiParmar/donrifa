import React, { Component } from "react";
import Wrapper from "../../hoc/wrapper";
import CustomList from "../../components/nested-list/custom-list";
import { BLACK_COLOR, FONT_FAMILY_IM } from "../../lib/config";
import { parseStringToHtml } from "../../lib/parsers/html-parser";
import _JSXStyle from "styled-jsx/style";
import MobileHeader from "../../components/mobile-header/header";
import { GoBackURL } from "../../lib/redirection/redirection";
import CustomHead from "../../components/html/head";

class FrequentlyAskedQuestions extends Component {
  state = {
    open: [],
  };

  // FUnction for Toggle
  handleLinkToggle = (data) => {
    let tempState = [...this.state.open];
    let existsIndex = tempState.findIndex((item) => item == data.name);

    existsIndex < 0
      ? tempState.push(data.name)
      : tempState.splice(existsIndex, 1);

    this.setState({
      open: tempState,
    });
  };

  render() {
    const { FaqData, FaqBanner, isMobileView } = this.props;
    const { open } = this.state;
    return (
      <Wrapper>
       
        {isMobileView ? (
          <>
            <MobileHeader
              Headername="Faqs"
              icon="fa fa-arrow-left"
              onClose={() => GoBackURL()}
            />
            <div className="px-4">
              <div className="col-12 px-0">
                <img
                  src={
                    FaqBanner?.bannerWebUrl
                  }
                  width="100%"
                  height="100%"
                  alt=""
                />
              </div>
              <div className="mobileFaqs">
                {FaqData && FaqData.length > 0
                  ? FaqData.map((data, index) => (
                    <div className="row m-0 pt-2" key={index}>
                      {/* <h6 id="Heading">{data.name}</h6> */}
                      <CustomList
                        name={data.name}
                        open={open && open.includes(data.name)}
                        onClick={this.handleLinkToggle.bind(this, data)}
                      >
                        <div id="Faq_Desc">
                          {parseStringToHtml(data.desc)}
                        </div>

                        {/* {data.subcat && data.subcat.length > 0
                          ? data.subcat.map((faqs) => (
                            // <CustomList
                            //   name={faqs.name}
                            //   open={open && open.includes(faqs.name)}
                            //   onClick={this.handleLinkToggle.bind(this, faqs)}
                            // >
                              <div id="Faq_Desc">
                                {parseStringToHtml(faqs.desc)}
                              </div>
                            // </CustomList>
                          ))
                          : ""} */}
                      </CustomList>
                    </div>
                  ))
                  : ""}
              </div>
            </div>
          </>
        ) : (
          <Wrapper>
            <div className="col-12 px-0">
              <img
                src={
                  FaqBanner?.bannerWebUrl
                }
                width="100%"
                height="250px"
                alt=""
              />
            </div>
            <div className="col-12">
              {FaqData && FaqData.length > 0
                ? FaqData.map((data, index) => (
                  <div className="row py-2" key={index}>
                    {/* <h6 id="Heading">{data.name}</h6> */}
                    <CustomList
                      name={data.name}
                      open={open && open.includes(data.name)}
                      onClick={this.handleLinkToggle.bind(this, data)}
                    >
                      <div id="Faq_Desc">
                        {parseStringToHtml(data.desc)}
                      </div>

                      {/* {data.subcat && data.subcat.length > 0
                        ? data.subcat.map((faqs) => (
                          // <CustomList
                          //   name={faqs.name}
                          //   open={open && open.includes(faqs.name)}
                          //   onClick={this.handleLinkToggle.bind(this, faqs)}
                          // >
                            <div id="Faq_Desc">
                              {parseStringToHtml(faqs.desc)}
                            </div>
                          // </CustomList>
                        ))
                        : ""} */}
                    </CustomList>
                  </div>
                ))
                : ""}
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
              color: rgb(0, 0, 0);
              margin: 0px;
              padding: 14px 0px;
            }

            :global(.CustomList-list-4) {
              padding: 5px 10px !important;
            }

            :global(.CustomList-primary-3) {
              font-size: 14px !important;
            }

            :global(.mobileFaqs .MuiButtonBase-root){
              background-color: #fff !important;
              font-family:${FONT_FAMILY_IM};
            }

            :global(#Faq_Desc p) {
              width: -webkit-fill-available;
              font-family:${FONT_FAMILY_IM};
              margin: 0;
              font-size: 13px !important;
              padding: 5px;
            }

            :global(#Faq_Desc *) {
              width: -webkit-fill-available;
              font-family:${FONT_FAMILY_IM};
              margin: 0;
              font-size: 13px !important;
              color: #000;
            }

            :global(#Faq_Desc > p) {
              padding: 5px;
            }
          `}
        </style>
      </Wrapper>
    );
  }
}

export default FrequentlyAskedQuestions;
