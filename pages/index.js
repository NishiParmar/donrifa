import dynamic from "next/dynamic";
import React, { useEffect, useState } from "react";
import { connect, useDispatch } from "react-redux";
import _JSXStyle from "styled-jsx/style";
import { useRouter } from "next/router";

import { setCookieJS as setCookie, getCookieJS as getCookie } from "../lib/custom-session";

// Imported Components
import Wrapper from "../hoc/wrapper";
import CookieContent from "../containers/cookieContent/cookieContent";
import CustomHead from "../components/html/head";
import RenderHomePage from "../containers/outnet/index";
const SubFooter = dynamic(() => import("../components/subfooter/home-subFooter"),{ ssr: false });
const NewMegaMenuComp = dynamic(() => import("../containers/mega-menu/home-megaMenu"),{ ssr: false });
const Header = dynamic(() => import("../containers/header/home-header"),{ ssr: false });
const EcomNewHeader = dynamic(() => import("../containers/header/Ecom-header"),{ ssr: false });
const MobileSubfooter = dynamic(() => import("../components/subfooter/home-subFooter"),{ ssr: false });
const MobilehomapgeTab = dynamic(() => import("../components/homepage-tab/mobilehomapgeTab"),{ ssr: false });

// Utilities and Config
import { RESIZE } from "../listeners/listener";
import { attachListener } from "../lib/eventManagement";
import {
  STORE_CATEGORY_ID,
  MOBILE_SIZE,
  API_PY_URL,
  DEFAULT_LANGUAGE,
  DEFAULT_COUNTRY_CODE
} from "../lib/config";
import { detectDevice } from "../lib/platform/detect-device";
import { getUserProfile } from "../redux/actions/profile/profile";
import ProductCardLoader from "../containers/chimer-loader/product-card-loader";
import { setMegaMenuData } from "../redux/actions/config/config";
import { getCookiees, setLocalStorage } from "../lib/session";
import { getMyIP } from "../lib/platform/user-platform-data";
import { ParseToken } from "../lib/parsers/token-parser";


