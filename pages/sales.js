import React from "react";
import _JSXStyle from "styled-jsx/style";
import { connect } from "react-redux";
import CustomHead from "../components/html/head";
import Head from "next/head";

// Imported  Components
import SubFooter from "../components/subfooter/home-subFooter";
import MobileSubFooter from "../containers/HomePage/SubFooter";
import Footerbottom from "../components/Footer/footer";
import CircularProgressButton from "../components/loader/progress-loader";
import InputBox from "../components/input-box/input-box";
import {
  EMAIL,
  PASSWORD,
  CONF_PASS,
  NAME,
} from "../lib/input-control-data/input-definitions";
import MobileHeader from "../components/mobile-header/header";
import { getMyIP } from "../lib/platform/user-platform-data";
import { detectDevice } from "../lib/platform/detect-device";
import EcomNewHeader from "../containers/header/Ecom-header";
import NewMegaMenu  from "../containers/mega-menu/home-megaMenu";
// Imges
import {
  ABOUT_MOBILE_IMG,
  APP_NAME,
  DEFAULT_HEADER_PADDING,
  THEME_COLOR,
  WHITE_COLOR,
  FONTGREY_COLOR,
  LIGHTGREY_COLOR,
  BLACK_COLOR,
  Purple_Color,
  Contate_girl,
  HANDS,
  RIGHTARROW,
  squarecream,
  CREAM_IMG,
  handtextoff,
  handwithtext,
  ladie1,
  glassBottle,
  CREAM_IMG02,
  nike,
  fila,
  adidas,
  gucci,
  medicin01,
} from "../lib/config";

// Utilities
import { parseStringToHtml } from "../lib/parsers/html-parser";
import {
  getContactAddress,
  getContactFiled,
  postContactFrom,
} from "../services/userAuth";

// Actions
import { getAppConfig } from "../redux/actions/config/config";

// Content Components
import Context from "../context/context";
import Wrapper from "../hoc/wrapper";
import Model from "../components/model/model";
import Header from "../containers/header/header";

// Validations
import {
  PureTextValidator,
  requiredValidator,
  matchPasswordValidator,
  validatePhoneNumber,
} from "../lib/validation/validation";

// International-Tel-Input
import IntlTelInput from "react-intl-tel-input";

// Service components
import { getMegaMenu } from "../services/menu";
import { getLocalStorage } from "../lib/session";
import { RESIZE } from "../listeners/listener";
import { attachListener, removeListener } from "../lib/eventManagement";
import { GoBackURL } from "../lib/redirection/redirection";
import subfooter from "../components/subfooter/home-subFooter";

class ContactUs extends React.Component {
  static async getInitialProps(ctx) {
    let isMobileViewServer = detectDevice(ctx.ctx); //returns boolean, true for mobile view.
    return {
      isMobileViewServer: Boolean(isMobileViewServer),
    };
  }

  state = {
    isMobileView: this.props.isMobileViewServer,
    windowSize: 1200,
  };

