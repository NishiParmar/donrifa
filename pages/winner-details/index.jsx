import React from "react";
import _JSXStyle from "styled-jsx/style";
import dynamic from "next/dynamic";

const  Header = dynamic(() => import("../../containers/header/home-header"));
const NewMegaMenu = dynamic(() => import("../../containers/mega-menu/home-megaMenu"));
const MainWinnerBody = dynamic(() => import("../../components/pdp-Winner/MainWinner"));
const  StaticMobileHeader = dynamic(() => import("../../containers/header/static-mobile-header"))

// Content Components
import Wrapper from "../../hoc/wrapper";

// Imported Components
import Authmodals from "../../containers/authmodals/index";
import {
  getCookiees,
  getLocalStorage,
} from "../../lib/session";
import { API_NY_URL, MOBILE_SIZE, RIGHTARROW } from "../../lib/config";
import {
  DEFAULT_LANGUAGE,
} from "../../lib/config";
import { ParseToken } from "../../lib/parsers/token-parser";
import { detectDevice } from "../../lib/platform/detect-device";
import { RESIZE } from "../../listeners/listener";
import { connect } from "react-redux";
import  Router  from "next/router";
class Winner_Details extends React.Component {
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

    let productId = ctx.query.slug[0];
    let token = getCookiees("token", ctx.req) || tokenFromAPI;
    let lang = getCookiees("lang", ctx.req) || DEFAULT_LANGUAGE;
    let currencyCode = getCookiees("currencyCode", ctx.req);
    let CurrencySymbol = getCookiees("currencySymbol",ctx.req);

    const getProductDetail = await fetch(
        API_NY_URL +
        `/raffle/winnerCampaign/detail?campaignId=${productId}`,
      {
        method: "get",
        headers: {
          language : lang,
          platform :"3",
          authorization : ParseToken(token),
          currencycode: currencyCode,
          currencysymbol :CurrencySymbol || "$",
        },
      }
    );

    let isMobileViewServer = detectDevice(ctx) //returns booelan, true for mobile view.
    const productDetail = await getProductDetail.json();

    // const menuData = await fetch(
    //   API_PY_URL + `/mega/menu?storeCategoryId=${STORE_CATEGORY_ID}`,
    //   {
    //     method: "get",
    //     headers: {
    //       "content-type": "application/json",
    //       authorization: ParseToken(token),
    //     },
    //   }
    // );

    // const menuArr = await menuData.json();

    return {
      productDetail,
      isMobileViewServer,
    };
  }

  state = {
    tabwidth: this.props.isMobileViewServer ? 570 : 1200,
    productLoading: true,
    isLoaded: true,
    isMobileView:this.props.isMobileViewServer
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
    const {locale} = this.props;
    const {
      tabwidth,
      header,
      isMobileView,
    } = this.state;

    return (
      <Wrapper>
          {tabwidth > MOBILE_SIZE ? (
            <Wrapper>
              {/* Header Module */}
              <Header
            //   slugData={slugData}
            //   ecomProduct={true}
              newEcom={true}
              ecomheader={header}
            //   tabwidth={tabwidth}
            //   menu={menu}
            />

              {/* Mega Menu Module */}
              {tabwidth > MOBILE_SIZE ? (
                 <NewMegaMenu  newEcom={true} />
                ) : (
                ""
              )}
              
              {/* Body Module */}
              <MainWinnerBody props={this.props} locale={locale} />
            </Wrapper>
          ) : (
            <Wrapper>
              <StaticMobileHeader
                HeaderName={''}
                img={RIGHTARROW}
                onClose={() => Router.back()}
                color={true}
              />
              <MainWinnerBody  props={this.props} locale={locale}  isMobileView={isMobileView}/>

            </Wrapper>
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

const mapStateToProps = (state) => {
  return {
    locale: state.locale,
  };
};

export default connect(mapStateToProps)(Winner_Details);

