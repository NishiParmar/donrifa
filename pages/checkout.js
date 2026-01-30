import React from "react";
import _JSXStyle from "styled-jsx/style";
import fetch from "isomorphic-unfetch";
import { connect } from "react-redux";
import Head from "next/head";

// Content Components
import Context from "../context/context";
import Wrapper from "../hoc/wrapper";
import Router from "next/router";

// Material-UI Components
import { withStyles } from "@material-ui/core/styles";
import CircularProgress from "@material-ui/core/CircularProgress";
import ActionResponseCheckout from "../containers/action-loaders/action-loader-checkout";
import CheckoutHeader from "../containers/header/checkout-header";
import CheckoutStepper from "../containers/checkout/stepper";
import BillDetails from "../containers/checkout/bill-details";
import EmptyCheckout from "../containers/empty-screens/empty-checkout";
import BackdropLoader from "../components/loader/backdrop";
import { getCookie, setCookie } from "../lib/session";
import CircularUnderLoad from "../components/loader/circular-loader";
import { getCartAction } from "../redux/actions/cart/cart";
import CustomSnackbar from "../components/snackbar/snackbar";
import CustomHead from "../components/html/head";
import { getPromo } from "../services/Promo";
import { getUserProfile } from "../redux/actions/profile/profile";
import { getConfigData } from "../services/app";
import { getFoodData } from "../services/servicecity";
import moment from "moment";
import { postOrder } from "../services/order";
import { getMyIP } from "../lib/platform/user-platform-data";
import { getPromotion } from "../redux/actions/promotion/promotion";

// Images && Color
import {
  MOBILE_SIZE,
  DEFAULT_HEADER_PADDING,
  BLACK_COLOR,
} from "../lib/config";

const styles = (theme) => ({
  root: {
    width: "90%",
  },
  button: {
    marginTop: theme.spacing.unit,
    marginRight: theme.spacing.unit,
  },
  actionsContainer: {
    marginBottom: theme.spacing(2),
  },
  resetContainer: {
    padding: theme.spacing(3),
  },
  rootselect: {
    display: "flex",
    flexWrap: "wrap",
  },
  formControl: {
    margin: 0,
    minWidth: 67,
  },
  selectEmpty: {
    marginTop: 0,
    border: "1px solid",
    textAlign: "center",
    height: "25px",
    borderRadius: "2px",
  },
});

let OrderPayload = {};
class Checkout extends React.Component {
  state = {
    activeStep: 0,
    address: false,
    windowSize: 1200,
    loading: true,
    hideShow: true,
    Checkoutloading: true,
    UserPrescrptionImg: [],
  };

  componentDidMount() {
    setCookie("deliveryFeeCalculate", 1);

    this.props.dispatch(getCartAction()); // Get CART Action
    this.props.dispatch(getUserProfile()); // Get profile Action
    this.setCurrentWindowSize(); // Set Window Width
    this.getConfig(); // App Config API Call

    setTimeout(() => {
      this.setState({
        Checkoutloading: false,
      });
    }, 500);
  }

  // Clear Contactless Delivery Button
  handleAllClear = () => {
    this.setState({ contactLessDeliverytrue: "" });
  };

  // On COD Hide Contactless Delivery
  handleHide = (status) => {
    if (status == 1) {
      this.setState({ hideShow: false });
    } else {
      this.setState({ hideShow: true });
    }
  };

  handlepaymentFow = (option) => {
    this.setState({ selectedPay: option });
  };

  // App Config API Call
  getConfig = () => {
    getConfigData()
      .then((data) => {
        this.setState({
          rewardValue:
            data && data.data && data.data.data
              ? data.data.data.rewardSetting
              : {},
        });
      })
      .catch((err) => {
        this.setState({
          rewardValue: {},
        });
      });
  };

  // Getting PromoCode From API
  handlePromoCode = (country, city, card, StoreID) => {
    getPromo(country, city, card, StoreID)
      .then((data) => {
        this.setState({ Promotion: data && data.data ? data.data.data : [] });
      })
      .catch((err) => {
        this.setState({ Promotion: [] });
      });
  };

  setCurrentWindowSize = () => {
    this.setState({ windowSize: window.outerWidth });
  };

  // update the window size in state
  handleResize = () => {
    this.setState({ windowSize: window.outerWidth });
  };

  // Address Module
  updateUsernewAddress = (otherData) => {
    this.setState({
      AddressInfoPayload: { ...otherData },
    });
  };

  // Getting Coppon Data from Child to Parent
  handleCouponData = (data) => {
    this.setState({
      UserCoupon: data,
    });
  };


  // Contact Less Delivery Module
  handleContactDelivery = (data, event) => {
    this.setState({
      contactLessDelivery: data,
      contactLessDeliverytrue: event,
    });
  };

  // Delivery notes module
  storeDeliveryNote = (e) => {
    this.setState({
      Notes: e.target.value,
    });
  };