  render() {
    const { appConfig } = this.props;
    const { contactUs } = appConfig ? appConfig : [];
    const {
      isMobileView,
    } = this.state;
    return (
      <Wrapper>

        <CustomHead />

        <Context.Provider value={{ locale: this.props.locale }}>
          {/* Header Module */}
          {isMobileView ? (
            <div>
                <div className="p-3">
                    <div className="mobileHeaderSection pb-2">
                        <div>
                            <img src={RIGHTARROW} style={{ height: "13px" }} onClick={() => GoBackURL()} alt=""/>
                        </div>
                        <div className="pageTitle py-2">Sale</div>
                        <div className="detail__section">
                            <span>Women’s designer moisturizers are always a fresh go-to. Styled with a feminine maxi dress or a casual look with jeans.</span>
                            <span className="viewMoreOption pl-1">View more</span>
                        </div>
                    </div>
                    <div className="horizontalImage__section">
                        <div className="sectionBg_imag">
                            <img src={CREAM_IMG} className="img-fluid " alt=""/>
                        </div>
                        <div className="sectionBg_imag">
                            <img src={CREAM_IMG02} className="img-fluid " alt=""/>
                        </div>
                        <div className="sectionBg_imag">
                            <img src={CREAM_IMG} className="img-fluid " alt=""/>
                        </div>
                        {/* <div className="productMain__section position-relative">
                            <img src={HANDS} className="img-fluid sectionBg_image" />
                            <div className="productDetail__section">
                                <div className="pb-2">
                                    <p className="m-0 productMain_title">MOISTURIZER AT 60% OFF</p>
                                    <p className="m-0">Lorem Ipsum Dolor Sit Amet, Consectetur</p>
                                </div>
                                <div className="col-auto p-0">
                                    <button type="button" className="shopBtn text-uppercase">SHOP</button>
                                </div>
                            </div>
                        </div> */}
                    </div>
                    <div>
                        <div className="sectionBg_imag">
                            <img src={medicin01} className="img-fluid " alt=""/>
                        </div>
                        {/* <div className="fullbanner__section position-relative">
                            <img src={HANDS} className="img-fluid productBanner_image" />
                            <div className="blackLayer"></div>
                            <div className="bannerDetail__section">
                                <div className="pb-2">
                                    <p className="m-0 productMain_title">MOISTURIZER AT 60% OFF</p>
                                    <p className="m-0">Lorem Ipsum Dolor Sit Amet, Consectetur</p>
                                </div>
                                <div className="col-auto p-0">
                                    <button type="button" className="">+ SHOP</button>
                                </div>
                            </div>
                        </div> */}
                    </div>
                    <div className="row m-0">
                        <div className="col-6 px-2 mt-3">
                            <img src={nike} className="img-fluid imgBorder-radius" alt=""/>
                        </div>
                        <div className="col-6 px-2 mt-3">
                            <img src={fila} className="img-fluid imgBorder-radius" alt=""/>
                        </div>
                        <div className="col-6 px-2 mt-3">
                            <img src={adidas} className="img-fluid imgBorder-radius" alt=""/>
                        </div>
                        <div className="col-6 px-2 mt-3">
                            <img src={gucci} className="img-fluid imgBorder-radius" alt=""/>
                        </div>
                        <div className="col-12 text-center pt-3">
                            <button className="text-uppercase viewMoreButton">view more</button>
                        </div>
                    </div>
                    <div className="pt-3">
                        <div className="sectionBg_imag">
                            <img src={CREAM_IMG} className="img-fluid" alt=""/>
                        </div>
                        <div className="sectionBg_imag">
                            <img src={glassBottle} className="img-fluid" alt=""/>
                            <div className="pt-2">
                                <div className="pb-2">
                                    <p className="m-0 productMain_title">MOISTURIZER AT 60% OFF</p>
                                    <p className="m-0">Lorem Ipsum Dolor Sit Amet, Consectetur</p>
                                </div>
                                <div className="col-auto p-0">
                                <button type="button" className="shopBtn text-uppercase">SHOP</button>
                                </div>
                            </div>
                        </div>
                        <div className="sectionBg_imag">
                            <img src={handtextoff} className="img-fluid" alt=""/>
                            <div className="pt-2">
                                <div className="pb-2">
                                    <p className="m-0 productMain_title">MOISTURIZER AT 60% OFF</p>
                                    <p className="m-0">Lorem Ipsum Dolor Sit Amet, Consectetur</p>
                                </div>
                                <div className="col-auto p-0">
                                <button type="button" className="shopBtn text-uppercase">SHOP</button>
                                </div>
                            </div>
                        </div>
                        <div className="sectionBg_imag">
                            <img src={handwithtext} className="img-fluid" alt=""/>
                            <div className="bannerDetail__section pt-2">
                                <div className="pb-2">
                                    <p className="m-0 productMain_title">MOISTURIZER AT 60% OFF</p>
                                    <p className="m-0">Lorem Ipsum Dolor Sit Amet, Consectetur</p>
                                </div>
                                <div className="col-auto p-0">
                                    <button type="button" className="">SHOP</button>
                                </div>
                            </div>
                        </div>
                        <div className="sectionBg_imag">
                            <img src={ladie1} className="img-fluid" alt=""/>
                            <div className="bannerDetail__section pt-2">
                                <div className="pb-2">
                                    <p className="m-0 productMain_title">MOISTURIZER AT 60% OFF</p>
                                    <p className="m-0">Lorem Ipsum Dolor Sit Amet, Consectetur</p>
                                </div>
                                <div className="col-auto p-0">
                                    <button type="button" className="">SHOP</button>
                                </div>
                            </div>
                        </div>
                        <div className="sectionBg_imag">
                            <img src={squarecream} className="img-fluid" alt=""/>
                            <div className="bannerDetail__section pt-2">
                                <div className="pb-2">
                                    <p className="m-0 productMain_title">MOISTURIZER AT 60% OFF</p>
                                    <p className="m-0">Lorem Ipsum Dolor Sit Amet, Consectetur</p>
                                </div>
                                <div className="col-auto p-0">
                                    <button type="button" className="">SHOP</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="pt-2">
                    <SubFooter
                        isMobileView={isMobileView}
                    />
                </div>
           </div>
          ) : (
            <div>No data</div>
          )}
        </Context.Provider>

        <style jsx>{`
        .blackLayer{
            background: linear-gradient(0deg, rgb(0, 0, 0) 0%, rgba(84, 84, 84, 0) 100%) 0% 0% no-repeat padding-box padding-box transparent;
            position: absolute;
            top: 1px;
            left: 0px;
            width: 100%;
            height: 100%;
            border-radius: 6px;
        }
        .viewMoreButton{
            padding: 5px 18px;
            background: #fff;
            //font-weight: 900;
            border-radius: 33px;
            border: 1px solid ${THEME_COLOR};
            color: ${THEME_COLOR};
        }
         .pageTitle{
             color: #000;
             //font-weight: 900;
             font-size: 18px;
         }
         .productBanner_image{
            width: 345px;
            height: 345px;
            object-fit: cover;
            border-radius: 10px;
        }
        .imgBorder-radius{
             border-radius: 10px;
         }
         .bannerDetail__section{
            // color: #fff;
            // position: absolute;
            // bottom: 9px;
            // left: 15px;
         }
         .bannerDetail__section button{
            border: 2px solid #000;
            border-radius: 33px;
            color: #000;
            padding: 7px 36px;
            font-size: 13px;
            //font-weight: 900;
            background: transparent;
         }
         .shopBtn{
            border: 2px solid #0000009c;
            border-radius: 33px;
            height: 28px;
            padding: 4px 36px;
            //font-weight: 900;
            background: transparent;
         }
         .fullbanner__section{
         }
         .sectionBg_imag{
             margin:18px 0px;
         }
         .sectionBg_imag:first-child{
            margin: 0px;
         }
         .detail__section{
            //font-weight: 600;
         }
         .productDetail__section{
            position: absolute;
            bottom: 9px;
            left: 15px;
         }
         .productMain_title{
            font-size: 14px;
            //font-weight: 900;
         }
         .sectionBg_image{
             width:100%;
             height:100%;
             border-radius: 10px;
         }
         .viewMoreOption{
            color: ${THEME_COLOR};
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

export default connect(mapStateToProps)(ContactUs);
