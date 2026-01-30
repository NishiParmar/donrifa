import React from "react";
import _JSXStyle from "styled-jsx/style";
import { connect } from "react-redux";
import Router from "next/router";

// Scss
// import "../../public/scss/signupmodel.scss";

// Content Components
import Context from "../../context/context";
import Wrapper from "../../hoc/wrapper";

// Re-usable Component
import MainDrawer from "../../components/Drawer/Drawer";

// Config
import {
  GREY_VARIANT_1,
  FONT_FAMILY,
  THEME_COLOR,
  WHITE_COLOR,
  GREY_VARIANT_3,
  RED_COLOR,
  RAZORPAY_KEY,
  CAT_FLOW,
} from "../../lib/config";

// Material-UI Components
import { withStyles } from "@material-ui/core/styles";

// imported Components
import CheckoutAddress from "./checkout-address";
import { getAddress, deleteddress } from "../../services/address";
import { convertToFloat } from "../../lib/math/convertToFloat";
import Authmodals from "../../containers/authmodals/index";
import ConfirmationDialog from "../../containers/dialogs/confirmation-dialogs";
import { isUserLoggedIn } from "../../lib/user-actions/isUserLoggedIn";
import AddCart from "./addcart";

// Action Components
import CustomSnackbar from "../../components/snackbar/snackbar";
import { postOrder, postPromo, cancelOrder } from "../../services/order";
import { getCookie, getLocalStorage, setCookie } from "../../lib/session";
import { getMyIP } from "../../lib/platform/user-platform-data";
import ActionResponseCheckout from "../../containers/action-loaders/action-loader-checkout";
import { logOut } from "../../lib/user-actions/logout-user";
import {
  setPromotion,
  getPromotion,
} from "../../redux/actions/promotion/promotion";
import DeliveryAddressSection from "./step-sections/delivery-address";
import PaymentSections from "./step-sections/payment-section";
import ActualStepper from "./actual-stepper";
import fileUploaderCheckout from "../../lib/file-manager/file-managerCheckout";
import { setDriverTip } from "../../redux/actions/deliveryFees/deliveryFees";
import Model from "../../components/model/model";
import CheckoutNewAddress from "./checkout-NewAddress";
import { SHOW_SNACKBAR } from "../../redux/actions/actionTypes";

const styles = (theme) => ({
  root: {
    width: "100%",
  },
  button: {
    marginTop: theme.spacing.unit,
    marginRight: theme.spacing.unit,
  },
  actionsContainer: {
    marginBottom: theme.spacing(2),
  },
  resetContainer: {
    padding: theme.spacing.unit * 3,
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
    borderRadius: "4px",
  },
});

// Add New  - 0
// Edit - 1

let OrderPayload = {};
let OrderRazorPayPayload = {};
let newOrderId;

class CheckoutStepper extends React.Component {
  state = {
    activeStep: 1,
    dropdown: false,
    address: false,
    useraddcart: false,
    stepper: false,
    type: 0, // 0 for new address, 1 for edit address
    signUpPayload: {},
    selectedAddress: "",
    loadingMsg: false,
    CurrentStepper: 1,
    UserPrescrptionImg: [],
    DeliveryArray: [],
    ErrConfig: {
      message: "asdadads.",
      variant: "erroe",
      timeout: 2000,
      horizontal: "center",
      vertical: "bottom",
    },
  };

  componentDidMount() {
    this.setState({
      dropdown: true,
      stepper: true,
      loaded: true,
    });

    this.handleUserAddress(); // Get Address API Call
    this.props.dispatch(setDriverTip(15)); // Driver TIP Action Method
  }

  // to Get Back Signin/SignUp Module
  handleUserAddressstepper = () => {
    this.setState({ activeStep: 1 }, () => {
      this.setState((state) => ({
        activeStep: state.activeStep - 1,
        UserProfile: true,
      }));
    });
  };

  // Function to open a Model
  handleAuthOpen = () => {
    this.AuthRef.openAuthmodal();
  };

