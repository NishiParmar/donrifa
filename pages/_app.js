import App from "next/app";
import React from "react";
import { Provider } from "react-redux";
import Head from "next/head";
import withRedux from "next-redux-wrapper";
import dynamic from "next/dynamic";
// const ClientOnly = dynamic(() => import("../components/ClientOnly"), { ssr: false });
import createStore from "../redux/store/store";
import setError from "../redux/actions/error/error";
import {
  getCookiees,
  getCookie,
  setCookieConfig,
  setCookie,
} from "../lib/session";
import {
  API_PY_URL,
  DEFAULT_LANGUAGE,
  DEFAULT_USER_TYPE,
  REFRESH_TOKEN,
  STORE_CATEGORY_ID,
  DEFAULT_COUNTRY_CODE
} from "../lib/config";
import { updateLanguage } from "../redux/actions/language/language";
import registerWorker from "../lib/registerWorker";
const MQTTHoc = dynamic(() => import("../lib/mqtt/MQTTHoc"),{ ssr: false });
import LangContext from "../context/language";

// CSS Imports here
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "../public/scss/index.scss";
import "../public/scss/common.scss";
import "../public/scss/header.scss";
import "../public/scss/megaDropdown.scss";
import "../public/scss/product-list.scss";
import "../public/scss/search.scss";
import "../public/scss/signupmodel.scss";
import "../public/scss/rangeSlider.scss";
import "../public/scss/banner.scss";
import "../components/Drawer/chatDrawerV2.scss";
import "../public/css/phone-input.css";
import "../containers/outnet/style.scss";
import "../containers/user-profile/credit-debit/checkout.scss";
import { detectDevice } from "../lib/platform/detect-device";
import { ParseToken } from "../lib/parsers/token-parser";
import SnackbarWrapper from "../components/snackBarWrapper/SnackBarWrapper";
import { FB_PIXEL_ID } from "../lib/fbPixel";
import Script from "next/script";

class MyApp extends App {
  static async getInitialProps({ Component, ctx }) {
    try {
      let pageProps = {};

      if (Component.getInitialProps) {
        pageProps = await Component.getInitialProps({ ctx });
      }
      let currentLanguage = getCookiees("lang", ctx.req) || DEFAULT_LANGUAGE;
      let userType = getCookiees("userType", ctx.req) || DEFAULT_USER_TYPE;
      let lang = getCookiees("lang", ctx.req) || DEFAULT_LANGUAGE;
      let sid = getCookiees("sid", ctx.req);
      let isMobileViewServer = detectDevice(ctx);
      let guestSignInData = "";
      let tokenFromAPI;

      let token = getCookiees("token", ctx.req);

      if (!token || token == "undefined" || token == "null") {
        const guestServices = await import("../services/guest");
        guestSignInData = await guestServices.initGuestData(ctx.ctx); // get the token data from guest/signIn api
        tokenFromAPI = guestSignInData && guestSignInData.data && guestSignInData.data.token ? guestSignInData.data.token.accessToken : ""; // getting the token from guest signIn API.
        sid = guestSignInData && guestSignInData.data && guestSignInData.data.sid ? guestSignInData.data.sid : ""; // getting the token from guest signIn API.
      }

      token = (!token || token == "undefined" || token == "null") ? tokenFromAPI : token;

      let guestSignInAPIData = guestSignInData ? guestSignInData.data : [];
      let { city, country, ip, location } = guestSignInAPIData;
      let { lat, long } = location || {};

      city = city || getCookiees("ucity", ctx.req);
      country = country || getCookiees("country", ctx.req);

      let latitude = lat || getCookiees("lat", ctx.req);
      let longitude = long || getCookiees("long", ctx.req);

      ctx && ctx.store ? ctx.store.dispatch(updateLanguage(currentLanguage)) : "";


      return {
        pageProps,
        guestSignInAPIData,
        latitude,
        longitude,
        sid,
        token,
        isMobileViewServer,
        // homePage: homePageData,
        // menuArr
      };
    } catch (error) {
      return {
        error
      };
    };
  }

