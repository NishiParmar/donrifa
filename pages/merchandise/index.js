import React from "react";
import dynamic from "next/dynamic";

import { withRouter } from "next/router";
import { connect } from "react-redux";

import { detectDevice } from "../../lib/platform/detect-device";
import { getCookie, getCookiees, getLocalStorage } from "../../lib/session";

import Wrapper from "../../hoc/wrapper";
import Head from "next/head";
import Context from "../../context/context";
import { WHITE_COLOR } from "../../lib/config";
import { AllMerchandiase } from "../../services/merchandise";
import { detectBottomTouch } from "../../lib/scroll/scroll-actions";
import CustomHead from "../../components/html/head";
import ProductListMobileHeader from "../../containers/header/product-list-mobile-header";
import { isMobile } from "../../lib/platform/device-data";
import { getWindowSlug } from "../../lib/url/getSlugs";

const  HomeSubFooter = dynamic(() => import("../../components/subfooter/home-subFooter"));
const  Footerbottom = dynamic(() => import("../../components/Footer/footer"));
const ProductListMerchandise = dynamic(() => import("../../containers/product-merchandise/index"));
const  Header = dynamic(() => import("../../containers/header/home-header"),{ ssr: false });
const NewMegaMenu = dynamic(() => import("../../containers/mega-menu/home-megaMenu"),{ ssr: false });
const HomeMerchandiseGrid = dynamic(() => import("../../containers/Home-Merchandise/HomeMerchandiseGrid"));
class Marchandise extends React.Component {
  state ={
    AllMerchandise:[],
    PenCount:"",
    Loader:false,
    skip: 0,
    limit: 100,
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
      token,
      isMobileViewServer: Boolean(isMobileViewServer),
    };
  }
  componentDidMount = () => {
    this.setState({
      header: JSON.parse(getLocalStorage("header")) || {},
      footer: JSON.parse(getLocalStorage("footer")) || {},
      Loader:true,
      
    });
    // attachListener(window, SCROLL, this.handleScroll);
    this.AllMerchandisesData({shouldUpdateState: false}, this.state.skip,this.state.limit)
  }

   // remove resources in this life cycle
   componentWillUnmount = () => {
    // removeListener(window, SCROLL, this.handleScroll);
  };

  handleScroll = () => {
      if (detectBottomTouch(1000)) {
        if (!this.state.isApiCalling  && this.state.PenCount && !this.state.stopApi) {
          this.setState({ isApiCalling: true, skip: this.state.skip + 5 }, () => {
            // this.handleApiCalling();
          });
        }
      }
  };

  handleApiCalling = () => {
    this.AllMerchandisesData({shouldUpdateState: true}, this.state.skip,this.state.limit);
  }


  // API calling for get all Raffels Data
  AllMerchandisesData = (shouldUpdateState, skip,limit) => {
      AllMerchandiase(skip,limit,'Merchandise')
      .then((res) => {
        const {data } = res
        if(shouldUpdateState){
          this.setState(prevState => {
            return {
              AllMerchandise:[...prevState.AllMerchandise, ...data?.data],
              PenCount:res?.data?.penCount,
              Loader:false,
              isApiCalling: false,
              prevProductCount: prevState.AllMerchandise.length
            }
          })
        } else {
          this.setState({
            AllMerchandise:data?.data,
            PenCount:res?.data?.penCount,
            Loader:false,
            isApiCalling: false,
          })
        }
      })
      .catch((err) =>
      {
        this.setState({
          Loader:false,
          isApiCalling: false,
        })
      }); 
    }

  render() {
    const {locale } = this.props;
    const {AllMerchandise,PenCount,header,Loader} = this.state;
    
    
      const isMobileView = isMobile()
      const windowPath = getWindowSlug();
    return (
      <Wrapper>
          { isMobileView ? (
            <Wrapper>
              <ProductListMobileHeader
                title={windowPath?.[1]}
                style={{
                  position: "sticky",
                  width: "100%",
                  top: "0",
                  margin: "0",
                  background: "white",
                  zIndex: "999",
                  boxShadow: "1px 1px 5px 1px rgb(0 0 0 / 30%)",
                }}
              />
              <HomeMerchandiseGrid />
            </Wrapper>
           ):(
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
                      "item": "https://website-donrifa.wuju.co/"  
                    },{
                      "@type": "ListItem", 
                      "position": 2, 
                      "name": "Store",
                      "item": ${JSON.stringify(`https://website-donrifa.wuju.co/${this.props.shareId}`)}  
                    }]
                  }`,
                }}
              ></script>

            </Head>

            {/* SEO TAGS and HTML Heads */}
            <CustomHead
              ogTitle={"Created for the next generation of shoppers Donrifa is the most purpose-driven, inclusive, and generationally relevant platform in the market. Donrifa is a reflection of you"}
              title={"Merchandise"}
            />
              <Context.Provider
                value={{ locale: this.props.locale}}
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
                <ProductListMerchandise  plpList={AllMerchandise} Total={PenCount} Loading={Loader} locale={locale} />


                {/* SubFooter Module */}
                <div className="pt-5">
                  <HomeSubFooter  show={true} />
                </div>

                {/* Footer Module */}
                <Footerbottom />
              </Context.Provider>
            </Wrapper>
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

export default connect(mapStateToProps)(withRouter(Marchandise));
