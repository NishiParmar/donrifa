// Main React Components
import React, { Component } from "react";
import _JSXStyle from "styled-jsx/style";

// wrapping component
import Wrapper from "../../hoc/wrapper";

// asstes and colors
import {
  BG_LightGREY_COLOR_1,
  WHITE_COLOR,
  BLACK_COLOR,
  GREY_VARIANT_1,
  GREY_VARIANT_4,
} from "../../lib/config";

// disqus comment component
import { DiscussionEmbed } from "disqus-react";
class index extends Component {
  state = {
    disqusConfig: "",
    BlogLoading: true
  };

  componentDidMount() {
    const { id, title } = this.props.BlogData && this.props.BlogData[0];
    const disqusConfig = {
      url: `https://website.emporium.ae/blog-details/${title.replace(
        / /g,
        "-"
      )}?bid=${id}`,
      identifier: id,
      title: title,
    };

    this.setState({
      disqusConfig: disqusConfig,
      BlogLoading: false
    });
  }

  render() {
    const disqusShortname = "emporium"; // found in your Disqus.com dashboard

    const { BlogData, loading, isMobileView } = this.props;
    const { disqusConfig, BlogLoading } = this.state;

    return (
      <Wrapper>
        {isMobileView ? (
          <Wrapper>
            {/* Blog Module */}
            <iframe
              src={BlogData && BlogData[0] ? BlogData[0].url : ""}
              className="mobileIframe"
            >
              Loading...
            </iframe>
          </Wrapper>
        ) : (
          !BlogLoading &&
          <Wrapper>
            {/* Blog Module */}
            <iframe
              src={BlogData && BlogData[0] ? BlogData[0].url : ""}
              className="Iframe"
            >
              Loading...
            </iframe>

            {/* Comment Module */}
            <div className="m-0 row justify-content-center">
              <div className="col-8">
                <DiscussionEmbed
                  shortname={disqusShortname}
                  config={disqusConfig}
                />
              </div>
            </div>
          </Wrapper>
        )}

        <style jsx>
          {`

            :global(::-webkit-scrollbar) {
              width: 5px;
            }

            .Iframe {
              width: 100%;
              height: 100vh;
              border: none;
              padding-top: 135px;
            }
            :global(.mobileIframe){
              width: 100%;
              border: none;
              height: calc(100vh - 65px);
            }
            :global(::-webkit-scrollbar){
              width: 3px;
            }
            ::-webkit-scrollbar {
              width: 3px;
            }
            .LoaderSec {
              diplay: flex;
              align-items: center;
              height: 100vh;
            }
            .BG_Clr {
              background: ${BG_LightGREY_COLOR_1};
            }
            .Layout {
              padding: 56px 0px;
            }
            .BlogSec {
              background: ${WHITE_COLOR};
            }
            .subHeader {
              font-size: 13px;
              text-transform: uppercase;
              opacity: 0.8;
              margin: 0 0 18px 0;
            }
            .HeadingSec {
              padding: 49px 35px;
            }
            .Title {
              font-size: 3.5rem;
              margin: 0 0 12px 0;
            }
            .blogInfo {
              margin: 0;
              padding: 10px 0 0 0;
              font-size: 12px;
              opacity: 0.8;
              color: ${GREY_VARIANT_1};
              font-family: "Avenir-Light" !important;
            }
            .blogInfo span {
              color: ${BLACK_COLOR};
            }
            .blogImg {
              width: 100%;
              height: 600px;
              object-fit: cover;
              margin-bottom: 20px;
            }
            .desc1 {
              font-size: 1.1rem;
              line-height: 1.7rem;
              position: relative;
              padding: 15px 0;
            }
            .desc1::before {
              content: "";
              width: 100%;
              height: 100%;
              position: absolute;
              left: 0;
              top: 0;
              background-image: linear-gradient(
                180deg,
                rgba(255, 255, 255, 0) 0,
                rgba(255, 255, 255, 0.4) 30%,
                #fff 100%
              );
            }
            .desc2_Sec {
              padding: 15px;
              border: 1px solid ${GREY_VARIANT_4};
            }
            .desc2_Sec > p {
              font-size: 1.3rem;
            }
          `}
        </style>
      </Wrapper>
    );
  }
}

export default index;
