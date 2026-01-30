import React from "react";
import _JSXStyle from "styled-jsx/style";
import Router from "next/router";
import dynamic from "next/dynamic";
// Material-UI Components
import { withStyles } from "@material-ui/core/styles";
import { Drawer } from "@material-ui/core";
// Redux Compoents
import { connect } from "react-redux";
// Actions
import CustomLink from "../components/link/link";
import Authmodals from "../containers/authmodals/index";
// Content Components
import Wrapper from "../hoc/wrapper";
import { CountPercentage } from "../lib/math/convertToFloat";
import { getLocalStorage, setCookie } from "../lib/session";
import MainModel from "../components/model/model";
import { setActionCart, getCartAction } from "../redux/actions/cart/cart";
import PDPFooterRaffles from "../containers/pdp-sections/mobile/pdp-footer-raffles";
import CustomSlider from "../components/slider/slider";
import QuationAnswer from "../containers/pdp-sections/QuationAnswer";
import Head from "next/head";
import Model from "../components/model/model";
import { postOrder, orderStatusUpdate } from "../services/order";


const NewStepperRaffeles = dynamic(() => import("../components/DonRifa-stepper/newStepper-raffeles"),{ ssr: false });
const CircularProgressBar = dynamic(() => import("../containers/circularProgress/circular-progress"),{ ssr: false });
const BottomDrawer = dynamic(() => import("../components/Drawer/bottom-drawer"),{ ssr: false });
const SearchPage = dynamic(() => import("./search"),{ ssr: false });
const Ticekes = dynamic(() => import("../containers/pdp-sections/mobile/tickets"),{ ssr: false });
const Rules = dynamic(() => import("../containers/raffles-rules/RulesModel"),{ ssr: false });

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
  mobileWidth,
  tabletWidth,
  MOBILE_LEFTARROW_LIGHT,
  website_logo,
  HOMEICON,
  Ecom_NewSearch,
  NewShare,
  Ecom_Cart,
  PLACE_HOLDER,
  RIGHTARROWNEW,
  FONT_FAMILY3_BOLD,
  FONT_FAMILY_LIGHT,
  FONT_FAMILY2,
  DEFAULT_LANGUAGE,
  TICEKT_PROFILE,
  FONT_FAMILY_IM,
  NORMAL_TICKET,
  DEFAULT_LAT,
  DEFAULT_LONG,
  TRIGGER_ORDER,
  IS_ORDER,
  DEBIT_TICKET,
} from "../lib/config";
import { GiveDayfromTime, GiveHourfromTime, GiveMinutesfromTime, GiveSecondfromTime } from "../lib/date-operation/date-operation";
import { getCartProductQtyPDP } from "../lib/cart/getCartProductData";
import { parseStringToHtml } from "../lib/parsers/html-parser";
import { getConfigRaffelesRulesData } from "../services/custServices";
import Link from "next/link";
import { isEmpty } from "lodash";
import { getCookie } from "../lib/session";
import { SCROLL } from "../listeners/listener";
import { attachListener } from "../lib/eventManagement";
import { CART_URL } from "../fixtures/path/path";
import CustomizedBadges from "../components/badge/custom-badge";
import Imgzoom from "./Imgzoom";
import { GoBackURL } from "../lib/redirection/redirection";
import Highlights from "../containers/pdp-sections/highlights";
import { getAddress } from "../services/address";
import { ticketWalletBalance, updateTicketWalletBalance } from "../services/ticketWallet";
import { getUserId } from "../lib/user-actions/getUserId";
import { getMyIP } from "../lib/platform/user-platform-data";
import { manageUserCart } from "../lib/cart/cart-operation";
import { getUserType } from "../lib/user-actions/getUserType";
import { trackPurchase } from "../lib/fbPixel";
import Country_select from "../containers/header/Country-select";
const MainDrawer = dynamic(() => import("../components/Drawer/Drawer"),{ ssr: false });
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

let mobileSettings = {
  slidesToShow: 1,
  dots: true,
  lazyLoad: true,
  initialSlide: 0,
  infinite: true,
  // autoplay: true,
  speed: 500,
  slidesToScroll: 1,
  adaptiveHeight: true,
  arrows: true,
};

let singleImage = {
  slidesToShow: 1,
  dots: false,
  lazyLoad: true,
  initialSlide: 0,
  infinite: false,
  // autoplay: true,
  speed: 500,
  slidesToScroll: 1,
  adaptiveHeight: true,
  arrows: false,
};

const productListSettings = {
  dots: false,
  infinite: false,
  arrows: true,
  speed: 500,
  slidesToShow: 2.5,
  slidesToScroll: 1,
  // initialSlide: 2,

  responsive: [
    {
      breakpoint: 1540,
      settings: {
        slidesToShow: 5,
        slidesToScroll: 1,
        infinite: false,
        // initialSlide: 2
      },
    },
  ],
  responsive: [
    {
      breakpoint: 1000,
      settings: {
        slidesToShow: 4,
        slidesToScroll: 1,
        infinite: false,
        // initialSlide: 2
      },
    },
  ],
  responsive: [
    {
      breakpoint: 500,
      settings: {
        slidesToShow: 2.1,
        slidesToScroll: 2,
        infinite: false,
        // initialSlide: 2
      },
    },
  ],
};

