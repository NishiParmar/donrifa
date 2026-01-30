import React from "react";
import _JSXStyle from "styled-jsx/style";
import Router from "next/router";
import { connect } from "react-redux";
import CustomHead from "../components/html/head";
import Head from "next/head";

// Wrapper Components
import Wrapper from "../hoc/wrapper";

// Material-UI Components
import { withStyles } from "@material-ui/core/styles";
import MenuItem from "@material-ui/core/MenuItem";
import FormControl from "@material-ui/core/FormControl";
import Select from "@material-ui/core/Select";
import FormControlLabel from "@material-ui/core/FormControlLabel";
import Checkbox from "@material-ui/core/Checkbox";

// Imported Components
import StaticMobileHeader from "../containers/header/static-mobile-header";
import CartItems from "../components/restaurant-body/drawer/cart-items";
import CartPricing from "../components/restaurant-body/drawer/cart-pricing";
import CircularProgressButton from "../components/loader/progress-loader";
import MainDrawer from "../components/Drawer/Drawer";
import SelectCoupon from "../components/restaurant-body/drawer/SelectCouponDrawer";
import CustomSnackbar from "../components/snackbar/snackbar";
import { getUserId } from "../lib/user-actions/getUserId";
import ActionResponseCheckout from "../containers/action-loaders/action-loader-checkout";
import CircularUnderLoad from "../components/loader/circular-loader";

// Action Module
import { getCartAction, setActionCart } from "../redux/actions/cart/cart";
import { getPromoCode } from "../services/promotion";
import { getCookie, setCookie, setLocalStorage } from "../lib/session";
import { getMyIP } from "../lib/platform/user-platform-data";
import { cancelOrder, postOrder } from "../services/order";
import { redirectIfNotAuthenticatedOrder } from "../lib/auth/auth";
import AthMovile from "../containers/cart-web/athMovilPayment";

// Img && Color
import {
  ATH,
  BLACK_COLOR,
  COUNTRY_CODE,
  DEFAULT_COUNTRY_CODE,
  DEFAULT_CURRENCY,
  DISTRIBUTOR_TYPE,
  FONT_FAMILY2,
  GREEN_COLOR,
  IS_ORDER,
  LOGIN_KEY,
  PLACE_TO_PAY_PROD,
  RIGHTARROW,
  SECRET_KEY,
  THEME_COLOR,
  WHITE_COLOR,
} from "../lib/config";
import {
  cartMainValue,
  setBonusPoint,
  setFinalAmount,
} from "../redux/actions/deliveryFees/deliveryFees";
import { convertToFloat } from "../lib/math/convertToFloat";
import { getUserProfile } from "../redux/actions/profile/profile";
import { getAppConfig } from "../redux/actions/config/config";
import { getPromo } from "../services/Promo";
import { getAddress } from "../services/address";
import { SHOW_SNACKBAR } from "../redux/actions/actionTypes";
import { analytics_purchaseEvent } from "../components/Pixel/Google-Analytics";
import { FONT_FAMILY_IM } from "../lib/config";
import { FONT_FAMILY_LIGHT } from "../lib/config";
import { generateExpiration, generateNonce, generateNonceBase64, generateSeed, generateTranKey } from "../lib/placetopay-function/placetopay";
import { postReceiptpython } from "../lib/py-request";
import PlacetoPayLightbox from "../containers/cart-web/lightBox";
let newOrderId;
const styles = () => ({
  root: {
    display: "flex",
    flexWrap: "wrap",
  },
  formControl: {
    margin: 0,
    minWidth: 85,
  },
  selectEmpty: {
    marginTop: 0,
    border: "1px solid #CFCFCF",
    padding: "3px 15px",
    fontSize: "12px",
  },
  checked: {
    color: `${THEME_COLOR} !important`,
  },
});

class ConfirmOrder extends React.Component {
  // static async getInitialProps(ctx) {
  //   if (redirectIfNotAuthenticatedOrder(ctx.ctx)) {
  //     return {};
  //   }

  //   return {};
  // }

  state = {
    ShowBillingModule: true,
    MaterialLoading: false,
    checkedAddress: true,
    loading: true,
    PromotionData: { ...this.props.cartData?.PromotionData },
    openLightBox: false,
  };

  componentDidMount() {
    const { cartData, PromotionData } = this.props;
    this.getSelectedAddress();
    if (!cartData) {
      this.setState({
        loading: true,
      });
      window.location.href = "/cart";
    } else {
      this.setState({
        MaterialLoading: true,
        // checkedAddress: cartData && cartData.confirmOrder == 2 ? false : true,
        checkedAddress: cartData && (cartData?.confirmOrder == 1 || cartData?.confirmOrder == 2) ? false : true,
        loading: false,
      });
      if (cartData?.PromotionData) {
        this.setState({
          selectedPromo: cartData?.PromotionData?.promo_code,
          validPromo: true
        })
      }
    }
    this.props.dispatch(getAppConfig());
    this.props.dispatch(getUserProfile());
    this.props.dispatch(getCartAction()); // Get Cart Action

  }

  getSelectedAddress = () => {
    getAddress()
      .then((data) => {
        this.setState({
          UserAddress:
            data && data.data && data.data.data ? data.data.data : [],
          addressLength:
            data && data.data && data.data.data ? data.data.data.length : [],
          addressLoad: false,
        }, () => {
          let DefaultAddress =
            this.state.UserAddress && this.state.UserAddress.length > 0
              ? this.state.UserAddress.find((address, index) => {
                return address.default ? address : null;
              })
              : "";

          // this.state.UserAddress.length > 0 ? setCookie("addressid", DefaultAddress?._id) : setCookie("addressid", "");
          this.setState(
            {
              addressid: DefaultAddress._id,
              selectedAddress: DefaultAddress,
            }
          );
        });
      })
      .catch((err) => {
        this.setState({
          UserAddress: [],
          addressLoad: false,
        });
      });
  }

  // Go to Payment Page
  hanlePaymentMethod = () => {
    this.props.dispatch(setActionCart("confirmOrder", false));
    Router.back();
  };

