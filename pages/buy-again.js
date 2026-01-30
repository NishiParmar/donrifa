import React, { useEffect } from "react";
import _JSXStyle from "styled-jsx/style";
import CustomHead from "../components/html/head";
import { connect, useDispatch, useSelector } from "react-redux";

// Content Components
import Context from "../context/context";
import Wrapper from "../hoc/wrapper";
import Header from "../containers/header/header";
// Imported Components
import CartMobile from "./cart-mobile";
import { RESIZE } from "../listeners/listener";

// Actions
import { getCartAction } from "../redux/actions/cart/cart";
import { redirectIfNotAuthenticatedOrder } from "../lib/auth/auth";
import { attachListener, removeListener } from "../lib/eventManagement";
import NewMegaMenu  from "../containers/mega-menu/home-megaMenu";
import EmptyCheckout from "../containers/empty-screens/empty-checkout";
import EcomNewHeader from "../containers/header/Ecom-header";
// Images && Color
import {
    API_PY_URL,
    API_NY_URL,
    MOBILE_SIZE,
    LARGE_TAB_SIZE,
    AUTH_PASS,
    THEME_COLOR,
    DEFAULT_HEADER_PADDING,
} from "../lib/config";
import { getMegaMenu } from "../services/menu";
import { getLocalStorage, setLocalStorage } from "../lib/session";
import StepparStep from "../containers/cart-web/stepper"
import CartProduct from "../containers/cart-web/cart-product"
import Subfooter from "../components/subfooter/home-subFooter";
import { getUserProfile } from "../redux/actions/profile/profile";
import BuyAgainSub from "../containers/buy-again/buy-again"
import BuyAgainWeb from "../containers/buy-again/buy-again-web"
import { getRecentlyBought } from "../services/categories";
import { SET_MEGA_MENU_DATA } from "../redux/actions/actionTypes";
const BuyAgain = (props) => {


    const [isMobileFromClient, setIsMobileFromClient] = React.useState(props.isMobileView)
    const [tabwidth, setTabWidth] = React.useState(1200);
    const [menu, setmenu] = React.useState([]);
    const [header, setHeader] = React.useState('')
    const [BuyAgain, setBuyAgain] = React.useState('')
    const [productLoading, setproductLoading] = React.useState(true)
    const dispatch = useDispatch();
    useEffect(() => {


        attachListener(window, RESIZE, handleResize); // attach event listeners
        window.scrollTo(0, 0)
        handleBuyAgain()
        setCurrentWindowSize(); // setup current window size on load
        setHeader(JSON.parse(getLocalStorage("header")) || {})
        dispatch(getUserProfile()); // Action Dispatch for Profile
        dispatch(getCartAction()); // Action Dispatch for Cart
        if(props.megaMenu && props.megaMenu.length > 0){
            setmenu(props.megaMenu);
          } else {
              getMegaMenu()
                  .then(data => {
                      const responce = data && data.data && data.data.data;
                      dispatch({type: SET_MEGA_MENU_DATA, data: responce})
                      setmenu(responce);      
                  })
                  .catch(err => {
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
    const handleBuyAgain = () => {
        getRecentlyBought().then((data) => {
            setBuyAgain(data?.data?.data?.list[0])
            setproductLoading(false)

        }).catch((err) => {
            setBuyAgain('')
            setproductLoading(false)
        })
    }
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
                        <BuyAgainWeb
                            productList={BuyAgain?.categoryData}
                            productLoading={productLoading}
                        />
                        <div className="pt-5">
                            <Subfooter />
                        </div>
                    </Context.Provider>
                </Wrapper>
            ) : (
                <Wrapper>
                    <Context.Provider value={{ locale: locale }}>
                        <EcomNewHeader
                            isLoaded={true}
                            cartProducts={props.cartProducts}
                            newEcom={true}
                            menu={menu}
                            isMobile={true}
                            userProfileData={props.userProfileData}
                            loading={true}
                            BuyAgain={true}
                        />
                        <BuyAgainSub
                            productList={BuyAgain?.categoryData}
                            productLoading={productLoading}
                        />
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
             .EmptyCheckout{
               display:flex;
               justify-content:center;
               align-items:center;
               height:100vh;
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
                color: #7B7B7B;
              }

              .cartpro_seller span:nth-child(1) {
                font-size: 14px;
                color: #7B7B7B;
                text-transform: uppercase;
              }

              .cartpro_seller span:nth-child(2) {
                font-size: 14px;
                color: #20296E;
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
}
BuyAgain.getInitialProps = async ctx => {
    let isMobileView = (
        ctx.ctx.req ? ctx.ctx.req.headers["user-agent"] : navigator.userAgent
    ).match(
        /Android|BlackBerry|iPhone|iPad|iPod|Opera Mini|IEMobile|WPDesktop/i
    );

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
        cartProducts: state.cartProducts
    };
};

export default connect(mapStateToProps)(BuyAgain);
