import React from "react";
import Link from "next/link";
import Router from "next/router";
import _JSXStyle from "styled-jsx/style";
import { connect } from "react-redux";
import { attachListener, removeListener } from "../lib/eventManagement";
import { RESIZE } from "../listeners/listener";
import {
  DESK_LOGO,
  WHITE_COLOR,
  THEME_COLOR,
  MOBILE_SIZE,
  PAGE_NOT_FOUND,
  Shoppd_Icon_Home,
  PGAE_NOT_FOUND_MOBILE,
  MOBILE_PAGE_NOT_FOUND,
  EMPORIUM_LOGO_ERR,
  ERROR_CODE_404,
  website_logo,
} from "../lib/config";
import Wrapper from "../hoc/wrapper";
import Image from "../components/image/image";

class errorHandler extends React.Component {
  state = {
    isToggled: true,
    isRendered: false,
    windowSize: 1200,
  };

  handleToggle = () => {
    this.setState({ isToggled: !this.state.isToggled });
    Router.back();
  };

  handleResize = () => {
    this.setState({ windowSize: window.outerWidth });
  };

  componentDidMount = () => {
    this.setState({ isRendered: true });
    attachListener(window, RESIZE, this.handleResize);

    this.setCurrentWindowSize(); // setup current window size on load
  };

  setCurrentWindowSize = () => {
    this.setState({ windowSize: window.outerWidth });
  };

  // remove resources in this life cycle
  componentWillUnmount = () => {
    removeListener(window, RESIZE, this.handleResize);
  };

  render() {
    const { locale, error = {} } = this.props;
    if (this.state.windowSize < MOBILE_SIZE) {
      return (
        <Wrapper>
          <div className="row align-items-center justify-content-center mobileContainer">
            <div className="container text-center">
              <div className="mobile_brandLogo">
                <Image
                  src={website_logo}
                  className={"Mobile-applogo"}
                  priority
                  />
              </div>
              <div className="mobile404logo">
                {/* <Image
                  src={ERROR_CODE_404}
                  className={"Mobile-applogo"}
                /> */}
                404
              </div>
              
              <div>
                <h6>{error.message ? error.message : locale.errPageMsg}</h6>
              </div>
              
              <div className="row my-3">
                <div className="col-12 text-center ">
                  <div className=" btn footer-buttons px-5">
                    <a href="/" className="home">
                      {locale.errPageHome}
                    </a>
                  </div>
                </div>
                {/* <div className="col-12 text-center mb-3">
                  <div className=" btn footer-buttons">
                    <a href="/contact" className="contact">
                      {locale.errPageContact}
                    </a>
                  </div>
                </div> */}
              </div>
            </div>
          </div>

          <style jsx>{`
            .mobile_brandLogo{
              width: 20vh;
              margin: auto;
            }

            .Mobile-applogo{
              height: 100%;
              width: 100%;
            }

            .mobile404logo{
              padding: 30px 0px 15px 0px;
              width: 19vh;
              margin: auto;
              font-size: 3rem;
            }

            .footer-buttons {
              background-color: ${THEME_COLOR};
              color: ${WHITE_COLOR};
              border-radius: 33px;
            }
            a {
              color: inherit;
              text-decoration: none;
            }
            .mobileContainer{
              // background: url(${MOBILE_PAGE_NOT_FOUND}) no-repeat
              fixed center;
              display: flex;
              background-repeat: no-repeat;
              background-attachment: inherit;
              // background-size: cover!important;
              background-size: 100% 100%!important;
              background-position: center;
              align-items: center;
              justify-content: center;
              height: 100vh;
            }
            @media only screen and (max-width: 768px) {
              :global(.Mobile-applogo) {
                height: 100%;
                width: 100%;
              }

              :global(.notFoundCode h1) {
                font-size: 150px !important;
              }

              :global(.footer-buttons) {
                // margin: 45px 10px;
              }

              :global(.errContainer h2) {
                font-size: 18px !important;
                //font-weight: 600 !important;
              }
            }
          `}</style>
        </Wrapper>
      );
    } else {
      return (
        <Wrapper>
          <div className="mainDiv">
            <div className="col-12 text-center errContainer">
              <div>
                <Image
                  src={website_logo}
                  className={"app-logo"}
                  style={{ height: "80px" }}
                  priority
                />
              </div>

              <div className="py-4 font-10r">
                {/* <Image
                  src={ERROR_CODE_404}
                  className={"app-logo"}
                  style={{ height: "100px" }}
                /> */}
                404
              </div>

              <h2>{error.message ? error.message : locale.errPageMsg}</h2>

              <div className="text-center footer-buttons">
                <a href="/" className="home">
                  {locale.errPageHome}
                </a>
              </div>
            </div>
          </div>

          <style jsx>
            {`
              .font-10r{
                font-size: 10rem;
              }
              .mainDiv {
                // background: url(${PAGE_NOT_FOUND}) no-repeat
                  fixed center;
                display: flex;
                height: calc(100vh);
                background-repeat: no-repeat;
                background-attachment: inherit;
                background-size: cover!important;
                /* background-size: 100% 100%!important; */
                background-position: center;
                align-items: center;
                justify-content: center;
                height: 100vh;
              }

              .errContainer .notFoundCode {
                position: relative;
                height: 200px;
              }

              .errContainer h1 {
                position: absolute;
                left: 50%;
                top: 50%;
                -webkit-transform: translate(-50%, -50%);
                -ms-transform: translate(-50%, -50%);
                transform: translate(-50%, -50%);
                font-size: 220px;
                //font-weight: 900;
                margin: 0px;
                color: #fff;
                text-transform: uppercase;
                letter-spacing: 10px;
              }

              .errContainer h2 {
                font-size: 22px;
                color: #484848;
                // margin-top: 20px;
                margin-bottom: 15px;
                text-align: center;
              }

              .errContainer .home,
              .errContainer .contact {
                color: ${WHITE_COLOR};
                background: ${THEME_COLOR};
                display: inline-block;
                //font-weight: 600;
                text-decoration: none;
                border: 2px solid transparent;
                padding: 13px 25px;
                font-size: 18px;
                border-radius: 33px;
                margin: 7px;
                -webkit-transition: 0.2s all;
                transition: 0.2s all;
              }

              // .errContainer .contact{
              //     background: transparent;
              //     color: ${WHITE_COLOR};
              //     border: 2px solid ${WHITE_COLOR};
              // }

              .errContainer .home:hover {
                // background: transparent;
                // color: ${WHITE_COLOR};
                // border: 2px solid ${WHITE_COLOR};
                transform: scale(1.05);
                transition: 0.4s;
              }

              

              .errContainer .contact:hover {
                // background:  ${WHITE_COLOR};
                // color: ${THEME_COLOR};
                transform: scale(1.05);
                transition: 0.4s;
              }

              @media only screen and (max-width: 768px) {
                :global(.app-logo) {
                  height: 70px !important;
                }

                :global(.notFoundCode h1) {
                  font-size: 150px !important;
                }

                :global(.footer-buttons) {
                  margin: 45px 10px;
                }

                :global(.errContainer h2) {
                  font-size: 18px !important;
                  //font-weight: 600 !important;
                }
              }
            `}
          </style>
        </Wrapper>
      );
    }
  }
}

const mapStateToProps = (state) => {
  return {
    selectedLang: state.selectedLang,
    locale: state.locale,
    error: state.error,
  };
};

export default connect(mapStateToProps)(errorHandler);