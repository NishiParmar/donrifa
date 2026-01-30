import React from "react";

import _JSXStyle from "styled-jsx/style";
import Router from "next/router";
import dynamic from "next/dynamic";
import PopperMenu from "../components/poper-menu/poper-menu";
// Material-UI Components
import { withStyles } from "@material-ui/core/styles";
import { Breadcrumbs, Paper } from "@material-ui/core";
import NavigateNextIcon from "@material-ui/icons/NavigateNext";
// Redux Compoents
import { connect } from "react-redux";
import { FacebookIcon, EmailIcon, WhatsappIcon, EmailShareButton, WhatsappShareButton } from "react-share";
import ProductImageSection from "../components/ProductPDP/ImgSection";
import Image from "../components/image/image";
// Actions
import CustomLink from "../components/link/link";
import Authmodals from "../containers/authmodals/index";
import SubFooter from "../components/subfooter/home-subFooter";
// Content Components
import Wrapper from "../hoc/wrapper";
import { CountPercentage, convertToFloat } from "../lib/math/convertToFloat";
import { manageUserCart } from "../lib/cart/cart-operation";
import { TinyButton as ScrollUpButton } from "react-scroll-up-button";
import { getUserType } from "../lib/user-actions/getUserType";
import { addToCartAction, setActionCart, getCartAction, getCartInventory } from "../redux/actions/cart/cart";
import { getLocalStorage, setCookie } from "../lib/session";

import MainModel from "../components/model/model";

const NewStepperRaffeles = dynamic(() => import("../components/DonRifa-stepper/newStepper-raffeles"),{ ssr: false })
const Button = dynamic(() => import("@material-ui/core/Button"),{ ssr: false });
const CircularProgressBar = dynamic(() => import("../containers/circularProgress/circular-progress"),{ ssr: false })
const Rules = dynamic(() => import("../containers/raffles-rules/RulesModel"),{ ssr: false });

const FacebookProvider = dynamic(
  () => import("react-facebook").then(mod => mod.FacebookProvider),
  { ssr: false }
);

const ShareButton = dynamic(
  () => import("react-facebook").then(mod => mod.ShareButton),
  { ssr: false }
);

// Img && Color
import {
  APP_NAME,
  DEFAULT_CURRENCY,
  THEME_COLOR,
  DARK_GREY,
  WHITE_COLOR,
  FONT_FAMILY,
  DISTRIBUTOR_TYPE,
  ADD_TO_CART_ICON,
  BLACK_COLOR,
  NEW_SHARE,
  FB_APP_ID,
  GREEN_COLOR,
  FONT_FAMILY_LIGHT,
  NORMAL_TICKET,
  SELECTED_TICKET,
  FONT_FAMILY2,
  BebasNeue_REGULAR,
  clanpro_narrmedium,
  STORE_CATEGORY_ID,
  TICEKT_PROFILE,
  FONT_FAMILY_IM,
  YELLOW_BG_COLOR,
  DEFAULT_LANGUAGE,
  YelloW_Color,
  TRIGGER_ORDER,
  DEBIT_TICKET,
  IS_ORDER,
  DEFAULT_LONG,
  DEFAULT_LAT,
} from "../lib/config";
import { GiveDayfromTime, GiveHourfromTime, GiveMinutesfromTime, GiveSecondfromTime } from "../lib/date-operation/date-operation";
import { getCartProductQtyPDP, getCartProductticketQtyPDP, getTicketQtyFromMap } from "../lib/cart/getCartProductData";
import QuationAnswer from "../containers/pdp-sections/QuationAnswer";
import { parseStringToHtml } from "../lib/parsers/html-parser";
// import { getConfigRaffelesRulesData } from "../services/custServices";
import Model from "../components/model/model";
import QuationAnswerRafflese from "../containers/pdp-sections/QuationAnswerRafflese";
import { getCookie } from "../lib/session";
import { ticketWalletBalance, updateTicketWalletBalance } from "../services/ticketWallet";
import Highlights from "../containers/pdp-sections/highlights";
import { getUserId } from "../lib/user-actions/getUserId";
import { postOrder, orderStatusUpdate } from "../services/order";
import { getMyIP } from "../lib/platform/user-platform-data";
import { getAddress } from "../services/address";
import { ContactsOutlined } from "@material-ui/icons";
import { trackPurchase } from "../lib/fbPixel";
import { isUserLoggedIn } from "../lib/user-actions/isUserLoggedIn";
const styles = (theme) => ({
  breadCrumbsRoot: {
    justifyContent: "center",
    flexWrap: "wrap",
  },
  selectEmpty: {
    margin: 0,
    minWidth: 100,
  },
  root: {
    display: "flex",
    flexWrap: "wrap",
  },
  formControl: {
    margin: 0,
    minWidth: 100,
    fontSize: "12px",
    // width: 70,
    "&:focus": {
      outline: "none",
    },
  },
  selectEmpty: {
    marginTop: 0,
    border: "1px solid #d7d6d6",
    // padding: "15px 20px",
    textAlign: "center",
    height: "48px",
    minWidth: "130px",
    borderRadius: "33px",
    fontSize: "12px",
    fontWeight: 500,
    fontFamily: FONT_FAMILY,
    "& ::before": {
      left: "19px",
      right: "19px",
    },
    "& :before": {
      left: "19px",
      right: "19px",
    },
    "& :hover:not(.Mui-disabled):before": {
      left: "19px",
      right: "19px",
    },
  },
  buttoncart: {
    margin: "0",
    background: `${THEME_COLOR} !important`,
    boxShadow: "none !important",
    fontFamily: FONT_FAMILY,
    fontWeight: 400,
    borderRadius: "4px",
    fontSize: "0.922vw",
    height: "2.962vw",
    textTransform: "uppercase",
    width: "100% !important",
    "&:hover": {
      background: `${THEME_COLOR} !important`,
      opacity: 0.8,
      transition: "0.3s",
    },
  },
  productBtn: {
    margin: "0",
    padding: "7px 30px",
    background: `${WHITE_COLOR}!imporatnt`,
    border: `1px solid #3e3a3a`,
    color: `${THEME_COLOR} !important`,
    width: "100% !important",
    height: "2.962vw",
    boxShadow: "none !important",
    fontSize: "0.922vw",
    fontFamily: FONT_FAMILY,
    borderRadius: "4px",
    "&:hover": {
      background: `${WHITE_COLOR} !important`,
      opacity: 0.8,
      transition: "0.3s",
    },
  },
  notifyBtn: {
    margin: "0",
    padding: "12px 25px",
    background: THEME_COLOR,
    borderRadius: "4px",
    boxShadow: "none !important",
    fontSize: "0.922vw",
    fontFamily: FONT_FAMILY,
    fontWeight: 400,
    textTransform: "capitalize",
    "&:hover": {
      background: THEME_COLOR,
      opacity: 0.8,
      transition: "0.3s",
    },
  },
  leftIcon: {
    marginRight: theme.spacing.unit,
  },
});

class ProductRaffeles extends React.Component {
  state = {
    ProductLoad: "",
    openRulesModel: false,
    color: "",
    moreDetails: false,
    ProductAddCart: false,
    trigger: 2,
    searchName: "",
    tabsdata: false,
    hover: 0,
    imgThumbs: [],
    open: false,
    skip: 0,
    limit: 5,
    ProductThumbImg:
      this.props.productDetail && this.props.productDetail.data && this.props.productDetail.data[0] && this.props.productDetail.data[0].images[0]
        ? this.props.productDetail.data[0].images[0]
        : this.props.productDetail && this.props.productDetail.data && this.props.productDetail.data[0] && this.props.productDetail.data[0].mobileImage[0]
          ? this.props.productDetail.data[0].mobileImage[0]
          : "",
    ProductData: this.props.productDetail && this.props.productDetail.data && this.props.productDetail.data[0] ? this.props.productDetail.data[0] : null,
    walletDetail: {},
    Loding: false,
    isLoggedIn: false,
    isLessTicket: false,
    showManageAddressModal: false,
    isTicketPurchase: false,
    actualBalance: 0,
    ConfirmModel: false,
    isNoticket: false,
    isRules: false,
    currentProductQtyValue: 0,
    latestCartProducts: [],
    addToCartOnId: null,
    loadFacebook: false,
    selectedVarient:null,
    isFreeVarientPurchase:false
  };