  // Getting Selected City and Country from Parent to Child
  handleUserAddress = (address) => {
    this.setState({
      city: address && address.city,
      city_id: address && address.cityId,
      country: address && address.country,
      country_id: address && address.countryId,
    });
  };

  handleResponseActions = () => {
    this.ActionLoader.dialogClose();
    Router.push("/profile/orders");
  };

  handleErrResponseActions = () => {
    this.ActionLoader.dialogClose();
  };

  updateSelectedAddressData = (data) => {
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
    }, () => {
      this.handlePromoCode(
        data.countryId,
        data.cityId,
        this.props.myCart && this.props.myCart._id,
        this.state.StoreID
      );
    });

    this.setState({
      CurrentSelectedAddressId: data._id,
      Selecteduseraddress: true,
      DeliveryAddress: data,
      FinalSelectedAddress: true,
    });
  };

  handlePaymentCard = (data) => {
    this.setState({ CardID: data.id });
  };

  // Getting Wallet from Child to Call Post Order API
  handleWallet = (data) => {
    this.setState({ WalletSelected: data }, () => {
      this.props.dispatch(getPromotion(this.props.Promotion));
    });
  };

  updateSelectedBillingAddressData = (data) => {
    this.setState({
      CurrentSelectedBillingAddressId: data._id,
      Selecteduseraddress: true,
      DeliveryAddress: data,
      FinalSelectedAddress: true,
    });
  };

  handleOrder = async () => {
    const { CardID, selectedPay } = this.state;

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

    try {
      let myIp = await getMyIP();

      OrderPayload = {
        cartId: this.props.myCart && this.props.myCart._id,
        payByRewardWallet: this.props.pointChecked ? true : false,
        addressId: this.state.CurrentSelectedAddressId
          ? this.state.CurrentSelectedAddressId
          : "",
        billingAddressId: this.state.CurrentSelectedBillingAddressId
          ? this.state.CurrentSelectedBillingAddressId
          : "",
        discount:
          this.props.accounting && this.props.accounting
            ? this.props.accounting.promoDiscount
            : Number(0),
        coupon:
          this.props.PromotionData && this.props.PromotionData.error
            ? ""
            : this.props.UserCoupon
            ? this.props.UserCoupon
            : this.props.Promotion && this.props.Promotion.promo_code
            ? this.props.Promotion.promo_code
            : "",
        latitude: getCookie("lat") || "13.0287034",
        longitude: getCookie("long") || " 7.5895845",
        ipAddress: myIp,
        extraNote: this.state.Notes ? this.state.Notes : "",
        storeType: 8,
        orderImages: this.state.UserPrescrptionImg,
        contactLessDeliveryReason: this.state.contactLessDelivery
          ? this.state.contactLessDelivery
          : "",
        delivery: this.state.DelivertTiming
          ? this.state.DelivertTiming
          : this.state.DeliveryArray,
        tip: this.state.driverTip ? this.state.driverTip : 0,
        orderType: 2,
        ...this.state.extraObj,
      };

      switch (selectedPay) {
        case "COD":
          OrderPayload["paymentType"] = 2;
          this.state.WalletSelected
            ? (OrderPayload["payByWallet"] = true)
            : (OrderPayload["payByWallet"] = false);
          break;

        case "Card":
          OrderPayload["cardId"] = CardID ? CardID : "";
          OrderPayload["paymentType"] = 1;
          OrderPayload["onlinePaymentMethod"] = 1;
          this.state.WalletSelected
            ? (OrderPayload["payByWallet"] = true)
            : (OrderPayload["payByWallet"] = false);
          break;

        case "wallet":
          OrderPayload["paymentType"] = 1;
          this.state.WalletSelected
            ? (OrderPayload["payByWallet"] = true)
            : (OrderPayload["payByWallet"] = false);
      }

      postOrder(OrderPayload)
        .then((data) => {
          setCookie("deliveryFeeCalculate", 0);
          this.setState({
            successMsg: "Your order has been placed successfully.",
            actionErrMsg: null,
            loadingMsg: null,
          });

          setTimeout(() => {
            Router.push("/profile/orders");
          }, 500);
        })
        .catch((err) => {
          this.throwError(err.response);
        });
    } catch (e) {}
  };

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
          actionErrMsg: errData.data.message,
          loadingMsg: null,
        });
        break;
      default:
        if (errData.status === 500)
          this.setState({
            successMsg: null,
            actionErrMsg: "Something went wrong.",
            loadingMsg: null,
          });
        else
          this.setState({
            successMsg: null,
            actionErrMsg: errData.data.message,
            loadingMsg: null,
          });
        break;
    }
  };
  render() {
    const { cartProducts, myCart, locale, currentLocation } = this.props;
    const {
      Promotion,
      city,
      city_id,
      country,
      country_id,
      rewardValue,
      Checkoutloading,
    } = this.state;

    return (
      <Wrapper>
        <Head>
          <script src="https://checkout.razorpay.com/v1/checkout.js"></script>
        </Head>

        {this.state.windowSize > MOBILE_SIZE ? (
          <Wrapper>
            {/* Navbar Module */}
            <CustomHead title={"Secure Checkout"} />

            <Context.Provider value={{ locale: this.props.locale }}>
              {/* Header Module */}
              <CheckoutHeader userProfileData={this.props.userProfileData} />

              {/* Body Module */}
              {Checkoutloading ? (
                <div className="col-12 d-flex justify-content-center align-items-center cmn_height">
                  <CircularUnderLoad thickness={3} />
                </div>
              ) : (
                <div className="checkout-wrapper">
                  {cartProducts && cartProducts.length > 0 ? (
                    <div className="pb-5 m-0 row justify-content-center Checkout_Continer">
                      <div className="pt-4 col-12 col-sm-12 col-md-12 col-lg-11 col-xl-10">
                        <div className="row">
                          {/* Checkout Details Module */}
                          <div className="pr-0 col-8">
                            <div className="row">
                              <div className="col-12 checkout_box">
                                <CheckoutStepper
                                  handleHide={this.handleHide}
                                  updateUsernewAddress={
                                    this.updateUsernewAddress
                                  }
                                  cartProducts={cartProducts}
                                  myCart={myCart}
                                  currentLocation={currentLocation}
                                  UserCoupon={this.state.UserCoupon}
                                  handlePromoCode={this.handlePromoCode}
                                  contactLessDelivery={
                                    this.state.contactLessDelivery
                                  }
                                  Notes={this.state.Notes}
                                  contactLessDeliverytrue={
                                    this.state.contactLessDeliverytrue
                                  }
                                  handleUserAddress={this.handleUserAddress}
                                  userProfileData={this.props.userProfileData}
                                  driverTip={this.state.driverTip}
                                  rewardValue={rewardValue}
                                  handleOrder={this.handleOrder}
                                  updateSelectedAddressData={
                                    this.updateSelectedAddressData
                                  }
                                  updateSelectedBillingAddressData={
                                    this.updateSelectedBillingAddressData
                                  }
                                  handlePaymentCard={this.handlePaymentCard}
                                  handleWallet={this.handleWallet}
                                  handlepaymentFow={this.handlepaymentFow}
                                />
                              </div>
                            </div>
                          </div>

                          {/* Checkout Price Module */}
                          <div className="pl-0 col-4">
                            <BillDetails
                              hideShow={this.state.hideShow}
                              handleAllClear={this.handleAllClear}
                              restaurantData={this.state.restaurantData}
                              myCart={myCart}
                              cartProducts={cartProducts}
                              handleCouponData={this.handleCouponData}
                              PromotionCoupon={Promotion}
                              handleContactDelivery={this.handleContactDelivery}
                              storeDeliveryNote={this.storeDeliveryNote}
                              city={city}
                              city_id={city_id}
                              country={country}
                              country_id={country_id}
                              userProfileData={this.props.userProfileData}
                              getDriverTip={this.getDriverTip}
                              rewardValue={rewardValue}
                              handleOrder={this.handleOrder}
                              selectedPay={this.state.selectedPay}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="pb-5 m-0 row justify-content-center Cart_Continer">
                      <div className="pt-4 col-10">
                        <div className="cart_header">
                          <h5>{locale.checkout}</h5>
                        </div>

                        <div className="row justify-content-center">
                          {/* Cart Product Details Module */}
                          <div className="mt-3 col-7 text-center">
                            <EmptyCheckout
                              message={
                                "Your cart is empty, please add some items in your cart and proceed with our quick checkout service!"
                              }
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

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

              <style jsx>
                {`
                  .Checkout_Continer {
                    background: #f2f2f2;
                  }

                  .checkout-wrapper {
                    padding-top: ${DEFAULT_HEADER_PADDING};
                  }
                  .checkout_heading {
                    padding-left: 22px;
                    color: ${BLACK_COLOR};
                  }

                  .cart_header {
                    text-align: center;
                  }
                `}
              </style>
            </Context.Provider>
          </Wrapper>
        ) : (
          <Wrapper>
            <Context.Provider value={{ locale: locale }}>
              <CheckoutPayment />
            </Context.Provider>
          </Wrapper>
        )}
      </Wrapper>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    selectedLang: state.selectedLang,
    locale: state.locale,
    myCart: state.myCart,
    cartProducts: state.cartProducts,
    currentLocation: state.currentLocation,
    userProfileData: state.userProfileData,
    Promotion: state.Promotion,
    PromotionData: state.PromotionData,
    deliveryNote: state.deliveryNote,
    pointChecked: state.pointChecked,
    cartMainValue: state.cartMainValue,
    FinalAmountCart: state.FinalAmountCart,
  };
};

export default connect(mapStateToProps)(withStyles(styles)(Checkout));