  state = {
    backgroundFlag: 0,
    backgroundFlagContinue: 1,
    // homePageState: null,
    // menuArrState: null,
  };



  getMenuDataClient = async () => {
    try {
      const token = getCookie("token");

      const res = await fetch(
        `${API_PY_URL}/mega/menu?storeCategoryId=${STORE_CATEGORY_ID}`,
        {
          method: "GET",
          headers: {
            "content-type": "application/json",
            authorization: ParseToken(token),
          },
        }
      );
      const resolvedData = await res.json();
      if (resolvedData) {
        this.setState({ menuArrState: resolvedData });
      }
    } catch (err) {
      console.error("Error fetching menu data (client):", err);
    }
  };

  componentDidMount = () => {
    const screenSize = window.outerWidth;
    // !this.props.isMobileViewServer && screenSize > 570 && screenSize < 1200 && this.getHomePageData();
    
   
    this.props.error && this.props.store.dispatch(setError(this.props.error));
    this.handleIpLocation();
    const { guestSignInAPIData } = this.props;
    const { token: tokenData } = guestSignInAPIData || {};
    const { refreshToken } = tokenData || {};
   
    setTimeout(() => { 
      this.getLogRocket();
    }, 4000);

    if(getCookie("token")){
        // this.getHomePageDataClient(); 
        this.getMenuDataClient();
    }
    // LogRocket.init('dubai/dubai');

    // this.props.dispatch(setGuestUserProfile(guestSignInAPIData));
    // !getCookie("token") ?  : "";
    let token = getCookie("token");
    if (!token || token == "undefined" || token == "null") {
      setCookie("token", this.props.token);
    }
    if (this.props.latitude == "undefined" || this.props.latitude == undefined) {
      !getCookie("lat") || getCookie("lat") == "undefined" || getCookie("lat") == undefined || getCookie("lat") == null || getCookie("lat") == "null" ? setCookie("lat", 0) : "";
    } else {
      !getCookie("lat") || getCookie("lat") == null || getCookie("lat") == "null" ? setCookie("lat", this.props.latitude) : "";
    }

    if (this.props.longitude == "undefined" || this.props.longitude == undefined) {
      !getCookie("long") || getCookie("long") == "undefined" || getCookie("long") == undefined || getCookie("long") == null || getCookie("long") == "null" ? setCookie("long", 0) : "";
    } else {
      !getCookie("long") || getCookie("long") == null || getCookie("long") == "null" ? setCookie("long", this.props.longitude) : "";
    }

    !getCookie("currencyCode") ? setCookie("currencyCode", "USD") : "";
    !getCookie("currencySymbol") ? setCookie("currencySymbol", "JA==") : "";
    setCookie(REFRESH_TOKEN, refreshToken);
    setCookie("sid", this.props.sid);

    // ✅ Global Chunk + Webpack runtime recovery
    if (typeof window !== "undefined") {
      const onChunkError = (e) => {
        const message =
          e?.message ||
          e?.reason?.message ||
          "";

        if (
          message.includes("ChunkLoadError") ||
          message.includes("Loading chunk") ||
          message.includes("reading 'call'")
        ) {
          if (!sessionStorage.getItem("chunk-reload")) {
            console.warn("Chunk mismatch detected. Reloading page...");
            sessionStorage.setItem("chunk-reload", "true");
            window.location.reload();
          } else {
            console.error("Chunk reload already attempted. Skipping.");
          }
        }
      };

      window.addEventListener("error", onChunkError);
      window.addEventListener("unhandledrejection", onChunkError);
    }
    
    // Service Worker Registration (SAFE)
    setTimeout(() => {
         registerWorker().then(async () => {
      try {
        const notificationService = await import(
          "../lib/notifications/handle-notifications"
        );

        notificationService?.checkNotification?.();
      } catch (err) {
        console.error("Notification chunk failed to load", err);

        // 🔁 Handle deployment chunk mismatch safely
        if (err?.name === "ChunkLoadError") {
          if (!sessionStorage.getItem("notification-chunk-reload")) {
            sessionStorage.setItem("notification-chunk-reload", "true");
            window.location.reload();
          }
        }
      }
    });
    }, 2000);
   


    // MQTT Connection
    setTimeout(() => {
      this.handleSessionRequest(getCookie("config") ? this.state.backgroundFlagContinue : this.state.backgroundFlag);
    }, 1000);
  };

