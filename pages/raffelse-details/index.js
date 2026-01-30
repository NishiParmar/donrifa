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
import { API_NY_URL, MOBILE_SIZE, STORE_CATEGORY_ID } from "../../lib/config";
import {
  API_PY_URL,
  DEFAULT_LANGUAGE,
} from "../../lib/config";
import { ParseToken } from "../../lib/parsers/token-parser";
import { detectDevice } from "../../lib/platform/detect-device";
import MainRafflesDetails from "../../components/pdp-raffles-body/MainRafflesBody";
import { RESIZE } from "../../listeners/listener";
class RafflesDetails extends React.Component {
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

    let campaignId = ctx.query.pid;
    let centralProdId = ctx.query.cpid;
    let token = getCookiees("token", ctx.req) || tokenFromAPI;
    let lang = getCookiees("lang", ctx.req) || DEFAULT_LANGUAGE;
    let currencyCode = getCookiees("currencyCode", ctx.req);
    let CurrencySymbol = getCookiees("currencySymbol",ctx.req);
    let countryId= getCookiees("C_id",ctx.req);
    let seoData = {};  
    // raffle details
    console.log(' Raffle detail URL =>',API_NY_URL +`/raffleCampaignDetail?campaignId=${campaignId}&countryId=${countryId}`);
    
    const getRafflesDetails  = await fetch(
        API_NY_URL +
      `/raffleCampaignDetail?campaignId=${campaignId}&countryId=${countryId}`,
      {
        method: "get",
        headers: {
            authorization : ParseToken(token),
          "content-type": "application/json",
          language : lang,
          currencysymbol  :CurrencySymbol || "$",
          currencycode : currencyCode || "USD",
          platform :3,
          
        },
      }
    )

    let isMobileViewServer = detectDevice(ctx); //returns booelan, true for mobile view.
    const productDetail = await getRafflesDetails.json();

      console.log('Raffle productDetail =>',productDetail);

   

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

    setInterval(() => {
        let Time = parseInt(Date.now()/ 1000)
        this.setState({
          timerrun:Time
        })
      }, 1000);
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
              
              <MainRafflesDetails props={this.props} timer={this.state.timerrun} />
            </Wrapper>
          ) : (
            
            <MainRafflesDetails props={this.props}  timer={this.state.timerrun}  />
          )}

          <Authmodals onRef={(ref) => (this.AuthRef = ref)} />

        <style jsx>
          {`
            
          `}
        </style>
      </Wrapper>
    );
  }
}



export default RafflesDetails;