class ProductRaffelesMobile extends React.Component {
  state = {
    pageloaded: false,
    ProductName: false,
    isSearch: false,
    searchFilter: false,
    SortFilter: false,
    moreAns: false,
    TicektDrawer: false,
    skip: 0,
    limit: 5,
    trigger: 2,
    searchName: "",
    Raffelesrules: "",
    walletDetail: {},
    Loding: false,
    isLoggedIn: false,
    isLessTicket: false,
    showManageAddressModal: false,
    isTicketPurchase: false,
    actualBalance: 0,
    ConfirmModel: false,
    isNoticket: false,
    openRulesModel: false,
    isRules: false,
    countryDrawer: false,
    selectedVarient:null,
    isFreeVarientPurchase:false
  };

  componentDidMount() {
    const { productDetail } = this.props;
    if (!getCookie("C_id")) {
      this.setState({ countryDrawer: true }); // 🔥 this opens the drawer
      return; // stop PDP load until country chosen (optional)
  }
    let ProductData = productDetail?.data;
    this.setState({ campaignId: ProductData?.campaignId, pageloaded: true, productid: Router.query.pid, cpid: Router.query.cpid, fbShareUrl: window.location.href });
    this.handleGetRules();
    attachListener(window, SCROLL, this.handleScroll);
    this.props.onRef ? this.props.onRef(this) : "";
    this.handleQuetions(0, 5);
    this.setupDefaultTicekts(ProductData);
    this.setState({ isLoggedIn: getCookie('uid') ? true : false });
    if (getCookie('token') && getCookie('uid')) {
      this.handleTicketWallet();
      this.handleUserAddress();
    }
  }
  componentWillUnmount() {
    window.removeEventListener(SCROLL, this.handleScroll);
  }

  // Setup Default Varients
  setupDefaultTicekts = (ProductData) => {


    let selectedTicekt;
    let selectedVarients;

    let finalUnitsArray = ProductData?.tickets && ProductData?.tickets?.length > 0 && ProductData.tickets
    finalUnitsArray && finalUnitsArray?.map((Ticekts, index) => {
      if (index == 0) {
        selectedTicekt = Ticekts?.ticketId;
        selectedVarients = Ticekts
      }
    })
    this.setState({
      DefaultTicekt: selectedTicekt,
      selectedVarient: selectedVarients
    });
  };

