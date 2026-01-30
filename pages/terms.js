import React from "react";
import _JSXStyle from "styled-jsx/style";
import { connect } from "react-redux";
import CustomHead from "../components/html/head";

// Imported  Components
import Header from "../containers/header/header";
// import Footer from "../containers/footer/footer";
import MobileHeader from "../components/mobile-header/header";

// Imported Img
import { ABOUT_MOBILE_IMG, DEFAULT_HEADER_PADDING } from "../lib/config";

// Utilities
import { parseStringToHtml } from "../lib/parsers/html-parser";

// Actions
import { getAppConfig } from "../redux/actions/config/config";
import { getConfigNewData } from "../services/custServices";

// Content Components
import Context from "../context/context";
import Wrapper from "../hoc/wrapper";
// Imported Components for pedija

import SubFooter from "../components/subfooter/home-subFooter";
import Footerbottom from "../components/Footer/footer";
import StaticHeader from "../containers/header/StaticHeader";
import { detectDevice } from "../lib/platform/detect-device";
import { getLocalStorage } from "../lib/session";
import { RESIZE } from "../listeners/listener";
import { HOMEPAGE_SEO, SET_MEGA_MENU_DATA } from "../redux/actions/actionTypes";
import { getFooterData } from "../services/city";
import { getMegaMenu } from "../services/menu";
import { removeListener } from "../lib/eventManagement";

class Terms extends React.Component {
  static async getInitialProps(ctx) {
    let isMobileViewServer = detectDevice(ctx.ctx); //returns boolean, true for mobile view.
    return {
      isMobileViewServer: Boolean(isMobileViewServer),
    };
  }

  state = {
    TermsData: "",
    menu: [],
    isMobileView: this.props.isMobileViewServer,
    tabwidth: this.props.isMobileViewServer ? 570 : 1200,
  };

  componentDidMount = () => {
    this.props.dispatch(getAppConfig());
    this.setState({
      header: JSON.parse(getLocalStorage("header")) || {},
    });

    getConfigNewData()
      .then((data) => {
        if (data && data.data && data.data.data) {
          this.setState({ TermsData: data.data.data });
        }
      })
      .catch(() => {
        this.setState({ TermsData: {} });
      });
      this.setCurrentWindowSize(); // setup current window size on load
      this.handleGetMegaMenu(); // Mega Menu API Call
      this.handleFooterData(); // API About API Call
  };

  // Mega Menu API Call
  handleGetMegaMenu = () => {
    if(this.props.megaMenu && this.props.megaMenu.length > 0){
      this.setState({
        menu: this.props.megaMenu,
      });
    } else {
      getMegaMenu()
        .then((data) => {
          const response = data && data.data && data.data.data;
          this.props.dispatch({type: SET_MEGA_MENU_DATA, data: response});
          this.setState({
            menu: response,
          });
        })
        .catch((err) => {
          this.setState({
            menu: [],
          });
        });
    }
  };

    // Get Footer API Call
  handleFooterData = () => {
    if(this.props.homePageSEO && Object.keys(this.props.homePageSEO).length){
      this.setState({
        FooterData: this.props.homePageSEO,
      });
    } else {
    getFooterData()
      .then((data) => {
        this.props.dispatch({type: HOMEPAGE_SEO, data: data?.data?.data[0]})
        this.setState({
          FooterData: data && data.data && data.data.data[0],
        });
      })
      .catch((err) => {
        this.setState({
          FooterData: {},
        });
      });
    }
  };

  setCurrentWindowSize = () => {
    this.setState({ tabwidth: window.outerWidth });
  };

  // remove resources in this life cycle
  componentWillUnmount = () => {
    removeListener(window, RESIZE, this.handleResize);
  };

  // update the window size in state
  handleResize = () => {
    this.setState({ tabwidth: window.outerWidth });
  };

  render() {
    const { appConfig } = this.props;
    const { termsCondition, termsObj } = appConfig ? appConfig : "";

    const { TermsData, isMobileView, header, tabwidth, menu } = this.state;
    return (
      <Wrapper>
        <CustomHead />

        <Context.Provider value={{ locale: this.props.locale }}>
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
              {/* Header Section */}
                <Header
                  profile={true}
                  HomeBtn={true}
                  newEcom={true}
                  ecomheader={header}
                  tabwidth={tabwidth}
                  menu={menu}
                  userProfileData={this.props.userProfileData}
                />

                {/* Header Module */}
                {/* <NewMegaMenu ecomheader={homePage && homePage.header} menu={menu} newEcom={true} /> */}
                
                <div className="px-5">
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
                </div>

                {/* SubFooter Module */}
                <SubFooter FooterData={this.state.FooterData} />

                {/* Footer Module */}
                <Footerbottom />
            </Wrapper>    
          )}    
        </Context.Provider>
        <style jsx>{`
          p,
          h1,
          h2,
          h3,
          h4,
          h5,
          h6 {
            margin-bottom: 0px;
          }

          .borderRed {
            border: 1px solid red;
          }

          /* nav */
          .staticNav {
            position: fixed;
            background: #fff;
            width: 100%;
            left: 0;
            top: 0;
            box-shadow: 0 1px 12px 0px rgba(51, 51, 51, 0.23);
            z-index: 10;
          }

          .termsContent {
            text-transform: capitalize;
          }

          .clearFixCustom {
            margin-top: 76px;
          }

          /* nav */

          /* bannerSection */
          .bannerSection {
            background: url(/images/banner/terms-condition-banner.png);
            background-repeat: no-repeat;
            background-size: cover;
            background-position: center center;
            height: 200px;
            margin-top: ${DEFAULT_HEADER_PADDING};
          }

          /* bannerSection */

          .customRow {
            margin-bottom: 40px;
          }

          .mainTitle {
            margin-bottom: 20px;
            color: #333;
            font-size: 24px;
            text-transform: capitalize;
          }

          .termsDesc p {
            font-size: 16px;
            line-height: 1.6;
            font-weight: 400;
            color: #707070;
          }

          /* responsive css queries */

          @media (min-width: 1500px) {
            .contentLayout {
              width: 75%;
            }
          }

          @media (min-width: 1200px) and (max-width: 1499px) {
            .contentLayout {
              width: 77%;
            }
          }

          @media (min-width: 240px) and (max-width: 991.98px) {
            .mainTitle {
              font-size: 16px;
            }

            .bannerSection {
              background-position: center left;
            }

            .termsDesc p {
              font-size: 14px;
            }
          }
        `}</style>
      </Wrapper>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    selectedLang: state.selectedLang,
    locale: state.locale,
    appConfig: state.appConfig,
    megaMenu: state.megaMenu,
    homePageSEO: state.homePageSEO,
    cartProducts: state.cartProducts,
    userProfileData: state.userProfileData,
  };
};

export default connect(mapStateToProps)(Terms);