  // Billing Address Checkbox Module
  handleChange = () => (event) => {
    const { cartData } = this.props;
    const deliveryAddress = cartData && cartData.deliveryAddress;
    this.setState({ checkedAddress: event.target.checked }, () => {
      if (this.state.checkedAddress) {
        this.props.dispatch(setActionCart("billingAddress", deliveryAddress));
      }
    });

  };

  // Change Delivery Address
  handleDeliveryAddress = () => {
    Router.push("/manage-address");
    this.props.dispatch(setActionCart("confirmOrder", 1));
  };

  // Change Billing Address
  handleBillingAddress = () => {
    Router.push("/manage-address");
    this.props.dispatch(setActionCart("confirmOrder", 2));
  };
  getPrice = (PromotionData, myCart, tip) => {
    let FinalAmount = myCart.accounting.finalTotal - PromotionData.reduced_amt;
    let deliverFeesApply = this.props.deliveryFees
      ? this.props.deliveryFees
      : 0;

    if (this.state.validPromo) {
      let cartValue = (FinalAmount * 10) / 100;
      let FinalTotal;
      let removeReward;
      let walletBalance = false;

      if (cartValue.toFixed(2) < this.state.walletValue?.balance) {
        FinalTotal = this.state.walletValue?.balance;
        removeReward = FinalAmount - cartValue;
        walletBalance = false;

        let CheckWalletPrice = cartValue.toFixed(2);

        if (CheckWalletPrice > this.props.bonusPoint) {
          this.props.dispatch(setBonusPoint(this.props.bonusPoint));
        } else {
          this.props.dispatch(setBonusPoint(CheckWalletPrice));
        }
      } else {
        FinalTotal = cartValue.toFixed(2);
        removeReward = FinalAmount - cartValue;

        walletBalance = true;

        if (FinalTotal > this.props.bonusPoint) {
          this.props.dispatch(setBonusPoint(this.props.bonusPoint)); // Main Bonus Point Value Action
        } else {
          this.props.dispatch(setBonusPoint(FinalTotal)); // Main Bonus Point Value Action
        }
      }

      this.props.dispatch(setFinalAmount(FinalAmount));

      let RazorPayAmount;

      if (this.state.validPromo) {
        RazorPayAmount = this.props.pointChecked
          ? myCart.accounting.finalTotal -
          PromotionData.reduced_amt -
          this.props.bonusPoint
          : myCart.accounting.finalTotal - PromotionData.reduced_amt;
      } else {
        RazorPayAmount = this.props.pointChecked
          ? myCart.accounting.finalTotal + Number(tip) + deliverFeesApply
          : // ? myCart.accounting.finalTotal - this.props.bonusPoint
          myCart.accounting.finalTotal;
      }

      this.props.dispatch(
        cartMainValue(
          this.props.pointChecked
            ? walletBalance == true
              ? FinalAmount + Number(tip) + deliverFeesApply
              : RazorPayAmount
            : FinalAmount
        )
      ); // Action Dispatch for RazorPay Total Amount

      return this.props.pointChecked
        ? walletBalance == true
          ? FinalAmount + Number(tip) + deliverFeesApply
          : // ? FinalAmount - this.props.bonusPoint
          RazorPayAmount
        : FinalAmount + deliverFeesApply;
    } else if (this.props.pointChecked) {
      this.props.dispatch(
        cartMainValue(
          myCart.accounting.finalTotal + Number(tip) + deliverFeesApply
        )
        // cartMainValue(myCart.accounting.finalTotal - this.props.bonusPoint)
      ); // Action Dispatch for RazorPay Total Amount

      return myCart.accounting.finalTotal + Number(tip) + deliverFeesApply;
      // return myCart.accounting.finalTotal + Number(tip) - this.props.bonusPoint;
    } else {
      this.props.dispatch(setFinalAmount(myCart.accounting.finalTotal));
      return myCart.accounting.finalTotal + Number(tip);
      // return myCart.accounting.finalTotal + deliverFeesApply + Number(tip);
    }
  };

  // For GTA 
  handleDataLayer = (transactionId = "") => {
    const { myCart } = this.props;
    let productsItems;
    let impressions;
    myCart &&
      myCart.sellers &&
      myCart.sellers.length > 0 &&
      myCart.sellers[0].products.length > 0 ? myCart.sellers.forEach((sellerData) => {
        productsItems = sellerData.products.map((items, index) => {
          return (
            {
              item_id: items?._id,
              item_name: items?.name,
              item_brand: items?.brandName,
              currency: items?.currencyCode,
              price: items?.accounting?.subTotal,
              index: index + 1,
              quantity: items.quantity.value,
              // brand: items.brandName,
              // sku: "sku"
              // storeName: items.storeName,
              // storeId: items.storeId,
            }
          )
        })
        impressions = sellerData.products.map((items, index) => {
          return (
            {
              name: items.name,
              id: items._id,
              price: items?.accounting?.subTotal,
              // brand: items.brandName,
              // position: index + 1,
              quantity: items.quantity.value,
              sku: "sku"
              // storeName: items.storeName,
              // storeId: items.storeId,
            }
          )
        })
      }) : "";

    const eventToPush = {
      event: "purchase",
      ecommerce: {
        transactionId: transactionId,
        value: myCart?.accounting?.finalTotal,
        currency: myCart?.currencyCode,
        items: productsItems
      }
    };

    const shoppingEvent = {
      event: "Shopping_Completion",
      ecommerce: {
        purchase: {
          actionField: {
            id: transactionId
          },
          products: impressions
        }
      }
    };
    dataLayer.push(shoppingEvent);
    dataLayer.push(eventToPush);
  }

  RemoveCoupon = () => {
    this.setState({ selectedPromo: "", validPromo: false, PromotionData: "" })
    this.props.dispatch(
      setActionCart("PromotionData", "")
    );
    // this.props.getPromoPrice("");
  }

