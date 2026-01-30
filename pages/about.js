import React from "react";
import dynamic from "next/dynamic";
import _JSXStyle from "styled-jsx/style";
import { connect } from "react-redux";
import CustomHead from "../components/html/head";
import Head from "next/head";

// Imported  Components

import { getMyIP } from "../lib/platform/user-platform-data";
import { detectDevice } from "../lib/platform/detect-device";
// Imges
import {
  THEME_COLOR,
  API_NY_URL,
  MOBILE_SIZE,
} from "../lib/config";
// Actions
import { getAppConfig } from "../redux/actions/config/config";
// Content Components
import Context from "../context/context";
import Wrapper from "../hoc/wrapper";
// Service components
import { getMegaMenu } from "../services/menu";
import { getCookiees, getLocalStorage } from "../lib/session";
import { RESIZE } from "../listeners/listener";
import { attachListener, removeListener } from "../lib/eventManagement";
import { GoBackURL } from "../lib/redirection/redirection";
import { ParseToken } from "../lib/parsers/token-parser";
import { getCurrentLanguage } from "../lib/language/getCurrentLanguage";

//Dyanamic import
const AboutPage = dynamic(() => import("../containers/about-us/about-us"));
const Header = dynamic(() => import("../containers/header/home-header"));
const NewMegaMenuComp = dynamic(() => import("../containers/mega-menu/home-megaMenu"));
const SubFooter = dynamic(() => import("../components/subfooter/home-subFooter"));
const Footerbottom = dynamic(() => import("../components/Footer/footer"));
const MobileHeader = dynamic(() => import("../components/mobile-header/header"));

class AboutUs extends React.Component {
  static async getInitialProps(ctx) {
    let token = getCookiees("token", ctx.ctx.req);
    let isMobileViewServer = detectDevice(ctx.ctx); // returns boolean, true for mobile view.
    let language = getCurrentLanguage();
    const getDetails = await fetch(API_NY_URL + `/aboutUs?storeId=${0}`, {
      method: "get",
      headers: {
        "content-type": "application/json",
        authorization: ParseToken(token),
        language: language,
        platform: 3,
      },
    });

    const aboutPage = await getDetails.json();
    return {
      isMobileViewServer: Boolean(isMobileViewServer),
      aboutPage,
    };
  }

  state = {
    ContactAddress: [],
    BannerData:[],
    AboutData: [],
    isFormValid: false,
    userip: "",
    inputpayload: {},
    loading: false,
    formData: [],
    open: false,
    reset: false,
    isMobileView: this.props.isMobileViewServer,
    menu: [],
    windowSize: this.props.isMobileViewServer ? 570 : 1200,
  };

  componentDidMount = async () => {
    const {aboutPage} = this.props;
    this.setState({
      BannerData:aboutPage.data,
    })
    this.props.dispatch(getAppConfig());
    attachListener(window, RESIZE, this.handleResize);

    this.setState({
      header: JSON.parse(getLocalStorage("header")) || {}, 
    });

    // this.handleGetMegaMenu(); // Mega Menu API Call

    let myIp = await getMyIP();
    this.setState({ userip: myIp && myIp });
  };

  setCurrentWindowSize = () => {
    this.setState({ windowSize: window.outerWidth });
  };

  // remove resources in this life cycle
  componentWillUnmount = () => {
    removeListener(window, RESIZE, this.handleResize);
  };

  // update the window size in state
  handleResize = () => {
    this.setState({ windowSize: window.outerWidth });
  };

  // Mega Menu API Call
  handleGetMegaMenu = () => {
    getMegaMenu()
      .then((data) => {
        let response = data && data.data && data.data.data;
        this.setState({
          menu: response,
        });
      })
      .catch((err) => {
        this.setState({
          menu: [],
        });
      });
  };

  // Start loader
  Startloader = () => {
    this.setState({ loading: true });
  };

  // Stop Loader
  Stoploader = () => {
    this.setState({ loading: false });
  };

  // Function for the Notification (Snakbar)
  handleSnackbarClose = () => {
    this.setState({ open: false });
  };

  handleSnackbarOpen = () => {
    this.setState({ open: true });
  };

