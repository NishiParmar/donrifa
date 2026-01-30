import React from "react";
import dynamic from "next/dynamic";

import { withRouter } from "next/router";
import { connect } from "react-redux";

import { detectDevice } from "../../lib/platform/detect-device";
import { getCookiees, getLocalStorage } from "../../lib/session";

import Wrapper from "../../hoc/wrapper";
import Head from "next/head";
import Context from "../../context/context";
import { RIGHTARROW } from "../../lib/config";
import { AllWinnersAPi } from "../../services/winner";
import { getWindowSlug } from "../../lib/url/getSlugs";

const  StaticMobileHeader = dynamic(() => import("../../containers/header/static-mobile-header"))
const  HomeSubFooter = dynamic(() => import("../../components/subfooter/home-subFooter"));
const  Footerbottom = dynamic(() => import("../../components/Footer/footer"));
const ProductListWinners = dynamic(() => import("../../containers/product-winners/index"));
const  Header = dynamic(() => import("../../containers/header/home-header"));
const NewMegaMenu = dynamic(() => import("../../containers/mega-menu/home-megaMenu"));


class Winner extends React.Component {
  state ={
    AllWinners:{},
    Loader:false,
    isMobile: this.props.isMobileViewServer,
  }

  static async getInitialProps(ctx) {
    let isMobileViewServer = detectDevice(ctx.ctx)
    let tokenFromAPI;
    if (!getCookiees("token", ctx.ctx.req)) {
      const guestServices = await import("../../services/guest");
      const guestSignInData = await guestServices(ctx.ctx); // get the token data from guest/signIn api

      tokenFromAPI =
        guestSignInData && guestSignInData.data && guestSignInData.data.token
          ? guestSignInData.data.token.accessToken
          : "";
    }
    return {
      isMobileViewServer: Boolean(isMobileViewServer),
      // token,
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
    this.AllWinnersData()
  }


// API calling for get all Winners Data
AllWinnersData = () => {
    AllWinnersAPi()
    .then((res) => {
     const {data } = res
      this.setState({
        AllWinners:data?.data,
        Loader:false,
      })
    })
    .catch((err) => {
      this.setState({
        Loader:false,
      })
    });
  }
  GoBackURL = () => {
    Router.back();
  };
  render() {
    const {locale } = this.props;
    const {AllWinners,Loader,header, isMobile, windowPath} = this.state;
    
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
                "@context": "https://website-donrifa.wuju.co/", 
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
              HeaderName={'Winners'}
              img={RIGHTARROW}
            />
            <ProductListWinners plpList={AllWinners} Loading={Loader} locale={locale} isMobile={isMobile} />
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
            <div className="pb-5" style={{background:"#f7f8fe"}}>
            <ProductListWinners  plpList={AllWinners} Loading={Loader} locale={locale} />

            </div>


            {/* SubFooter Module */}
            <div >
              <HomeSubFooter  show={true} />
            </div>

            {/* Footer Module */}
            <Footerbottom />
          </Context.Provider>
        )}
        <style jsx>{`
         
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

export default connect(mapStateToProps)(withRouter(Winner));