  componentDidMount() {
    const { productDetail } = this.props
    let ProductData = productDetail?.data;
    this.setupDefaultVariants(ProductData);
    this.handleGetRules();
    this.handleQuetions(0, 5);
    this.setState({ isLoggedIn: getCookie('uid') ? true : false });
    if (getCookie('token') && getCookie('uid')) {
      this.handleTicketWallet();
      this.handleUserAddress();
      this.fetchLatestCart();
    }

    // User to Get the Current Path URL
    this.setState(
      {
        campaignId: ProductData?.campaignId,
        productid: Router.query.pid,
        cpid: Router.query.cpid,
        fbShareUrl: window.location.href,
        ProductLoad: true
      });

    this.props.onRef ? this.props.onRef(this) : "";

  }

  // Fetch latest cart data from API instead of Redux
  fetchLatestCart = async () => {
    try {
      const CartServices = await import('../services/cart');
      const cartResponse = await CartServices.getCart();
      // Safely extract sellers and products
      if (cartResponse?.data?.data?.sellers && Array.isArray(cartResponse.data.data.sellers)) {
        // Extract all products from all sellers into a flat array
        const allCartProducts = [];
        cartResponse.data.data.sellers.forEach((seller) => {
          if (seller && seller.products && Array.isArray(seller.products)) {
            allCartProducts.push(...seller.products);
          }
        });
        this.setState({ latestCartProducts: Array.isArray(allCartProducts) ? allCartProducts : [] });
        if(this.state.isFreeVarientPurchase || this.state.isTicketPurchase)
        setTimeout(() => {
          this.handleCheckout();
        }, 1000);
      } else {
        console.warn('Cart response structure invalid, setting empty latestCartProducts');
        this.setState({ latestCartProducts: [] });
      }
    } catch (error) {
      console.error('Error fetching latest cart:', error);
      this.setState({ latestCartProducts: [] });
    }
  }

  componentDidUpdate(prevProps, prevState) {
    // If cart or selected ticket changed, recompute the current product qty value
    if (
      prevState.latestCartProducts !== this.state.latestCartProducts ||
      prevState.DefaultTicektId !== this.state.DefaultTicektId
    ) {
      this.updateCurrentQtyValue();
    }
  }

  // Update current quantity value based on selected ticket using latest cart data
  updateCurrentQtyValue = () => {
    // Use latest cart data with defensive checks, fallback to Redux cartProducts
    let activeCartProducts = [];
    if (this.state.latestCartProducts && Array.isArray(this.state.latestCartProducts) && this.state.latestCartProducts.length > 0) {
      activeCartProducts = this.state.latestCartProducts;
    } else if (this.props.cartProducts && Array.isArray(this.props.cartProducts)) {
      activeCartProducts = this.props.cartProducts;
    }

    // Only proceed if we have valid cart products
    if (activeCartProducts.length === 0) {
      this.setState({ currentProductQtyValue: 0, addToCartOnId: null });
      return;
    }

    // Get all ticket quantities
    const ticketQtyMap = getCartProductticketQtyPDP(
      activeCartProducts,
      this.props.productDetail?.data
    );
    //console.log('ticketQtyMap =>', ticketQtyMap);
    // Get quantity for currently selected ticket
    const qtyObj = getTicketQtyFromMap(ticketQtyMap, this.state.DefaultTicektId);
    const qtyVal = qtyObj?.quantity?.value || qtyObj || 0;

    // console.log("Changed to ticket:", this.state.DefaultTicektId, "Qty:", qtyVal);


    if (qtyVal !== this.state.currentProductQtyValue) {
      this.setState({ currentProductQtyValue: qtyVal, addToCartOnId: qtyObj?.addToCartOnId || null });
      //console.log("Updated currentProductQtyValue to:", qtyVal);
      // console.log("addToCartOnId:", qtyObj?.addToCartOnId || null);
      // console.log("Active Cart Products:", activeCartProducts);
    }
  }

  // handleGetRules = () => {
  //   getConfigRaffelesRulesData()
  //     .then((res) => {
  //       this.setState({ Raffelesrules: res.data.data?.raffleRulesObj, RaflesData: res.data.data });
  //     })
  //     .catch((err) => {
  //       this.setState({ Raffelesrules: {}, RaflesData: {} });
  //     });
  // };

  handleGetRules = () => {
    const { productDetail } = this.props
    let ProductData = productDetail?.data;
    if (ProductData && ProductData?.rulesOfTheDraw) {
      this.setState({
        Raffelesrules: ProductData.rulesOfTheDraw,
        RaflesData: ProductData.rulesOfTheDraw,
      });
    } else {
      this.setState({ Raffelesrules: {}, RaflesData: {} });
    }
  };

  // Open / Close Cart Drawer Module
  handleCart = () => {
    // this.setState({ cartOpen: !this.state.cartOpen });
    Router.push("/cart");
  };



  // Addto Cart Module
  addToCart = (event, operationType, Product, myCart, newQuantity, callback, currentQty) => {
    if(this.state.selectedVarient.price > 0 || this.state.isFreeVarientPurchase){
       if (currentQty && currentQty > 0 && !this.state.isTicketPurchase) {
        Router.push("/cart");
        // this.setState({ cartOpen: !this.state.cartOpen });
        return;
      }
      if (!isUserLoggedIn() && !getCookie('uid') && this.state.selectedVarient.price == 0) {
          this.handleAuthOpen();
          return
      }
     
          
          let pdpProdData = {
            ...Product,
            childProductId: Product?.childProductId,
            ticketId: this.state.DefaultTicektId,
            unitId: Product?.unitId,
            campaignId: this.state.campaignId,
            countryId: getCookie("C_id") || "633a6c3dd17f0000ea00102e"

          };

          let { userProfileData } = this.props;
          let isDistributor = getUserType(userProfileData) == DISTRIBUTOR_TYPE && Product.mouData && Product.mouData.mouQty ? true : false;
          let finalQty = isDistributor ? Product.mouData.mouQty : 1;
            this.setState({currentProductQtyValue: finalQty});
          // After calling manageUserCart, refetch cart data
          manageUserCart(event, 0, pdpProdData, myCart, finalQty, this.props.dispatch, "PDP", (this.state.selectedTicket && this.state.isTicketPurchase ? this.state.selectedTicket : ""))
          .then(() => {
              if(this.state.selectedVarient.price == 0 || this.state.isTicketPurchase){
                this.fetchLatestCart();
              }
            })
            .catch(() => {
              this.setState({ ConfirmModel: false ,isFreeVarientPurchase: false});
                this.setState({currentProductQtyValue: 0});
            });
       
    }else{
      this.setState({ isFreeVarientPurchase: true, ConfirmModel: true });
    }
  };

  handleAuthOpen = () => {
    this.AuthRef.openAuthmodal();
  };

  handleAddItemCart = (data, action, modifyOperator, qty, addOns, isChildUpdate, status) => {
    const { restaurantData, myCart } = this.props;
    // console.log(currentProductQty);
    let newQty = 1;
    if (action == 2) {
      if (modifyOperator == 0) {
        newQty = qty - 1;
      } else {
        newQty = qty + 1;
      }
    }
    this.setState({
      currentProductQtyValue: newQty,
    });
    
    let payload = {
      storeCategoryId: STORE_CATEGORY_ID,
      productId: data.childProductId,
      centralProductId: data.parentProductId,
      unitId: data.unitId,
      storeId: data.storeId,
      action: newQty == 0 ? 3 : action,
      newQuantity: newQty,
      storeTypeId: 1,
      typeOfCart: 1,
      cartType: 2,
      offers: data.offers,
      cartStatus: status,
      ticketId: this.state.DefaultTicektId && !this.state.selectedTicket ? this.state.DefaultTicektId : '',
      campaignId: this.state.campaignId,
      countryId: getCookie("C_id") || "633a6c3dd17f0000ea00102e",
      walletTickets: this.state.selectedTicket && this.state.isTicketPurchase ? this.state.selectedTicket : "",
      addToCartOnId: this.state.addToCartOnId
        ? String(this.state.addToCartOnId)
        : "",
    };

    if (data && data.addToCartOnId != undefined) {
      payload.addToCartOnId = data && data.addToCartOnId.toString();
    }

    if (addOns && (action == 1 || action == 5)) {
      payload.newAddOns = addOns;
    }

    if (action == 5 && this.state.customItem && this.state.customItem.addOnId && this.state.customItem.addOnId.addToCartOnId && this.state.customItem.addOnId.addToCartOnId != "") {
      payload.addToCartOnId = this.state.customItem.addOnId.addToCartOnId.toString();
    }

    if (isChildUpdate == true && payload.action == 5 && this.state.currentProductId != this.state.prevProductId) {
      payload.action = 6;
      payload.oldProductId = this.state.prevProductId;
      payload.productId = this.state.currentProductId;
    }

    console.log("cart payload", payload);

    // Checking Addons Avaible or Not
    data && data.addOnsCount == "true"
      ? this.setState(
        {
          editValidatePopup: true,
        },
        () => {
          this.props.dispatch(addToCartAction(payload));
          // Refetch cart data after dispatching action
          setTimeout(() => this.fetchLatestCart(), 500);
        }
      )
      : this.setState(
        {
          editValidatePopup: false,
        },
        () => {
          this.props.dispatch(addToCartAction(payload));
          // Refetch cart data after dispatching action
          setTimeout(() => this.fetchLatestCart(), 500);
        }
      );
  };