  getLogRocket = async () => {
    try {
      // Guard against SSR and hydration timing
      if (typeof window === "undefined") return;

      const LogRocketModule = await import(
        /* webpackChunkName: "logrocket" */
        "logrocket"
      );

      const LogRocket = LogRocketModule?.default;
      if (!LogRocket) return;

      LogRocket.init("dubai/dubai");
    } catch (err) {
      console.warn("LogRocket failed to load (safe ignore)", err);

      // Optional: hard refresh once if chunk mismatch
      if (err?.name === "ChunkLoadError") {
        if (!sessionStorage.getItem("logrocket-chunk-reload")) {
          sessionStorage.setItem("logrocket-chunk-reload", "true");
          window.location.reload();
        }
      }
    }
  };

  // Location Address API Call from IP
  handleIpLocation = () => {
    try {
      navigator.geolocation.getCurrentPosition(async (position) => {
        try {
          const Geocode = (await import("react-geocode")).default;
          const response = await Geocode.fromLatLng(position.coords.latitude, position.coords.longitude);
          if (response && response.results.length > 0) {
            const countryObj = response.results.filter((data) => data.types.find((objName) => objName == "country"));
            const addressComponentsObj = countryObj[0].address_components;
            const countryNameObj = addressComponentsObj[addressComponentsObj.length - 1];
            setCookie("countryName", countryNameObj.long_name);
            setCookie("countryCode", countryNameObj.short_name);
            this.setState({ IpDetectCountry: countryNameObj.short_name });
          }
        } catch (error) { }
      });
    } catch (error) {

    }
  };

  // Current Session
  handleSessionRequest = async (flag) => {
    const SessionService = await import("../services/session");
    SessionService.SessionManagment(flag)
      .then(() => {
        setCookie("config", true);
      })
      .catch((err) => {
        setCookie("config", false);
      });
  };


  render() {
    const { Component, pageProps, store } = this.props;
    const { homePageState, menuArrState } = this.state;
    // console.log("%c HOMEPAGEDATA---->", "background: #000; font-weight:bold; font-size:20px; color: #bada55", homePageState);
    return (
      <>
        <Head>
          <meta
            name="viewport"
            content="width=device-width, initial-scale=1, minimum-scale=1, maximum-scale=1, user-scalable=no"
          />
        </Head>
        <Script
          id="fb-pixel-base"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '${FB_PIXEL_ID}');
              fbq('track', 'PageView');
            `,
          }}
        />

        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src={`https://www.facebook.com/tr?id=${FB_PIXEL_ID}&ev=PageView&noscript=1`}
            alt=""
          />
        </noscript>

        <Provider store={store}>
          {/* We have to render it dynamically for logged in users only */}
          {false && <MQTTHoc store={store} />}
          <LangContext.Provider
            value={{
              langCode: store.getState().language || "en",
              lang: store.getState().locale || "English",
            }}
          >
            {/* <ClientOnly> */}
              <Component {...pageProps} menuArr={menuArrState} />
            {/* </ClientOnly> */}
          </LangContext.Provider>
          <SnackbarWrapper />
        </Provider>
        <style>
          {`
          @media (min-width: 1500px) {
            .hasDropdown{
                font-size: 14px !important;
                // color: #f40808 !important;
            }
            .itemName,.product_price , .addBtnClass , .itemProductCategory ,.product_price_before   {
              font-size: 12px !important;
            }
          }
          `}
        </style>
      </>
    );
  }
}

export default withRedux(createStore)(MyApp);