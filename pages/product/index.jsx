import React from "react";
import _JSXStyle from "styled-jsx/style";
import dynamic from "next/dynamic";
// import fetch from "isomorphic-unfetch";
const Header = dynamic(() => import("../../containers/header/home-header"));
const NewMegaMenu = dynamic(() => import("../../containers/mega-menu/home-megaMenu"));
// Content Components
import Wrapper from "../../hoc/wrapper";

// Imported Components
import Authmodals from "../../containers/authmodals/index";
import {
  getCookiees,
  getLocalStorage,
} from "../../lib/session";
import { DEFAULT_COUNTRY, MOBILE_SIZE, STORE_CATEGORY_ID } from "../../lib/config";
import {
  API_PY_URL,
  DEFAULT_USER_TYPE,
  DEFAULT_LANGUAGE,
} from "../../lib/config";
import { ParseToken } from "../../lib/parsers/token-parser";
import { detectDevice } from "../../lib/platform/detect-device";
import { getMyIP } from "../../lib/platform/user-platform-data";
import MainProductBody from "../../components/pdpBody/MainProductBody";
import { RESIZE } from "../../listeners/listener";
class MainProduct extends React.Component {
  static async getInitialProps({ ctx }) {
    let tokenFromAPI;
    if (!getCookiees("token", ctx.req)) {
      const guestServices = await import("../../services/guest");
      const guestSignInData = await guestServices.initGuestData(ctx.ctx); // get the token data from guest/signIn api

      tokenFromAPI =
        guestSignInData && guestSignInData.data && guestSignInData.data.token
          ? guestSignInData.data.token.accessToken
          : "";
    }

    let productId = ctx.query.pid;
    let centralProdId = ctx.query.cpid;
    let referralId = ctx.query.referralId;
    let token = getCookiees("token", ctx.req) || tokenFromAPI;
    let userType = getCookiees("userType", ctx.req) || DEFAULT_USER_TYPE;
    let lang = getCookiees("lang", ctx.req) || DEFAULT_LANGUAGE;
    let latitude = getCookiees("lat", ctx.req) || "13.0287034";
    let longitude = getCookiees("long", ctx.req) || "77.5895845";
    let city = getCookiees("ucity", ctx.req) || "Bengaluru";
    let country = getCookiees("country", ctx.req) || DEFAULT_COUNTRY;
    let currencyCode = getCookiees("currencyCode", ctx.req);
    let myIp = await getMyIP();
    let seoData = {};

    if (!productId) {
      const getSlugDetails = await fetch(
        API_PY_URL +
        `/get/pdpdata?slug=${ctx.req.originalUrl}&timestamp=${Date.now()}`,
        {
          method: "get",
          headers: {
            language: lang,
            "content-type": "application/json",
            authorization: ParseToken(token),
            latitude: latitude,
            longitude: longitude,
          },
        }
      );

      seoData = await getSlugDetails.json();
    }

    let newcentralProdId =
      seoData && seoData.data && seoData.data.parentProductId
        ? seoData.data.parentProductId
        : "";
    let newproductId =
      seoData && seoData.data && seoData.data.productId
        ? seoData.data.productId
        : "";
        // merchandise details
        console.log('Merchandise detail URL =>',  API_PY_URL +
      `/product/details?productId=${productId ? productId : newproductId
      }&parentProductId=${centralProdId ? centralProdId : newcentralProdId
      }&isSearch=${getCookiees("search") == "search" ? 0 : 1}&referralId=${referralId ? referralId : ""
      }&timestamp=${Date.now()}`)
    const getProductDetail = await fetch(
      API_PY_URL +
      `/product/details?productId=${productId ? productId : newproductId
      }&parentProductId=${centralProdId ? centralProdId : newcentralProdId
      }&isSearch=${getCookiees("search") == "search" ? 0 : 1}&referralId=${referralId ? referralId : ""
      }&timestamp=${Date.now()}`,
      {
        method: "get",
        headers: {
          language: lang,
          "content-type": "application/json",
          authorization: ParseToken(token),
          loginType: userType || DEFAULT_USER_TYPE,
          latitude: latitude,
          longitude: longitude,
          city: city ? city : "",
          country: country ? country : "",
          ipAddress: myIp,
          currencycode: currencyCode,
        },
      }
    );

    let isMobileViewServer = detectDevice(ctx); //returns booelan, true for mobile view.
    const productDetail = await getProductDetail.json();
    console.log('productDetail =>',productDetail)
    console.log('merchandise Product Detail =>' , productDetail.data.productData)
    const menuData = await fetch(
      API_PY_URL + `/mega/menu?storeCategoryId=${STORE_CATEGORY_ID}`,
      {
        method: "get",
        headers: {
          "content-type": "application/json",
          authorization: ParseToken(token),
        },
      }
    );

    const menuArr = await menuData.json();

    return {
      productDetail,
      isMobileViewServer,
      seoData,
      menuArr,
    };
  }

  state = {
    tabwidth: this.props.isMobileViewServer ? 570 : 1200,
    productLoading: true,
    isLoaded: true,
  };

  setCurrentWindowSize = () => { // this remains
    this.setState({ tabwidth: window.outerWidth });
  };

  componentDidMount = async() => {
    const listners = await import('../../lib/eventManagement')
    listners.attachListener(window, RESIZE, this.handleResize);

    this.setState({
      header: JSON.parse(getLocalStorage("header")) || {},
    });
    setTimeout(() => {
      this.setState({ isLoaded: false });
    }, 500);

  };

  setCurrentWindowSize = () => {
    this.setState({ tabwidth: window.outerWidth });
  };

  // remove resources in this life cycle
  componentWillUnmount = async () => {    
    const listners = await import('../../lib/eventManagement')
    listners.removeListener(window, RESIZE, this.handleResize);
  };

  // update the window size in state
  handleResize = () => {
    this.setState({ tabwidth: window.outerWidth });
  };

  render() {
    const {
      tabwidth,
      header,
    } = this.state;
    return (
      <Wrapper>
          {tabwidth > MOBILE_SIZE ? (
            <Wrapper>
              {/* Header Module */}
              <Header
                ecomProduct={true}
                newEcom={true}
                ecomheader={header}
                menu={this.props.menuArr?.data}
                tabwidth={tabwidth}
              />

              {/* Mega Menu Module */}
              {tabwidth > MOBILE_SIZE ? (
                <NewMegaMenu menu={this.props.menuArr?.data} newEcom={true} />
                ) : (
                ""
              )}
              
              {/* Body Module */}
              
              <MainProductBody props={this.props}/>
            </Wrapper>
          ) : (
            <MainProductBody props={this.props}/>
          )}

          <Authmodals onRef={(ref) => (this.AuthRef = ref)} />

        <style jsx>
          {`
            .supermarket_space {
              margin-bottom: 15px;
            }
          `}
        </style>
      </Wrapper>
    );
  }
}



export default MainProduct;