const Index = (props) => {
  const {isMobileViewServer, menuArr, locale } = props;
  const router = useRouter();
  const dispatch = useDispatch();

  const menu = menuArr?.data;
  const [Timer, setTimer] = useState("");
  const [tabwidth, setTabWidth] = useState(isMobileViewServer ? 570 : 1200);

  // 👇 Track when C_code is ready (set by EcomNewHeader)
  const [countryCode, setCountryCode] = useState(getCookie("C_code") || null);
  const [homePage, homePageState] = useState();

  // ---- Initial setup
  useEffect(() => {
    
    setInterval(() => {
      let Time = parseInt(Date.now() / 1000);
      setTimer(Time);
    }, 1000);

    setCookie("flowtype", 9);
    setCookie("service", "outnet");
    setCookie("catId", STORE_CATEGORY_ID);

    attachListener(window, RESIZE, handleResize);
    setCurrentWindowSize();

    if (getCookie("uid")) dispatch(getUserProfile());
    dispatch(setMegaMenuData(menuArr?.data));
  }, []);

  // ---- Save header/footer data locally
  useEffect(() => {
    console.log('homePage =>',homePage);
    
    setLocalStorage("header", JSON.stringify(homePage && homePage.header));
    setLocalStorage("footer", JSON.stringify(homePage && homePage.footer));
  }, [homePage]);

  // ---- Detect cookie once set (fix race condition)
  useEffect(() => {
    if (!countryCode) {
      const interval = setInterval(() => {
        const code = getCookie("C_code");
        if (code) {
          // console.log("✅ Detected C_code:", code);
          setCountryCode(code);
          clearInterval(interval);
        }
      }, 500);
      return () => clearInterval(interval);
    }
  }, [countryCode]);

  const handleResize = () => setTabWidth(window.outerWidth);
  const setCurrentWindowSize = () => setTabWidth(window.outerWidth);

  const MetaTitle =
    homePage?.homePageSeo?.metatags || "";
  const MetaDec =
    homePage?.homePageSeo?.metatagsdesc || "";

    useEffect(() => {
    // getHomePageData();

     const screenSize = window.outerWidth;
      !isMobileViewServer && screenSize > 570 && screenSize < 1200 && getHomePageData(3);
     if(getCookie("token")){
        getHomePageData(1); 
    }
    }, []);

  const getHomePageData = async (requestFrom) => {
    const token = getCookiees("token");
    let currentLanguage = getCookie("lang") || DEFAULT_LANGUAGE;
    let currentCountry = getCookie("C_code") || DEFAULT_COUNTRY_CODE;
    const getHomePage = await fetch(
      API_PY_URL +
      `/v4/home/page?storeCategoryId=${STORE_CATEGORY_ID}&requestFrom=${requestFrom}`, {
      method: "get",
      headers: {
        language: currentLanguage,
        "content-type": "application/json",
        authorization: ParseToken(token),
        platform: 3,
        country: currentCountry,
      },
    });
    const homePageData = await getHomePage.json();
    homePageData && homePageState(homePageData)
  }
  
  // ---- Render starts
  return (
    <Wrapper>
      <CustomHead
        title={MetaTitle}
        ogTitle={MetaTitle}
        defaultOGTitle={MetaDec}
        description={MetaDec}
      />

      {tabwidth < MOBILE_SIZE ? (
        <Wrapper>
          {/* Mobile View */}
          <EcomNewHeader
            isLoaded={true}
            cartProducts={props.cartProducts}
            newEcom={true}
            menu={menu}
            isMobile={true}
            userProfileData={props.userProfileData}
            loading={true}
            locale={locale}
          />

          {/* Body Section */}
          <div style={{ marginTop: "92px" }}>
            {!!homePage?.data?.length
              ? homePage.data.map((data, index) => (
                <RenderHomePage data={data} key={index} isMobile={true} />
              ))
              : ""}
          </div>

          {/*Only render after countryCode exists */}
          {countryCode && (
            <MobilehomapgeTab isMobile={true} Timer={Timer} />
          )}

          <div className="pt-2">
            <MobileSubfooter isMobileView={tabwidth < MOBILE_SIZE} />
          </div>
        </Wrapper>
      ) : (
        <Wrapper>
          {/* Desktop View */}
          <Header
            profile={true}
            HomeBtn={true}
            newEcom={true}
            ecomheader={homePage && homePage.header}
            tabwidth={tabwidth}
            menu={menu}
            userProfileData={props.userProfileData}
          />

          <NewMegaMenuComp
            ecomheader={homePage && homePage.header}
            menu={menu}
            newEcom={true}
            isMobile={true}
          />

          {!!homePage?.data?.length ? (
            homePage.data.map((data, index) => (
              <RenderHomePage data={data} key={index} />
            ))
          ) : (
            <div className="mt-4">
              <ProductCardLoader boxCount={3} isHome={true} />
            </div>
          )}

          <SubFooter
            newEcom={true}
            footer={homePage && homePage.footer}
            tabwidth={tabwidth}
          />
          <CookieContent />
        </Wrapper>
      )}
    </Wrapper>
  );
};

// ---- Server-side setup
Index.getInitialProps = async (ctx) => {
  let isMobileViewServer = detectDevice(ctx.ctx);
  let myIp = await getMyIP();
 
  return {
    isMobileViewServer: Boolean(isMobileViewServer),
    uiRendering: true,
    myIp,
  };
};

// export async function getServerSideProps(context) {
//   const isMobileViewServer = detectDevice(context);
//   const myIp = await getMyIP();

//   let homePage = null;

//   try {
//     const token = getServerCookie("token", context.req);
//     const lang = getServerCookie("lang", context.req) || "en";
//     const country = getServerCookie("C_code", context.req) || "US";

//     const res = await fetch(
//       `${API_PY_URL}/v4/home/page?storeCategoryId=${STORE_CATEGORY_ID}&requestFrom=1`,
//       {
//         method: "GET",
//         headers: {
//           authorization: token ? `Bearer ${token}` : "",
//           language: lang,
//           country,
//         },
//       }
//     );

//     if (res.ok) {
//       const data = await res.json();
//       homePage = data;
//     } else {
//       console.error("❌ Home API failed:", res.status);
//     }
//   } catch (err) {
//     console.error("❌ Home page exception:", err);
//   }

//   return {
//     props: {
//       isMobileViewServer: Boolean(isMobileViewServer),
//       uiRendering: true,
//       myIp,
//       homePage,
//     },
//   };
// }



const mapStateToProps = (state) => ({
  locale: state.locale,
  cartProducts: state.cartProducts,
  userProfileData: state.userProfileData,
});

export default connect(mapStateToProps)(Index);