  // Add New Address Drawer Module
  openaddressdrawer = () => {
    // this.handleType(0);
    if (isUserLoggedIn()) {
      this.setState({ type: 0 }, () => {
        this.setState({ address: true }, () => {});
      });
    } else {
      this.handleAuthOpen();
    }
  };

  // Edit Address Drawer Module
  openeditaddressdrawer = (data) => {
    // this.handleType(1);
    this.setState({ type: 1 }, () => {
      this.setState({
        address: true,
        selectedAddress: data,
      });
    });
  };

  // Function to Delete Address
  handleDeleteAddress = (data) => {
    this.setState({ addressToDelete: data }, () => {
      this.DeleteAddressConf.openmodal();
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

  // Delete Address API Call
  deleteAddress = () => {
    this.startLoading();

    const data = this.state.addressToDelete;

    if (data) {
      let deletePayload = {
        _id: data._id,
      };

      deleteddress(deletePayload)
        .then((data) => {
          this.props.dispatch({
            type:SHOW_SNACKBAR,
            data:{
              message: "Address deleted Succesfully.",
              variant: "success",
              timeout: 3000,
              horizontal: "left",
              vertical: "bottom",
              open:true,
            }
          });
          this.closeConfirmationDialog();
          this.handleUserAddress();
          this.stopLoading();
        })
        .catch((err) => {
          this.props.dispatch({
            type:SHOW_SNACKBAR,
            data:{
              message: "Something went wrong while deleting address.",
            variant: "warning",
              timeout: 3000,
              horizontal: "left",
              vertical: "bottom",
              open:true,
            }
            
          });
          this.closeConfirmationDialog();
          this.stopLoading();
        });
    }
  };

  closeConfirmationDialog = () => {
    this.DeleteAddressConf.closemodal();
  };

  // Close Drawer Module
  closeaddressdrawer = () => {
    this.setState({ address: false });
  };

  // Function to get Address
  handleUserAddress = () => {
    getAddress()
      .then((data) => {
        this.setState({ UserAddress: data && data.data && data.data.data });
      })
      .catch((err) => {
        this.setState({
          UserAddress: [],
        });
      });
  };

  // handleDrawer Type
  handleType = (type) => {
    this.setState({ type: type });
  };

  startLoading = () => {
    this.setState({ loading: true });
  };

  stopLoading = () => {
    this.setState({ loading: false });
  };

  handleOpenCartDrawer = () => {
    this.setState({ useraddcart: true });
  };

  handleCloseCartDrawer = () => {
    this.setState({ useraddcart: false });
  };

  handleResponseActions = () => {
    this.ActionLoader.dialogClose();
    Router.push("/profile/orders");
  };

  handleErrResponseActions = () => {
    this.ActionLoader.dialogClose();
  };

  // Getting Card from Child to Call Post Order API
  handlePaymentCard = (data) => {
    this.setState({ CardID: data.id });
  };

  // Getting Wallet from Child to Call Post Order API
  handleWallet = (data) => {
    this.setState({ WalletSelected: data }, () => {
      this.props.dispatch(getPromotion(this.props.Promotion));
    });
  };

  // Getting Selected Delivery Address from Child to Parent
  updateSelectedAddressData = (data) => {
    this.props.handlePromoCode(
      data.countryId,
      data.cityId,
      this.props.myCart && this.props.myCart._id,
      this.state.StoreID
    );

    this.setState({
      CurrentSelectedAddressId: data._id,
      Selecteduseraddress: true,
      DeliveryAddress: data,
      FinalSelectedAddress: true,
    });
  };

  // Order API call
  handleOrder = async (selectedmethod) => {
    const { CardID } = this.state;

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
        extraNote: this.props.Notes ? this.props.Notes : "",
        storeType: 8,
        orderImages: this.state.UserPrescrptionImg,
        contactLessDeliveryReason: this.props.contactLessDelivery
          ? this.props.contactLessDelivery
          : "",
        delivery: this.state.DelivertTiming
          ? this.state.DelivertTiming
          : this.state.DeliveryArray,
        tip: this.props.driverTip ? this.props.driverTip : 0,
        orderType: 2,
        ...this.state.extraObj,
      };

      switch (selectedmethod) {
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

          // setTimeout(() => {
          //   Router.push("/profile/orders");
          // },700);
        })
        .catch((err) => {
          this.throwError(err.response);
        });
    } catch (e) {}
  };