  //  THis Function is Setup the main image based on the hovered Image
  handleThumbnailHover = (url, thumbsIndex) => {
    this.setState({ hover: thumbsIndex, currentImage: url });
    let element = document.getElementById("imageZoom");
    element?.classList.remove("fade-in-hello");
    setTimeout(() => {
      element?.classList.add("fade-in-hello");
    }, 10);
  };

  //  This Function return a CountDown UI.
  CountDown = (endTimeStamp) => {
    const { timer, locale } = this.props;
    let countDown = endTimeStamp - timer;
    return (
      <Wrapper>
        {/* Timer */}
        {timer && (
          <Wrapper>
            <div className="w-100 px-1 d-flex timer">
              <div className="coundDown">
                <div className="day back">
                  <div className="under_time px-2 py-0">{GiveDayfromTime(countDown)}</div>
                  <div className="common text-center py-0">{locale?.days}</div>
                </div>
              </div>
              <div className="coundDown">
                <div className="day back">
                  <div className="under_time px-2 py-0">{GiveHourfromTime(countDown)}</div>
                  <div className="common text-center py-0">{locale?.hrs}</div>
                </div>
              </div>
              <div className="coundDown">
                <div className="day back">
                  <div className="under_time px-2 py-0">{GiveMinutesfromTime(countDown)}</div>
                  <div className="common text-center py-0">{locale?.mins}</div>
                </div>
              </div>
              <div className="coundDown">
                <div className="day back">
                  <div className="under_time px-2 py-0">{GiveSecondfromTime(countDown)}</div>
                  <div className="common text-center py-0">{locale?.sec}</div>
                </div>
              </div>
            </div>
          </Wrapper>)}

        <style jsx>
          {`
              .coundDown {
                padding: 2px;
                width: 25%;
              }
              .back {
                background: #f6cb02;
              }
              .timer {
                align-items: end;
              }
              .under_time {
                display: flex;
                align-items: flex-end;
                justify-content: center;
                // font-weight: bold;
                font-size: 30px;
                font-family: ${FONT_FAMILY2};
              }
              .common {
                // font-weight: bold;
                font-size: 16px;
                text-transform: uppercase;
                font-family: ${FONT_FAMILY2};
              }
            `}
        </style>
      </Wrapper>
    );
  };

  //  This Function is return Stapper UI
  stapperUI = (data) => {
    return (
      <Wrapper>
        <NewStepperRaffeles stapperData={data} />
      </Wrapper>
    )
  }

  // This function is Set Data for Stapper
  getStepperData = () => {
    const {
      productDetail,
    } = this.props;
    let ProductData = productDetail?.data;

    let WinnerData = ProductData;
    let entries;
    if (WinnerData) {
      entries = Object?.entries(WinnerData)
      let getKeys = ['startDateTimeStemp', 'drawDateTimeStemp', 'firstEndDateTimeStemp', 'secondParticipationDateTimeStemp', 'thirdParticipationDateTimeStemp']
      let data = entries.map(([key, val] = entry) => {
        let isActive = true;
        if (key === "firstEndDateTimeStemp") {
          isActive = true
        }
        else if (key === "secondParticipationDateTimeStemp") {
          isActive = WinnerData.isSecondParticipation
        }
        else if (key === "thirdParticipationDateTimeStemp") {
          isActive = WinnerData.isThirdParticipation
        }
        return getKeys.includes(key) ? { key, date: val, isActive } : undefined;
      }).filter((item) => item)
      return data;
    } else {
      return null;
    }



  }

  //  This Function is used to set Default Ticket in PDP Page
  setupDefaultVariants = (ProductData) => {
    let selectedTicket;

    let finalUnitsArray = ProductData?.tickets && ProductData?.tickets?.length > 0 && ProductData.tickets
    finalUnitsArray && finalUnitsArray?.map((Ticekts, index) => {
      if (index == 0) {
        selectedTicket = Ticekts
      }
    })
    console.log('selectedTicket details=>', selectedTicket);

    this.setState({
      DefaultTicektId: selectedTicket?.ticketId,
      selectedTicket: 0,
      isLessTicket: false,
      selectedVarient :selectedTicket

    });
  };

  //  This Function is used  to change Ticket in PDP page
  changeTicket = (Ticket) => {
    const { getCartProductticketQtyPDP, getTicketQtyFromMap } = require('../lib/cart/getCartProductData');

    // Use latest cart data, fallback to Redux
    const activeCartProducts = this.state.latestCartProducts.length > 0
      ? this.state.latestCartProduct
      : this.props.cartProducts;


    // Get all ticket quantities
    const ticketQtyMap = getCartProductticketQtyPDP(
      activeCartProducts,
      this.props.productDetail?.data
    );

    // console.log('ticketQtyMap on ticket change =>', ticketQtyMap);

    // Get quantity for the selected ticket
    const qtyObj = getTicketQtyFromMap(ticketQtyMap, Ticket.ticketId);
    const qtyVal = qtyObj?.quantity?.value || qtyObj || 0;

    // console.log("Changed to ticket:", Ticket.ticketId, "Qty:", qtyVal);

    this.setState({
      DefaultTicektId: Ticket.ticketId,
      // reset per-ticket UI state when switching tickets
      selectedTicket: 0,
      selectedVarient : Ticket,
      isTicketPurchase: false,
      isLessTicket: false,
      currentProductQtyValue: qtyVal,
      addToCartOnId: qtyObj?.addToCartOnId || null,
    });
  }

  //  This function return a progress bar UI need to pass percentage in this function
  CircularProgressBar = (progressPercentage, progressColor = '#2F2F2F') => {
    return (
      <Wrapper>

        <div className="circle-wrap">
          <div className="circle">
            <div className="mask half">
              <div className="fill" />
            </div>
            <div className="mask full">
              <div className="fill" />
            </div>
          </div>
          <div className="inside-circle" >
            {progressPercentage}{""} {"%"}
          </div>
        </div>
        <style jsx="true">
          {
            ` 
            .circle-wrap {
            margin: 0 auto;
            width: 70px;
            height: 70px;
            background: #BE9E09;
            border-radius: 50%;
            border: 1px solid ${progressColor};
            position: relative;
            }
            
            .circle-wrap .circle .mask,
            .circle-wrap .circle .fill {
            width: 70px;
            height: 70px;
            position: absolute;
            border-radius: 50%;
            }
            
            .mask .fill {
            clip: rect(0px, 35px, 70px, 0px);
            background-color: ${progressColor};
            }
            
            .circle-wrap .circle .mask {
            clip: rect(0px, 70px, 70px, 35px);
            }
            
            .mask.full,
            .circle .fill {
            animation: fill ease-in-out 1.5s;
            transform: rotate(${180 / (100 / (progressPercentage > 100 ? 100 : progressPercentage))}deg);
            }
            
            @keyframes fill{
            0% {
              transform: rotate(0deg);
            }
            100% {
              transform: rotate(${180 / (100 / (progressPercentage > 100 ? 100 : progressPercentage))}deg);
            }
            }
            .circle-wrap .inside-circle {
            width: 70%;
            height: 70%;
            border-radius: 50%;
            background: ${THEME_COLOR};
            position: absolute;
            font-family: ${FONT_FAMILY};

            font-size:12px;
            top: 50%;
            display: flex;
            justify-content: center;
            align-items: center;
            left: 50%;
            transform: translate(-50%, -50%);
            border: 1px solid ${progressColor};
            }
            `
          }

        </style>
      </Wrapper>

    )
  }

  handleQuetions = async (scroll) => {
    const questionServices = await import('../services/q-a');
    let payload;
    if (scroll) {
      this.setState({ skip: 0, limit: this.state.limit + 5 }, () => {
        if (this.state.penCount >= this.state.limit) {
          payload = {
            skip: this.state.skip,
            limit: this.state.limit,
            perentProductId: "",
            trigger: this.state.trigger,
            searchName: this.state.searchName,
            raffleId: this.state.campaignId,
          };
          questionServices.productQuetionsRaffles(payload).then((res) => {
            this.setState({
              Quations: res.data.data,
              count: res.data.count,
              penCount: res.data.penCount,
            });
          })
            .catch(() => {
              this.setState({ Quations: [], count: 0, penCount: 0 });
            });
        } else {
          this.setState({ stopApi: true });
        }
      });
    } else {
      payload = {
        skip: this.state.skip,
        limit: this.state.limit,
        perentProductId: "",
        trigger: this.state.trigger,
        searchName: this.state.searchName,
        raffleId: this.state.campaignId,

      };
      questionServices.productQuetionsRaffles(payload)
        .then((res) => {
          this.setState({
            Quations: res.data.data,
            count: res.data.count,
            penCount: res.data.penCount,
          });
        })
        .catch(() => {
          this.setState({ Quations: [], count: 0, penCount: 0 });
        });
    }
  };

