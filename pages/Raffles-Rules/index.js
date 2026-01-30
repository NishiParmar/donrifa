import React from "react";
import dynamic from "next/dynamic";

import { withRouter } from "next/router";
import { connect } from "react-redux";

import { detectDevice } from "../../lib/platform/detect-device";
import { getCookie, getCookiees, getLocalStorage } from "../../lib/session";

import Wrapper from "../../hoc/wrapper";
import Head from "next/head";
import Context from "../../context/context";
import { RIGHTARROW,WHITE_COLOR } from "../../lib/config";
import { getConfigRaffelesRulesData } from "../../services/custServices";
import { getWindowSlug } from "../../lib/url/getSlugs";

const StaticMobileHeader = dynamic(() => import("../../containers/header/static-mobile-header"));
const  HomeSubFooter = dynamic(() => import("../../components/subfooter/home-subFooter"));
const  Footerbottom = dynamic(() => import("../../components/Footer/footer"));
const Rules = dynamic(() => import("../../containers/raffles-rules/index"));
const  Header = dynamic(() => import("../../containers/header/home-header"));
const NewMegaMenu = dynamic(() => import("../../containers/mega-menu/home-megaMenu"));

class RaffelsRules extends React.Component {
  state ={
    ReturnsData:{},
    Loader:false,
    isMobile: this.props.isMobileViewServer,
    windowPath: [],
  }

  static async getInitialProps(ctx) {
    let tokenFromAPI;
    if (!getCookiees("token", ctx.ctx.req)) {
      const guestSignInData = await initGuestData(ctx.ctx); // get the token data from guest/signIn api

      tokenFromAPI =
        guestSignInData && guestSignInData.data && guestSignInData.data.token
          ? guestSignInData.data.token.accessToken
          : "";
    }
    let isMobileViewServer = detectDevice(ctx.ctx)

    return {
      isMobileViewServer: Boolean(isMobileViewServer),
    };
  }
  componentDidMount = () => {
    let windowPath = getWindowSlug();
    this.setState({
      header: JSON.parse(getLocalStorage("header")) || {},
      footer: JSON.parse(getLocalStorage("footer")) || {},
      Loader:true,
      windowPath: windowPath,
    });
    this.handleGetRules();
  }

  handleGetRules = () => {
    getConfigRaffelesRulesData()
      .then((res) => {
        this.setState({ ReturnsData: res.data.data, Loader: false });
      })
      .catch((err) => {
        this.setState({ ReturnsData: {}, Loader: false });
      });
  };


  render() {
    const {locale ,isMobileViewServer} = this.props;
    const {ReturnsData,header,Loader,isMobile, windowPath } = this.state;
    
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

          <script type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: `{
                "@context": "https://schema.org/", 
                "@type": "BreadcrumbList", 
                "itemListElement": [{
                  "@type": "ListItem", 
                  "position": 1, 
                  "name": "Home",
                  "item": "https://www.meolaa.com/"  
                },{
                  "@type": "ListItem", 
                  "position": 2, 
                  "name": "Store",
                  "item": ${JSON.stringify(`https://www.meolaa.com${this.props.shareId}`)}  
                }]
              }`,
            }}
          ></script>

        </Head>

        {/* SEO TAGS and HTML Heads */}
        {/* <CustomHead
          ogTitle={
            SeoObject && SeoObject.data && SeoObject.data.title
              ? SeoObject.data.title
              : ""
          }
          title={
            SeoObject && SeoObject.data && SeoObject.data.title
              ? SeoObject.data.title
              : ""
          }
          ogImage={
            SeoObject && SeoObject.data && SeoObject.data.mobileImage
              ? SeoObject.data.mobileImage
              : ""
          }
          description={ SeoObject?.data?.description ? 
              parseStringToHtml(SeoObject?.data?.description?.substring(0,150))
              : this?.state?.productHeader?.description?.substring(0,150)
          }
          url={canonicalUrl}
        /> */}
        {isMobile ? (
          <Context.Provider
            value={{ locale: this.props.locale}}
          >
          <Wrapper>
            <StaticMobileHeader
              HeaderName={'Rules'}
              img={RIGHTARROW}
            />
            <Rules Loading={Loader} Rules={ReturnsData} isMobile={isMobile} />
          </Wrapper>
        </Context.Provider>
        ) : (
          <Context.Provider
            value={{ locale: this.props.locale }}
          >
            <Header
              //   slugData={slugData}
              //   ecomProduct={true}
              newEcom={true}
              ecomheader={header}
            //   tabwidth={tabwidth}
            //   menu={menu}
            />

            {/* Mega Menu Module */}
              <NewMegaMenu  newEcom={true} />

            {/* ProductList */}
            <Rules  Loading={Loader} Rules={ReturnsData} isMobile={isMobileViewServer}/>


            {/* SubFooter Module */}
            <div className="pt-5">
              <HomeSubFooter  show={true} />
            </div>

            {/* Footer Module */}
            <Footerbottom />
          </Context.Provider>
        )}

        <style jsx>{`
          .mobileView .slick-arrow {
            display: none !important;
          }

          .ecom_text {
            font-size: 0.856vw;
            padding-bottom: 5px;
          }

          .sticky-mobile-header {
            // position: sticky;
            top: 0;
            z-index: 99;
            background: ${WHITE_COLOR};
            overflow-x: hidden;
            margin-bottom: 1px;
          }

          :global(.content-css br) {
            display: none;
          }

          :global(.content-css span) {
            padding: 0px 1px;
          }

          :global(.content-css span:first-child) {
            padding: 0px !important;
          }

          .title {
            margin: 0;
            font-size: 16px;
            //font-weight: 700;
          }

          :global(.mobile_loading > div > div){
            padding : 0px !important;
          }
          :global(.mobile_view > div){
            padding : 0px !important;
          }
          :global(.mobile_loadingAnother > div){
            margin-bottom: 0px !important;
          }
          :global(.mobile_loadingAnother){
            margin-right: 10px;
            margin-left: 10px;
            margin-top: 0;
            margin-bottom: 15px;
          }
          .filterContainer {
            box-shadow: 1px 1px 5px 1px rgba(0, 0, 0, 0.3);
            padding: 15px 0px;
          }

          .filterContainer :global(.filterIcons) {
            height: 14px;
            margin: 0 8px;
          }
          .productListHeader{
            padding-left: 31px;
            padding-top: 46px;
          }
          .stick_header {
            position: sticky;
            top: 0;
            z-index: 100;
            background: white;
          }
          :global(.shop_icon) {
            width: 90px;
            height: auto;
            padding-left: 10px;
          }

          .filterName {
            margin: 0;
            font-size: 18px;
          }

          .productHeader_desc {
            // padding-top: ${getCookie("catId") ? "8.427vw" : "8.427vw"};
            //  padding-top: ${getCookie("catId") ? "150px" : "110px"};
             padding-top: ${getCookie("catId") ? "110px" : "110px"};
          }

          .category_name {
            font-size: 1.317vw;
            //font-weight: 600;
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
    userProfileData: state.userProfileData,
    cartProducts: state.cartProducts,
    myCart: state.myCart,
    megaMenuData: state.megaMenu
  };
};

export default connect(mapStateToProps)(withRouter(RaffelsRules));