  render() {
    const { aboutPage } = this.props;
    const {
      isMobileView,
      menu,
      header,
      windowSize,
      BannerData,
    } = this.state;
    return (
      <Wrapper>
         <Head>
          <link
            rel="stylesheet"
            type="text/css"
            charSet="UTF-8"
            href="https://cdnjs.cloudflare.com/ajax/libs/slick-carousel/1.6.0/slick.min.css"
          />

          <link
            rel="stylesheet"
            type="text/css"
            href="https://cdnjs.cloudflare.com/ajax/libs/slick-carousel/1.6.0/slick-theme.min.css"
          />
        </Head>

        {/* Header Module */}
        <CustomHead />
        <Context.Provider value={{ locale: this.props.locale }}>
          {/* Header Module */}
          {windowSize < MOBILE_SIZE ?
           (
            <MobileHeader
              Headername="About Us"
              icon="fa fa-arrow-left"
              onClose={() => GoBackURL()}
            />
          ) 
          : (
            <>
              <Header
                profile={true}
                HomeBtn={true}
                newEcom={true}
                ecomheader={header}
                tabwidth={windowSize}
                menu={menu}
                userProfileData={this.props.userProfileData}
              />

              <NewMegaMenuComp menu={menu} newEcom={true}  isMobile={this.state.isMobileView}/>
            </>
          )}
          <div className={`${windowSize < MOBILE_SIZE ? `` : `main_section`}`}>
            <div className="bannner_section">
              <img
                src = {windowSize < MOBILE_SIZE ? 
                          BannerData &&
                          BannerData.bannerImages &&
                          BannerData.bannerImages.mobileUrl:
                          BannerData &&
                          BannerData.bannerImages &&
                          BannerData.bannerImages.webUrl
                       
                      }
                width={"100%"}
                height={"auto"}
                className="aboutUsBanner"
                alt=""
              />
              {/* <img src={MEOLAA_BANNER} width={"100%"} height={"auto"} /> */}
            </div>
           
            <AboutPage AboutData={aboutPage && aboutPage.data} isMobile={this.state.isMobileView} />
           
          </div>
          {/* Footer Module */}
          <div className={isMobileView ? `pt-1` : `pt-5`}>
            <SubFooter isMobileView={isMobileView} />
          </div>

          {/* Footer Module */}
          {!isMobileView && <Footerbottom />}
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
          .converse {
            position: relative;
            left: 22%;
            padding-top: 10px;
          }
          .main_section {
            padding: 5px 20px;
            position: relative;
            padding-bottom: 0px;
          }
          .mobileMain_section {
            padding: 136px 20px;
            position: relative;
            padding-bottom: 0px;
          }
          //media query for iPad and mobile
          @media only screen and (max-width: 600px) {
            .aboutUsBanner{
              height: 150px;
              object-fit: cover;
            }
          }
          .external-css {
            width: 100%;
            height: 326px;
            text-align: center;
            padding: 20px;
            letter-spacing: 0.85px;
            color: #666666;
            opacity: 1;
            background: #ffffff 0% 0% no-repeat padding-box;
            box-shadow: 0px 10px 25px #00000012;
            border-radius: 6px;
            opacity: 1;
          }
          .image_container {
            width: 120px;
            height: 120px;
            background: black;
            display: flex;
            justify-content: center;
            align-items: center;
            border-radius: 8px;
            margin-left: 12px;
          }
          .h6style {
            padding-top: 14px;
            font-weight: 600;
          }
          .iconSections {
            padding: 20px 0px;
          }
          .tagIcons {
            width: 70px;
            height: 70px;
          }
          .mobileTagIcons {
            width: 48px;
            height: 48px;
          }
          .ptagstyle {
            padding-top: 15px;
          }
          .Chart_cotainer {
            padding: 30px;
            position: relative;
          }
          .cross_wrapper {
            position: absolute;
            top: 10px;
            right: 12px;
          }
          .header_style {
            color: ${THEME_COLOR};
            font-weight: 600;
          }
          .cross_wrapper img {
            cursor: pointer;
          }
          .backgroundCss {
            position: absolute;
            bottom: 10px;
            left: 26px;
            background: white;
            border-radius: 8px;
            padding: 10px;
          }
          .button_container_ {
            border: 1px solid;
            background: none;
            border-radius: 24px;
            padding: 8px 12px;
            margin-top: 19px;
            font-size: 12px;
            font-weight: 500;
          }
          .button_container__ {
            border: 1px solid;
            background: none;
            border-radius: 24px;
            padding: 8px 36px;
            margin-top: 19px;
            font-size: 12px;
            font-weight: 500;
          }
          .icon_section {
            width: 150px;
            height: 150px;
            background: black;
            display: flex;
            align-items: center;
            justify-content: center;
            position: absolute;
            bottom: -92px;
            left: 10%;
            border-radius: 10px;
            border: 7px solid white;
          }
          .h2style {
            font-size: 13px;
            font-weight: 600;
          }
          .button_container {
            width: 100px;
            height: 40px;
            border: 1px solid ${THEME_COLOR};
            background: none;
            color: ${THEME_COLOR};
            border-radius: 24px;
          }
          .banner_section {
            position: relative;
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
    cartProducts: state.cartProducts,
    userProfileData: state.userProfileData,
  };
};

export default connect(mapStateToProps)(AboutUs);
