import React, { useEffect } from "react";
import _JSXStyle from "styled-jsx/style";
import CustomHead from "../components/html/head";
import { connect, useDispatch } from "react-redux";

// Content Components
import Context from "../context/context";
import Wrapper from "../hoc/wrapper";
import Header from "../containers/header/home-header";
// Imported Components
import CartMobile from "./cart-mobile";
import { RESIZE } from "../listeners/listener";

// Actions
import { attachListener } from "../lib/eventManagement";
import NewMegaMenu from "../containers/mega-menu/home-megaMenu";
// Images && Color
import {
  DEFAULT_HEADER_PADDING,
} from "../lib/config";
import { getMegaMenu } from "../services/menu";
import { getLocalStorage } from "../lib/session";
import StepparStep from "../containers/cart-web/stepper";
import CartProduct from "../containers/cart-web/cart-product";
import { SET_MEGA_MENU_DATA } from "../redux/actions/actionTypes";

const Cart = (props) => {
  const [isMobileFromClient, setIsMobileFromClient] = React.useState(
    props.isMobileView
  );
  const [tabwidth, setTabWidth] = React.useState(1200);
  const [menu, setmenu] = React.useState([]);
  const [header, setHeader] = React.useState("");
  const dispatch = useDispatch(); 
  useEffect(() => {
    attachListener(window, RESIZE, handleResize); // attach event listeners
    window.scrollTo(0, 0);
    setCurrentWindowSize(); // setup current window size on load
    setHeader(JSON.parse(getLocalStorage("header")) || {});
    if(props.megaMenu && props.megaMenu.length > 0){
      setmenu(props.megaMenu);
    } else {
      getMegaMenu()
        .then((data) => {
          let responce = data && data.data && data.data.data;
          dispatch({type: SET_MEGA_MENU_DATA, data: responce});
          setmenu(responce);
        })
        .catch((err) => {
          setmenu([]);
        });
    }
  }, []);

  const handleResize = () => {
    setTabWidth(window.outerWidth);
  };
  const setCurrentWindowSize = () => {
    setTabWidth(window.outerWidth);
  };

  const { locale, cartProducts, currentLocation } = props;

  return (
    <Wrapper>
      {/* <PIXEL3 name="FACEBOOK_PIXEL_3" /> */}
      <CustomHead />

      {!isMobileFromClient ? (
        <Wrapper>
          <Context.Provider value={{ locale: locale }}>
            <Header
              profile={true}
              HomeBtn={true}
              newEcom={true}
              ecomheader={header}
              menu={menu}
              userProfileData={props.userProfileData}
            />

            <NewMegaMenu menu={menu} newEcom={true} />
            <StepparStep activelink={"1"} href="shipping-address" />
            <CartProduct shipping={true} href="/secure-checkout" promo={true} />
          </Context.Provider>
        </Wrapper>
      ) : (
        <Wrapper>
          <Context.Provider value={{ locale: locale }}>
            <CartMobile />
          </Context.Provider>
        </Wrapper>
      )}

      <style jsx>
        {`
          .Cart_Continer {
            background: #f2f2f2;
            padding-top: ${DEFAULT_HEADER_PADDING};
            // height: 100vh;
          }

          .cart_header h5 {
            //font-weight: 600;
            font-size: 18px;
          }

          .cart_box {
            background: #fff;
            box-shadow: 0px 1px 6px rgba(0, 0, 0, 0.1);
          }

          .cartpro_header h4 {
            font-size: 20px;
            font-weight: normal;
          }

          .cartpro_header p {
            font-size: 12px;
            color: #7b7b7b;
          }

          .cartpro_seller span:nth-child(1) {
            font-size: 14px;
            color: #7b7b7b;
            text-transform: uppercase;
          }

          .cartpro_seller span:nth-child(2) {
            font-size: 14px;
            color: #20296e;
          }

          .cart_empty {
            clear: both;
            font-size: 14px;
            cursor: pointer;
          }

          .cartPrice p {
            border-bottom: 1px solid #bababa;
            font-size: 18px;
            //font-weight: 600;
          }

          .cart_pricing p {
            color: #000000;
            font-size: 14px;
            // font-weight: 500;
            margin-bottom: 5px !important;
          }

          .cart_terms p {
            color: #979797;
            font-size: 12px;
          }
        `}
      </style>
    </Wrapper>
  );
};
Cart.getInitialProps = async (ctx) => {
  let isMobileView = (
    ctx.ctx.req ? ctx.ctx.req.headers["user-agent"] : navigator.userAgent
  ).match(/Android|BlackBerry|iPhone|iPad|iPod|Opera Mini|IEMobile|WPDesktop/i);

  // if (redirectIfNotAuthenticatedOrder(ctx.ctx)) {
  //   return {};
  // }

  return {
    isMobileView: Boolean(isMobileView),
  };
};
const mapStateToProps = (state) => {
  return {
    megaMenu: state.megaMenu,
    selectedLang: state.selectedLang,
    locale: state.locale,
    userProfileData: state.userProfileData,
  };
};

export default connect(mapStateToProps)(Cart);
