import React, { useRef } from "react";
import _JSXStyle from "styled-jsx/style";
// Geocode.setApiKey(`${API_KEY}`);
import Geocode from "react-geocode";
import CartDetails from "./cart-details";
import PaymentInformation from "./payment-information";
import AddressNew from "../user-profile/manage-address/address-new";
import CheckoutDetails from "./checkout-details";
import {
  addToCartAction,
  getCartAction,
  setActionCart,
} from "../../redux/actions/cart/cart";
import { connect } from "react-redux";
import { getCookie, getLocalStorage, setCookie, setLocalStorage } from "../../lib/session";
import { getUserId } from "../../lib/user-actions/getUserId";
import {
  cancelOrder,
  getCanellationReason,
  orderStatusUpdate,
  postOrder,
} from "../../services/order";
import ActionResponseCheckout from "../../containers/action-loaders/action-loader-checkout";
import { COUNTRY_CODE, CREDIT_TICKET, DEBIT_TICKET, DEFAULT_COUNTRY_CODE, DEFAULT_LANGUAGE, DEFAULT_LAT, DEFAULT_LONG, IS_ORDER, LOGIN_KEY, PLACE_TO_PAY_PROD, PLACE_TO_PAY_TEST, SECRET_KEY, STORE_CATEGORY_ID, THEME_COLOR, TRIGGER_ORDER, WHITE_COLOR } from "../../lib/config";
import Router from "next/router";
import ProductSaveLaterCard from "../../containers/product-card/product-save-later";
import { getMyIP, getMyRunningIP } from "../../lib/platform/user-platform-data";
import { isUserLoggedIn } from "../../lib/user-actions/isUserLoggedIn";
import Authmodals from "../../containers/authmodals/index";
import ProductSaveLaterGrid from "../product-grid/productSaveLater-card";
import { checkZipcode } from "../../services/servicheck";
import MainDrawer from "../../components/Drawer/Drawer";
import PromoCode from "../checkout/Promo-Code/PromoCode";
import { getSimilarProduct } from "../../services/similar-product";
import {
  setBonusPoint,
  setDeliveryFees,
} from "../../redux/actions/deliveryFees/deliveryFees";
import { getPromoCode } from "../../services/promotion";
import { getPromo } from "../../services/Promo";
import Model from "../../components/model/model";
import Button from "../../components/button/button";
import { countDeliveryFee, getDeliveryFees } from "../../services/cart";
import { manageUserCart } from "../../lib/cart/cart-operation";
import CustomSnackbar from "../../components/snackbar/snackbar";
import { getUserWallet, atuhenticatePayerHandler, initiateAuthenticationRakBank, patchCapturePayment } from "../../services/payment";
import { getAppConfig } from "../../redux/actions/config/config";
import { convertToFloat } from "../../lib/math/convertToFloat";
import CircularUnderLoad from "../../components/loader/circular-loader";
import {
  deleteSaveLaterProduct,
  getSaveLaterProduct,
  postMoveToCart,
  postSaveLaterProduct,
} from "../../services/save-later";
import { isMobileServerSide } from "../../lib/platform/device-data";
import CustomSlider from "../../components/slider/slider";
import { getAddress, getLocation } from "../../services/address";
import EmptyCheckout from "../../containers/empty-screens/empty-checkout";
import { getZipCodeFromGoogle } from "../../lib/location/location";
import { getConfigData, getSessionKeyData } from "../../services/app";
import { attachListener, removeListener } from "../../lib/eventManagement";
import { SHOW_SNACKBAR } from "../../redux/actions/actionTypes";
import { handleDataLayer } from "../../components/Pixel/Google-Analytics";

import { generateExpiration, generateNonce, generateNonceBase64, generateSeed, generateTranKey } from "../../lib/placetopay-function/placetopay"
import PlacetoPayLightbox from "./lightBox";
import { postReceiptpython } from "../../lib/py-request";
import { trackPurchase } from "../../lib/fbPixel";
let fetchDeliveryFees = "";
let OrderPayload = {};
let newOrderId;

const cartproductSettings = {
  dots: false,
  infinite: false,
  arrows: true,
  speed: 500,
  slidesToShow: 6,
  slidesToScroll: 1,
};
class CartProduct extends React.Component {
  state = {
    loadingMsg: false,
    Promo: false,
    deliveryFeesModel: false,
    similarProduct: [],
    value: "WalletPay",
    loading: false,
    isAuthenticationIfream: false,
    productDrawer: false,
    rakBankSession: '',
    isloded: false,
    myCvv: '',
    frameLoader: true,
    PromotionData: { ...this.props.cartData?.PromotionData },
    redirecAuthenticationIfream: "",
    openLightBox: false,
  };

  componentWillUnmount = () => {
    removeListener(window, "storage", this.onStorageUpdate);
  };

  componentDidMount = () => {
    attachListener(window, "storage", this.onStorageUpdate);

    this.setState({
      myCvv: localStorage.getItem("cardCvv") || ""
    });

    this.handlegetSession(); // get session Id for rakBank
    this.getCancellationReasonFunc(); // Get Cancle Reason API Call
    this.handleDetectLocation();
    if (this.props.checkOut) {
      getConfigData().then((data) => {
        this.setState({ ConfigDataKey: data?.data?.data })
      }).catch((err) => { this.setState({ ConfigDataKey: {} }) })
    }
    // this.handlegetSavelaterProduct();
    // if (this.props.shipping) {
    //   getAddress()
    //     .then((data) => {
    //       this.setState({
    //         UserAddress:
    //           data && data.data && data.data.data ? data.data.data : [],
    //         addressLength:
    //           data && data.data && data.data.data ? data.data.data.length : [],
    //         addressLoad: false,
    //       });
    //       let DefaultAddress =
    //         this.state.UserAddress && this.state.UserAddress.length > 0
    //           ? this.state.UserAddress.find((address, index) => {
    //               return address.default ? address : null;
    //             })
    //           : "";
    //       this.setState(
    //         {
    //           addressid: DefaultAddress._id,
    //           selectedAddress: DefaultAddress,
    //         },
    //         () => {
    //         }
    //       );
    //     })
    //     .catch((err) => {
    //       this.setState({
    //         UserAddress: [],
    //         addressLoad: false,
    //       });
    //     });
    // }
  };

  // PLACE TO PAY INTIGRATION ====================
  handleOpenPlaceToPay = async (orderId) => {
    const { myCart, userProfileData, cartData } = this.props;
    // const loginKey = "99176d9231d2a916bd44247d46c745e2";
    // const secretKey = "jeJF22g30zs6CcDR";
    const loginKey = LOGIN_KEY;
    const secretKey = SECRET_KEY;
    const duration = 20;

    const login = loginKey;
    const seedKey = generateSeed();
    const nonceKey = generateNonce();
    const tranKey = generateTranKey(seedKey, nonceKey, secretKey);
    const expirationTime = generateExpiration(duration);
    const myIp = await getMyIP();

    const placeToPayPayload = {
      locale: getCookie("lang") == "en" ? "en_US" : "es_PR",
      auth: {
        login: login,
        seed: seedKey,
        nonce: generateNonceBase64(nonceKey),
        tranKey: tranKey,
      },
      expiration: expirationTime,
      ipAddress: myIp,
      buyer: {
        name: userProfileData?.firstName || "",
        surname: userProfileData?.lastName || "",
        email: userProfileData?.email || "",
        mobile: userProfileData?.mobile || userProfileData?.number || "",
        address: {
          street: cartData?.deliveryAddress?.addLine1 || "",
          city: cartData?.deliveryAddress?.city || "",
          state: cartData?.deliveryAddress?.state || "",
          postalCode: cartData?.deliveryAddress?.pincode || "",
          country: cartData?.deliveryAddress?.country || cartData?.deliveryAddress?.countryName || "",
          phone: cartData?.deliveryAddress?.mobileNumber || userProfileData?.mobile || userProfileData?.number || ""
        }
      },
      payment: {
        amount: {
          currency: myCart?.currencyCode,
          total: convertToFloat(myCart?.accounting?.finalTotal, 2),
        },
        description: "order is placed",
        reference: orderId,
      },
      returnUrl: `${process.env.NEXT_PUBLIC_APP_WEBSITE}/thank-you?payment=placetopay`,
      cancelUrl: `${process.env.NEXT_PUBLIC_APP_WEBSITE}/secure-checkout?payment=placetopay`,
      userAgent: "PlacetoPay Sandbox",
    };
    const url = PLACE_TO_PAY_PROD;
    const options = {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(placeToPayPayload),
    };

    try {
      const response = await fetch(url, options);
      const data = await response.json();
      if (!response.ok) {
        console.error('API Error:', data);
        return response.status(response.status).json({ error: data });
      }
      this.setState({
        placetoPayUrl: data?.processUrl
      }, () => {
        // Router.push(this.state.placetoPayUrl)
        this.handleOpenLightBox();
      })
    } catch (error) {
      console.error("error from placetopay =>", error);
    }
  };

