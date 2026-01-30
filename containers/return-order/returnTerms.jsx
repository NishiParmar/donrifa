import React from "react";
import _JSXStyle from "styled-jsx/style";
import { connect } from "react-redux";

// Imported  Components
// Imported Img
import { ABOUT_MOBILE_IMG, DEFAULT_HEADER_PADDING, THEME_COLOR, WHITE_COLOR } from "../../lib/config";

// Utilities
import { parseStringToHtml } from "../../lib/parsers/html-parser";

// Actions
import { getAppConfig } from "../../redux/actions/config/config";
import { getConfigNewData } from "../../services/custServices";

// Content Components
import Context from "../../context/context";
import Wrapper from "../../hoc/wrapper";
// Imported Components for pedija

import CloseIcon from "@material-ui/icons/Close";
import { getLocalStorage } from "../../lib/session";
import { RESIZE } from "../../listeners/listener";
import { HOMEPAGE_SEO, SET_MEGA_MENU_DATA } from "../../redux/actions/actionTypes";
import { getFooterData } from "../../services/city";
import { getMegaMenu } from "../../services/menu";
import { removeListener } from "../../lib/eventManagement";
import CircularUnderLoad from "../../components/loader/circular-loader";

class returnTerms extends React.Component {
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
    const { appConfig, onClose } = this.props;
    const { termsCondition, termsObj } = appConfig ? appConfig : "";

    const { TermsData, isMobileView, header, tabwidth, menu } = this.state;
    return (
      <Wrapper>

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
                <div className="h-100 modalMain">
                    {/* Header Section */}
                    <div className="row px-3 d-flex mx-0 mb-3 py-3 justify-content-between align-items-center drawer_header border-bottom">
                        <h5 className="m-0 ml-3">Terms And Conditions</h5>
                        <div className="close_btnproduct">
                            <CloseIcon
                                style={{ color: "#000", fontSize: "30px" }}
                                onClick={onClose}
                            />
                        </div>
                    </div>
                    <div className="px-5 termsNcond">
                    {TermsData ? 
                        (TermsData.termsBannerImages &&
                        TermsData.termsBannerImages.webUrl && (
                            <>
                                <div className="col-12 px-0">
                                    <img
                                    src={
                                        TermsData &&
                                        TermsData.termsBannerImages &&
                                        TermsData.termsBannerImages.webUrl
                                    }
                                    width="100%"
                                    height="150px"
                                    alt=""
                                    />
                                </div>
                                <div className="col-12">
                                    <div className="row py-2">
                                    <div className="tabContent py-3">
                                        {TermsData ? parseStringToHtml(TermsData.termsObj) : ""}
                                    </div>
                                    </div>
                                </div>
                            </>
                    )) : (
                        <div className="text-center modalMainLoader d-flex justify-content-center align-items-center">
                            <CircularUnderLoad
                                loaderStyle={{ color: THEME_COLOR }}
                                thickness={3}
                            />
                        </div>
                    )}
                    </div>
                </div>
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
          .termsNcond{
            height: 80vh;
            overflow: auto;
          }
          .drawer_header{
            position: sticky;
            top: 0;
            background: #fff;
            z-index: 999;
          }

          .borderRed {
            border: 1px solid red;
          }

          .modalMainLoader{
            min-height: 400px; 
            min-width: 500px;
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

          .close_btnproduct{
            cursor: pointer;
          }

          .termsContent {
            text-transform: capitalize;
          }

          .clearFixCustom {
            margin-top: 76px;
          }
          .tabContent{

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

export default connect(mapStateToProps)(returnTerms);
