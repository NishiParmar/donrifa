import React, { useEffect, useState } from "react";
import _JSXStyle from "styled-jsx/style";
import CustomHead from "../components/html/head";
import { connect, useDispatch } from "react-redux";
import Head from "next/head";
import Context from "../context/context";
import Wrapper from "../hoc/wrapper";
import dynamic from "next/dynamic";
const Header = dynamic(
  () => import("../containers/header/home-header"),
  {
    ssr: false,
  }
);
import { RESIZE } from "../listeners/listener";
import { attachListener, removeListener } from "../lib/eventManagement";
import NewMegaMenu from "../containers/mega-menu/home-megaMenu.jsx";
import { getMegaMenu } from "../services/menu";
import { getLocalStorage, getCookie } from "../lib/session";
import StepparStep from "../containers/cart-web/stepper";
import CartProduct from "../containers/cart-web/cart-product";
import EmptyCheckout from "../containers/empty-screens/empty-checkout";
import { orderStatusUpdate } from "../services/order";
import { useRouter } from "next/router";
import { DEFAULT_LANGUAGE } from "../lib/config";
import { SET_MEGA_MENU_DATA } from "../redux/actions/actionTypes";

const Cart = (props) => {
  const [isMobileFromClient, setIsMobileFromClient] = useState(props.isMobileView);
  const [tabWidth, setTabWidth] = useState(1200);
  const [menu, setMenu] = useState([]);
  const [header, setHeader] = useState("");
  const dispatch = useDispatch();
  const router = useRouter();

  // Helper: Update order status
  const orderStatusUpdateFn = async (statusData) => {
    const lang = getCookie("lang") || DEFAULT_LANGUAGE;
    const orderStatusPayload = {
      orderId: getLocalStorage("orderId"),
      statusId: statusData,
      cartId: statusData === 3 ? getLocalStorage("cartId") : null,
    };


    try {
      const res = await orderStatusUpdate(orderStatusPayload, lang);
      console.log("Order update response:", res.data);
      return res.data;
    } catch (err) {
      console.error("Error updating order:", err);
    }
  };

  // Common init tasks
  const initializeCartPage = async () => {
    if (!props.cartData) {
      window.location.href = "/shipping-address";
      return;
    }

    attachListener(window, RESIZE, handleResize);
    window.scrollTo(0, 0);
    setTabWidth(window.outerWidth);

    setHeader(JSON.parse(getLocalStorage("header")) || {});

    if (props.megaMenu && props.megaMenu.length > 0) {
      setMenu(props.megaMenu);
    } else {
      try {
        const data = await getMegaMenu();
        const menuData = data?.data?.data || [];
        dispatch({ type: SET_MEGA_MENU_DATA, data: menuData });
        setMenu(menuData);
      } catch (err) {
        console.error("Failed to load mega menu:", err);
        setMenu([]);
      }
    }
  };

  // Effect: Run once on mount or when flow changes
  useEffect(() => {
    const handleRedirectFlow = async () => {
      if (router.query.payment === "placetopay") {
        console.log("Redirect flow detected: cancel case");
        const res = await orderStatusUpdateFn(3);
        if (res?.status === "success") {
          await initializeCartPage();
        }
      } else {
        initializeCartPage();
      }
    };

    if (router.isReady) handleRedirectFlow();

    return () => {
      removeListener(window, RESIZE, handleResize);
    };
  }, [router.isReady, router.query.payment]);

  const handleResize = () => setTabWidth(window.outerWidth);

  const { locale, cartProducts } = props;

  return (
    <Wrapper>
      <Head>
        <script src="https://checkout.razorpay.com/v1/checkout.js"></script>
      </Head>

      <CustomHead />

      {!isMobileFromClient ? (
        <Context.Provider value={{ locale }}>
          <Header
            profile
            HomeBtn
            newEcom
            ecomheader={header}
            menu={menu}
            userProfileData={props.userProfileData}
          />
          <NewMegaMenu menu={menu} newEcom />
          {cartProducts && cartProducts.length > 0 ? (
            <>
              <StepparStep activelink="2" href="secure-checkout" />
              <CartProduct checkOut />
            </>
          ) : (
            <div className="EmptyCheckout">
              <div className="mt-3 col-7 text-center">
                <EmptyCheckout message={locale?.locale} locale={locale} />
              </div>
            </div>
          )}
        </Context.Provider>
      ) : (
        <Context.Provider value={{ locale }}>{/* Mobile cart */}</Context.Provider>
      )}

      <style jsx>{`
        .EmptyCheckout {
          display: flex;
          justify-content: center;
          align-items: center;
          height: 100vh;
        }
      `}</style>
    </Wrapper>
  );
};

Cart.getInitialProps = async (ctx) => {
  const ua = ctx.ctx.req
    ? ctx.ctx.req.headers["user-agent"]
    : navigator.userAgent;
  const isMobileView = /Android|BlackBerry|iPhone|iPad|iPod|Opera Mini|IEMobile|WPDesktop/i.test(
    ua
  );
  return { isMobileView };
};

const mapStateToProps = (state) => ({
  megaMenu: state.megaMenu,
  selectedLang: state.selectedLang,
  locale: state.locale,
  userProfileData: state.userProfileData,
  cartData: state.cartData,
  cartProducts: state.cartProducts,
});

export default connect(mapStateToProps)(Cart);