  // open light box for place to pay
  handleOpenLightBox = () => {
    this.setState({
      openLightBox: !this.state.openLightBox
    })
    // return (
    //   <PlacetoPayLightbox url={url} />
    // );
  }

  handleFreePurchase = async () => {
    const { cartData, myCart } = this.props;
    const deliveryAddress = cartData && cartData.deliveryAddress;
    const billingAddress = cartData && cartData.billingAddress;
    const { type, CardID } = this.state;
      let myIp = await getMyIP();

    let OrderPayload = {
      cartId: myCart && myCart._id,
      addressId:
        deliveryAddress && deliveryAddress._id ? deliveryAddress._id : "",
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
      payByRewardWallet: cartData && cartData.bonusPay ? true : false,
      paymentType: 2,
      payByWallet: cartData && cartData.Wallet ? true : false,
      userId: getUserId() || 1,
    };

    postOrder(OrderPayload)
      .then((data) => {
        setCookie("deliveryFeeCalculate", 0);
        setCookie(IS_ORDER, false);
        const res = data && data.data && data.data.data ? data.data.data : "";
        
        setLocalStorage('orderId', res.orderId)
        setLocalStorage('cartId', myCart._id)
        Router.push("/thank-you")
        if (res.numberOfFreeTickets) {
          setLocalStorage('TotalFreeTicket', res.numberOfFreeTickets)
        }
      })
      .catch((err) => {
        setCookie("deliveryFeeCalculate", 0);
        this.throwErrorOrder(err.response);
      });
  }

  handlePlaceToPayments = async (athProps) => {
    const { cartData, myCart } = this.props;
    const deliveryAddress = cartData && cartData.deliveryAddress;
    const billingAddress = cartData && cartData.billingAddress;
    const { type, CardID } = this.state;

    let myIp = await getMyIP();

    let OrderPayload = {
      cartId: myCart && myCart._id,
      addressId:
        deliveryAddress && deliveryAddress._id ? deliveryAddress._id : "",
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

      onlinePaymentMethod: 18,// if ther is place to pay that time we are using 18
      // onlinePaymentMethod: type == "COD" ? 0 : 13,
      payByRewardWallet: cartData && cartData.bonusPay ? true : false,
      cardId: athProps?.referenceNumber,
      paymentType: 1,
      payByWallet: cartData && cartData.Wallet ? true : false,
      userId: getUserId() || 1,
    };

    postOrder(OrderPayload)
      .then((data) => {
        setCookie("deliveryFeeCalculate", 0);
        setCookie(IS_ORDER, false);
        const res = data && data.data && data.data.data ? data.data.data : "";
        this.handleOpenPlaceToPay(res.orderId);
        setLocalStorage('orderId', res.orderId)
        setLocalStorage('cartId', myCart._id)
        if (res.numberOfFreeTickets) {
          setLocalStorage('TotalFreeTicket', res.numberOfFreeTickets)
        }
      })
      .catch((err) => {
        setCookie("deliveryFeeCalculate", 0);
        this.throwErrorOrder(err.response);
      });
  };

  handleBankTransfer = async () => {
    const { cartData, myCart } = this.props;
    const deliveryAddress = cartData && cartData.deliveryAddress;
    const billingAddress = cartData && cartData.billingAddress;

    let myIp = await getMyIP();

    let OrderPayload = {
      cartId: myCart && myCart._id,
      addressId:
        deliveryAddress && deliveryAddress._id ? deliveryAddress._id : "",
      billingAddressId: deliveryAddress && deliveryAddress._id
        ? deliveryAddress._id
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
      extraNote: "",
      tip: 0,
      orderImages: [],
      onlinePaymentMethod: 12,// if ther is bank transfer that time we are using 12
      // onlinePaymentMethod: type == "COD" ? 0 : 13,
      payByRewardWallet: cartData && cartData.bonusPay ? true : false,
      cardId: '',
      paymentType: 1,
      payByWallet: cartData && cartData.Wallet ? true : false,
      userId: getUserId() || 1,
    };
    postOrder(OrderPayload)
      .then(async (data) => {
        const res = data && data.data && data.data.data ? data.data.data : "";
        setLocalStorage('orderId', res.orderId);
        setLocalStorage('cartId', myCart._id)
        if (res.numberOfFreeTickets) {
          setLocalStorage('TotalFreeTicket', res.numberOfFreeTickets)
        }
        this.uploadFile(res)
      })
      .catch((err) => {
        // this.ActionLoader.openDialog();
        setCookie("deliveryFeeCalculate", 0);
        // this.throwErrorOrder(err.response);
      });
  }

  uploadFile = async (res) => {
    const { cartData, myCart , cartProducts} = this.props;
    let formData = new FormData();
    formData.append("image", this.state.cardType);
    formData.append("master_order_id", res.orderId);
    formData.append("country_code", getCookie(COUNTRY_CODE) || DEFAULT_COUNTRY_CODE);
    this.uploadFileAPI(formData)
      .then((response) => {
        console.log('file upload res =>', res)
        if (response && res.numberOfFreeTickets > 0 && response.success) {
          this.handleUpdateTicketWallet(res);
        }
          trackPurchase({
              value: myCart.accounting.finalTotalMulti,       
              currency: myCart.currencyCode,    
              order_id: res.orderId,
              payment_method: "Manul Payment",      
              content_ids: cartProducts[0]._id,    
            });
        Router.push("/thank-you")
      })
      .catch((err) => {
        console.log('file upload err =>', err)
        this.setState(
          {
            successMsg: null,
            actionErrMsg: err && err.data.message,
            loadingMsg: null,
          },
        );
      });
  }

  uploadFileAPI = async (formData) => {
    return postReceiptpython(`validate/payment/receipt/`, formData);
  };

  handleUpdateTicketWallet = async (res) => {
    let lang = getCookie("lang") || DEFAULT_LANGUAGE;
    const walletPaymentPayload = {
      userId: getUserId() || 1,
      transactionType: CREDIT_TICKET,
      ticketCount: res.numberOfFreeTickets,
      trigger: TRIGGER_ORDER,
      description: "Transaction",
      notes: "Get Free Ticket",
      orderId: res.orderId,
    }
    updateTicketWalletBalance(walletPaymentPayload, lang)
      .then((res) => {
        const { data } = res
        console.log("datadata", data)
        localStorage.removeItem('TotalFreeTicket')
        localStorage.removeItem('orderId')
      })
      .catch((err) => {
        console.log('error here>? =>', err);
      });
  }


  // get RAK BANK SESSION KEY 
  handlegetSession = () => {
    getSessionKeyData().then((data) => {
      this.setState({
        rakBankSession: data?.data?.data,
        frameLoader: false
      });
    }).catch((err) => {
      this.setState({
        rakBankSession: null,
        frameLoader: false
      });
    });
  }

  handlePaymentCard = (data, type, cardType) => {
    if (type == "Card") {
      if (data?.cardId && cardType == "rakBank") {
        this.setState({ CardID: data?.cardId });
      } else {
        this.setState({ CardID: data?.id });
      }
    }
    this.setState({ type: type, cardType });
  };

  handleAuthOpen = () => {
    this.AuthRef.openAuthmodal();
  };