  // Showing Error Module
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
    const {
      classes,
      cartProducts,
      userProfileData,
      currentLocation,
      myCart,
      PromotionData,
      handleUserAddress,
    } = this.props;

    const { type, UserAddress } = this.state;

    const AddressComponent = (
      <CheckoutNewAddress
        onClose={this.closeaddressdrawer}
        updateUsernewAddress={this.props.updateUsernewAddress}
        UserAddress={this.state.UserAddress}
        type={type}
        signUpPayload={this.state.signUpPayload}
        selectedAddress={this.state.selectedAddress}
        handleUserAddress={this.handleUserAddress}
        cartProducts={cartProducts}
        currentLocation={currentLocation}
      />
    );

    const UserAddCart = (
      <AddCart
        onClose={this.handleCloseCartDrawer}
        cartProducts={cartProducts}
      />
    );

    return (
      <Wrapper>
        <Context.Consumer>
          {(context) => {
            const { locale } = this.props;
            return (
              <Wrapper>
                {/* Body Module */}
                {this.state.stepper ? (
                  <div className={`${classes.root} stepperContainer`}>
                    <ActualStepper
                      handleHide={this.props.handleHide}
                      userProfileData={userProfileData}
                      cartProducts={cartProducts}
                      myCart={myCart}
                      openaddressdrawer={this.openaddressdrawer}
                      UserAddress={UserAddress}
                      handleDeleteAddress={this.handleDeleteAddress}
                      openeditaddressdrawer={this.openeditaddressdrawer}
                      handleOrder={this.props.handleOrder}
                      updateSelectedAddressData={this.props.updateSelectedAddressData}
                      handleAuthOpen={this.handleAuthOpen}
                      handlePaymentCard={this.props.handlePaymentCard}
                      updateSelectedBillingAddressData={
                        this.props.updateSelectedBillingAddressData
                      }
                      handleWallet={this.props.handleWallet}
                      contactLessDeliverytrue={
                        this.props.contactLessDeliverytrue
                      }
                      handleUserAddress={handleUserAddress}
                      rewardValue={this.props.rewardValue}
                      handlepaymentFow={this.props.handlepaymentFow}
                    />

                    <Authmodals onRef={(ref) => (this.AuthRef = ref)} />

                    {/* Checkout Address Drawer */}
                    {/* <MainDrawer
                      open={this.state.address}
                      onClose={this.closeaddressdrawer}
                    >
                      {AddressComponent}
                    </MainDrawer> */}

                    {/* Checkout Address Modal */}
                      <Model
                        open={this.state.address}
                        onClose={this.closeaddressdrawer}
                      >
                        {AddressComponent}
                      </Model>

                    {/* Add New Cart Drawer */}
                    <MainDrawer
                      open={this.state.useraddcart}
                      onClose={this.handleCloseCartDrawer}
                    >
                      {UserAddCart}
                    </MainDrawer>
                  </div>
                ) : (
                  " "
                )}
                {/* Loader Module */}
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

                {/* Confrom Delete Model Module */}
                <ConfirmationDialog
                  onRef={(ref) => (this.DeleteAddressConf = ref)}
                  title={"Delete Address"}
                  message={
                    "Are you sure you want to delete this address from your address list ?"
                  }
                  onConfirmation={this.deleteAddress}
                  onCancellation={this.closeConfirmationDialog}
                />
              </Wrapper>
            );
          }}
        </Context.Consumer>
        <style jsx>
          {`
            .stepperContainer :global(.MuiPaper-root) {
              // background: none;
              padding-top: 0 !important;
              padding-right: 15px;
            }

            :global(.MuiStepper-vertical) {
              background: none !important;
            }
            
            .stepperContainer :global(.MuiPaper-root > div:nth-child(3)) {
              min-height: auto;
            }

            .stepperContainer
              :global(.MuiStepConnector-line, .MuiStepContent-root) {
              border: none !important;
            }

            .stepperContainer
              :global(.MuiStep-root.MuiStep-vertical.MuiStep-completed) {
              padding: 15px 25px 40px 25px;
            }

            .stepperContainer
              :global(.MuiStepConnector-root.MuiStepConnector-vertical.MuiStepConnector-active) {
              margin-left: 0 !important;
              padding: 0 0 15px !important;
            }

            // :global(.MuiStepConnector-vertical) {
            //   padding: 0 0 15px !important;
            // }

            .stepperContainer :global(.MuiStep-root.MuiStep-vertical) {
              background: #fff;
              box-shadow: 0px 1px 6px rgba(0, 0, 0, 0.1);
              padding: 25px;
            }

            .stepperContainer :global(.MuiStepConnector-lineVertical) {
              min-height: 2px !important;
            }

            .stepperContainer :global(.cmn_checkcolor) {
              color: #9c9c9c;
              text-transform: capitalize;
            }

            .stepperContainer :global(.cmn_addresscolor) {
              color: ${THEME_COLOR};
              font-size: 13px;
            }

            .stepperContainer :global(.delivery_check) {
              position: absolute;
              top: 40px;
            }

            .stepperContainer :global(.address_show) {
              position: absolute;
              top: 38px;
              color: rgb(156, 156, 156);
            }

            .stepperContainer :global(.Logout_btn) {
              font-size: 13px;
              // font-weight: 500;
              cursor: pointer;
              color: ${THEME_COLOR};
            }

            .stepperContainer :global(.cmn_addbtncheck) {
              height: 28px;
              border: none;
              padding: 1px 15px;
              borderradius: 3px;
              font-size: 12px;
              // font-weight: 500;
              background: #fff;
              width: 22%;
              color: ${THEME_COLOR};
              border: 1px solid ${THEME_COLOR};
              border-radius: 3px;
              fontweight: 500;
            }

            .stepperContainer :global(.cmn_cursor) {
              cursor: pointer;
            }

            .stepperContainer :global(.login_head) {
              position: absolute;
              top: 20px;
            }

            .stepperContainer :global(p) {
              font-family: ${FONT_FAMILY};
            }

            .stepperContainer :global(.container) {
              display: block;
              position: relative;
              padding-left: 35px;
              margin-bottom: 15px;
              cursor: pointer;
              font-size: 22px;
              -webkit-user-select: none;
              -moz-user-select: none;
              -ms-user-select: none;
              user-select: none;
            }

            .stepperContainer :global(.container input) {
              position: absolute;
              opacity: 0;
              cursor: pointer;
            }

            .stepperContainer :global(.checkmark) {
              position: absolute;
              top: 3px;
              left: 5px;
              height: 16px;
              width: 16px;
              background-color: #eee;
              border-radius: 50%;
            }

            .stepperContainer :global(.container:hover input ~ .checkmark) {
              background-color: #ccc;
            }

            .stepperContainer :global(.container input:checked ~ .checkmark) {
              background-color: ${THEME_COLOR};
              transition: 0.3s;
            }

            .stepperContainer :global(.checkmark:after) {
              content: "";
              position: absolute;
              display: none;
            }

            .stepperContainer
              :global(.container input:checked ~ .checkmark:after) {
              display: block;
            }

            .stepperContainer :global(.container .checkmark:after) {
              top: 4px;
              left: 4px;
              width: 8px;
              height: 8px;
              border-radius: 50%;
              background: white;
            }

            .stepperContainer :global(.addressTitle) {
              font-size: 14px;
              // font-weight: 500;
              margin: 0;
              text-transform: capitalize;
              // margin-top: 30px;
            }

            .stepperContainer :global(.caridtitle) {
              font-size: 14px;
              // font-weight: 500;
              margin: 0;
              margin-top: 20px;
            }

            .stepperContainer :global(.markaddress) {
              // position: absolute;
              // left: 11em;
              // top: 1px;
              // bottom: 60px;
              background: #707070;
              opacity: 0.5;
              color: rgb(255, 255, 255);
              padding: 0px 5px;
              font-size: 10px;
              border-radius: 2px;
            }

            .stepperContainer :global(.userAddress) {
              font-size: 12px;
              color: ${GREY_VARIANT_1};
            }

            .stepperContainer :global(.conformBtn) {
              height: 35px;
              border: none;
              padding: 1px 15px;
              border-radius: 3px;
              font-size: 12px;
              color: #fff;
              background: ${THEME_COLOR};
              width: 30%;
            }

            .stepperContainer :global(.deliverHereeditBtn) {
              height: 30px;
              border: none;
              padding: 1px 15px;
              border-radius: 3px;
              font-size: 12px;
              background: #e8e8ed;
              color: #232323;
              border: none;
              width: 98%;
              opacity: 0.8;
            }

            .stepperContainer :global(.deliverHereBtn:hover) {
              opacity: 1;
              transition: 0.3s;
            }

            .stepperContainer :global(.wallet_balance) {
              font-size: 16px;
              // font-weight: 500;
            }

            .stepperContainer :global(.cart_add) {
              height: 35px;
              border: none;
              padding: 1px 15px;
              font-size: 12px;
              color: #fff;
              background: ${THEME_COLOR};
              width: 115%;
            }

            .stepperContainer :global(.cart_checkoutbtn) {
              height: 30px;
              border: 1px solid rgb(14, 14, 255);
              padding: 1px 15px;
              font-size: 12px;
              color: ${THEME_COLOR};
              background: rgb(255, 255, 255) none repeat scroll 0% 0%;
              width: 115%;
            }

            .stepperContainer :global(.Login_checkout) {
              height: 30px;
              width: 55%;
              font-size: 13px;
              margin: 10px 0;
              border: none;
              padding: 1px 15px;
              color: #fff;
              background: ${THEME_COLOR};
              border-radius: 3px;
              // font-weight: 500;
            }

            .stepperContainer :global(.nextLogin_checkout) {
              height: 35px;
              border: none;
              padding: 1px 15px;
              font-size: 15px;
              color: #fff;
              background: ${THEME_COLOR};
              width: 80%;
              // font-weight: 500;
            }

            .stepperContainer :global(.checkout_ad) {
              font-size: 13px;
            }

            .stepperContainer :global(.checkout_ad > i) {
              color: ${THEME_COLOR};
            }

            .stepperContainer :global(.Checkout_header) {
              font-size: 14px;
              color: #979797;
            }

            .stepperContainer :global(.creditcard input) {
              position: initial;
              opacity: initial;
              font-size: initial;
            }

            .stepperContainer :global(.creditcard > div > div) {
              width: 430px;
              font-size: initial;
              border: 1px solid #000 !important;
              padding: 0 10px !important;
              margin-bottom: 10px;
              cursor: auto;
            }

            :global(.inactiveSquare) {
              height: 22px;
              width: 22px;
              background: ${GREY_VARIANT_3};
              color: ${WHITE_COLOR};
              display: flex;
              align-items: center;
              justify-content: center;
              font-size: 12px;
              border-radius: 1px;
            }

            :global(.stepCustomLable) {
              font-family: ${FONT_FAMILY};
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
    Promotion: state.Promotion,
    PromotionData: state.PromotionData,
    deliveryNote: state.deliveryNote,
    pointChecked: state.pointChecked,
    cartMainValue: state.cartMainValue,
    FinalAmountCart: state.FinalAmountCart,
  };
};

export default connect(mapStateToProps)(withStyles(styles)(CheckoutStepper));