  // Open / Close Promo Code Drawer
  handleCouponDrawer = () => {
    this.setState({
      isCouponDrawer: !this.state.isCouponDrawer,
    });

    const { myCart } = this.props;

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

    this.handlePromoCode(
      this.state.selectedAddress && this.state.selectedAddress.countryId,
      this.state.selectedAddress && this.state.selectedAddress.cityId,
      this.props.myCart && this.props.myCart._id,
      this.state.StoreID || storeId || 0
    );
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
      onlinePaymentMethod: 2,
      payByRewardWallet: cartData && cartData.bonusPay ? true : false,
      cardId: type == "Card" ? CardID : "",
      paymentType: 1,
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
          },
          () => {
            analytics_purchaseEvent(this.props.myCart, this.props.cartProducts);
            setCookie("AddressID", "");
            setCookie("deliveryFee", 0);
            // this.handleDataLayer(data?.data?.data?.orderId)
            this.RazorPay();
          }
        );
      })
      .catch((err) => {
        this.setState({
          updatedOrderID: "",
        });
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
      deliveryFees,
      cartData,
    } = this.props;

    const { PromotionData } = this.state;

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
        parseFloat(myCart.accounting ? myCart.accounting.finalTotal : 0) +
        parseFloat(deliveryFees ? deliveryFees : 0) -
        parseFloat((PromotionData && PromotionData.reduced_amt) || 0) - parseFloat((paymentArray ? paymentArray.amount : 0));
      userAmount = convertToFloat(total, 2);
      amount = userAmount * 100;
    }

    // let userAmount = convertToFloat(FinalAmountCart, 2);
    // let amount = userAmount * 100;

    var options = {
      key: `${this.props.appConfig
        ? this.props.appConfig.razorPayKeyId
        : "rzp_test_jYMzLuqNBmUhtP"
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
              // window.location.href = `/cart`;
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
                setTimeout(() => {
                  window.location.href = `/order-mobile`;
                }, 1500);
              }
            );
          });
        } catch (err) {
        }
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
  // Get Promo Code Module from Child to Parent
  SavePromocode = (promoCode) => {
    const { myCart, userProfileData, DefaultAddress, cartData } = this.props;
    const deliveryAddress = cartData && cartData.deliveryAddress;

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

    let FilterArray =
      ProductData &&
      ProductData.map((data) => {
        return {
          name: data["name"],
          product_id: data["_id"],
          brandName: data["brandName"],
          centralproduct_id: data["centralProductId"],
          tax: data && data.accounting ? data.accounting.tax : [],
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
      promo_code: promoCode.code ? promoCode.code : "",
      promo_id: promoCode.promo_id ? promoCode.promo_id : "",
      city: deliveryAddress && deliveryAddress.city,
      city_id: deliveryAddress && deliveryAddress.cityId,
      country: deliveryAddress && deliveryAddress.country,
      country_id: deliveryAddress && deliveryAddress.countryId,
    };

    getPromoCode(Payload)
      .then((data) => {
        this.handleCouponDrawer();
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
            selectedPromo: promoCode.code,
            selectedPromoId: promoCode.promo_id,
            validPromo: true,
            PromotionData: data && data.data ? data.data : "",
          },
          () => {
            this.props.dispatch(
              setActionCart("PromotionData", this.state.PromotionData)
            );
            // this.props.getPromoPrice(this.state.PromotionData);
          }
        );


      })
      .catch((err) => {
        this.handleCouponDrawer();
        this.setState({ validPromo: false });
        this.throwErrorPromo(err.response);
      });
  };

  // Show Promo API Error
  throwErrorPromo = (errData) => {
    switch (errData ? errData.status : "DEFAULT") {
      case 400:
        this.props.dispatch({
          type: SHOW_SNACKBAR,
          data: {
            message: errData.data.message,
            variant: "erro",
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
            variant: "erro",
            timeout: 3000,
            horizontal: "left",
            vertical: "bottom",
            open: true,
          }
        });
        break;
    }
  };

  // Post Order API Call
  handleUserOrder = async () => {
    const { cartData, myCart } = this.props;
    const deliveryAddress = cartData && cartData.deliveryAddress;
    const billingAddress = cartData && cartData.billingAddress;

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
      coupon: cartData?.PromotionData ? cartData.PromotionData?.promo_code : "",
      promoId: cartData?.PromotionData ? cartData.PromotionData?.promo_id : "",
      discount: Number(0),
      latitude: getCookie("lat"),
      longitude: getCookie("long"),
      ipAddress: myIp,
      storeType: 8,
      delivery: [],
      orderType: 2,
      extraNote: "",
      tip: 0,
      orderImages: [],
      onlinePaymentMethod: cartData && cartData.methodType == "COD" ? 0 : 1,
      // onlinePaymentMethod: cartData && cartData.methodType == "COD" ? 0 : 13,
      payByRewardWallet: cartData && cartData.bonusPay ? true : false,
      cardId:
        cartData && cartData.methodType == "Card"
          ? cartData.SelectedMethod.slice(4)
          : "",
      paymentType: cartData && cartData.methodType == "COD" ? 2 : 1,
      payByWallet: cartData && cartData.Wallet ? true : false,
      userId: getUserId(),
    };

    postOrder(OrderPayload)
      .then((data) => {
        setCookie("deliveryFeeCalculate", 0);
        setCookie(IS_ORDER, false);
        // this.handleDataLayer(data?.data?.data?.orderId)
        // this.setState({
        //   successMsg: "Your order has been placed successfully.",
        //   actionErrMsg: null,
        //   loadingMsg: null,
        // });

        // setTimeout(() => {
        //   window.location.href = "/order-mobile";
        // }, 1500);
        analytics_purchaseEvent(this.props.myCart, this.props.cartProducts);
        Router.push('/thank-you')
      })
      .catch((err) => {
        setCookie("deliveryFeeCalculate", 0);
        this.throwError(err.response);
      });

  };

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

  // Post Order API Call FOR ATH Movile
  handleATHmovilePayments = async (athProps) => {
    const { cartData, myCart } = this.props;
    const deliveryAddress = cartData && cartData.deliveryAddress;
    const billingAddress = cartData && cartData.billingAddress;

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
      coupon: cartData?.PromotionData ? cartData.PromotionData?.promo_code : "",
      promoId: cartData?.PromotionData ? cartData.PromotionData?.promo_id : "",
      discount: Number(0),
      latitude: getCookie("lat"),
      longitude: getCookie("long"),
      ipAddress: myIp,
      storeType: 8,
      delivery: [],
      orderType: 2,
      extraNote: "",
      tip: 0,
      orderImages: [],
      onlinePaymentMethod: 10,
      payByRewardWallet: cartData && cartData.bonusPay ? true : false,
      cardId: athProps?.referenceNumber,
      paymentType: 1,
      payByWallet: cartData && cartData.Wallet ? true : false,
      userId: getUserId(),
    };

    postOrder(OrderPayload)
      .then((data) => {
        setCookie("deliveryFeeCalculate", 0);
        setCookie(IS_ORDER, false);
       
        analytics_purchaseEvent(this.props.myCart, this.props.cartProducts);
        Router.push('/thank-you')
      })
      .catch((err) => {
        setCookie("deliveryFeeCalculate", 0);
        this.throwError(err.response);
      });

  };


  // PLACE TO PAY INTIGRATION ====================
  handleOpenPlaceToPay = async (orderId) => {
    const { myCart, userProfileData, cartData } = this.props;

    const loginKey = LOGIN_KEY;
    const secretKey = SECRET_KEY;
    // const loginKey = "99176d9231d2a916bd44247d46c745e2";
    // const secretKey = "jeJF22g30zs6CcDR";
    const duration = 20;

    const login = loginKey;
    const seedKey = generateSeed();
    const nonceKey = generateNonce();
    const tranKey = generateTranKey(seedKey, nonceKey, secretKey);
    const expirationTime = generateExpiration(duration);
    const myIp = await getMyIP();

    const palcetoPayPayload = {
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
      body: JSON.stringify(palcetoPayPayload),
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
      console.error(error);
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


  // Post Order API Call FOR place to pay
  handlePlaceToPayPayments = async (athProps) => {
    const { cartData, myCart } = this.props;
    const deliveryAddress = cartData && cartData.deliveryAddress;
    const billingAddress = cartData && cartData.billingAddress;

    // this.setState(
    //   {
    //     successMsg: null,
    //     actionErrMsg: null,
    //     loadingMsg: "Placing your order.",
    //   },
    //   () => {
    //     this.ActionLoader.openDialog();
    //   }
    // );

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
      coupon: cartData?.PromotionData ? cartData.PromotionData?.promo_code : "",
      promoId: cartData?.PromotionData ? cartData.PromotionData?.promo_id : "",
      discount: Number(0),
      latitude: getCookie("lat"),
      longitude: getCookie("long"),
      ipAddress: myIp,
      storeType: 8,
      delivery: [],
      orderType: 2,
      extraNote: "",
      tip: 0,
      orderImages: [],
      onlinePaymentMethod: 18,
      payByRewardWallet: cartData && cartData.bonusPay ? true : false,
      cardId: athProps?.referenceNumber,
      paymentType: 1,
      payByWallet: cartData && cartData.Wallet ? true : false,
      userId: getUserId(),
    };

    postOrder(OrderPayload)
      .then((data) => {
        const OrderId = data && data.data && data.data.data ? data.data.data.orderId : "";
        setCookie("deliveryFeeCalculate", 0);
        setCookie(IS_ORDER, false);
        const res = data && data.data && data.data.data ? data.data.data : "";
        this.handleOpenPlaceToPay(OrderId);
        setLocalStorage('orderId', res.orderId)
        if (res.numberOfFreeTickets) {
          setLocalStorage('TotalFreeTicket', res.numberOfFreeTickets)
        }
        // this.handleDataLayer(data?.data?.data?.orderId)
        // this.setState({
        //   successMsg: "Your order has been placed successfully.",
        //   actionErrMsg: null,
        //   loadingMsg: null,
        // });

        // setTimeout(() => {
        //   window.location.href = "/order-mobile";
        // }, 1500);
        // analytics_purchaseEvent(this.props.myCart, this.props.cartProducts);
        // Router.push('/thank-you')
      })
      .catch((err) => {
        setCookie("deliveryFeeCalculate", 0);
        this.throwError(err.response);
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
        this.uploadFile(res);
      })
      .catch((err) => {
        // this.ActionLoader.openDialog();
        setCookie("deliveryFeeCalculate", 0);
        this.throwErrorOrder(err.response);
      });
  }


  uploadFile = async (res) => {
    const { cartData, myCart } = this.props;
    let formData = new FormData();
    formData.append("image", cartData.uploadFile);
    formData.append("master_order_id", res.orderId);
    formData.append("country_code", getCookie(COUNTRY_CODE) || DEFAULT_COUNTRY_CODE);
    this.uploadFileAPI(formData)
      .then((res) => {
        console.log('file upload res =>', res)
        Router.push("/thank-you")
      })
      .catch((err) => {
        console.log('file upload err =>', err)
      });
  }

  uploadFileAPI = async (formData) => {
    return postReceiptpython(`validate/payment/receipt/`, formData);
  };


  // Function to show error from the API
  throwError = (errData) => {
    switch (errData ? errData.status : "DEFAULT") {
      case 410:
        this.setState({
          successMsg: null,
          actionErrMsg: errData.data.message,
          loadingMsg: null,
        });
        break;
      case 404:
        this.setState({
          successMsg: null,
          actionErrMsg:
            "Currently we are not delivering in your area, plz try with some other location.",
          loadingMsg: null,
        });
        break;
      default:
        this.setState({
          successMsg: null,
          actionErrMsg: errData && errData.data.message,
          loadingMsg: null,
        });
        break;
    }
  };
  handleErrResponseActions = () => {
    this.ActionLoader.dialogClose();



  };
  render() {
    const { cartProducts, locale, myCart, classes, cartData} = this.props;
    const { ShowBillingModule, MaterialLoading } = this.state;

    const seller =
      myCart && myCart.sellers && myCart.sellers.length > 0
        ? myCart.sellers
        : [];

    const currency = myCart
      ? myCart.currencyCode || DEFAULT_CURRENCY
      : DEFAULT_CURRENCY;

    const deliveryAddress = cartData && cartData.deliveryAddress;
    const billingAddress = cartData && cartData.billingAddress;
    const paymentArray = cartData &&
      cartData.paymentArray &&
      cartData.paymentArray.length > 0 ? cartData.paymentArray.find((items) => items.type == "Wallet") : "";
    return (
      <Wrapper>
        <Head>
          <script src="https://checkout.razorpay.com/v1/checkout.js"></script>
        </Head>

        <CustomHead />

        {this.state.loading ? (
          <div
            className="col-12 d-flex justify-content-center align-items-center"
            style={{ height: "100vh" }}
          >
            <CircularUnderLoad
              loaderStyle={{
                color: THEME_COLOR,
              }}
              thickness={3}
            />
          </div>
        ) : (
          <Wrapper>
            {/* Header Module */}
            <StaticMobileHeader
              HeaderName={"Confirm Order"}
              onClose={this.hanlePaymentMethod}
              img={RIGHTARROW}
            />

            {/* Body Module */}
            {cartProducts && cartProducts.length > 0 ? (
              <div className="confirm_container">
                {/* Delivery Address Moudle */}
                <div className="py-3 col-12 user_address">
                  <div className="pb-2 row align-items-center">
                    <div className="col-6 text-left">
                      <p className="m-0 address_title">{locale.DeliverTo} :</p>
                    </div>
                    <div className="col-6 text-right">
                      <a onClick={this.handleDeliveryAddress}>
                        <span className="address_deliveryBtn">{locale.change}</span>
                      </a>
                    </div>
                  </div>

                  <div style={{ overflow: "hidden", fontSize: "13px" }}>
                    <div className="d-flex">
                      <p className="m-0 address_name">
                        {deliveryAddress && deliveryAddress.name}
                      </p>
                      <span className="address_tag">
                        {deliveryAddress && deliveryAddress.taggedAs}
                      </span>
                    </div>
                    {deliveryAddress?.countryCode == "AE" ? (
                      <p className="mb-1 addressDetailsMobile">
                        <span className="addressTitles">
                          {locale?.Address} : {" "}
                        </span>
                        {deliveryAddress.flatNumber && deliveryAddress.flatNumber.length > 0
                          ? (
                            <>
                              {deliveryAddress.flatNumber},{" "}
                            </>
                          )
                          : ""}
                        {deliveryAddress.addLine1 && deliveryAddress.addLine1.length > 0
                          ? (
                            <>
                              {deliveryAddress.addLine1},{" "}
                            </>
                          )
                          : ""}
                        {deliveryAddress.city && deliveryAddress.city.length > 0
                          ? (
                            <>
                              {deliveryAddress.city},{" "}
                            </>
                          )
                          : ""}
                        {deliveryAddress.emiratesRegionName && deliveryAddress.emiratesRegionName.length > 0
                          ? (
                            <>
                              {deliveryAddress.emiratesRegionName},{" "}
                            </>
                          )
                          : ""}
                        {deliveryAddress.pincode && deliveryAddress.pincode.length > 0
                          ? (
                            <>
                              {deliveryAddress.pincode},{" "}
                            </>
                          )
                          : ""}
                        {deliveryAddress.countryName && deliveryAddress.countryName.length > 0
                          ? (
                            <>
                              {deliveryAddress.countryName}
                            </>
                          ) : (<>
                            {deliveryAddress.country}
                          </>)}.
                      </p>
                    ) : (
                      <p className="userAddress addressDetailsMobile mt-2 mb-1">
                        <span className="addressTitles">
                          {locale?.Address} : {" "}
                        </span>
                        {deliveryAddress?.flatNumber && deliveryAddress?.flatNumber.length > 0
                          ? (
                            <>
                              {deliveryAddress.flatNumber},{" "}
                            </>
                          )
                          : ""}
                        {deliveryAddress?.addLine1 && deliveryAddress?.addLine1.length > 0
                          ? (
                            <>
                              {deliveryAddress.addLine1},{" "}
                            </>
                          )
                          : ""}
                        {deliveryAddress?.locality && deliveryAddress?.locality.length > 0
                          ? (
                            <>
                              {deliveryAddress.locality},{" "}
                            </>
                          )
                          : ""}
                        {deliveryAddress?.city && deliveryAddress?.city.length > 0
                          ? (
                            <>
                              {deliveryAddress.city},{" "}
                            </>
                          )
                          : ""}
                        {deliveryAddress?.state && deliveryAddress?.state.length > 0
                          ? (
                            <>
                              {deliveryAddress.state},{" "}
                            </>
                          )
                          : ""}
                        {deliveryAddress?.pincode && deliveryAddress?.pincode.length > 0
                          ? (
                            <>
                              {deliveryAddress.pincode},{" "}
                            </>
                          )
                          : ""}
                        {deliveryAddress?.countryName && deliveryAddress?.countryName.length > 0
                          ? (
                            <>
                              {deliveryAddress.countryName}
                            </>
                          ) : (<>
                            {deliveryAddress?.country}
                          </>)}.
                      </p>
                    )}
                    {deliveryAddress && deliveryAddress?.mobileNumber && (
                      <p className="addressDetailsMobile mb-1">
                        <span className="addressTitles">
                          {locale?.PhoneNumber} : {" "}
                        </span>
                        <span className="addressDetailsMobile">
                          {deliveryAddress?.mobileNumberCode && (
                            <>{"+"}{deliveryAddress?.mobileNumberCode} </>
                          )}
                          {deliveryAddress && deliveryAddress?.mobileNumber}
                        </span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Line Module */}
                <div className="line_height" />

                {/* Billing Address Moudule */}
                {ShowBillingModule ? (
                  <div className="col-12">
                    {MaterialLoading ? (
                      <FormControlLabel
                        control={
                          <Checkbox
                            checked={this.state.checkedAddress}
                            onChange={this.handleChange("checkedAddress")}
                            value="checkedAddress"
                            classes={{
                              checked: classes.checked,
                            }}
                          />
                        }
                        label={locale?.SameAsDelivery}
                      />
                    ) : (
                      ""
                    )}

                    {this.state.checkedAddress ? ( // Used for Showing Same Delivery Address && Selected Billing Address
                      <div
                        className="px-0 mb-3 col-12"
                        style={{ overflow: "hidden", fontSize: "13px" }}
                      >
                        <div className="pb-2 row align-items-center">
                          <div className="col-6 text-left">
                            <p className="m-0 address_title">
                              {locale?.BillingAddress} :
                            </p>
                          </div>
                          <div className="col-6 text-right" />
                        </div>

                        <div>
                          <div className="d-flex">
                            <p className="m-0 address_name">
                              {billingAddress && billingAddress?.name}
                            </p>
                            <span className="address_tag">
                              {billingAddress && billingAddress?.taggedAs}
                            </span>
                          </div>
                          {billingAddress?.countryCode == "AE" ? (
                            <p className="mb-1 addressDetailsMobile">
                              <span className="addressTitles">
                                {locale?.Address} : {" "}
                              </span>
                              {billingAddress.flatNumber && billingAddress.flatNumber.length > 0
                                ? (
                                  <>
                                    {billingAddress.flatNumber},{" "}
                                  </>
                                )
                                : ""}
                              {billingAddress.addLine1 && billingAddress.addLine1.length > 0
                                ? (
                                  <>
                                    {billingAddress.addLine1},{" "}
                                  </>
                                )
                                : ""}
                              {billingAddress.city && billingAddress.city.length > 0
                                ? (
                                  <>
                                    {billingAddress.city},{" "}
                                  </>
                                )
                                : ""}
                              {billingAddress.emiratesRegionName && billingAddress.emiratesRegionName.length > 0
                                ? (
                                  <>
                                    {billingAddress.emiratesRegionName},{" "}
                                  </>
                                )
                                : ""}
                              {billingAddress.pincode && billingAddress.pincode.length > 0
                                ? (
                                  <>
                                    {billingAddress.pincode},{" "}
                                  </>
                                )
                                : ""}
                              {billingAddress.countryName && billingAddress.countryName.length > 0
                                ? (
                                  <>
                                    {billingAddress.countryName}
                                  </>
                                ) : (<>
                                  {billingAddress.country}
                                </>)}.
                            </p>
                          ) : (
                            <p className="userAddress addressDetailsMobile mt-2 mb-1">
                              <span className="addressTitles">
                                {locale?.Address} : {" "}
                              </span>
                              {billingAddress?.flatNumber && billingAddress?.flatNumber.length > 0
                                ? (
                                  <>
                                    {billingAddress.flatNumber},{" "}
                                  </>
                                )
                                : ""}
                              {billingAddress?.addLine1 && billingAddress?.addLine1.length > 0
                                ? (
                                  <>
                                    {billingAddress.addLine1},{" "}
                                  </>
                                )
                                : ""}
                              {billingAddress?.locality && billingAddress?.locality.length > 0
                                ? (
                                  <>
                                    {billingAddress.locality},{" "}
                                  </>
                                )
                                : ""}
                              {billingAddress?.city && billingAddress?.city.length > 0
                                ? (
                                  <>
                                    {billingAddress.city},{" "}
                                  </>
                                )
                                : ""}
                              {billingAddress?.state && billingAddress?.state.length > 0
                                ? (
                                  <>
                                    {billingAddress.state},{" "}
                                  </>
                                )
                                : ""}
                              {billingAddress?.pincode && billingAddress?.pincode.length > 0
                                ? (
                                  <>
                                    {billingAddress.pincode},{" "}
                                  </>
                                )
                                : ""}
                              {billingAddress?.countryName && billingAddress?.countryName.length > 0
                                ? (
                                  <>
                                    {billingAddress?.countryName}
                                  </>
                                ) : (<>
                                  {billingAddress?.country}
                                </>)}.
                            </p>
                          )}
                          {billingAddress && billingAddress?.mobileNumber && (
                            <p className="addressDetailsMobile mb-1">
                              <span className="addressTitles">
                                {locale?.PhoneNumber} : {" "}
                              </span>
                              <span className="addressDetailsMobile">
                                {billingAddress?.mobileNumberCode && (
                                  <> {"+"} {billingAddress?.mobileNumberCode} </>
                                )}
                                {billingAddress && billingAddress?.mobileNumber}
                              </span>
                            </p>
                          )}
                        </div>
                      </div>
                    ) : (
                      <div className="px-0 pb-3 col-12">
                        <div className="row align-items-center">
                          <div className="col-6 pb-2 text-left">
                            <p className="m-0 address_title">
                              {locale?.BillingAddress} :
                            </p>
                          </div>
                          <div className="col-6 text-right">
                            <a onClick={this.handleBillingAddress}>
                              <span className="address_deliveryBtn">
                                {locale.change}
                              </span>
                            </a>
                          </div>

                          <div className="col-12">
                            <div className="d-flex">
                              <p className="m-0 address_name">
                                {billingAddress && billingAddress?.name}
                              </p>
                              <span className="address_tag">
                                {billingAddress && billingAddress?.taggedAs}
                              </span>
                            </div>
                            {billingAddress?.countryCode == "AE" ? (
                              <p className="mb-1 addressDetailsMobile">
                                <span className="addressTitles">
                                  {locale?.Address} : {" "}
                                </span>
                                {billingAddress?.flatNumber && billingAddress?.flatNumber.length > 0
                                  ? (
                                    <>
                                      {billingAddress?.flatNumber},{" "}
                                    </>
                                  )
                                  : ""}
                                {billingAddress?.addLine1 && billingAddress?.addLine1.length > 0
                                  ? (
                                    <>
                                      {billingAddress.addLine1},{" "}
                                    </>
                                  )
                                  : ""}
                                {billingAddress?.city && billingAddress?.city.length > 0
                                  ? (
                                    <>
                                      {billingAddress.city},{" "}
                                    </>
                                  )
                                  : ""}
                                {billingAddress?.emiratesRegionName && billingAddress?.emiratesRegionName.length > 0
                                  ? (
                                    <>
                                      {billingAddress.emiratesRegionName},{" "}
                                    </>
                                  )
                                  : ""}
                                {billingAddress?.pincode && billingAddress?.pincode.length > 0
                                  ? (
                                    <>
                                      {billingAddress.pincode},{" "}
                                    </>
                                  )
                                  : ""}
                                {billingAddress?.countryName && billingAddress?.countryName.length > 0
                                  ? (
                                    <>
                                      {billingAddress.countryName}
                                    </>
                                  ) : (<>
                                    {billingAddress.country}
                                  </>)}.
                              </p>
                            ) : (
                              <p className="userAddress addressDetailsMobile mt-2 mb-1">
                                <span className="addressTitles">
                                  {locale?.Address} : {" "}
                                </span>
                                {billingAddress?.flatNumber && billingAddress?.flatNumber.length > 0
                                  ? (
                                    <>
                                      {billingAddress.flatNumber},{" "}
                                    </>
                                  )
                                  : ""}
                                {billingAddress?.addLine1 && billingAddress?.addLine1.length > 0
                                  ? (
                                    <>
                                      {billingAddress.addLine1},{" "}
                                    </>
                                  )
                                  : ""}
                                {billingAddress?.locality && billingAddress?.locality.length > 0
                                  ? (
                                    <>
                                      {billingAddress.locality},{" "}
                                    </>
                                  )
                                  : ""}
                                {billingAddress?.city && billingAddress?.city.length > 0
                                  ? (
                                    <>
                                      {billingAddress.city},{" "}
                                    </>
                                  )
                                  : ""}
                                {billingAddress?.state && billingAddress?.state.length > 0
                                  ? (
                                    <>
                                      {billingAddress.state},{" "}
                                    </>
                                  )
                                  : ""}
                                {billingAddress?.pincode && billingAddress?.pincode.length > 0
                                  ? (
                                    <>
                                      {billingAddress.pincode},{" "}
                                    </>
                                  )
                                  : ""}
                                {billingAddress?.countryName && billingAddress?.countryName.length > 0
                                  ? (
                                    <>
                                      {billingAddress?.countryName}
                                    </>
                                  ) : (<>
                                    {billingAddress?.country}
                                  </>)}.
                              </p>
                            )}
                            {billingAddress && billingAddress?.mobileNumber && (
                              <p className="addressDetailsMobile mb-1">
                                <span className="addressTitles">
                                  {locale?.PhoneNumber} : {" "}
                                </span>
                                <span className="addressDetailsMobile">
                                  {billingAddress?.mobileNumberCode && (
                                    <>{"+"}{billingAddress?.mobileNumberCode}</>
                                  )}
                                  {billingAddress && billingAddress?.mobileNumber}
                                </span>
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  ""
                )}

                {/* Line Module */}
                <div className="line_height" />

                {/* Cart Module */}
                <Wrapper>
                  {/* Payment BreakDown Module */}
                  <div className="col-12 py-2" style={{ fontSize: "14px" }}>
                    <div className="row">
                      <div className="col">
                        <p className="m-0 address_title">
                          {locale.paymentMethod}
                        </p>
                      </div>
                      <div className="col-auto text-right">
                        <h6
                          className="m-0 address_deliveryBtn"
                          onClick={this.hanlePaymentMethod}
                        >
                          {locale.change}
                        </h6>
                      </div>
                    </div>

                    <div className="p-0 col-12">
                      {cartData && cartData.paymentArray
                        ? cartData.paymentArray.map((data, index) => (
                          <div className="mt-3 row" key={index}>
                            <div className="col">
                              <p className="mb-0 tax_value">{data.type}</p>
                            </div>
                            <div className="col-auto text-right">
                              <p className="mb-0">
                                {currency}{" "}
                                {data.amount}
                              </p>
                            </div>
                          </div>
                        ))
                        : ""}
                    </div>
                  </div>

                  {/* Line Module */}
                  {/* <div className="line_height" /> */}

                  {/* PromoCode Module */}
                  {/* <div className="col-12 py-2">
                    <div className="col-12 p-0 d-flex align-items-center">
                      <div className="col pl-0 my-1 address_title">
                        {locale?.ApplyCode}
                      </div>
                    </div>

                    <div className="pb-2 pt-1">
                      {this.state.validPromo ? (
                        <p className="couponClass justify-content-between d-flex m-0">
                          <span>
                            {this.state.selectedPromo}
                          </span>
                          <span>
                            <button
                              className="apply_button"
                              onClick={this.RemoveCoupon}
                            >
                              {locale?.REMOVE}
                            </button>
                          </span>
                        </p>
                      ) : (
                        <p
                          className="couponClass m-0"
                          onClick={this.handleCouponDrawer}
                        >
                          {locale?.SelectCoupon}
                        </p>
                      )}
                    </div>
                  </div> */}

                  {/* Line Module */}
                  <div className="line_height" />

                  {/* Product List Module */}
                  <div className="Product_cart">
                    {seller &&
                      seller.map((store, storeIndex) =>
                        store.products ? (
                          <CartItems
                            productActionButton={true}
                            store={store}
                            cartProducts={cartProducts}
                            locale={locale}
                            currency={currency}
                            isHideProductEdit={true}
                            myCart={myCart}
                          />
                        ) : (
                          ""
                        )
                      )}
                  </div>
                  {/* Line Module */}
                  <div className="line_height" />

                  {/* Cart Pricing Module */}
                  <CartPricing
                    myCart={myCart}
                    locale={locale}
                    currency={currency}
                    getPrice={this.getPrice}
                    deliveryFees={this.props.deliveryFees}
                    PromotionData={this.state.PromotionData}
                  />

                  {/* btn Module */}
                  <Wrapper>
                    <div className="p-0 col-12 m-0 py-3 total_value row border-top">
                      <div className="col-12">
                        {cartData && cartData && cartData.methodType == ATH ? (
                          <AthMovile handleATHmovilePayments={this.handleATHmovilePayments} />
                        ) :
                          cartData && cartData && cartData.methodType == "P2P" ? (

                            <div className="pay_amountBtn">
                              <CircularProgressButton
                                buttonText={locale?.PayWithPlacetpPay}
                                onClick={this.handlePlaceToPayPayments}
                                type={"submit"}
                              />
                            </div>
                          ) :

                            cartData && cartData && cartData.methodType == "BankTransfer" ? (

                              <div className="pay_amountBtn">
                                <CircularProgressButton
                                  buttonText={locale?.ConfirmPlace}
                                  onClick={this.handleBankTransfer}
                                  type={"submit"}
                                />
                              </div>
                            )

                            :
                           myCart.accounting.finalTotal == 0 ?  
                             <div className="pay_amountBtn">
                                  <CircularProgressButton
                                    buttonText={locale.ConfirmPlace}
                                    onClick={this.handleFreePurchase}
                                    type={"submit"}
                                  />
                                </div>
                            
                            : 
                                <div className="pay_amountBtn">
                                  <CircularProgressButton
                                    buttonText={locale.ConfirmPlace}
                                    onClick={
                                      cartData && cartData.methodType == "online"
                                        ? this.handleRazorPayOrder
                                        : this.handleUserOrder
                                    }
                                    type={"submit"}
                                  />
                                </div>
                              }
                      </div>
                    </div>
                  </Wrapper>
                </Wrapper>
              </div>
            ) : (
              ""
            )}
          </Wrapper>
        )}
        {/* Action Loader */}
        <ActionResponseCheckout
          onRef={(ref) => (this.ActionLoader = ref)}
          handleResponseActions={this.handleResponseActions}
          handleErrResponseActions={this.handleErrResponseActions}
          loadingMsg={this.state.loadingMsg}
          actionErrMsg={this.state.actionErrMsg}
          successMsg={this.state.successMsg}
          top={10}
          circleColor="#1ed25f"
        />

        {this.state.openLightBox && (
          // <Model open ={this.state.openLightBox} onClose={this.handleOpenLightBox}>
          // <PlacetoPayLightbox url={this.state.placetoPayUrl} />
          <PlacetoPayLightbox
            url={this.state.placetoPayUrl}
            onClose={() => this.setState({ openLightBox: false })}
          />
          // </Model>
        )}

        {/* Promocode Drawer */}
        <MainDrawer
          open={this.state.isCouponDrawer}
          onClose={this.handleCouponDrawer}
        >
          <SelectCoupon
            handleCouponDrawer={this.handleCouponDrawer}
            SavePromocode={this.SavePromocode}
            selectedPromo={this.state.selectedPromo}
            Promotion={this.state.Promotion}
            MobilePromo={this.props.MobilePromo}
            locale={locale}
          />
        </MainDrawer>
        <style jsx>
          {`
            .address_name {
             
              font-size: 14px;
              color: #2F2F2F;
              font-family:${FONT_FAMILY_IM};
            }

            .apply_button{
              background: none;
              border: 1px solid ${THEME_COLOR};
              -moz-border-radius: 24px;
              -webkit-border-radius: 24px;
              border-radius: 21px;
              color: ${THEME_COLOR};
              font-size: 2.856vw;
              height: 100%;
            }

            .total_value {
              position: fixed;
              width: 100%;
              bottom: 0;
              align-items: center;
              background: ${WHITE_COLOR};
              box-shadow: rgba(0, 0, 0, 0.1) 10px 20px 20px 20px;
                  z-index: 9;
            }

            .couponClass {
              border: 2px dashed ${THEME_COLOR};
              border-radius: 33px;
              padding: 9px;
              color: ${THEME_COLOR};
              font-size: 12px;
              // font-weight: 500;
              align-items: center;
            }

            .address_tag {
              padding: 4px 8px;
              background: #2F2F2F;
              font-family:${FONT_FAMILY_IM};
              color: ${WHITE_COLOR};
              font-size: 10px;
              border-radius: 3px;
              margin-left: 14px;
            }

            :global(.pay_amountBtn > div > div) {
              margin: 0;
            }

            :global(.pay_amountBtn > div > div button) {
              padding: 10px 16px;
              font-size: 13px;
              width: 100%;
              box-shadow: none;
            }

            .addressTitles{
              //font-weight: 700;
              color: #000;
              font-size: 13px;
            }

            .addressDetailsMobile{
              font-size: 13px;
              font-family:${FONT_FAMILY_LIGHT};
              color: #2F2F2F;
            }

            .line_height {
              height: 5px;
              background: #f7f8ff;
              margin-bottom: 5px;
            }

            .address_deliveryBtn {
              font-size: 12px;
              color: ${THEME_COLOR};
              font-family:${FONT_FAMILY2};
            }

            .address_title {
              color: ${BLACK_COLOR};
              font-family:${FONT_FAMILY2};
              font-size: 16px !important;
            }

            .user_address {
              background: ${WHITE_COLOR};
            }

            .confirm_container {
              margin-top: 60px;
            }
          `}
        </style>
      </Wrapper>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    selectedLang: state.selectedLang,
    locale: state.locale,
    myCart: state.myCart,
    cartData: state.cartData,
    cartProducts: state.cartProducts,
    deliveryFees: state.deliveryFees,
    MobilePromo: state.MobilePromo,
    FinalAmountCart: state.FinalAmountCart,
    appConfig: state.appConfig,
    userProfileData: state.userProfileData,
    PromotionData: state.PromotionData,
    uploadFile: state.uploadFile
  };
};

export default connect(mapStateToProps)(withStyles(styles)(ConfirmOrder));