  handleOpenPromo = () => {
    const { myCart, userProfileData, cartData } = this.props;
    this.setState({ Promo: true });

    let ProductData = [];
    myCart && myCart.sellers
      ? myCart.sellers.map((order) => {
        ProductData = [...ProductData, ...order.products];
      })
      : "";

    let storeId =
      ProductData &&
      ProductData.map((data) => {
        return data && data.storeId ? data.storeId : "0";
      });

    this.setState({
      StoreID: storeId,
    }, () => {
      this.handlePromoCode(
        this.props.cartData && this.props.cartData.deliveryAddress.countryId,
        this.props.cartData && this.props.cartData.deliveryAddress.cityId,
        this.props.myCart && this.props.myCart._id,
        this.state.StoreID
      );
    });
  };

  removeProductFromCart = (event, product) => {
    event ? event.preventDefault() : "";
    event ? event.stopPropagation() : "";

    manageUserCart(null, 3, product, this.props.myCart, 0, this.props.dispatch); // calling function to update the cart for the product
  };

  handleDetectLocation = async () => {
    let myIp = await getMyRunningIP();
    this.setState({ userIpAddress: myIp }, () => {
      this.handleIpLocation();
    });
  };

 handleIpLocation = () => {
  if (!window.google || !window.google.maps) return;

  navigator.geolocation.getCurrentPosition((position) => {
    Geocode.fromLatLng(
      position.coords.latitude,
      position.coords.longitude
    )
      .then((response) => {
        const zipCode = getZipCodeFromGoogle(
          response.results[0].address_components
        );
        this.setState({ zipCode });
      })
      .catch(() => {});
  });
};


  handleRedirect = () => {
    console.log('isUserLoggedIn =>', isUserLoggedIn())
    console.log('this.props =>', this.props)
    if (isUserLoggedIn() && getCookie('uid')) {
      this.setState({ loading: true });
      this.setState({
        deliveryFeesModel: false,
        ShowErrorDrawer: false,
        Selecteduseraddress: true,
        FinalSelectedAddress: true,
        btnLoading: false,
      });
      if (this.props?.href) {
        Router.push(this.props?.href);
      }
      // if (this.props.shipping) {
      //   const { myCart, cartData } = this.props;
      //   const deliveryAddress = cartData && cartData.deliveryAddress;
      //   const billingAddress = cartData && cartData.billingAddress;
      //   let data = deliveryAddress ? deliveryAddress : billingAddress;
      //   setCookie("deliveryFeeCalculate", 1);
      //   setCookie(
      //     "AddressID",
      //     deliveryAddress && deliveryAddress._id ? deliveryAddress._id : ""
      //   );
      //   setCookie("appyingCheck", 1);
      //   getDeliveryFees(myCart._id, data._id)
      //     .then((data) => {
      //       fetchDeliveryFees = data && data.status;
      //       this.setState(
      //         {
      //           deliveryFees:
      //             data && data.data && data.data.data
      //               ? data.data.data.deliveryFee
      //               : 0,
      //         },
      //         () => {
      //           this.props.dispatch(setDeliveryFees(this.state.deliveryFees));
      //           this.props.dispatch(getCartAction()); // Get Cart Action
      //         }
      //       );

      //       if (fetchDeliveryFees == 200) {
      //         this.setState({
      //           deliveryFeesModel: false,
      //           ShowErrorDrawer: false,
      //           Selecteduseraddress: true,
      //           FinalSelectedAddress: true,
      //           btnLoading: false,
      //         });
      //         Router.push(this.props.href);
      //       } else {
      //         this.setState({
      //           right: false,
      //           deliveryFeesModel: true,
      //           ShowErrorDrawer: true,
      //           btnLoading: false,
      //         });
      //       }
      //     })
      //     .catch((err) => { });
      // } else if (this.props.checkOut) {
      //   setCookie("appyingCheck", 0);
      //   if (this.state.type == "Onine") {
      //     this.handleRazorPayOrder();
      //     // this.handleCheckoutPayOrder();
      //   } else {
      //     if(this.state.cardType == 'rakBank'){
      //       // rakBank 
      //       this.handleRakBankPayOrder();
      //     } else {
      //       // COD
      //       this.handleUserOrder();
      //     }
      //   }
      // } else {
      //   Router.push(this.props.href);
      //   setCookie("appyingCheck", 0);
      // }
    } else {
      this.handleAuthOpen();
    }
  };

  // Delivery Feess API Call Module
  handleGetAddress = () => {
    const { myCart, AddressKey } = this.props;
    this.setState({ FeesLoading: true });

    getDeliveryFees(myCart._id, AddressKey)
      .then((data) => {
        fetchDeliveryFees = data && data.status;
        this.setState(
          {
            deliveryFees:
              data && data.data && data.data.data
                ? data.data.data.deliveryFee
                : 0,
            FeesLoading: false,
          },
          () => {
            this.props.dispatch(setDeliveryFees(this.state.deliveryFees));
            this.props.dispatch(getCartAction()); // Get Cart Action
          }
        );
      })
      .catch((err) => {
        this.setState({ FeesLoading: false });
      });
  };

  handleAllClear = () => {
    this.setState({
      contactLessDeliverytrue: "",
      contactLessDeliveryReason: "",
    });
  };

  handleClosedeliveryFees = () => {
    this.setState({
      deliveryFeesModel: false,
    });
  };

  handleUserOrder = async () => {
    const { cartData, myCart } = this.props;
    const deliveryAddress = cartData && cartData.deliveryAddress;
    const billingAddress = cartData && cartData.billingAddress;
    const { type, CardID } = this.state;
    this.setState(
      {
        successMsg: null,
        actionErrMsg: null,
        loadingMsg: "Placing your order.",
      },
      () => {
        this.ActionLoader.openDialog();
      }
    );

    let myIp = await getMyIP();

    let OrderPayload = {
      cartId: myCart && myCart._id,
      addressId:
        deliveryAddress && deliveryAddress._id ? deliveryAddress._id : "",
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
      latitude: getCookie("lat"),
      longitude: getCookie("long"),
      ipAddress: myIp,
      storeType: 8,
      delivery: [],
      orderType: 2,
      extraNote: this.state.Notes ? this.state.Notes : "",
      tip: 0,
      orderImages: [],

      onlinePaymentMethod: type == "COD" ? 0 : 1,
      // onlinePaymentMethod: type == "COD" ? 0 : 13,
      payByRewardWallet: cartData && cartData.bonusPay ? true : false,
      cardId: type == "Card" ? CardID : "",
      paymentType: type == "COD" ? 2 : 1,
      payByWallet: cartData && cartData.Wallet ? true : false,
      userId: getUserId() || 1,
    };

    postOrder(OrderPayload)
      .then((data) => {
        setCookie("deliveryFeeCalculate", 0);
        setCookie(IS_ORDER, false);
        const OrderId = data && data.data && data.data.data ? data.data.data.orderId : "";
        // handleDataLayer(OrderId, myCart)
        // this.setState({
        //   successMsg: "Your order has been placed successfully.",
        //   actionErrMsg: null,
        //   loadingMsg: null,
        // });

        // setTimeout(() => {
        //   window.location.href = "/profile/orders";
        // }, 1500);
        Router.push("/thank-you")
      })
      .catch((err) => {
        this.ActionLoader.openDialog();
        setCookie("deliveryFeeCalculate", 0);
        this.throwErrorOrder(err.response);
      });
  };

