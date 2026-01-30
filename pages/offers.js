import React, { useState, useEffect } from "react";
import { connect } from "react-redux";
import Context from "../context/context";
import { useDispatch } from "react-redux";
import _JSXStyle from "styled-jsx/style";
import Head from "next/head";

// Services Components
import { getMegaMenu } from "../services/menu";
import { setCookie, getCookiees, getLocalStorage } from "../lib/session";

// Imported Components
import Wrapper from "../hoc/wrapper";
import NewMegaMenu  from "../containers/mega-menu/home-megaMenu";
import CustomHead from "../components/html/head";
import Header from "../containers/header/header";
import SubFooter from "../components/subfooter/home-subFooter";
import EcomNewHeader from "../containers/header/Ecom-header";

// Lister Module
import { RESIZE } from "../listeners/listener";
import { attachListener } from "../lib/eventManagement";
import { API_PY_URL, LARGE_SIZE, STORE_CATEGORY_ID } from "../lib/config";
import { detectDevice } from "../lib/platform/detect-device";
import { getUserProfile } from "../redux/actions/profile/profile";
import { getCartAction } from "../redux/actions/cart/cart";
import OfferIndex from "../containers/offerIndex/offerIndex";
import { ParseToken } from "../lib/parsers/token-parser";
import { SET_MEGA_MENU_DATA } from "../redux/actions/actionTypes";

const Offers = (props) => {
  const { offerData, isMobileViewServer } = props;
  const [menu, setmenu] = React.useState([]);
  const [loading, setloading] = React.useState(false);
  const [tabwidth, setTabWidth] = React.useState(1200);
  const [header, setheader] = React.useState("");
  const [loaded, setloaded] = React.useState(false);
  const dispatch = useDispatch();


  useEffect(() => {
    setCookie("flowtype", 9); // Cookie for Flow Type Checking
    setCookie("service", "outnet");
    setCookie("catId", "620cbd0bd3f999273e4839b3");
    setheader(JSON.parse(getLocalStorage("header")) || {});
    setloaded(true);

    attachListener(window, RESIZE, handleResize); // attach event listeners
    setCurrentWindowSize(); // setup current window size on load
    dispatch(getUserProfile()); // Action Dispatch for Profile
    dispatch(getCartAction()); // Action Dispatch for Cart
    if(props.megaMenu && props.megaMenu.length > 0){
      setmenu(props.megaMenu);
      setloading(true);
    } else {
      getMegaMenu()
        .then((data) => {
          let responce = data && data.data && data.data.data;
          dispatch({type: SET_MEGA_MENU_DATA, data: responce});
          setmenu(responce);
          setloading(true);
        })
        .catch((err) => {
          setmenu([]);
          setloading(true);
        });
    }
  }, []);

  const handleResize = () => {
    setTabWidth(window.outerWidth);
  };

  const setCurrentWindowSize = () => {
    setTabWidth(window.outerWidth);
  };

  if (isMobileViewServer) {
    // if (tabwidth < MOBILE_SIZE) {
    return (
      <Wrapper>
        {/* <Head>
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
        </Head> */}
        <Context.Provider value={{ locale: props.locale }}>
          {/* Seo header Module */}
          <CustomHead />

          {/* Header Module */}
          <EcomNewHeader
            isLoaded={true}
            cartProducts={props.cartProducts}
            newEcom={true}
            menu={menu}
            isMobile={true}
            userProfileData={props.userProfileData}
            loading={loading}
          />
          {/* {loaded ? <OfferIndex offerData={offerData} /> : ""} */}
          {/* Body Module */}

        </Context.Provider>
      </Wrapper>
    );
  } else {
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

        <Context.Provider value={{ locale: props.locale }}>
          <div>
            {/* Seo header Module */}
            <CustomHead />

            {/* Header Section */}
            <Header
              profile={true}
              HomeBtn={true}
              newEcom={true}
              ecomheader={header}
              tabwidth={tabwidth}
              menu={menu}
              userProfileData={props.userProfileData}
            />

            {/* Header Module */}
            {tabwidth < LARGE_SIZE ? (
              ""
            ) : (
              <NewMegaMenu menu={menu} newEcom={true} />
            )}

            {/* Body Module */}
            {loaded ? <OfferIndex offerData={offerData} /> : ""}

            {/* Footer Module */}
            <div className="pt-4">
              <SubFooter newEcom={true} />
            </div>
          </div>
        </Context.Provider>
      </Wrapper>
    );
  }
};

Offers.getInitialProps = async (ctx) => {
  let token = getCookiees("token", ctx.ctx.req);
  let isMobileViewServer = detectDevice(ctx.ctx);

  //   const guestSignInData = await initGuestData(ctx.ctx); // get the token data from guest/signIn api
  //   token =
  //     guestSignInData && guestSignInData.data && guestSignInData.data.token
  //       ? guestSignInData.data.token.accessToken
  //       : ""; // getting the token from guest signIn API.

  const offerPage = await fetch(
    API_PY_URL +
    `/get/all/sales?storeCategoryId=${STORE_CATEGORY_ID}&requestFrom`,
    {
      method: "get",
      headers: {
        "content-type": "application/json",
        authorization: ParseToken(token),
      },
    }
  );

  const offerData = await offerPage.json();

  return {
    isMobileViewServer: Boolean(isMobileViewServer),
    offerData: offerData,
  };
};

const mapStateToProps = (state) => {
  return {
    megaMenu: state.megaMenu,
    locale: state.locale,
    cartProducts: state.cartProducts,
    userProfileData: state.userProfileData,
  };
};

export default connect(mapStateToProps)(Offers);