  handleShowLessModule = async () => {
    const questionServices = await import('../services/q-a');
    this.setState({ skip: 0, limit: 5 }, () => {
      let payload = {
        skip: this.state.skip,
        limit: this.state.limit,
        perentProductId: Router.query.cpid,
        trigger: this.state.trigger,
        searchName: this.state.searchName,
        raffleId: this.state.campaignId,
      };
      questionServices.productQuetionsRaffles(payload)
        .then((res) => {
          this.setState({
            Quations: res.data.data,
            count: res.data.count,
            penCount: res.data.penCount,
            stopApi: false,
          });
        })
        .catch(() => {
          this.setState({ Quations: [], count: 0, penCount: 0 });
        });
    });
  };

  handleTrigger = (trigger) => {
    this.setState({ trigger: trigger }, () => {
      this.handleQuetions();
    });
  };

  handleSearchFiter = (e) => {
    this.setState({ searchName: e.target.value }, () => {
      this.handleQuetions();
    });
  };

  handleCross = () => {
    this.setState({ searchName: "" });
  }

  openAllDetails = () => {
    this.setState({ moreDetails: !this.state.moreDetails })
  }

  // This function is For open Rules model 

  handleRulesmodel = (isRule) => {
    this.setState({
      openRulesModel: !this.state.openRulesModel,
      isRules: isRule
    })
  }

  handleTicketWallet = () => {
    let lang = getCookie("lang") || DEFAULT_LANGUAGE;
    ticketWalletBalance(lang)
      .then((res) => {
        const { data } = res
        if (data) {
          this.setState({
            walletDetail: data?.data ? data?.data : '',
            Loding: false,
          })
          this.state.actualBalance = data?.data.ticketbalance;
          this.state.isNoticket = data?.data.ticketbalance == 0 ? true : false;
        }

      })
      .catch((err) => {
        console.log('error here>? =>', err);
      });

  }

  handleApply = (tickets) => {
    console.log('tickets =>', this.state.selectedTicket);

    this.state.walletDetail.ticketbalance = this.state.actualBalance - parseInt(this.state.selectedTicket)
    this.setState({ isTicketPurchase: true, ConfirmModel: true });
  }

  handleCheckout = async () => {
    const { cartData, myCart } = this.props;
    const deliveryAddress = cartData && cartData.deliveryAddress;
    const billingAddress = cartData && cartData.billingAddress;
    let myIp = await getMyIP();
    let OrderPayload = {
      cartId: myCart && myCart._id,
      addressId: deliveryAddress && deliveryAddress._id ? deliveryAddress._id : "",
      billingAddressId: this.state.checkedAddress
        ? deliveryAddress && deliveryAddress._id
          ? deliveryAddress._id
          : billingAddress && billingAddress._id
        : billingAddress && billingAddress._id
          ? billingAddress._id
          : "",
      coupon: cartData?.PromotionData ? cartData.PromotionData.promo_code : "",
      promoId: cartData?.PromotionData ? cartData.PromotionData.promo_id : "",
      discount: Number(0),
      latitude: getCookie("lat") ? getCookie("lat") : DEFAULT_LAT,
      longitude: getCookie("long") ? getCookie("long") : DEFAULT_LONG,
      ipAddress: myIp,
      storeType: 8,
      delivery: [],
      orderType: 2,
      extraNote: this.state.Notes ? this.state.Notes : "",
      tip: 0,
      orderImages: [],
      onlinePaymentMethod: 20, // For raffel free ticket
      payByRewardWallet: cartData && cartData.bonusPay ? true : false,
      cardId: '',
      paymentType: 1,
      payByWallet: cartData && cartData.Wallet ? true : false,
      userId: getUserId() || 1,
    };

    postOrder(OrderPayload)
      .then((data) => {
        setCookie("deliveryFeeCalculate", 0);
        setCookie(IS_ORDER, false);
        console.log('data =>', data);

        const OrderId = data && data.data && data.data.data ? data.data.data.orderId : "";
        console.log('OrderId =>', OrderId)
        if (OrderId) {
          if(this.state.isTicketPurchase){
            this.handleWalletPayment(OrderId, myCart);
          }

            trackPurchase({
              value: myCart.accounting.finalTotalMulti,       
              currency: myCart.currencyCode,    
              order_id: getLocalStorage('orderId'),
              payment_method: this.state.isTicketPurchase ? "Pay with Ticket" : "Purchase 0 price Raffle",      
              content_ids: myCart.sellers[0].products[0]._id,    
            });

          // Order Status Update after free ticket purchase
          let OrderStatusPayload = {
            orderId: OrderId,
            statusId: 7,
            cartId: myCart && myCart._id,
            campaignId: this.state.campaignId || '',
            freeTicketCount: this.state.selectedTicket || '0',
          };
          // console.log('OrderStatusPayload =>', OrderStatusPayload);
          orderStatusUpdate(OrderStatusPayload).then((res) => {
            //console.log('orderStatusUpdate res =>', res);
            this.props.dispatch(getCartAction());
            if(!this.state.isTicketPurchase){
                this.setState({ isTicketPurchase: false,ConfirmModel: false, isFreeVarientPurchase: false });
               Router.push("/thank-you")
            }

          }).catch(err => {
            // console.log('orderStatusUpdate err =>', err);
          });
        }
      }).catch(err => {
        console.log('err =>', err);
         this.setState({ isFreeVarientPurchase: false,isTicketPurchase: false,ConfirmModel: false ,currentProductQtyValue:0});
        this.throwErrorOrder(err.response);
      })
  };

  throwErrorOrder = (errData) => {
    switch (errData ? errData.status : "DEFAULT") {
      case 410:
        this.setState(
          {
            successMsg: null,
            actionErrMsg: errData.data.message,
            loadingMsg: null,
          },

        );
        break;
      case 404:
        this.setState(
          {
            successMsg: null,
            actionErrMsg:
              "Currently we are not delivering in your area, plz try with some other location.",
            loadingMsg: null,
          },

        );
        break;
      default:
        this.setState(
          {
            successMsg: null,
            actionErrMsg: errData && errData.data.message,
            loadingMsg: null,
          },

        );
        break;
    }
  };

  handleWalletPayment = async (OrderId, mycart) => {
    let lang = getCookie("lang") || DEFAULT_LANGUAGE;
    const walletPaymentPayload = {
      userId: getUserId() || 1,
      transactionType: DEBIT_TICKET,
      ticketCount: this.state.selectedTicket,
      trigger: TRIGGER_ORDER,
      description: "Transaction",
      notes: "Buy with Ticket",
      ticketId: "",
      raffleCampaignId: mycart.sellers[0].products[0].campaignId,
      orderId: OrderId,
    }
    updateTicketWalletBalance(walletPaymentPayload, lang)
      .then((res) => {
        const { data } = res
        console.log("datadata", data)
        Router.push("/thank-you")
      })
      .catch((err) => {
        console.log('error here>? =>', err);
      });
  }

  // Function to get Address
  handleUserAddress = () => {
    getAddress()
      .then((data) => {
        console.log('address data =>', data.data.data);
        this.props.dispatch(
          setActionCart("deliveryAddress", data.data.data[0])
        );

        this.props.dispatch(
          setActionCart("billingAddress", data.data.data[0])
        );
        this.setState({
          UserAddress:
            data && data.data && data.data.data ? data.data.data : [],
          addressLength:
            data && data.data && data.data.data ? data.data.data.length : [],
          addressLoad: false,
          cartData: data && data.data && data.data.data ? data.data.data[0] : [],

        }, () => {
          let DefaultAddress =
            this.state.UserAddress && this.state.UserAddress.length > 0
              ? this.state.UserAddress.find((address, index) => {
                return address.default ? address : null;
              })
              : "";
          if (DefaultAddress?._id) {
            this.setState(
              {
                addressid: DefaultAddress._id,
                selectedAddress: DefaultAddress,
              },
              () => {
                // this.props.dispatch(addressDefaulyKey(this.state.addressid)); // Address Default Key
                // this.handleOrder();
              }
            );
          }
        });



      })
      .catch((err) => {
        this.setState({
          UserAddress: [],
          addressLoad: false,
        });
      });
  };