  // ATH Movile Payment Function
  handleATHmovilePayments = async (athProps) => {
    console.log('athProps =>', athProps)
    const { cartData, myCart ,cartProducts} = this.props;
    const deliveryAddress = cartData && cartData.deliveryAddress;
    const billingAddress = cartData && cartData.billingAddress;
    const { type, CardID } = this.state;
    this.setState(
      {
        successMsg: null,
        actionErrMsg: null,
        loadingMsg: "Placing your order.",
      },
      () => {
        this.ActionLoader.openDialog();
      }
    );

    let myIp = await getMyIP();

    let OrderPayload = {
      cartId: myCart && myCart._id,
      addressId:
        deliveryAddress && deliveryAddress._id ? deliveryAddress._id : "",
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
      latitude: getCookie("lat"),
      longitude: getCookie("long"),
      ipAddress: myIp,
      storeType: 8,
      delivery: [],
      orderType: 2,
      extraNote: this.state.Notes ? this.state.Notes : "",
      tip: 0,
      orderImages: [],

      onlinePaymentMethod: 10,
      // onlinePaymentMethod: type == "COD" ? 0 : 13,
      payByRewardWallet: cartData && cartData.bonusPay ? true : false,
      cardId: athProps?.referenceNumber,
      paymentType: 1,
      payByWallet: cartData && cartData.Wallet ? true : false,
      userId: getUserId() || 1,
    };

    postOrder(OrderPayload)
      .then((data) => {
        setCookie("deliveryFeeCalculate", 0);
        setCookie(IS_ORDER, false);
        const OrderId = data && data.data && data.data.data ? data.data.data.orderId : "";
        setLocalStorage('orderId', OrderId);
        setLocalStorage('cartId', myCart._id);
          trackPurchase({
              value: myCart.accounting.finalTotalMulti,       
              currency: myCart.currencyCode,    
              order_id: OrderId,
              payment_method: "ATH",      
              content_ids: cartProducts[0]._id,    
            });
        const shouldUpdateTicketWallet = data?.data?.data && data.data.data.numberOfFreeTickets > 0 && data.data.data.success;
        this.orderStatusUpdateFn(2, shouldUpdateTicketWallet);
        if (data.data.data && data.data.data.numberOfFreeTickets > 0 && data.data.data.success) {
          this.handleUpdateTicketWallet()
        }
        // this.handleUpdateTicketWallet()
        // handleDataLayer(OrderId, myCart)
        // this.setState({
        //   successMsg: "Your order has been placed successfully.",
        //   actionErrMsg: null,
        //   loadingMsg: null,
        // });

        // setTimeout(() => {
        //   window.location.href = "/profile/orders";
        // }, 1500);

        setTimeout(() => {
          Router.push("/thank-you");
        }, 1500);

      })
      .catch((err) => {
        this.ActionLoader.openDialog();
        setCookie("deliveryFeeCalculate", 0);
        this.throwErrorOrder(err.response);
      });
  };


  orderStatusUpdateFn = async (statusData, updateTicketWalletFlag = false) => {
    let lang = getCookie("lang") || DEFAULT_LANGUAGE;
    const orderStatusPayload = {
      orderId: getLocalStorage('orderId'),
      statusId: statusData,
      cartId: statusData == 3 ? getLocalStorage('cartId') : null
    }
    orderStatusUpdate(orderStatusPayload, lang)
      .then((res) => {
        const { data } = res
        console.log("datadata", data);
        if (!updateTicketWalletFlag) {
          localStorage.removeItem('orderId');
        }
      })
      .catch((err) => {
        console.log('error here>? =>', err);
      });
  };

  handleRakBankPayOrder = async () => {
    const { myCart } = this.props;
    try {
      const payload = {
        cardId: this.state.CardID || "",
        cartId: this.state.rakBankSession?.sessionId || "",
        // cartId: myCart?._id || "",
      };
      const res = await initiateAuthenticationRakBank(payload);
      this.setState({
        redirectHtmlIfream: res?.data?.data?.authentication?.redirectHtml
      }, () => {
        this.handleAtuhenticatePayer();
      })
    } catch (error) {
      console.log(error);
    }
  };