  handleTrigger = (trigger) => {
    this.setState({ trigger: trigger }, () => {
      this.handleQuetions();
    });
  };
  // For Question AnsWer
  handleQuetions = async (scroll) => {
    const productQuetionsServices = await import("../services/q-a")
    let payload;
    if (scroll) {
      this.setState({ skip: 0, limit: this.state.limit }, () => {
        if (this.state.penCount >= this.state.limit) {
          payload = {
            skip: this.state.skip,
            limit: this.state.limit,
            perentProductId: Router.query.cpid,
            trigger: this.state.trigger,
            searchName: this.state.searchName,
          };
          productQuetionsServices.productQuetions(payload)
            .then((res) => {
              this.setState({
                Quations: res.data.data,
                count: res.data.count,
                penCount: res.data.penCount,
                limit: this.state.limit + 3,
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
        perentProductId: Router.query.cpid,
        trigger: this.state.trigger,
        searchName: this.state.searchName,
      };
      productQuetionsServices.productQuetions(payload)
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

  handleCross = () => {
    this.setState({ searchName: "" });
  }

  handleSearchFiter = (e) => {
    this.setState({ searchName: e.target.value }, () => {
      this.handleQuetions();
    });
  };

  handleSearch = () => {
    this.setState({ searchFilter: !this.state.searchFilter });
  };

  handleSort = () => {
    this.setState({ SortFilter: !this.state.SortFilter });
  };

  handleOpenCloseModule = () => {
    this.setState({ moreAns: !this.state.moreAns });
  };

  // For Showless or More Question answer
  handleShowLessModule = async () => {
    const productQuetionsServices = await import("../services/q-a")
    this.setState({ skip: 0, limit: 5 }, () => {
      let payload = {
        skip: this.state.skip,
        limit: this.state.limit,
        perentProductId: Router.query.cpid,
        trigger: this.state.trigger,
        searchName: this.state.searchName,
      };
      productQuetionsServices.productQuetions(payload)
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

  // Route for PDP
  handleRoute = (route) => {
    if (route === "home") {
      window.location.href = "/";
    } else {
      if (!getCookie("catId")) {
        window.location.href = "/";
      } else {
        GoBackURL();
      }
    }
  };

  // Add Event Lister
  handleScroll = () => {
    if (window.scrollY > 150) {
      this.setState({ ProductName: true });
    } else {
      this.setState({ ProductName: false });
    }
  };

  // handleGetRules = () => {
  //   getConfigRaffelesRulesData()
  //     .then((res) => {
  //       this.setState({ Raffelesrules: res.data.data?.raffleRulesObj });
  //     })
  //     .catch((err) => {
  //       this.setState({ Raffelesrules: {} });
  //     });
  // };

  handleGetRules = () => {
    const { productDetail } = this.props
    let ProductData = productDetail?.data;
    if (ProductData && ProductData?.rulesOfTheDraw) {
      this.setState({
        Raffelesrules: ProductData.rulesOfTheDraw
      });
    } else {
      this.setState({ Raffelesrules: {} });
    }
  };

  // This function is For open Rules model 
  handleRulesmodel = (isRule) => {
    this.setState({
      openRulesModel: !this.state.openRulesModel,
      isRules: isRule
    })
  }

  // Toggle Img Viwer Drawer
  toggleDrawer = (side, open) => () => {
    this.setState({
      imageViewer: open,
    });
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
                  <div className="under_time px-2 py-0">
                    <div className="innerTimer">{GiveDayfromTime(countDown)}</div>
                  </div>
                  <div className="common text-center py-0">{locale?.days}</div>
                </div>
              </div>
              <div className="coundDown">
                <div className="day back">
                  <div className="under_time px-2 py-0">
                    <div className="innerTimer">{GiveHourfromTime(countDown)}</div>
                  </div>
                  <div className="common text-center py-0">{locale?.hrs}</div>
                </div>
              </div>
              <div className="coundDown">
                <div className="day back">
                  <div className="under_time px-2 py-0">
                    <div className="innerTimer">{GiveMinutesfromTime(countDown)}</div>
                  </div>
                  <div className="common text-center py-0">{locale?.mins}</div>
                </div>
              </div>
              <div className="coundDown">
                <div className="day back">
                  <div className="under_time px-2 py-0">
                    <div className="innerTimer">{GiveSecondfromTime(countDown)}</div>
                  </div>
                  <div className="common text-center py-0">{locale?.sec}</div>
                </div>
              </div>
            </div>
          </Wrapper>
        )}

        <style jsx>
          {`
            .coundDown {
              padding: 2px;
              width: 25%;
            }
            .back {
              background: #f6cb02;
              padding: 4px 0px;
            }
            .timer {
              align-items: end;
            }
            .innerTimer{
              line-height: 39px;
              padding-top: 9px;
            }
            .under_time {
              display: flex;
              align-items: end;
              justify-content: center;
              // font-weight: bold;
              font-size: 48px;
              font-family: ${FONT_FAMILY2};
            }
            .common {
              // font-weight: bold;
              font-size: 20px;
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
    );
  };

  // This function is Set Data for Stapper
  getStepperData = () => {
    const { productDetail } = this.props;
    let ProductData = productDetail?.data;

    let WinnerData = ProductData;
     if (WinnerData) {
       let entries = Object.entries(WinnerData);
          let getKeys = ["startDateTimeStemp", "drawDateTimeStemp", "firstEndDateTimeStemp", "secondParticipationDateTimeStemp", "thirdParticipationDateTimeStemp"];
          let data = entries
            .map(([key, val] = entry) => {
              let isActive = true;
              if (key === "firstEndDateTimeStemp") {
                isActive = true;
              } else if (key === "secondParticipationDateTimeStemp") {
                isActive = WinnerData.isSecondParticipation;
              } else if (key === "thirdParticipationDateTimeStemp") {
                isActive = WinnerData.isThirdParticipation;
              }
              return getKeys.includes(key) ? { key, date: val, isActive } : undefined;
            })
            .filter((item) => item);
          return data;
     }else{
       return null;
     }
  
  };

  handleSearchDrawer = () => {
    this.setState({
      isSearch: !this.state.isSearch,
    });
  };

  // Share Product Module
  handleShareProduct = () => {
    let ProductData = this.props.productDetail?.data;
    const { productName } = ProductData;

    if (navigator.share) {
      navigator
        .share({
          title: productName || APP_NAME,
          text: `Hey check this product out on ${APP_NAME}`,
          url: window.location.href,
        })
        .then(() => {
        });
    } else {
    }
  };

  // Open/Close Variant Drawer
  handleVarietDrawer = () => {
    this.setState({
      TicektDrawer: !this.state.TicektDrawer,
    });
  };

  //  This Function is used  to change Ticket in PDP page
  changeTicket = (Ticket) => {
    this.setState({
      DefaultTicekt: Ticket.ticketId,
      selectedVarient: Ticket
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
    console.log('myCart =>', myCart);
    console.log('cartData =>', cartData);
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

      // onlinePaymentMethod: 18,// if ther is place to pay that time we are using 18
      // onlinePaymentMethod: type == "COD" ? 0 : 13,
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
          this.handleWalletPayment(OrderId, myCart);

            trackPurchase({
              value: myCart.accounting.finalTotalMulti,       
              currency: myCart.currencyCode,    
              order_id: getLocalStorage('orderId'),
              payment_method: "Pay with Ticket",      
              content_ids: myCart.sellers[0].products[0]._id,    
            });

          let OrderStatusPayload = {
            orderId: OrderId,
            statusId: 7,
            cartId: myCart && myCart._id,
            campaignId: this.state.campaignId || '',
            freeTicketCount: this.state.selectedTicket || '0',
          };
          // console.log('OrderStatusPayload =>', OrderStatusPayload);
          orderStatusUpdate(OrderStatusPayload).then((res) => {
            console.log('orderStatusUpdate res =>', res);
            this.props.dispatch(getCartAction());
          }).catch(err => {
            console.log('orderStatusUpdate err =>', err);
          });

        }
      })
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

  // Addto Cart Module
  addToCart = (event, operationType, Product, myCart, newQuantity, callback, currentQty) => {
   
      this.setState({ ConfirmModel: false });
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
      manageUserCart(event, 0, pdpProdData, myCart, finalQty, this.props.dispatch, "PDP", (this.state.selectedTicket && this.state.isTicketPurchase ? this.state.selectedTicket : ""))
      .then(() => {
        this.fetchLatestCart();
      })
      .catch(() => {
        this.setState({ ConfirmModel: false });
      });
    
  };

   handleCountry = () => {
        this.setState({
            ...this.state,
            countryDrawer: !this.state.countryDrawer,
        });
    };


  render() {
    const { productDetail, classes, cartProducts, myCart, locale, userProfileData, dispatch, cartData ,isMobile } = this.props;
    const { pageloaded, Raffelesrules, Quations, walletDetail, isNoticket, isTicketPurchase, isLessTicket, isRules ,selectedVarient } = this.state;
    let ProductData = productDetail?.data;
    let { selectedTicket } = this.state;
    let currencySymbol = ProductData ? ProductData.currency : DEFAULT_CURRENCY;
    let currentProductQty = getCartProductQtyPDP(cartProducts, ProductData);

    const APIvariants = ProductData && ProductData?.tickets;

    const showSellerInfo = (supplier) => {
      setCookie("storeId", supplier.storeId);
      Router.push(`/store/${supplier.supplierName}/${supplier.storeId}`);
    };

    const lang = getCookie("lang") || 'es';
    const currencyCode = getCookie("C_code") || 'PR';
    const lan_locale = `${lang}-${currencyCode}`;
    return (
      <Wrapper>

        {!getCookie("C_id") && (
          <MainDrawer
            onClose={this.handleCountry}
            open={this.state.countryDrawer}
            anchor="bottom"
          >
            <Country_select isMobile={isMobile} close={this.handleCountry} locale={locale} />
          </MainDrawer>
        )}
        <Head>
          <link rel="stylesheet" type="text/css" charSet="UTF-8" href="https://cdnjs.cloudflare.com/ajax/libs/slick-carousel/1.6.0/slick.min.css" />
          <link rel="stylesheet" type="text/css" href="https://cdnjs.cloudflare.com/ajax/libs/slick-carousel/1.6.0/slick-theme.min.css" />
        </Head>

        {pageloaded && (
          <div className="MobileContainer">
            <div className=" Product_detailheader position-relative">
              {/* Header Section */}
              <div className="col-12 py-3 sticky_header">
                <div className="row align-items-center">
                  <div className="col-auto text-left d-flex align-items-center">
                    <a className="pr-3" onClick={this.handleRoute}>
                      <img src={!getCookie("catId") ? website_logo : MOBILE_LEFTARROW_LIGHT} width={!getCookie("catId") ? "80px" : "18px"} alt=""/>
                    </a>
                    <a onClick={() => this.handleRoute("home")}>
                      <img src={HOMEICON} width={"18px"} alt=""/>
                    </a>
                  </div>
                  <div className="col p-0">{this.state.ProductName ? <h4 className="m-0 scroll_pname">{ProductData && ProductData.productName}</h4> : ""}</div>

                  <div className="col-4 text-right pl-0 pdp_icon ">
                    <div className="justify-content-end">
                      <div className="m-0 search_icon pr-3" onClick={this.handleSearchDrawer}>
                        <img src={Ecom_NewSearch} width="20px" height="20px" alt="Search" />
                      </div>
                    </div>

                    <div onClick={this.handleShareProduct} className="pr-3">
                      <img src={NewShare} width="15px" alt=""/>
                    </div>
                    <div>
                      <CustomLink href={`/${CART_URL}`}>
                        <a>
                          <CustomizedBadges boxMargin={"0"} classNames="p-0 m-0" buttonStyle={{ padding: "0" }} badgeContent={cartProducts && cartProducts.length > 0 ? cartProducts.length : 0}>
                            <img src={Ecom_Cart} width="20px" height="20px" alt=""/>
                          </CustomizedBadges>
                        </a>
                      </CustomLink>
                    </div>
                  </div>
                </div>
              </div>
              {/* Count Down Section */}
              <div className="col-12" style={{ background: BLACK_COLOR }}>
                <div className="MainCountDon">
                  <div className="pt-2">{this.CountDown(ProductData?.drawDateTimeStemp)}</div>

                  <div className="w-100 d-flex justify-content-center">{this.stapperUI(this.getStepperData())}</div>
                </div>
              </div>
              {/* Slider Module section */}
              <div className="col-12 px-0 pb-2 slider_btn">
                {ProductData && ProductData.image && ProductData.image.length == 1 ? (
                  <CustomSlider settings={singleImage}>
                    {ProductData && ProductData.image ? (
                      ProductData.image.map((item, index) => (
                        <div key={index} className="mmasd">
                          <img
                            src={item.large || item.medium}
                            alt={item.altText}
                            height="450px"
                            width="100%"
                            className="product_singleslider"
                            onError={(e) => {
                              e.target.onerror = null;
                              e.target.src = PLACE_HOLDER;
                            }}
                            onClick={this.toggleDrawer("top", true)}
                          />
                        </div>
                      ))
                    ) : (
                      <div></div>
                    )}
                  </CustomSlider>
                ) : (
                  <CustomSlider settings={mobileSettings}>
                    {ProductData && ProductData.image
                      ? ProductData.image.map((item, index) => (
                        <div key={index}>
                          <img
                            src={item.large || item.medium}
                            alt={item.altText}
                            width="100%"
                            className="product_slider"
                            onError={(e) => {
                              e.target.onerror = null;
                              e.target.src = PLACE_HOLDER;
                            }}
                            onClick={this.toggleDrawer("top", true)}
                          />
                        </div>
                      ))
                      : ""}
                  </CustomSlider>
                )}
              </div>
              {/* Product name section */}
              <div className="col-12 product_name">
                <p className="mb-1" style={{ color: "#f6cd46" }}>{ProductData?.campaignTitle}</p>
                <h1 className="mb-1">{ProductData?.productName}</h1>
              </div>
              {/* Price and Goal value section */}
              <div className="col-12">
                <div className="PriceGoal">
                  <span className="Price pr-2">
                    {/* {ProductData?.currencySymbol} {ProductData?.goalValue} */}
                    {/* {ProductData?.currencySymbol} {new Intl.NumberFormat().format(ProductData?.cashAwardAmount)} */}
                    {ProductData?.currencySymbol} {new Intl.NumberFormat(lan_locale, {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    }).format(ProductData?.cashAwardAmount)}
                  </span>
                  <span className="Goal">GOAL</span>
                </div>
              </div>
              {/* Progress Bar section */}
              <div className="col-12">
                <div className="d-flex align-items-center">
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
              {/* Entries Module section */}
              {/* <div className="col-12 py-3 d-flex align-items-center">
                <div className="col-6 p-0 Entries">{locale?.entries}</div>
                <div className="col-6 EntrisCount pr-0">
                  <div className="">
                    259 {locale?.entries}
                  </div>
                  <img src={RIGHTARROWNEW} />
                </div>
              </div> */}
              {/* ticket wallet */}
              <div>
                {this.state.isLoggedIn ?
                  <div className="py-lg-0 py-2 flex-1">
                    {/* className={`${isNoticket ? "user_coin ticket-disabled" : "user_coin"}`} */}
                    <div className={`${isNoticket ? "user_coin ticket-disabled" : "user_coin"}`}>
                      <div className="row m-0" style={{ padding: "15px 15px 2px" }}>
                        <div className="d-flex align-items-center">
                          <h6 className="TicektHeading-new">{locale.Tickets}</h6>
                          <h6 className="restrictionTextRE btn">
                            {locale.UsewithRestrictions}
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
              {/* Circular ProgressBar section*/}
              <div className="CircularProgressBar">
                <div className="TextForProgressBar">
                  <span className="winProbality text-uppercase">{locale?.Winprobability}</span>
                  <div className="pt-3">
                    <span>{locale?.TotalEntries}</span>
                    <span> {ProductData?.totalTicketsGenerated}</span>
                    <br />
                    {/* <p>
                      {locale?.MyEntr}
                      <span> {ProductData?.totalPaidTicketsGeneratedUser + ProductData?.totalFreeTicketsGeneratedUser}</span>
                    </p> */}
                    <span className="m-0">{locale?.MYPAIDENTRIES}</span>
                    <span>{(ProductData?.totalPaidTicketsGeneratedUser)}</span>
                    <br />
                    <span className="m-0">{locale?.MYFREEENTRIES}</span>
                    <span>{(ProductData?.totalFreeTicketsGeneratedUser)}</span>
                  </div>
                  <p></p>
                </div>

                <div className="col-12 d-flex mainprogressbar">
                  <div className="col-auto p-0 text-center">
                    <CircularProgressBar percentage={(ProductData?.paidProbability != null) ? Math.round(ProductData?.paidProbability) : "0"} />
                    <p className="SubProgress">{locale?.Paid}</p>
                  </div>
                  <div className="col-auto p-0 text-center ">
                    <CircularProgressBar percentage={(ProductData?.freeProbability != null) ? ProductData?.freeProbability : "0"} />
                    <p className="SubProgress">{locale?.Free}</p>
                  </div>
                  <div className="col-auto p-0 text-center">
                    <CircularProgressBar percentage={(ProductData?.myProbablity != null) ? ProductData?.myProbablity : "0"} />
                    <p className="SubProgress">{locale?.MyProbability}</p>
                  </div>
                </div>

                <div className="subtext pt-2">
                  <p className="m-0 info">{locale?.SellerMsg}</p>
                </div>
              </div>
              {/* Product HighLights Module */}
              {ProductData && ProductData.highlights && ProductData.highlights.length > 0 ? <Highlights highlights={ProductData.highlights} /> : ""}
              <hr />
              {/* Product Description section */}
              <div className="col-12">
                <p className="header-main py-2 px-0">{locale?.PRODUCTDESCRIPTION}</p>
                <p className="ProductMoreDetail">
                  {ProductData && ProductData.detailDesc && ProductData.detailDesc.length > 1 ? <h6 className="m-0">{parseStringToHtml(ProductData.detailDesc)}</h6> : <h6 className="m-0">{locale?.NoData}</h6>}
                </p>
              </div>
              <hr />
              {/* Product Rules Section */}
              <div className="col-12 pb-3">
                <p className="header-main pt-2 px-0">{locale?.RULESOFTHEDRAW}</p>
                {Raffelesrules && Raffelesrules.length > 1 && <h6 className={`m-0 subTitleSection line-clampCss`}>{parseStringToHtml(Raffelesrules)}</h6>}
                {/* <span className="AllDetails">
                  <Link href="/Raffles-Rules">{locale?.alldetails}</Link>
                </span> */}
                <div className="AllDetails pt-2" onClick={() => this.handleRulesmodel(true)}>
                  {locale?.alldetails}
                </div>
              </div>
              <hr />
              {/* Raffle terms and Conditions */}
              <div className="col-12 pb-3">
                <p className="header-main pt-2 px-0">{locale?.TermsandConditions}</p>
                {ProductData && ProductData.termsAndConditions ?
                  // <div dangerouslySetInnerHTML={{ __html: ProductData?.termsAndConditions }} /> : '-'
                  <h6 className={`m-0 subTitleSection line-clampCss`}>{parseStringToHtml(ProductData?.termsAndConditions)}</h6> : '-'
                }

                <div className="AllDetails pt-2" onClick={() => this.handleRulesmodel(false)}>
                  {locale?.alldetails}
                </div>
              </div>
              <hr />
              {/* Seller Information section */}
              <div className="col-12 sellername">
                <span>{locale?.SELLERINFORMATION}</span>
                {/* <p className="m-0">{ProductData?.supplierName}</p> */}
                <p className="m-0" style={{ color: THEME_COLOR, cursor: 'pointer' }} onClick={() => showSellerInfo(ProductData)}>{ProductData?.supplierName}</p>
              </div>

              <div className="col-12 product_line" />
              {/* Question and Answer  section*/}
              <div className="col-12 mb-2">
                <QuationAnswer
                  productid={this.state.productid}
                  cpid={this.state.cpid}
                  handleQuetions={this.handleQuetions}
                  Quations={Quations}
                  userProfileData={userProfileData}
                  stopApi={this.state.stopApi}
                  handleShowLessModule={this.handleShowLessModule}
                  penCount={this.state.penCount}
                  handleTrigger={this.handleTrigger}
                  trigger={this.state.trigger}
                  handleCross={this.handleCross}
                  handleSearchFiter={this.handleSearchFiter}
                  isMobile={true}
                  handleSearch={this.handleSearch}
                  handleSort={this.handleSort}
                  searchFilter={this.state.searchFilter}
                  SortFilter={this.state.SortFilter}
                  searchName={this.state.searchName}
                  handleOpenCloseModule={this.handleOpenCloseModule}
                  loca={locale}
                />
              </div>

              {/* Footer Module */}
              <div className="product_fotter">
                <PDPFooterRaffles
                  onRef={(ref) => (this.CartFooter = ref)}
                  isMobile={true}
                  ProductData={ProductData}
                  myCart={myCart}
                  cartProducts={cartProducts}
                  dispatch={dispatch}
                  locale={locale}
                  DefaultTicekt={this.state.DefaultTicekt}
                  setupDefaultTicekts={this.setupDefaultTicekts}
                  TicektDrawer={this.state.TicektDrawer}
                  handleVarietDrawer={this.handleVarietDrawer}
                  APIvariants={APIvariants}
                  isTicketPurchase={isTicketPurchase}
                  selectedTicket={this.state.selectedTicket && this.state.isTicketPurchase ? this.state.selectedTicket : ""}
                  cartData={cartData}
                  selectedVarient={selectedVarient}

                // selectedSizeVariant={selectedSizeVariant}
                // selectedColorVariant={selectedColorVariant}
                // handlesubstituteProduct={this.handlesubstituteProduct}

                // closeVariantsDrawer={this.handleVarietDrawer}
                // substitute={this.state.substitute}
                // authOpen={this.state.authOpen}
                />
              </div>
            </div>
          </div>
        )}


        {/* Model For Rules */}

        {this.state.openRulesModel &&
          <Model onClose={this.handleRulesmodel}
            className="rulesModel"
            id="rulesModel"
            open={this.state.openRulesModel}>
            <Rules Loading={false} Rules={Raffelesrules} isMobile={false} onClose={this.handleRulesmodel} Terms={ProductData?.termsAndConditions} isRules={isRules} />
          </Model>
        }


        {/* Img Drawer */}
        {this.state.imageViewer && (
          <Drawer open={this.state.imageViewer} onClose={this.toggleDrawer("top", false)}>
            <div tabIndex={0} role="button">
              <Imgzoom ProductData={ProductData} onClose={this.toggleDrawer} handleShareProduct={this.handleShareProduct} />
            </div>
          </Drawer>
        )}

        {this.state.isSearch &&
          <BottomDrawer
            open={this.state.isSearch}
            onClose={this.handleSearchDrawer}
          >
            <SearchPage
              isCalledAsComponent={true}
              onClose={this.handleSearchDrawer}
            />
          </BottomDrawer>}

        {/* Varients Drawer */}
        {this.state.TicektDrawer &&
          <BottomDrawer
            onClose={this.handleVarietDrawer}
            open={this.state.TicektDrawer}
          >
            <div className="height-auto">
              <Ticekes
                ProductData={ProductData}
                myCart={myCart}
                cartProducts={cartProducts}
                userProfileData={userProfileData}
                dispatch={dispatch}
                locale={locale}
                variants={APIvariants}
                onClose={this.handleVarietDrawer}
                DefaultTicekt={this.state.DefaultTicekt}
                getValueOfPrimaryUnit={this.DefaultTicekt}
                pid={this.props.pid}
                cpid={this.props.cpid}
                changeTicket={this.changeTicket}
              />
            </div>
          </BottomDrawer>}

        {/* Login Model */}
        <Authmodals onRef={(ref) => (this.AuthRef = ref)} />

        <MainModel
          open={this.state.ConfirmModel}
          onClose={() => this.handleModel(false, this.state.from)}
        >
          <div
            className="p-4"
            style={{ fontSize: "18px", fontWeight: 500 }}
          >
            {/* <span>Surely you want to use <span className="hightlight-ticket">{selectedTicket}</span> tickets in <span className="hightlight-ticket">{ProductData?.campaignTitle}</span> </span> */}
            <span>{locale?.TicketPurchaseConfirm1}<span className="hightlight-ticket"> {selectedTicket} </span> {locale?.TicketPurchaseConfirm2} <span className="hightlight-ticket">{ProductData?.productName}</span>.</span> <br />
            <span>{locale?.TicketPurchaseConfirm3}</span>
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
                      1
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
          .pdp_icon {
            display: flex;
            justify-content: end;
            padding-right: 18px;
          }
          .sellername span{
            font-family: ${FONT_FAMILY};

            font-size:18px;
          }
          .sellername p {
            font-size:14px;
            color:#9599B9
          }
          .sticky_header {
            position: sticky;
            top: 0;
            z-index: 99;
            background: ${WHITE_COLOR};
            box-shadow: rgba(0, 0, 0, 0.05) 0px 4px 2px;
          }
          .mainprogress {
            background: #e6eaff;
            border-radius: 4px;
          }
          .product_line {
            background: #f7f8ff;
            height: 2px;
          }
          .line-clampCss {
            display: -webkit-box;
            -webkit-line-clamp: 3 !important;
            -webkit-box-orient: vertical;
            overflow: hidden;
            -o-text-overflow: ellipsis;
            text-overflow: ellipsis;
            color: #9599b9;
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
            // font-weight: bold;
            color: ${THEME_COLOR};
            text-transform: uppercase;
          }
          
          .ProductMoreDetail {
            color: #9599b9;
            font-size: 15px;
            font-family: ${FONT_FAMILY_LIGHT};
          }
          .subTitleSection{
            font-family: ${FONT_FAMILY_LIGHT};
          }
          .header-main {
            // font-weight: bold;
            font-size: 18px;
            font-family: ${FONT_FAMILY2};
          }
          .SubProgress {
            font-size: 11px;
            // font-weight: bold;
            text-align: center;
            margin-bottom: 0px;
            font-family: ${FONT_FAMILY_LIGHT};
            margin-top: 5px;
            font-weight: 900;
          }
          .CircularProgressBar {
            background: ${THEME_COLOR};
            padding: 10px;
          }
          .subtext span {
            color: #be9e09;
            font-family: ${FONT_FAMILY_LIGHT};
            font-size: 12px;
          }
          .winProbality {
            // font-weight: bold;
            font-family: ${FONT_FAMILY_LIGHT};
            font-size: 16px;
          }
          .global(.CircularProgressbar-text){
            dominant-baseline: auto;
          }
          .TextForProgressBar{
            font-family: ${FONT_FAMILY_LIGHT};
          }
          .subProgress {
            background: #f7cf46;
            border: 1px solid #f7cf46;
            border-radius: 4px;
          }
          .mainprogressbar {
            justify-content: space-between;
          }
          .perce {
            // font-weight: bold;
            font-size: 18px;
            font-family: ${FONT_FAMILY2};
          }
          .PriceGoal {
            display: flex;
            align-items: center;
            font-family: ${FONT_FAMILY2};
            // justify-content: space-between;
          }
          
          .Price {
            // font-weight: bold;
            font-family: ${FONT_FAMILY2};
            font-size: 20px;
          }
          .Goal {
            color: #9599b9;
            // font-weight: bold;
            font-size: 14px;
          }
          .Entries {
            // font-weight: bold;
            font-size: 18px;
            font-family: ${FONT_FAMILY_LIGHT};
          }
          .EntrisCount {
            // font-weight: bold;
            font-size: 18px;
            color: ${THEME_COLOR};
            font-family: ${FONT_FAMILY_LIGHT};

            display: flex;
            justify-content: end;
          }

          .Product_detailheader {
            background: ${WHITE_COLOR};
          }
          .product_line {
            background: #f7f8ff;
            height: 2px;
          }
          .scroll_pname {
            display: -webkit-box;
                -webkit-line-clamp: 1;
                -webkit-box-orient: vertical;
                overflow: hidden;
                font-size: 18px;
                font-family:${FONT_FAMILY3_BOLD};
          }
          :global(.slider_btn > div > .slick-prev) {
            display: block;
            background: rgb(255, 255, 255);
            border-radius: 50%;
            height: 40px;
            width: 40px;
            right: 5px;
            left: 5px;
          }
          :global(.slider_btn .slick-dots) {
            bottom: auto !important;
            width: initial !important;
            margin: 0;
            position: inherit;
            list-style: none;
            text-align: center;
          }
          :global(.slider_btn .slick-dots li) {
            position: relative;
            display: inline-block;
            width: 13px !important;
            height: 13px !important;
            margin: 0 5px;
            padding: 0;
            cursor: pointer;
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
          }

          @media only screen and (max-width: 670px) {
            :global(.slider_btn > div > .slick-arrow) {
              display: none !important;
            }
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
          :global(.slick-dots li button:before) {
            color: ${THEME_COLOR}!important;
            content: "○" !important;
            font-size: 15px;
          }
          :global(.slick-dots li.slick-active button:before) {
            color: ${THEME_COLOR}!important;
            content: "●" !important;
          }
          .product_slider {
            object-fit: cover;
            object-position: top center;
          }

          @media screen and (max-width: ${tabletWidth}) {
            .product_slider {
              height: 1024px;
            }
          }

          @media screen and (max-width: ${mobileWidth}) {
            .product_slider {
              height: 450px;
            }
          }
          .product_singleslider {
            object-fit: contain;
          }
          .product_name > p {
            font-size: 16px;
            // font-weight: bold;
            // color: ${THEME_COLOR};
            font-family: ${FONT_FAMILY2};
          }

          .product_name > h1 {
            font-size: 17px;
            //font-weight: 600;
            font-family: ${FONT_FAMILY_LIGHT};
          }
          .MobileContainer {
            background: #f8f8f8;
          }
          :global(.pdp-footer) {
            position: fixed;
            bottom: 0px;
            right: 0;
            left: 0;
            width: 100%;
            display: flex;
            background: ${WHITE_COLOR};
            padding: 10px 15px;
            align-items: center;
            justify-content: center;
            z-index:9999;
            box-shadow: 0px 0 10px rgba(0, 0, 0, 0.3);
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
            .ticketsection {
            background: url('${NORMAL_TICKET}') !important; 
            // margin: 5px;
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
            color: #ffffff !important;
            border-color: #ffffff !important;
            margin-left: 12px;
            padding: 4px 8px !important;
            font-size: 12px !important;
          }
          .applyBtn.btn {
            border: 1px solid #F6CD46 !important;
            color: #F6CD46 !important;
            font-size: 12px !important;
            padding: 6px 20px !important;
          }
            .hightlight-ticket {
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

        `}</style>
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

export default connect(mapStateToProps, null)(withStyles(styles)(ProductRaffelesMobile));