  //function to open a modal
  handleModel = (ConfirmModel, from = "") => {
    this.setState({
      ConfirmModel,
      from,
      isFreeVarientPurchase:false
    });
  };

  handleTextbox = (value) => {

    if (value > this.state.walletDetail.ticketbalance) {
      this.setState({ isLessTicket: true });
      this.setState({ selectedTicket: 0, isTicketPurchase: false });
      this.state.walletDetail.ticketbalance = this.state.actualBalance
    } else {
      this.setState({ isLessTicket: false })
      this.setState({ selectedTicket: value })
    }

  }

  render() {
    const { productDetail, classes, cartProducts, myCart, locale, userProfileData } = this.props;
    const { isTicketPurchase, isLessTicket, currentImage, DefaultTicektId, productid, cpid, Quations, 
      Raffelesrules, RaflesData, openRulesModel, walletDetail, isNoticket, isRules, isFreeVarientPurchase } = this.state;
    let { selectedTicket } = this.state;
    let ProductData = productDetail?.data;
    let currencySymbol = ProductData ? ProductData.currencySymbol : DEFAULT_CURRENCY;

    // Use state's currentProductQtyValue which is dynamically updated based on selected ticket
    const currentProductQty = this.state.currentProductQtyValue;
      
    const showSellerInfo = (supplier) => {
      setCookie("storeId", supplier.storeId);
      Router.push(`/store/${supplier.supplierName}/${supplier.storeId}`);
    };

    const addToCartBtn =
        currentProductQty <= 0 ? (
          <Button
            variant="contained"
            color="#000"
            className={classes.buttoncart}
            onClick={(event) =>
              this.addToCart(
                event,
                0,
                ProductData,
                myCart,
                1,
                this.props.dispatch,
                currentProductQty
              )
            }
          >
            <div className="pt-1 addTocartText">
              {/* <Image
                      src={ADD_TO_CART_ICON}
                      style={{ marginRight: "10px", height: "1.053vw" }}
                    /> */}
              {locale?.Participate}
            </div>
          </Button>
        ) : (<Button
          variant="contained"
          color="#000"
          className={classes.buttoncart}
          onClick={this.handleCart}
        >
          {locale?.CONTINUE}
        </Button>
        )
    return (
      <Wrapper>
        <>
          {/* Body Module */}
          <div className="pdpWrapper">
            <div className={` col-12 ProductContainer `}>
              <div className="productBgLayer pt-4">
                <div className="col-12 product_sidecontainer breadCrumMain">
                  <div className="m-0 row">
                    <div className={`${classes.breadCrumbsRoot}  breadCrumCustom`}>
                      {this.state.ProductLoad && (
                        <Paper elevation={0} className={classes.paper}>
                          <Breadcrumbs separator={<NavigateNextIcon fontSize="small" />} aria-label="breadcrumb">
                            <CustomLink color="inherit" href={"/"}>
                              {locale?.homePage}
                            </CustomLink>

                            <CustomLink color="inherit" href={"/raffles"}>
                              {ProductData?.productName?.replace(/%26/g, "&")}
                            </CustomLink>
                          </Breadcrumbs>
                        </Paper>
                      )}
                    </div>
                  </div>
                </div>
                <div className="row genral_space product_sidecontainer productBgLayer">
                  <div className="col-6 col-sm-12 col-md-6 col-lg-6 col-xl-6 col-position-relative" style={{ maxWidth: "48%" }}>
                    <ProductImageSection
                      imgThumbs={ProductData ? (ProductData.images && ProductData.images.length > 0 ? ProductData.images : ProductData.mobileImage) : this.state.imgThumbs}
                      ProductMainImg={
                        ProductData && ProductData.images && ProductData?.images.length > 0
                          ? (ProductData && ProductData?.images?.[0] && ProductData?.images?.[0]?.extraLarge) || (ProductData && ProductData?.images?.[0] && ProductData?.images?.[0]?.image) || "/images/dummy/pdp-main.jpeg"
                          : (ProductData && ProductData?.mobileImage?.[0] && ProductData?.mobileImage?.[0]?.extraLarge) || (ProductData && ProductData?.mobileImage?.[0] && ProductData?.mobileImage?.[0]?.image) || "/images/dummy/pdp-main.jpeg"
                      }
                      alt={ProductData && ProductData?.images && ProductData?.images?.[0] && ProductData?.images?.[0].altText ? ProductData?.images?.[0].altText : ""}
                      ProductThumbImg={this.state.ProductThumbImg}
                      mouseOnThumbs={this.handleThumbnailHover}
                      hover={this.state.hover}
                      currentImage={currentImage}
                      product={ProductData}
                      locale={locale}
                      handleAuthOpen={this.props.handleAuthOpen}
                    />


                    <div className="col-12 ProgressBarsection py-3">
                      <div className="col-5 p-0">
                        <p className="m-0 Win">{locale?.Winprobability}</p>
                        <div className="WinProbabilityContain">
                          <span className="m-0">{locale?.TotalEntries}</span>
                          <span> {ProductData?.totalTicketsGenerated}</span>
                          <br />
                          <span className="m-0">{locale?.MYPAIDENTRIES}</span>
                          <span>{(ProductData?.totalPaidTicketsGeneratedUser)}</span>
                          <br />
                          <span className="m-0">{locale?.MYFREEENTRIES}</span>
                          <span>{(ProductData?.totalFreeTicketsGeneratedUser)}</span>
                        </div>

                        <p className="m-0 info">{locale?.SellerMsg}</p>

                      </div>
                      {/* <div className="col-7 d-flex">
                        <div className="col-2">
                              {this.CircularProgressBar(ProductData?.paidProbability)}
                              <p className="SubProgress">{locale?.Paid}</p>
                          </div>
                              <div className="col">
                            {this.CircularProgressBar(ProductData?.freeProbability)}
                            <p className="SubProgress">{locale?.Free}</p>
                            </div>
                            <div className="col">
                            {this.CircularProgressBar(ProductData?.myProbablity)}
                            <p className="SubProgress">{locale?.MyProbability}</p>
                            </div>
                        </div> */}
                      <div className="col-7 d-flex justify-content-center">
                        <div className="col-auto mx-2">
                          <CircularProgressBar percentage={(ProductData?.paidProbability != null) ? Math.round(ProductData?.paidProbability) : "0"} />
                          <p className="SubProgress">{locale?.Paid}</p>

                        </div>
                        <div className="col-auto  mx-2">
                          <CircularProgressBar percentage={(ProductData?.freeProbability != null) ? ProductData?.freeProbability : "0"} />
                          <p className="SubProgress">{locale?.Free}</p>

                        </div>
                        <div className="col-auto mx-2">
                          <CircularProgressBar percentage={(ProductData?.myProbablity != null) ? ProductData?.myProbablity : "0"} />
                          <p className="SubProgress pt-1">{locale?.MyProbability}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Product Right Side Detail Module */}
                  <div className="share Product_Share pr-0 text-right">
                    <div className="pr-0">
                      <PopperMenu
                        initiator={
                          <Wrapper>
                            <Image
                              className="mr-2"
                              src={NEW_SHARE}
                              onClick={() => this.setState({ loadFacebook: true })}
                              style={{
                                cursor: "pointer",
                                width: "3.292vw",
                              }}
                              priority
                            />
                          </Wrapper>
                        }
                      >
                        <div className="social-share-menu">
                          {/* <FacebookProvider appId={FB_APP_ID}>
                            <ShareButton style={{ background: "red" }} href={this.state.fbShareUrl}>
                              <FacebookIcon size={32} round={true} />
                            </ShareButton>
                          </FacebookProvider> */}
                          {this.state.loadFacebook && (
                            <FacebookProvider appId={FB_APP_ID}>
                              <ShareButton style={{ background: "red" }} href={this.state.fbShareUrl}>
                                <FacebookIcon size={32} round={true} />
                              </ShareButton>
                            </FacebookProvider>
                          )}
                          <EmailShareButton
                            subject={`Hey check this product out on ${APP_NAME}`}
                            body={ProductData?.productName}
                            url={this.state.fbShareUrl}
                            style={{
                              display: "block",
                              margin: "5px 12px",
                            }}
                          >
                            <EmailIcon size={32} round={true} />
                          </EmailShareButton>
                          <WhatsappShareButton
                            separator={`--`}
                            title={ProductData?.productName}
                            url={this.state.fbShareUrl}
                            style={{
                              display: "block",
                              margin: "5px 12px",
                            }}
                          >
                            <WhatsappIcon size={32} round={true} />
                          </WhatsappShareButton>
                        </div>
                      </PopperMenu>
                    </div>
                  </div>
                  <div className="col-6 col-sm-12 col-md-6 col-lg-6 col-xl-6 product_info">
                    <div className="countDown">
                      <div className="MainCountDon">

                        {this.CountDown(ProductData?.drawDateTimeStemp)}

                        <div className='w-100 d-flex justify-content-center'>
                          {this.stapperUI(this.getStepperData())}
                        </div>

                      </div>
                    </div>

                    <div className="ProductHeader d-flex">
                      <div className="py-2 flex-1">
                        {ProductData && ProductData.campaignTitle ? (
                          <p className="subField">
                            <span className="d-block sellerName">{ProductData ? ProductData.campaignTitle : ""}</span>
                          </p>
                        ) : (
                          ""
                        )}
                        <h1
                          className="m-0"
                          style={{
                            lineHeight: "23px",
                            fontSize: "1.317vw",
                            // fontWeight: 600,
                          }}
                        >
                          {ProductData && ProductData ? ProductData.productName : ""}
                        </h1>
                        {/* Product HighLights Module */}
                        {ProductData && ProductData.highlights && ProductData.highlights.length > 0 ? <Highlights highlights={ProductData.highlights} /> : ""}
                      </div>
                    </div>
                    {/* <div className="col-12 d-flex px-0 align-items-center">
                      <div className="price">
                        {currencySymbol}
                        {""}
                        {ProductData?.goalValue}
                      </div>
                      <div className="px-2 goal">{locale?.GOAL}</div>
                    </div> */}
                    <div className="col-12 d-flex px-0 align-items-center">
                      <div className="price">
                        {currencySymbol}
                        {""}
                        {new Intl.NumberFormat().format(ProductData?.cashAwardAmount)}
                      </div>
                      <div className="px-2 goal">{locale?.CashWinningAmount}</div>
                    </div>
                    <div className="col-10 px-0">
                      <div className="d-flex align-items-center ">
                        <div className="flex-grow-1 ">
                          <div className=" w-full h-2 mainprogress relative">
                            <div style={{ width: `${CountPercentage(ProductData?.goalValue, ProductData?.ticketGoalAmount)}%` }} className={`text p-1 h-2 bg-yellow top-0 bottom-0 left-0 subProgress absolute`}></div>
                          </div>
                        </div>
                        <div className="pl-1 perce">
                          {CountPercentage(ProductData?.goalValue, ProductData?.ticketGoalAmount)}
                          {"%"}
                        </div>
                      </div>
                    </div>
                    <div className="col-12 p-0 mt-2">
                      <span className="TicektHeading">{locale?.SELECTENTRIES}</span>
                    </div>
                    <div className="row mt-2 custom-ticket-wrapper px-3 mb-3">
                      <div>
                        {ProductData?.tickets?.length > 0 && <>

                          <div className="selected-ticket-wrapper">
                            {ProductData?.tickets?.length > 0 &&
                              ProductData?.tickets.map((data, index) =>
                                <div id={index} className={`${DefaultTicektId == data?.ticketId ? "SelectedTicket" : "ticketsection"} `}
                                  onClick={() => this.changeTicket(data)}
                                >
                                  <div className="p-2">
                                    <p className="m-0">{ProductData?.currencySymbol} {convertToFloat(data?.price, 2)}</p>
                                    <p className="m-0">({data?.numberOfTicket}{" "}{locale?.Ticekts})</p>
                                  </div>
                                </div>
                              )}
                          </div>
                        </>}
                      </div>
                      {/* ticket wallet */}
                      <div>
                        {this.state.isLoggedIn ?
                          <div className="py-lg-0 py-2 flex-1">
                            {/* className={`${isNoticket ? "user_coin ticket-disabled" : "user_coin"}`} */}
                            <div className={`${isNoticket ? "user_coin ticket-disabled" : "user_coin"}`}>
                              <div className="row m-0" style={{ padding: "15px 15px 2px" }}>
                                <div className="d-flex align-items-center">
                                  <h6 className="TicektHeading-new">{locale?.Tickets}</h6>
                                  <h6 className="restrictionTextRE btn">
                                    {locale?.UsewithRestrictions}
                                  </h6>
                                </div>
                                <div className="ticket-heading-wrapper">
                                  <div className="d-flex w-100 align-items-center justify-content-between">
                                    <div className="d-flex align-items-center">
                                      <img src={TICEKT_PROFILE} className="ticket-img mr-2" width="50px" alt=""/>
                                      <h2
                                        className="m-0 text-left d-flex ticket-wallet-heading"
                                        style={{
                                          color: THEME_COLOR,
                                          fontFamily: FONT_FAMILY2,
                                        }}
                                      >
                                        {walletDetail.ticketbalance > 0 ? walletDetail.ticketbalance : 0} {" "}{locale?.Tickets}
                                      </h2>
                                    </div>
                                  </div>
                                  <div className="ticket-conter-main">
                                    <input
                                      className="ticket-counter-wrapper m-0"
                                      type="text"
                                      value={this.state.selectedTicket}
                                      onChange={(e) => this.handleTextbox(e.target.value)}
                                      style={{
                                        color: BLACK_COLOR,
                                        fontFamily: FONT_FAMILY_IM,
                                        background: THEME_COLOR,
                                        textAlign: "center",
                                      }}
                                    />
                                  </div>
                                </div>
                                <div className="row howtoearn_wrapper">
                                  <div className="text-left p-0 mt-2" onClick={this.handleEarn}>
                                    <h6
                                      style={{
                                        color: WHITE_COLOR,
                                        fontFamily: FONT_FAMILY_IM,
                                        cursor: "pointer",
                                      }}>
                                      {locale.HowtoEarn}
                                    </h6>
                                  </div>
                                  {selectedTicket > 0 && <div className="d-flex justify-content-end">
                                    <h6 className="applyBtn btn" onClick={() => this.handleApply(selectedTicket)}>
                                      {isTicketPurchase ? locale.APPLIED : locale.APPLY}
                                    </h6>
                                  </div>}
                                </div>
                              </div>
                            </div>
                            <div>
                              {isLessTicket ?
                                <h6 className="ticket-alert-note">{locale?.NOTE} : {locale?.LESSTICKET}</h6>
                                :
                                <h6 className="ticket-note">{locale?.NOTE} : {locale?.APPLYBTN}</h6>
                              }
                            </div>
                          </div>
                          : ''}
                      </div>
                      {/* ticket wallet */}
                    </div>
                    <div className="row align-items-center d-flex">
                      {!isTicketPurchase && !isFreeVarientPurchase && currentProductQty > 0 && (
                        <div className="quantity_module col-6">
                          <div className="Minus" onClick={() => this.handleAddItemCart(
                            ProductData,
                            2,
                            0,
                            currentProductQty,
                            false,
                            false,
                            "removedcart"
                          )}>
                            {" "}
                            -{" "}
                          </div>
                          <div className="number">
                            {currentProductQty}
                          </div>
                          <div
                            className="Plus"
                            onClick={() =>
                              this.handleAddItemCart(
                                ProductData,
                                2,
                                1,
                                currentProductQty
                              )
                            }
                          >
                            +
                          </div>
                        </div>
                      )}

                      <div className="col-6">
                        {addToCartBtn}
                      </div>
                    </div>


                  </div>
                </div>
              </div>

              <div className="row product_sidecontainer">
                <div
                  className="col-12 pdpTabs pt-5"
                  style={{
                    backgroundColor: WHITE_COLOR,
                    padding: "0px 30px",
                  }}
                >

                  <h5>{locale?.PRODUCTDESCRIPTION}</h5>

                  <div className="px-0 pb-3 pt-2 col-12 ProductMoreDetail">
                    {ProductData &&
                      ProductData.detailDesc &&
                      ProductData.detailDesc.length > 1 ? (
                      <>
                        <h6 className={`${this.state.moreDetails ? "" : "line-clampCss"} m-0`}>{parseStringToHtml(ProductData.detailDesc)}</h6>
                        {ProductData.detailDesc.length > 600 && <div className="AllDetailsP pt-2" onClick={this.openAllDetails}> {this.state.moreDetails ? locale?.HideDetails : locale?.alldetails}</div>}
                      </>
                    ) : (
                      <h6 className="m-0">{locale?.NoData}</h6>
                    )}
                  </div>

                </div>
              </div>

              {Raffelesrules &&
                Raffelesrules.length > 1 && (
                  <div className="row product_sidecontainer">
                    <div
                      className="col-12 pdpTabs py-4"
                      style={{
                        backgroundColor: WHITE_COLOR,
                        padding: "0px 30px",
                      }}
                    >
                      <h4>{locale?.RULESOFTHEDRAW}</h4>
                      <div className="px-0 pt-1 col-12 ProductMoreDetail">
                        {Raffelesrules &&
                          Raffelesrules.length > 1 && (
                            <h6 className={`m-0 line-clampCss`}>{parseStringToHtml(Raffelesrules)}</h6>
                          )}
                        <div className="AllDetails pt-2" onClick={() => this.handleRulesmodel(true)}>
                          {locale?.alldetails}
                          {/* <Link href="/Raffles-Rules">
                            {locale?.alldetails}
                        </Link> */}
                        </div>
                      </div>

                    </div>
                  </div>
                )}

              <div className="row product_sidecontainer">
                <div className="col-12 pdpTabs pt-5" style={{ backgroundColor: WHITE_COLOR, padding: "0px 30px" }}>
                  <h4>{locale?.TermsandConditions}</h4>
                  {ProductData && ProductData.termsAndConditions ?
                    // <div style={{ fontSize: ".822vw" }}
                    //   dangerouslySetInnerHTML={{ __html: ProductData?.termsAndConditions }}
                    // />

                    <h6 className={`m-0 line-clampCss`}>{parseStringToHtml(ProductData?.termsAndConditions)}</h6>

                    : '-'}
                  <div className="AllDetails pt-2" onClick={() => this.handleRulesmodel(false)}>
                    {locale?.alldetails}
                  </div>
                </div>
              </div>

              <div className="row review_content product_sidecontainer pdpTabs">
                <QuationAnswerRafflese
                  productid={productid}
                  cpid={cpid}
                  ProductData={ProductData}
                  handleQuetions={this.handleQuetions}
                  Quations={Quations}
                  userProfileData={userProfileData}
                  stopApi={this.state.stopApi}
                  handleShowLessModule={this.handleShowLessModule}
                  penCount={this.state.penCount}
                  handleTrigger={this.handleTrigger}
                  trigger={this.state.trigger}
                  searchName={this.state.searchName}
                  handleSearchFiter={this.handleSearchFiter}
                  handleCross={this.handleCross}
                  locale={locale}
                />
              </div>

              <div className="row product_sidecontainer">
                <div
                  className="col-12 pdpTabs pt-5"
                  style={{ backgroundColor: WHITE_COLOR, padding: "0px 30px" }}>
                  <h4>{locale?.SELLERINFORMATION}</h4>
                  <span style={{ color: THEME_COLOR, cursor: 'pointer' }} onClick={() => showSellerInfo(ProductData)}>{ProductData?.supplierName}</span>
                </div>
              </div>

            </div>

            {/* Back to Top Button Module */}
            <ScrollUpButton />

            {/* SubFooter Module */}
            <div className="pt-5">
              <SubFooter footer={this.props.footer} show={true} />
            </div>

          </div>
        </>

        {/* Login Model */}
        <Authmodals onRef={(ref) => (this.AuthRef = ref)} />

        {/* Model For Rules */}
        {openRulesModel &&
          <Model onClose={this.handleRulesmodel}
            className="rulesModel"
            id="rulesModel"
            open={openRulesModel}>
            <Rules Loading={false} Rules={RaflesData} isMobile={false} onClose={this.handleRulesmodel} Terms={ProductData?.termsAndConditions} isRules={isRules} />
          </Model>
        }

        <MainModel
          open={this.state.ConfirmModel}
          onClose={() => this.handleModel(false, this.state.from)}
        >
           <div
              className="p-4"
              style={{ fontSize: "18px", fontWeight: 500 }}
            >
            {/* <span>Surely you want to use <span className="hightlight-ticket">{selectedTicket}</span> tickets in <span className="hightlight-ticket">{ProductData?.campaignTitle}</span> </span> */}
            {isTicketPurchase ?
              <div>
                <span> {locale?.TicketPurchaseConfirm1} <span className="hightlight-ticket">{selectedTicket}</span> {locale?.TicketPurchaseConfirm2} <span className="hightlight-ticket">{ProductData?.productName}</span>.</span> <br />
                <span>{locale?.TicketPurchaseConfirm3}</span> <br />
              </div> 
             :
              <div>
                <span>{locale?.FreeVarientPurchase1}<span className="hightlight-ticket">{ProductData?.productName}</span></span> <br />
                <span>{locale?.FreeVarientPurchase2}</span> <br />
              </div>
           } 
            <div
              className="mt-3 d-flex justify-content-center general-button-wrapper"
              style={{ fontSize: "14px", fontWeight: 500 }}
            >
              <div className="d-flex justify-content-center">
                <div
                  className="confirm general-button"
                  onClick={(event) =>
                    this.addToCart(
                      event,
                      0,
                      ProductData,
                      myCart,
                      1,
                      this.props.dispatch,
                      currentProductQty
                    )
                  }
                >
                  {locale?.Yes}
                </div>
              </div>
              <div className="d-flex justify-content-center">
                <div
                  className="cancel general-button"
                  onClick={() => this.handleModel(false, this.state.from)}
                >
                  {locale?.No}
                </div>
              </div>
            </div>
          </div>
        </MainModel>
        <style jsx>{`
          .hightlight-ticket{
            color: #F6CD46 !important;
          }
          .general-button-wrapper{
            gap: 12px;
          }
          .cancel.general-button {
            background-color: #ffffff;
            transition: 0.3s ease-in-out;
          }
          .cancel.general-button:hover{
            background-color: #2f2f2f;
            border-color: #2f2f2f;
            color: #ffffff;
          }
          .confirm.general-button:hover {
              background-color: #f1ca4c;
              border-color: #f1ca4c;
          }
          .general-button {
            background-color: #f6cb02;
            border: 1px solid #f6cb02;
            padding: 10px 28px;
            font-size: 14px;
            line-height: 19px;
            display: flex;
            align-items: center;
            cursor: pointer;
          }
          :global(.genral_space) {
            background-color: ${WHITE_COLOR};
            padding: 10px 16px 20px 16px;
          }
          :global(.rulesModel .MuiPaper-root){
            border-radius: 9px;
          }
          .pdpTabs {
            border-bottom:1px solid #DADADA;
          }
          .pdpTabs h4, h5 {
            font-size: 1.317vw;
            //font-weight: 600; 
          }
          .sellername {
            color:#727272;
            font-family: ${FONT_FAMILY_LIGHT};

            font-size:12px;
          }

          .line-clampCss{
            display: -webkit-box;
            -webkit-line-clamp: 3!important;
            -webkit-box-orient: vertical;
            overflow: hidden;
            -o-text-overflow: ellipsis;
            text-overflow: ellipsis;
          }
          .breadCrumMain{
            padding: 0px 32px 0;
          }
          .productBgLayer{
            background: #f7f8fe;
          }
          .ProductMoreDetail h6 {
            color: ${BLACK_COLOR};
            font-weight: 400;
            letter-spacing: 0.3px;
            font-size: 0.822vw;
            line-height: 1.6;
            font-family: ${FONT_FAMILY_LIGHT};
          }

          :global(.ProductMoreDetail p) {
            margin: 0;
            color: #727272;
            //font-weight: 600;
            letter-spacing: 0.3px;
            font-size: 12px;
            line-height: 1.6;
          }

          .ProductMoreDetail > ul > li {
            color: #727272;
            //font-weight: 600;
            letter-spacing: 0.3px;
            font-size: 16px;
            line-height: 1.6;
          }
          .AllDetails :global(a) {
            font-size: 14px;
            text-decoration: none;
            // font-weight: bold;
            color: ${THEME_COLOR};
            text-transform: uppercase;
          }
          .AllDetails {
            font-size: 14px;
            text-decoration: none;
            cursor: pointer;
            color: ${THEME_COLOR};
            text-transform: uppercase;
          }
          .AllDetailsP  {
            font-size: 14px;
            text-decoration: none;
            // font-weight: bold;
            color: ${THEME_COLOR};
            text-transform: uppercase;
          }

          .ProductMoreDetail > p {
            color: #727272;
            //font-weight: 600;
            letter-spacing: 0.3px;
            font-size: 16px;
            line-height: 1.6;
          }
          .review_content {
            background-color: rgb(255, 255, 255);
            padding: 24px 30px;
          }
          :global(.social-share-menu button) {
            background: transparent;
            border: none;
          }
          .ProgressBarsection {
            display: flex;
            overflow: hidden;
            background: #F6CB02;
            align-items: center;
          }
          .SubProgress {
            font-size: 11px;
            // font-weight: bold;
            text-align: center;
            margin-bottom: 0px;
            margin-top: 5px;
            font-family: ${clanpro_narrmedium};
          }

          .info {
            font-size: 7px;
            color: #9D861A;
            font-family: ${FONT_FAMILY_LIGHT};
          }
          .Win {
            font-family: ${FONT_FAMILY2};
            font-size:16px;
            font-weight: 800;
          }
          .SelectedTicket {
            // background: url('${SELECTED_TICKET}') !important; 
            // margin: 5px;
            border: 1px solid #f6cb02;
            text-align: center;
            color: #000;
            cursor: pointer;
            background-size: 100% 100%!important;
            display: grid;
            place-content: center;
          }
          :global(.WinProbabilityContain){
            color:#2F2F2F;
            font-family: ${FONT_FAMILY_LIGHT};
          }
          :global(.addTocartText){
            font-family: ${BebasNeue_REGULAR};
            font-size: 1.3vw;
            font-weight: 800;
          }
          .Minus{
            font-size:1.977vw;
            color:${THEME_COLOR};
            cursor:pointer;
        }
        .Plus{
            font-size:1.977vw;
            color:${THEME_COLOR};
            cursor:pointer;
        }
        .number{
            font-size: 1.053vw;
        }
           .quantity_module{
            display: flex;
            justify-content: space-between;
            width: 9.875vw;
            border: 1px solid #999;
            align-items: center;
            border-radius: 4px;
         
        }

          :global(.social-share-menu:hover) {
            cursor: pointer;
          }
          :global(.social-share-menu) {
            min-width: 100px;
            min-height: 60px;
            padding: 10px 0;
            display: flex;
            justify-content: center;
          }
          :global(li:last-child a) {
            //font-weight: 600 !important;
          }
          :global(.MuiBreadcrumbs-li) {
            display: flex;
            font-family: ${FONT_FAMILY};
          }
          .ticketsection {
            // background: url('${NORMAL_TICKET}') !important; 
            // margin: 5px;
            border: 1px solid #9599b9;
            text-align: center;
            color: #9599b9;
            cursor: pointer;
            background-size: 100% 100%!important;
            display: grid;
            place-content: center;
          }
          .TicektHeading {
            font-family: ${FONT_FAMILY};

            font-size:18px;
            color:#000;
          }

          .TicektHeading-new {
            text-align: left;
            font-size:19px;
            color: ${WHITE_COLOR};
            font-family: ${FONT_FAMILY2};
          }
          .restrictionTextRE {
            background: #2F2F2F;
            color: ${WHITE_COLOR};
            font-size: 12px;
            margin-left: 10px;
            border-radius: 4px;
            font-family:${FONT_FAMILY_LIGHT};
            border:1px solid ${WHITE_COLOR};
            padding: 4px 8px;
            opacity: 0.9;
          }

           .applyBtn {
            background: #2F2F2F;
            color: ${THEME_COLOR};
            font-size: 12px;
            margin-left: 10px;
            border-radius: 4px;
            font-family:${FONT_FAMILY_LIGHT};
            border:1px solid ${THEME_COLOR};
            padding: 6px 20px;
          }
          
          .product_sidecontainer {
            margin: 0px 1.975vw;
          }
          .ProductContainer {
            background: #fff;
            padding: 0;
            margin-top: 0.163vw;
          }
          .MainCountDon {
            background: #000;
            padding: 10px;
          }
          .mainprogress {
            background: #e6eaff;
            border-radius: 4px;
          }
          .subProgress {
            background: #f7cf46;
            border: 1px solid #f7cf46;
            border-radius: 4px;
          }
          .perce {
            // font-weight: bold;
            font-size: 13px;
          }
          .price {
            // font-weight: bold;
            font-family: ${FONT_FAMILY};
            font-size: 17px;
          }
          .goal {
            // font-weight: bold;
            color: #9599b9;
            font-size: 17px;
          }
          :global(.breadCrumCustom > div) {
            background: transparent !important;
          }
          .breadCrumCustom :global(a) {
            font-size: 0.79vw;
            color: inherit;
          }

          .breadCrumCustom :global(p) {
            font-size: 0.79vw;
          }
          .breadCrumCustom {
            padding-bottom: 10px;
          }
          .product_info {
            background: #f7f8fe;
          }

          :global(.subField) {
            font-size: 0.922vw !important;
            height: 1.646vw;
            margin: 0;
            display: flex;
            align-items: center;
            // font-weight: 500;
          }
          :global(.slider_btn > div > .slick-prev) {
            display: block;
            background: rgb(255, 255, 255);
            border-radius: 50%;
            height: 40px;
            width: 40px;
            right: 5px;
            left: 5px;
            top: 35%;
          }

          :global(.slider_btn > div > .slick-prev:before) {
            border-bottom: 3px solid;
            border-left: 3px solid;
            -webkit-transform: rotate(45deg);
            -ms-transform: rotate(45deg);
            transform: rotate(45deg);
            left: 15px;
            width: 12px;
            height: 12px;
            position: absolute;
            top: 15px;
            color: rgb(0, 0, 0) !important;
            content: "" !important;
            opacity: inherit !important;
          }

          :global(.slider_btn > div > .slick-next) {
            display: block;
            background: rgb(255, 255, 255);
            border-radius: 50%;
            height: 40px;
            width: 40px;
            right: 5px;
            top: 35%;
          }

          :global(.slider_btn > div > .slick-next:before) {
            border-bottom: 3px solid;
            border-left: 3px solid;
            -webkit-transform: rotate(-135deg);
            -ms-transform: rotate(-135deg);
            transform: rotate(-135deg);
            right: 18px;
            width: 12px;
            height: 12px;
            position: absolute;
            top: 15px;
            color: rgb(0, 0, 0) !important;
            content: "" !important;
            opacity: inherit !important;
          }
          :global(.magnifier > model-viewer) {
            width: 100%;
            height: 110%;
          }
          .ProductHeader :global(.sellerName) {
            color: ${BLACK_COLOR};
            //font-weight: 600;
            font-size: 0.922vw;
            text-transform: uppercase;
          }

          .ProductHeader :global(.byField) {
            color: ${DARK_GREY};
            font-weight: 100;
          }

          .ProductHeader > div > div > span span {
            text-transform: intial;
            color: #7f7f7f;
          }

          .ProductHeader > div > div h5 {
            text-transform: uppercase;
            color: #7f7f7f;
            font-size: 0.922vw;
          }

          .ProductHeader > div > div p {
            font-size: 1.185vw;
            // font-weight: 500;
          }

          .Product_Share {
            position: absolute;
            right: 80px;
            z-index: 1;
            top: 17px;
          }

           .user_coin {
              text-align: center;
              vertical-align: middle;
              background: #2F2F2F;
              border-radius: 6px;
              max-width:425px;
              position: relative;
            }
              .howtoearn_wrapper .text-left h6 {
                margin-bottom: 0px;
                font-size: 13px;
              }

              .howtoearn_wrapper .apply_inner {
                  margin-top: -1.65rem;
              }

              .howtoearn_wrapper .apply_inner h6 {
                  min-width: 110px;
                  height: 30px;
                  display: flex;
                  align-items: center;
                  justify-content: center;
                  font-size: 13px;
              }

              .howtoearn_wrapper .apply_inner h6.applyBtn {
                  min-width: auto;
                  padding: 4px 18px;
                  height: auto;
                  line-height: 1;
                  border-radius: 0px;
                  border-width: 3px;
              }
              .ticket-disabled:after{
                content: "";
                position: absolute;
                background-color: #2f2f2fc7;
                width: 100%;
                height: 100%;
                left: 0;
                top: 0;
              }
            .ticket-note{
              margin-top: 8px;
              font-size: 14px;
            }
             .ticket-alert-note{
              margin-top: 8px;
              font-size: 14px;
              color:#e33e3e
            }
            .applyBtn.btn {
              cursor: pointer;
            }
            .ticket-img {
                width: 38px;
            }
            .ticket-wallet-heading{
                font-size: 28px;
            }
            .selected-ticket-wrapper {
              display: grid;
              grid-template-columns: repeat(3, 1fr);
              gap: 10px;
          }
          .custom-ticket-wrapper {
            display: grid;
            grid-template-columns: repeat(2 , 1fr);
            gap: 16px;
          }
          .ticket-heading-wrapper {
            width: 100%;
            display: grid;
            grid-template-columns: repeat(2 , 1fr);
            margin-bottom: 10px;
            gap: 10px;
          }
          .ticket-counter-wrapper{
            display: flex;
            align-items: center;
            width: 110px;
            justify-content: center;
          }
          .howtoearn_wrapper {
            display: grid;
            grid-template-columns: repeat(2 , 1fr);
            gap: 10px;
            padding: 0px 16px;
            width: 100%;
          }
          .ticket-conter-main {
          display: flex;
          justify-content: end;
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
    userProfileData: state.userProfileData,
    updateCartAlreadyData: state.updateCartAlreadyData,
    cartProducts: state.cartProducts,
    myCart: state.myCart,
    cartData: state.cartData
  };
};

export default connect(mapStateToProps, null)(withStyles(styles)(ProductRaffeles));