  fnBrowserDetect = () => {
    let userAgent = navigator.userAgent;
    let browserName;

    if (userAgent.match(/chrome|chromium|crios/i)) {
      browserName = "chrome";
    } else if (userAgent.match(/firefox|fxios/i)) {
      browserName = "firefox";
    } else if (userAgent.match(/safari/i)) {
      browserName = "safari";
    } else if (userAgent.match(/opr\//i)) {
      browserName = "opera";
    } else if (userAgent.match(/edg/i)) {
      browserName = "edge";
    }
    return browserName;
  }

  handleAtuhenticatePayer = async () => {
    const { myCart } = this.props;
    try {
      const originPath = typeof window != "undefined" && window.location.origin;
      const payload = {
        cardId: this.state.CardID || "",
        cartId: this.state.rakBankSession?.sessionId || "",
        // cartId: myCart?._id || "",
        redirectUrl: `${originPath}/redirect/authentication`,
        // redirectUrl:  typeof window != "undefined" && window.location.href,
        colorDepth: typeof window != "undefined" && window.screen.colorDepth,
        javaEnabled: typeof window != "undefined" && window.navigator.javaEnabled(),
        language: typeof window != "undefined" && window.navigator.language,
        browser: this.fnBrowserDetect() !== 'undefined' ? this.fnBrowserDetect() : "",
        screenHeight: typeof window != "undefined" && window.screen.height,
        screenWidth: typeof window != "undefined" && window.screen.width,
        timeZone: new Date().getTimezoneOffset(),
        ipAddress: this.state.userIpAddress && this.state.userIpAddress,
        amount: myCart?.accounting?.finalTotal
      };
      const res = await atuhenticatePayerHandler(payload);
      this.setState({
        redirecAuthenticationIfream: res?.data?.data?.authentication?.redirectHtml
      }, () => {
        // this.capturePaymentHandler();
        // this.handleCloseAuthenticationIfream();
        var winUrl = URL.createObjectURL(new Blob([`${res?.data?.data?.authentication?.redirectHtml}`], { type: "text/html" }))

        typeof window != "undefined" && window.open(
          winUrl,
          "win",
          `width=800,height=550,screenX=200,screenY=200`
        );
        // var divText = document.getElementById("pass").outerHTML;
        // var doc = myWindow.document;
        // doc.open();
        // doc.write(divText);
      })
    } catch (error) {
      console.log(error);
    }
  };

  onStorageUpdate = (e) => {
    const { key, newValue } = e;
    if (key === "cardCvv") {
      if (newValue) {
        this.setState({
          myCvv: newValue
        }, () => {
          const { type, cardType } = this.state;
          this.handleUserRakBankOrder()
        })
      }
    }
  };

  handleUserRakBankOrder = async () => {
    const { cartData, myCart } = this.props;
    const deliveryAddress = cartData && cartData.deliveryAddress;
    const billingAddress = cartData && cartData.billingAddress;
    const { type, CardID, cardType, myCvv, rakBankSession, Notes } = this.state;

    this.setState(
      {
        successMsg: null,
        actionErrMsg: null,
        loadingMsg: "Placing your order.",
      },
      () => {
        this.ActionLoader.openDialog();
      }
    );

    let myIp = await getMyIP();

    let OrderPayload = {
      cartId: myCart && myCart._id,
      addressId:
        deliveryAddress && deliveryAddress._id ? deliveryAddress._id : "",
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
      latitude: getCookie("lat"),
      longitude: getCookie("long"),
      ipAddress: myIp,
      storeType: 8,
      delivery: [],
      orderType: 2,
      extraNote: Notes ? Notes : "",
      tip: 0,
      orderImages: [],
      onlinePaymentMethod: cardType == "rakBank" ? 15 : 1,
      rakbankSessionId: rakBankSession?.sessionId || "",
      rakbankSecurityKey: myCvv || '',
      cardId: type == "Card" ? CardID : "",
      // onlinePaymentMethod: type == "COD" ? 0 : 13,
      payByRewardWallet: cartData && cartData.bonusPay ? true : false,
      paymentType: type == "COD" ? 2 : 1,
      payByWallet: cartData && cartData.Wallet ? true : false,
      userId: getUserId() || 1,
    };

    postOrder(OrderPayload)
      .then((data) => {
        setCookie("deliveryFeeCalculate", 0);
        setCookie(IS_ORDER, false);
        const OrderId = data && data.data && data.data.data ? data.data.data.orderId : "";
        // handleDataLayer(OrderId, myCart)
        // this.setState({
        //   successMsg: "Your order has been placed successfully.",
        //   actionErrMsg: null,
        //   loadingMsg: null,
        // });

        // setTimeout(() => {
        //   window.location.href = "/profile/orders";
        // }, 1500);
        Router.push("/thank-you")
      })
      .catch((err) => {
        this.ActionLoader.openDialog();
        setCookie("deliveryFeeCalculate", 0);
        this.throwErrorOrder(err.response);
      });
  };

  handleCloseAuthenticationIfream = () => {
    this.setState({
      isAuthenticationIfream: !this.state.isAuthenticationIfream
    })
  }

  capturePaymentHandler = async () => {
    const { myCart } = this.props;
    let windowData;
    try {
      const payload = {
        cardId: this.state.CardID || "",
        cartId: this.state.rakBankSession?.sessionId || "",
        // cartId: myCart?._id || "",
        amount: myCart?.accounting?.finalTotal,
        sequrityCode: '786'
      };
      const res = await patchCapturePayment(payload);
      this.setState({
        // redirecAuthenticationIfream: res?.data?.data?.authentication?.redirectHtml
      })
    } catch (error) {
      console.log(error);
    }
  };

  handleCheckoutPayOrder = async () => {
    const { cartData, myCart } = this.props;
    const deliveryAddress = cartData && cartData.deliveryAddress;
    const billingAddress = cartData && cartData.billingAddress;
    const { type, CardID } = this.state;
    this.setState(
      {
        successMsg: null,
        actionErrMsg: null,
        loadingMsg: "Placing your order.",
      },
      () => {
        this.ActionLoader.openDialog();
      }
    );
    let myIp = await getMyIP();

    let checkoutGetwayPayload = {
      cartId: myCart && myCart._id,
      addressId:
        deliveryAddress && deliveryAddress._id ? deliveryAddress._id : "",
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
      latitude: getCookie("lat"),
      longitude: getCookie("long"),
      ipAddress: myIp,
      storeType: 8,
      delivery: [],
      orderType: 2,
      extraNote: this.state.Notes ? this.state.Notes : "",
      tip: 0,
      orderImages: [],
      onlinePaymentMethod: type == "COD" ? 0 : 13,
      payByRewardWallet: cartData && cartData.bonusPay ? true : false,
      cardId: type == "Card" || "Onine" ? CardID : "",
      paymentType: type == "COD" ? 2 : 1,
      payByWallet: cartData && cartData.Wallet ? true : false,
      userId: getUserId(),
    };

    postOrder(checkoutGetwayPayload)
      .then((data) => {
        newOrderId =
          data && data.data && data.data.data ? data.data.data.orderId : "";
        // handleDataLayer(newOrderId, myCart);
        this.setState(
          {
            updatedOrderID:
              data && data.data && data.data.data ? data.data.data.orderId : "",
            loading: false,
          },
          () => {
            setCookie("deliveryFeeCalculate", 0);
            setCookie(IS_ORDER, false);
            Router.push("/thank-you");
          }
        );
      })
      .catch((err) => {
        this.setState({
          updatedOrderID: "",
        });
        this.throwErrorOrder(err.response);
        this.ActionLoader.openDialog();
        setCookie("deliveryFeeCalculate", 0);
      });
  };

  handleRazorPayOrder = async () => {
    const { cartData, myCart } = this.props;
    const deliveryAddress = cartData && cartData.deliveryAddress;
    const billingAddress = cartData && cartData.billingAddress;
    const { type, CardID } = this.state;
    let myIp = await getMyIP();

    let razorPayPayload = {
      cartId: myCart && myCart._id,
      addressId:
        deliveryAddress && deliveryAddress._id ? deliveryAddress._id : "",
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
      latitude: getCookie("lat"),
      longitude: getCookie("long"),
      ipAddress: myIp,
      storeType: 8,
      delivery: [],
      orderType: 2,
      extraNote: this.state.Notes ? this.state.Notes : "",
      tip: 0,
      orderImages: [],
      onlinePaymentMethod: type == "COD" ? 0 : 2,
      // onlinePaymentMethod: type == "COD" ? 0 : 13,
      payByRewardWallet: cartData && cartData.bonusPay ? true : false,
      cardId: type == "Card" ? CardID : "",
      paymentType: type == "COD" ? 2 : 1,
      payByWallet: cartData && cartData.Wallet ? true : false,
      userId: getUserId(),
    };

    postOrder(razorPayPayload)
      .then((data) => {
        newOrderId =
          data && data.data && data.data.data ? data.data.data.orderId : "";
        this.setState(
          {
            updatedOrderID:
              data && data.data && data.data.data ? data.data.data.orderId : "",
            loading: false,
          },
          () => {
            setCookie("AddressID", "");
            setCookie("deliveryFee", 0);
            // handleDataLayer(newOrderId, myCart);
            this.RazorPay();
          }
        );
      })
      .catch((err) => {
        this.setState({
          updatedOrderID: "",
        });
        this.throwErrorOrder(err.response);
      });
  };

  // RazorPay Module
  RazorPay = () => {
    const {
      userProfileData,
      myCart,

      FinalAmountCart,
      pointChecked,
      bonusPoint,
      cartMainValue,
      cartData,
    } = this.props;
    const { deliveryFees, PromotionData } = this.state;
    let userAmount;
    let userAmountfloatValue;
    let amount;

    const paymentArray =
      cartData && cartData.paymentArray && cartData.paymentArray.length > 0
        ? cartData.paymentArray.find((items) => items.type == "Wallet")
        : "";
    if (pointChecked) {
      userAmountfloatValue = convertToFloat(cartMainValue, 2);
      amount = userAmountfloatValue * 100;
    } else {
      const total =
        parseFloat(myCart.accounting ? myCart.accounting.finalTotal : 0) -
        parseFloat((PromotionData && PromotionData.reduced_amt) || 0) -
        parseFloat(paymentArray ? paymentArray.amount : 0);
      userAmount = convertToFloat(total, 2);
      amount = userAmount * 100;
    }

    // let userAmount = convertToFloat(FinalAmountCart, 2);
    // let amount = userAmount * 100;

    var options = {
      key: `${this.state.ConfigDataKey
        && this.state.ConfigDataKey.razorPayKeyId


        }`, // Enter the Key ID generated from the Dashboard
      amount: parseInt(amount), // Amount is in currency subunits. Default currency is INR. Hence, 50000 refers to 50000 paise
      currency: "INR",
      name: userProfileData
        ? userProfileData.firstName + " " + userProfileData.lastName
        : "",
      description: "Transaction",
      image: `https://cdn.shoppd.net/FileData/0/0/1644474411954.png`,
      modal: {
        ondismiss: function () {
          let obj = {
            type: "masterOrder",
            orderId: newOrderId,
            reason: "Payment Failed",
            comment: "Payment Failed",
            paymentFailed: true,
          };

          cancelOrder(obj)
            .then((res) => {
              this.setState({ loading: false });
              // window.location.href = "/cart"
            })
            .catch((err) => { });
        },
      },
      //This is a sample Order ID. Pass the `id` obtained in the response of Step 1
      handler: async (response) => {
        try {
          let payment_id = response.razorpay_payment_id;
          this.setState({ razorPay: payment_id }, () => {
            this.setState(
              {
                successMsg: null,
                actionErrMsg: null,
                loadingMsg: "Placing your order.",
              },
              () => {
                this.ActionLoader.openDialog();
              }
            );

            this.setState(
              {
                successMsg: "Your order has been placed successfully.",
                actionErrMsg: null,
                loadingMsg: null,
              },
              () => {
                window.location.href = `/profile/orders`;
              }
            );
          });
        } catch (err) { }
      },

      prefill: {
        name: userProfileData
          ? userProfileData.firstName + " " + userProfileData.lastName
          : "",
        email: userProfileData && userProfileData.email,
        contact: userProfileData && userProfileData.mobile,
      },
      notes: {
        razorPayOrderId: this.state.updatedOrderID,
        paymentAction: "3",
        userType: "1",
        userId:
          userProfileData && userProfileData.userId
            ? userProfileData.userId
            : getCookie("uid"),
      },
      theme: {
        color: `${THEME_COLOR}`,
      },
    };

    var rzp1 = new window.Razorpay(options);
    rzp1.open();
    rzp1.on("payment.failed", function (response) {
      // alert(response.error.code);
      // alert(response.error.description);
      // alert(response.error.source);
      // alert(response.error.step);
      alert(response.error.reason);
      // alert(response.error.metadata.order_id);
      // alert(response.error.metadata.payment_id);
    });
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
          () => {
            window.location.href = `/shipping-address`;
          }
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
          () => {
            window.location.href = `/shipping-address`;
          }
        );
        break;
      default:
        this.setState(
          {
            successMsg: null,
            actionErrMsg: errData && errData.data.message,
            loadingMsg: null,
          },
          () => {
            window.location.href = `/shipping-address`;
          }
        );
        break;
    }
  };

  throwError = (errData) => {
    switch (errData ? errData.status : "DEFAULT") {
      case 400:
        this.props.dispatch({
          type: SHOW_SNACKBAR,
          data: {
            message: errData.data.message,
            variant: "error",
            timeout: 3000,
            horizontal: "left",
            vertical: "bottom",
            open: true,
          }
        });
        break;
      case 409:
        this.props.dispatch({
          type: SHOW_SNACKBAR,
          data: {
            message: errData.data.message,
            variant: "error",
            timeout: 3000,
            horizontal: "left",
            vertical: "bottom",
            open: true,
          }
        });
        break;
      default:
        this.props.dispatch({
          type: SHOW_SNACKBAR,
          data: {
            message: errData.data.message,
            variant: "error",
            timeout: 3000,
            horizontal: "left",
            vertical: "bottom",
            open: true,
          }
        });
        break;
    }
  };

  handleErrResponseActions = () => {
    this.ActionLoader.dialogClose();
    Router.push("/shipping-address");
    this.setState({ loading: false });
  };

  handleResponseActions = () => {
    this.ActionLoader.dialogClose();
    // Router.push("/profile/orders");
    this.setState({ loading: false });
  };

  handlePinCode = (e) => {
    this.setState({
      zipCode: e.target.value,
      btndisable: e.target.value && e.target.value.length > 0 ? false : true,
    });
  };

  // Close Promo and handle Cart Value
  handleClosePromo = (data) => {
    data
      ? this.setState({ Promo: false, ClosePromo: true })
      : this.setState({ Promo: false });

    const { myCart, rewardValue } = this.props;

    let cartValue =
      myCart && myCart.accounting
        ? (myCart.accounting.finalTotal * 10) / 100
        : "";

    if (cartValue > rewardValue?.usageLimitMax) {
      this.setState({ userBonusValue: rewardValue?.usageLimitMax }, () => {
        if (this.state.userBonusValue < this.state.walletValue?.balance) {
          this.setState({ finalCartValue: this.state.userBonusValue }, () => {
            this.props.dispatch(setBonusPoint(this.state.finalCartValue));
          });
        } else {
          this.setState(
            { finalCartValue: this.state.walletValue?.balance },
            () => {
              this.props.dispatch(setBonusPoint(this.state.finalCartValue));
            }
          );
        }
      });
    } else {
      this.setState({ userBonusValue: cartValue }, () => {
        if (this.state.userBonusValue < this.state.walletValue?.balance) {
          this.setState({ finalCartValue: this.state.userBonusValue }, () => {
            this.props.dispatch(setBonusPoint(this.state.finalCartValue));
          });
        } else {
          this.setState(
            { finalCartValue: this.state.walletValue?.balance },
            () => {
              this.props.dispatch(setBonusPoint(this.state.finalCartValue));
            }
          );
        }
      });
    }
  };

  // ZipCode Check API Call
  handleDelivery = () => {
    const { ProductData } = this.state;
    let StoreCode =
      ProductData && ProductData.supplier && ProductData.supplier.postCode;
    this.setState({ loading: true });

    checkZipcode(StoreCode, this.state.zipCode).then((res) => {
      if (res.status == 200) {
        this.setState({
          loading: false,
          partner: res?.data?.data?.estimateDays,
          error: "",
        });
      } else {
        this.setState({
          loading: false,
          partner: [],
          // error: res.data.message,
          error: "Delivery pincode not serviceable",
        });
      }
    });
  };

  handlePromoCode = (country, city, card, StoreID) => {
    getPromo(country, city, card, StoreID)
      .then((data) => {
        this.setState({ Promotion: data && data.data ? data.data.data : [] });
      })
      .catch((err) => {
        this.setState({ Promotion: [] });
      });
  };

  handleUserPromoCode = (data, staus) => {
    if (staus == true) {
      this.setState({ UserPromoCode: data, PromoId: "" }, () => {
        this.hanldePromoCall();
      });
    } else {
      this.setState(
        { UserPromoCode: data.code, PromoId: data.promo_id },
        () => {
          this.hanldePromoCall();
        }
      );
    }
  };

  handleCouponData = (data) => {
    this.setState({
      UserCoupon: data,
    });
  };

  getCancellationReasonFunc = () => {
    getCanellationReason(12)
      .then((data) => {
        this.setState({
          cancelReasons:
            data && data.data && data.data.data && data.data.data.reasonData,
        });
      })
      .catch((err) => {
        this.setState({
          cancelReasons: [],
        });
      });
  };

  handleSameAsSeliveryChange = (event) => {
    const { cartData } = this.props;
    const deliveryAddress = cartData && cartData.deliveryAddress;
    this.setState({ checkedAddress: event.target.checked }, () => {
      if (this.state.checkedAddress) {
        this.props.dispatch(setActionCart("billingAddress", deliveryAddress));
      }
    });
  };

  hanldePromoCall = () => {
    const { myCart, userProfileData, cartData } = this.props;
    let city = cartData?.billingAddress?.city;
    let city_id = cartData?.billingAddress?.cityId;
    let country = cartData?.billingAddress?.country;
    let country_id = cartData?.billingAddress?.countryId;
    let ProductData = [];
    myCart && myCart.sellers
      ? myCart.sellers.map((order) => {
        ProductData = [...ProductData, ...order.products];
      })
      : "";

    let storeId =
      ProductData &&
      ProductData.map((data) => {
        return data && data.storeId ? data.storeId : "0";
      });

    this.setState({
      StoreID: storeId,
    });

    let FilterArray =
      ProductData &&
      ProductData.map((data) => {
        return {
          name: data["name"],
          product_id: data["_id"],
          brandName: data["brandName"],
          centralproduct_id: data["centralProductId"],
          tax: data && data.accounting ? data.accounting.tax : [],
          // storecategory_id: data["storeId"],
          quantity: data && data.quantity ? data.quantity : {},
          store_id: storeId,
          cityId: "",
          unitPrice:
            data && data.accounting ? data.accounting.finalUnitPrice : [],
          price: data && data.accounting ? data.accounting.subTotal : [],
          delivery_fee:
            data && data.accounting ? data.accounting.deliveryFee : [],
          taxAmount: data && data.accounting ? data.accounting.taxAmount : [],
          category_id: [],
        };
      });

    let Payload = {
      email_id: myCart && myCart.user ? myCart.user.email : "",
      Category: myCart ? myCart.storeCategory || "ECommercePartner" : "",
      currency_symbol: myCart ? myCart.currencyCode : "",
      total_purchase_value:
        myCart && myCart.accounting ? myCart.accounting.finalTotal : "",
      cart_id: myCart ? myCart._id : "",
      delivery_fee:
        myCart && myCart.accounting ? myCart.accounting.deliveryFee : "",
      currency_name: myCart ? myCart.currencyCode : "",
      user_id: myCart && myCart.user ? myCart.user.userId : "",
      currency_details: myCart ? myCart.currencyCode : "",
      pickup_state: 0,
      service_type: 1,
      wallet_state: 0,
      payment_method_type: 2,
      products: FilterArray,
      accounting: myCart && myCart.accounting ? myCart.accounting : {},
      user_name:
        userProfileData && userProfileData.name ? userProfileData.name : "",
      promo_code: this.state.UserPromoCode ? this.state.UserPromoCode : "",
      promo_id: this.state.PromoId ? this.state.PromoId : "",
      city: city,
      city_id: city_id,
      country: country,
      country_id: country_id,
    };

    getPromoCode(Payload)
      .then((data) => {
        this.props.dispatch({
          type: SHOW_SNACKBAR,
          data: {
            message: "Coupon Code Applied",
            variant: "success",
            timeout: 3000,
            horizontal: "left",
            vertical: "bottom",
            open: true,
          }
        });
        this.setState(
          {
            promoapllied: true,
            PromotionData: data && data.data ? data.data : "",
          },
          () => {
            this.props.dispatch(
              setActionCart("PromotionData", this.state.PromotionData)
            );
          }
        );
      })
      .catch((err) => {
        this.throwError(err.response);
      });
  };

  handleAddItemCart = (
    data,
    action,
    modifyOperator,
    qty,
    addOns,
    isChildUpdate
  ) => {
    const { restaurantData, myCart } = this.props;

    let newQty = 1;
    if (action == 2) {
      if (modifyOperator == 0) {
        newQty = qty - 1;
      } else {
        newQty = qty + 1;
      }
    }

    let payload = {
      storeCategoryId: STORE_CATEGORY_ID,
      productId: data._id || (data && data.data._id) || data.parentProductId,
      centralProductId:
        data.centralProductId ||
        (data && data.data.centralProductId) ||
        data.childProductId,
      unitId: data.unitId || (data && data.data.unitId),
      storeId: restaurantData?.storeData.storeId,
      action: newQty == 0 ? 3 : action,
      newQuantity: newQty,
      storeTypeId: 1,
      typeOfCart: 1,
      cartType: 2,
      offers: data.offers,
    };

    if (data && data.addToCartOnId != undefined) {
      payload.addToCartOnId = data && data.addToCartOnId.toString();
    }

    if (addOns && (action == 1 || action == 5)) {
      payload.newAddOns = addOns;
    }

    if (
      action == 5 &&
      this.state.customItem &&
      this.state.customItem.addOnId &&
      this.state.customItem.addOnId.addToCartOnId &&
      this.state.customItem.addOnId.addToCartOnId != ""
    ) {
      // delete payload.newQuantity;
      payload.addToCartOnId =
        this.state.customItem.addOnId.addToCartOnId.toString();
    }

    if (
      isChildUpdate == true &&
      payload.action == 5 &&
      this.state.currentProductId != this.state.prevProductId
    ) {
      payload.action = 6;
      payload.oldProductId = this.state.prevProductId;
      payload.productId = this.state.currentProductId;
    }

    // Checking Addons Avaible or Not
    data && data.addOnsCount == "true"
      ? this.setState(
        {
          editValidatePopup: true,
        },
        () => {
          this.props.dispatch(addToCartAction(payload));
        }
      )
      : this.setState(
        {
          editValidatePopup: false,
        },
        () => {
          this.props.dispatch(addToCartAction(payload));
        }
      );
  };

  handleDeliverynew = (item) => {
    this.setState(
      {
        contactLessDeliveryReason: item._id,
        contactLessDelivery: item.reason,
      },
      () => {
        this.handleContactDelivery(this.state.contactLessDelivery, true);
      }
    );
  };

  handleContactDelivery = (data, event) => {
    this.setState({
      contactLessDelivery: data,
      contactLessDeliverytrue: event,
    });
  };

  storeDeliveryNote = (e) => {
    this.setState({
      Notes: e.target.value,
    });
  };

  handleLoader = () => {
    this.setState({
      isloded: !this.state.isloded,
    });
  };

  // Handle get product form saved for later
  handlegetSavelaterProduct = () => {
    this.setState({ isloded: true });

    const storeCategoryId = getCookie("catId");
    getSaveLaterProduct(storeCategoryId)
      .then((data) => {
        this.setState({
          savedLaterProducts: data?.data?.data?.products,
          isloded: false,
        });
      })
      .catch((err) => {
        this.setState({
          savedLaterProducts: [],
          isloded: false,
        });
      });
  };

  // Handle Move to cart product
  handleMoveToCart = (ProductData) => {
    this.setState({ isloded: true });

    let saveLaterPaylod = {
      productId: ProductData?._id,
      storeId: ProductData?.storeId,
      storeCategoryId: getCookie("catId"),
    };

    postMoveToCart(saveLaterPaylod)
      .then(() => {
        this.props.dispatch(getCartAction()); // Get Cart Action
        this.handlegetSavelaterProduct();
        // this.setState({ isloded: false })
      })
      .catch(() => {
        this.setState({ isloded: false });
      });
  };

  // Handle delete product form saved for later
  handleDeleteProduct = (ProductData) => {
    this.setState({ isloded: true });
    let productDeletePaylod = {
      productId: ProductData?._id,
      storeId: ProductData?.storeId,
      storeCategoryId: getCookie("catId"),
    };

    deleteSaveLaterProduct(productDeletePaylod)
      .then(() => {
        this.props.dispatch(getCartAction()); // Get Cart Action
        this.handlegetSavelaterProduct();
        // this.setState({ isloded: false })
      })
      .catch(() => {
        this.setState({ isloded: false });
      });
  };

  // Similar Product API Call
  handleSimilarProduct = (parentProductId) => {
    this.setState({
      loading: true,
      SelectedparentProductId: parentProductId,
    });

    getSimilarProduct(parentProductId)
      .then((data) => {
        this.setState({
          productDrawer: !this.state.productDrawer,
          similarProduct:
            data && data.data && data.data.products ? data.data.products : [],
          loading: false,
        });
      })
      .catch((err) => {
        this.setState({
          productDrawer: !this.state.productDrawer,
          similarProduct: [],
          loading: false,
        });
      });
  };

  getHtmlString = (str) => {
    if (typeof window != "undefined") {

      var parser = new window.DOMParser();
      var doc = parser.parseFromString(str, 'text/html');
      return doc.body;
    }
    // return this.state.redirecAuthenticationIfream && new DOMParser().parseFromString(this.state.redirecAuthenticationIfream, "text/xml")
  }

  render() {
    const { WalletAmount, myCart, locale } = this.props;
    const WalletBalance = WalletAmount
      ? WalletAmount?.walletData && WalletAmount?.walletData[0]?.balance
      : 0;

    let validateWallet = this.props.cartData?.Wallet
      ? parseInt(WalletBalance) > this.props.FinalAmountCart
        ? true
        : false
      : false;

    const redirectedURL = this.state.redirecAuthenticationIfream && encodeURI(this.state.redirecAuthenticationIfream);
    return (
      <>
        {this.state.isloded ? (
          <>
            <div
              className="col-12 d-flex loderSection justify-content-center align-items-center"
              style={{ height: "100vh" }}
            >
              <CircularUnderLoad
                loaderStyle={{
                  color: THEME_COLOR,
                }}
                thickness={3}
              />
            </div>
          </>
        ) : (
          <>
            <div id="pass"></div>
            <div contentEditable='true' style={{ visibility: "hidden", height: '0px' }} dangerouslySetInnerHTML={{ __html: this.state.redirectHtmlIfream && this.state.redirectHtmlIfream }}></div>
            {/* <div contentEditable='true' style={{ visibility:"hidden", height:'0px' }}    className="akakakakaka"  dangerouslySetInnerHTML={{ __html: this.state.redirecAuthenticationIfream && this.state.redirecAuthenticationIfream }}></div> */}

            {this.props.cartProducts && this.props.cartProducts.length > 0 ? (
              <div className="col-12 border-top middleCss">
                <div className="row">
                  <div className="col-7 border-right">
                    {this.props.shipping ? (
                      <AddressNew
                        myCart={this.props.myCart}
                        cartData={this.props.cartProducts}
                        handlePromoCode={this.handlePromoCode}
                      />
                    ) : this.props.checkOut ? (
                      <CheckoutDetails
                        myCart={this.props.myCart}
                        // cartData={this.props.cartProducts}
                        cartData={this.props.cartData}
                        handlePaymentCard={this.handlePaymentCard}
                        contactLessDeliverytrue={
                          this.state.contactLessDeliverytrue
                        }
                        cardType={this.state.cardType}
                        walletApiData={this.state.walletApiData}
                        getWalletDetail={this.getWalletDetail}
                        handleSameAsSeliveryChange={this.handleSameAsSeliveryChange}
                        UserLocation={this.state.zipCode}
                        rakBankSession={this.state.rakBankSession}
                        frameLoader={this.state.frameLoader}
                      />
                    ) : (
                      <CartDetails
                        myCart={this.props.myCart}
                        cartData={this.props.cartProducts}
                        handleDelivery={this.handleDelivery}
                        handlePinCode={this.handlePinCode}
                        btndisable={this.state.btndisable}
                        partner={this.state.partner}
                        error={this.state.error}
                        handleAuthOpen={this.handleAuthOpen}
                        handleGetAddress={this.handleGetAddress}
                        handlegetSavelaterProduct={
                          this.handlegetSavelaterProduct
                        }
                        handleLoader={this.handleLoader}
                        locale={locale}
                      />
                    )}
                  </div>
                  {/* {this.state.UserLocation ? */}
                  <div className="col-5 postion-relative paymentclass">
                    <PaymentInformation
                      myCart={this.props.myCart}
                      handleATHmovilePayments={this.handleATHmovilePayments}
                      handlePlaceToPayments={this.handlePlaceToPayments}
                      handleFreePurchase={this.handleFreePurchase}
                      handleBankTransfer={this.handleBankTransfer}
                      cartData={this.props.cartProducts}
                      handleRedirect={this.handleRedirect}
                      handleOpenPromo={this.handleOpenPromo}
                      loading={this.state.loading}
                      removeProductFromCart={this.removeProductFromCart}
                      handleAddItemCart={this.handleAddItemCart}
                      checkOut={this.props.checkOut}
                      shipping={this.props.shipping}
                      PromotionData={this.state.PromotionData}
                      UserPromoCode={this.state.UserPromoCode}
                      promoapllied={this.state.promoapllied}
                      type={this.state.type || validateWallet}
                      CardID={this.state.CardID}
                      promo={this.props.promo}
                      handleAllClear={this.handleAllClear}
                      cancelReasons={this.state.cancelReasons}
                      handleDelivery={this.handleDeliverynew}
                      contactLessDeliveryReason={
                        this.state.contactLessDeliveryReason
                      }
                      storeDeliveryNote={this.storeDeliveryNote}
                      value={this.state.value}
                      FeesLoading={this.state.FeesLoading}
                      UserLocation={this.state.zipCode}
                      handleCouponData={this.handleCouponData}
                      handleUserPromoCode={this.handleUserPromoCode}
                      fromCart={!this.props.shipping && !this.props.checkOut}
                    />
                  </div>
                  {/* : ""} */}
                </div>

              </div>
            ) : (
              <div className="EmptyCheckout">
                <div className="mt-3 col-7 text-center">
                  <EmptyCheckout
                    locale={locale}
                    message={locale?.CartEmpty}
                  />
                </div>
              </div>
            )}

            {!this.props.checkOut &&
              !this.props.shipping &&
              this.state.savedLaterProducts &&
              this.state.savedLaterProducts.length > 0 && (
                <div className="px-3 w-100 py-5">
                  <div className="savedLater py-2 px-4">{locale?.Savedforlater}</div>
                  <div className="px-2">
                    {this.state.savedLaterProducts &&
                      this.state.savedLaterProducts.length > 0 ? (
                      <CustomSlider settings={cartproductSettings}>
                        {this.state.savedLaterProducts.map(
                          (product, plIndex) => (
                            <div className="col-12 px-0">
                              <ProductSaveLaterGrid
                                tabwidth={this.props.tabwidth}
                                key={plIndex}
                                {...product}
                                product={product}
                                handleSimilarProduct={this.handleSimilarProduct}
                                handleMoveToCart={this.handleMoveToCart}
                                // arrowView={arrowView}
                                loading={this.state.loading}
                                SelectedparentProductId={
                                  this.state.SelectedparentProductId
                                }
                                storeProfile={true}
                                childProductId={product?._id}
                                centralProductId={product?.centralProductId}
                                finalPriceList={product?.accounting}
                                handleDeleteProduct={this.handleDeleteProduct}
                              />
                            </div>
                          )
                        )}
                      </CustomSlider>
                    ) : (
                      <div>{locale?.Noproductfound}</div>
                    )}
                  </div>
                </div>
              )}
          </>
        )}

        <Model open={this.state.isAuthenticationIfream} onClose={this.handleCloseAuthenticationIfream}>
          {/* {this.state.redirecAuthenticationIfream && JSON.parse(this.state.redirecAuthenticationIfream && this.state.redirecAuthenticationIfream)} */}
          {/* {decodeURI(redirectedURL)} */}
          <div
            contentEditable={true}
            className="myClass"
            dangerouslySetInnerHTML={{
              __html: decodeURI(redirectedURL)
            }}></div>
        </Model>

        <ActionResponseCheckout
          onRef={(ref) => (this.ActionLoader = ref)}
          handleResponseActions={this.handleResponseActions}
          handleErrResponseActions={this.handleErrResponseActions}
          loadingMsg={this.state.loadingMsg}
          actionErrMsg={this.state.actionErrMsg}
          successMsg={this.state.successMsg}
          top={0}
          circleColor="#1ed25f"
          preventDialogClose={true}
        />


        {/* Auth Model */}
        <Authmodals onRef={(ref) => (this.AuthRef = ref)} />

        {/* Promo Drawer */}
        <MainDrawer open={this.state.Promo} onClose={this.handleClosePromo}>
          <PromoCode
            handleClosePromo={this.handleClosePromo}
            PromotionCoupon={this.state.Promotion}
            handleCouponData={this.handleCouponData}
            handleUserPromoCode={this.handleUserPromoCode}
          />
        </MainDrawer>


        {this.state.openLightBox && (
          // <Model open ={this.state.openLightBox} onClose={this.handleOpenLightBox}>
          // <PlacetoPayLightbox url={this.state.placetoPayUrl} />
          <PlacetoPayLightbox
            url={this.state.placetoPayUrl}
            myCart={myCart}
            cartData={this.props.cartProducts}
            onClose={() => this.setState({ openLightBox: false })}
          />
          // </Model>
        )}

        <Model open={this.state.deliveryFeesModel}>
          <div
            className={
              this.state.selfDeliverydisable
                ? "main_container_pickup"
                : "main_container"
            }
          >
            <div className="col-12 text-center">
              <p className="store_text">
                {locale?.addressNotServie}
              </p>
              <Button
                onClick={this.handleClosedeliveryFees}
                className="confromslot"
              >
                {locale?.change}
              </Button>
            </div>
          </div>
        </Model>

        <style jsx>
          {`
            .middleCss {
              margin-bottom: 20px;
            }
            .paymentclass {
              padding-bottom:143px;
            }
            :gloabl(.main_container) {
              width: 410px;
              height: 160px;
              padding: 15px;
            }

            :global(.main_container_pickup) {
              width: 410px;
              height: 165px;
              padding: 15px;
            }
            .EmptyCheckout {
              display: flex;
              justify-content: center;
              align-items: center;
              height: 50vh;
            }
            .savedLater {
              font-size: 16px;
              //font-weight: 900;
              background: rgb(247, 248, 255);
            }

            :global(.loderSection) {
              position: fixed;
              top: 50%;
              left: 50%;
              transform: translateX(-50%) translateY(-50%);
            }

            :gloabl(.store_text) {
              margin: 0;
              font-size: 16px;
            }

            :global(.confromslot) {
              height: 35px;
              border: none;
              padding: 1px 15px;
              border-radius: 3px;
              font-size: 12px;
              color: ${WHITE_COLOR};
              background: ${THEME_COLOR};
              width: auto;
              margin-top: 20px;
            }
            .loading_cotainer {
              height: 60vh;
              display: flex;
              justify-content: center;
              align-items: center;
              flex-direction: column;
            }
          `}
        </style>
      </>
    );
  }
}
// export default CartProduct;

const mapStateToProps = (state) => {
  return {
    myCart: state.myCart,
    cartProducts: state.cartProducts,
    userProfileData: state.userProfileData,
    cartData: state.cartData,
    FinalAmountCart: state.FinalAmountCart,
    RazorKey: state.RazorKey,
    WalletAmount: state.WalletAmount,
    AddressKey: state.AddressKey,
    locale: state.locale
  };
};

export default connect(mapStateToProps)(CartProduct);

