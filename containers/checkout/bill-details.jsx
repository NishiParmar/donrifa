import React from "react";
import _JSXStyle from "styled-jsx/style";
import { connect } from "react-redux";

// Scss
// import "../../public/scss/signupmodel.scss";

// Content Components
import Context from "../../context/context";
import Wrapper from "../../hoc/wrapper";

// Material-UI Components
import { withStyles } from "@material-ui/core/styles";
import MenuItem from "@material-ui/core/MenuItem";
import FormControl from "@material-ui/core/FormControl";
import Select from "@material-ui/core/Select";
import ExpansionPanel from "@material-ui/core/ExpansionPanel";
import ExpansionPanelSummary from "@material-ui/core/ExpansionPanelSummary";
import ExpansionPanelDetails from "@material-ui/core/ExpansionPanelDetails";
import Typography from "@material-ui/core/Typography";
import ExpandMoreIcon from "@material-ui/icons/ExpandMore";
import Radio from "@material-ui/core/Radio/Radio";

// Imported Components
import {
  QTY_UNITS,
  DEFAULT_CURRENCY,
  DISTRIBUTOR_TYPE,
  WHITE_COLOR,
  FONT_FAMILY,
  THEME_COLOR,
  APP_NAME,
  GREEN_COLOR,
  PRESCRIPTION_PREVIEW,
  Theme_Yellow,
  CROSS_ICON,
  BLACK_COLOR,
  RESTAURANT_CAT_TEXT,
  DEFAULT_CURRENCY_SYMBOL,
} from "../../lib/config";
import {
  CartQtyOptions,
  removeProductFromCart,
} from "../../fixtures/cart/cart";
import { manageUserCart } from "../../lib/cart/cart-operation";
import { convertToFloat } from "../../lib/math/convertToFloat";
import { getUserType } from "../../lib/user-actions/getUserType";
import MainDrawer from "../../components/Drawer/Drawer";
import {
  getExtraQuantity,
  getCartProductUnit,
} from "../../lib/cart/getCartProductData";
import { postOrder, postPromo } from "../../services/order";
import {
  setPromotion,
  getPromotion,
  setPromotionSucess,
} from "../../redux/actions/promotion/promotion";
import PromoCode from "./Promo-Code/PromoCode";
import CustomSnackbar from "../../components/snackbar/snackbar";

// Services Components
import { getCanellationReason } from "../../services/order";
import { getPromoCode } from "../../services/promotion";
import {
  cartMainValue,
  setBonusPoint,
  setFinalAmount,
} from "../../redux/actions/deliveryFees/deliveryFees";
import { getUserId } from "../../lib/user-actions/getUserId";
import { getUserWallet } from "../../services/payment";
import Button from "../../components/button/button";
import { SHOW_SNACKBAR } from "../../redux/actions/actionTypes";

const styles = (theme) => ({
  Collapseroot: {
    width: "100%",
  },
  heading: {
    fontSize: "14px",
    fontWeight: theme.typography.fontWeightRegular,
    fontFamily: FONT_FAMILY,
  },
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
    minWidth: 88,
    fontSize: "10px",
    "&:focus": {
      outline: "none",
    },
  },
  selectEmpty: {
    marginTop: 0,
    border: "1px solid #d7d6d6",
    padding: "8px 0",
    textAlign: "center",
    height: "28px",
    minWidth: "88px",
    borderRadius: "2px",
    fontSize: "10px",
    fontWeight: 500,
    fontFamily: FONT_FAMILY,
  },
});

const customStyles = {
  content: {
    top: "60%",
    left: "50%",
    right: "auto",
    bottom: "auto",
    marginRight: "-50%",
    border: "none",
    background: "none",
    transform: "translate(-50%, -50%)",
    zIndex: "10",
  },
};

class BillDetails extends React.Component {
  state = {
    dropdown: false,
    Promo: false,
    openDialog: false,
    selectedProduct: {},
    customItem: {},
    addOn: [],
    sameStorePopup: false,
    editValidatePopupCart: false,
    CartAddons: false,
    CartNewAddonsDialog: false,
    expanded: true,
    OpenCartDialog: false,
    ShowPromo: false,
    currentProductId: "",
    prevProductId: "",
    value: "WalletPay",
    activeTip: 0,
  };

  componentDidMount() {
    this.setState({ dropdown: true });

    getUserWallet(getUserId()).then((data) => {
      this.setState({
        walletValue:
          data &&
            data.data &&
            data.data.data &&
            data.data.data.walletEarningData &&
            data.data.data.walletEarningData[0]
            ? data.data.data.walletEarningData[0]
            : {},
      });
    });

    this.getCancellationReasonFunc(); // Cancel Reason API Call
  }

  // Get Reason API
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

  //function to clear contact delivery options
  handleclear = () => {
    this.setState({
      value: "",
      contactLessDeliveryReason: "",
      // contactLessDelivery: "",
    });
  };

  // Dropdown Open/Close Module
  handleChange = (panel) => (event, expanded) => {
    this.setState({
      expanded: expanded ? panel : false,
    });
  };

  // Qty Change Module
  handleQtyChange = (event, product) => {
    event ? event.preventDefault() : "";
    event ? event.stopPropagation() : "";

    let newQty = event.target.value;
    manageUserCart(
      null,
      3,
      product,
      this.props.myCart,
      newQty,
      this.props.dispatch
    ); // calling function to update the cart for the product
  };

  // Remove Product from Cart
  removeProductFromCart = (product, event) => {
    event ? event.preventDefault() : "";
    event ? event.stopPropagation() : "";

    manageUserCart(null, 3, product, this.props.myCart, 0, this.props.dispatch); // calling function to update the cart for the product
  };

  // Cart Dropdown Module
  getCartDropDown = (product) => {
    const { classes, cartProducts } = this.props;
    const { maxQuantity } = product;

    let minQty =
      product && product.mouData && product.mouData.mouQty
        ? product.mouData.mouQty
        : 1; // get minimum order quantity in case of distributor

    let CartQtyOptionsDist = [...CartQtyOptions, ...getExtraQuantity(minQty)];
    let isDistributor = getUserType() == DISTRIBUTOR_TYPE;

    let currentProductQtyUnit = getCartProductUnit(
      cartProducts,
      product,
      isDistributor
    );

    let cartQtyDropdown = (
      <FormControl className={classes.formControl}>
        <Select
          value={product && product.quantity ? product.quantity.value : ""}
          onChange={(event) => this.handleQtyChange(event, product)}
          displayEmpty
          name="Product"
          className={classes.selectEmpty}
        >
          {!isDistributor &&
            maxQuantity &&
            maxQuantity.length > 0 &&
            maxQuantity.map(
              (cartQty, cartIndex) =>
                cartIndex + 1 >= minQty && (
                  <MenuItem value={cartQty} key={"cart-qty-desk" + cartIndex}>
                    {cartQty} {currentProductQtyUnit}
                  </MenuItem>
                )
            )}
        </Select>
      </FormControl>
    );

    return cartQtyDropdown;
  };

  // Showing Main Price
  handlePrice = (amount, discountAmount = 0) => {
    return amount + discountAmount;
  };

  // Showing Price Accroding to Apply Promocode and Normal Price from Cart
  getPrice = (PromotionData, myCart) => {
    let FinalAmount = myCart.accounting.finalTotal - PromotionData.reduced_amt;
    let deliverFeesApply = this.props.deliveryFees
      ? this.props.deliveryFees
      : 0;
    let DriverTip = this.state.activeTip ? parseFloat(this.state.activeTip) : 0;

    if (this.state.promoapllied) {
      let cartValue = (FinalAmount * 10) / 100;
      let FinalTotal;
      let removeReward;
      let walletBalance = false;

      if (cartValue.toFixed(2) < this.state.walletValue.balance) {
        FinalTotal = this.state.walletValue.balance;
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

      if (this.state.promoapllied) {
        RazorPayAmount = this.props.pointChecked
          ? myCart.accounting.finalTotal -
          PromotionData.reduced_amt -
          this.props.bonusPoint
          : myCart.accounting.finalTotal - PromotionData.reduced_amt;
      } else {
        RazorPayAmount = this.props.pointChecked
          ? myCart.accounting.finalTotal - this.props.bonusPoint
          : myCart.accounting.finalTotal;
      }

      this.props.dispatch(
        cartMainValue(
          this.props.pointChecked
            ? walletBalance == true
              ? FinalAmount - this.props.bonusPoint
              : RazorPayAmount
            : FinalAmount
        )
      ); // Action Dispatch for RazorPay Total Amount

      return this.props.pointChecked
        ? walletBalance == true
          ? FinalAmount - this.props.bonusPoint
          : RazorPayAmount
        : FinalAmount;
    } else if (this.props.pointChecked) {
      this.props.dispatch(
        cartMainValue(myCart.accounting.finalTotal - this.props.bonusPoint)
      ); // Action Dispatch for RazorPay Total Amount

      return myCart.accounting.finalTotal - this.props.bonusPoint;
    } else {
      this.props.dispatch(
        setFinalAmount(
          myCart.accounting.finalTotal + deliverFeesApply + DriverTip
        )
      );
      return myCart.accounting.finalTotal + deliverFeesApply + DriverTip;
    }
  };

  // Remove Promo Code Module
  handleRemoveCode = () => {
    const { myCart, rewardValue } = this.props;

    let cartValue =
      myCart && myCart.accounting
        ? (myCart.accounting.finalTotal * 10) / 100
        : "";

    if (cartValue > rewardValue.usageLimitMax) {
      this.setState({ userBonusValue: rewardValue.usageLimitMax }, () => {
        if (this.state.userBonusValue < this.state.walletValue.balance) {
          this.setState({ finalCartValue: this.state.userBonusValue }, () => {
            this.props.dispatch(setBonusPoint(this.state.finalCartValue));
          });
        } else {
          this.setState(
            { finalCartValue: this.state.walletValue.balance },
            () => {
              this.props.dispatch(setBonusPoint(this.state.finalCartValue));
            }
          );
        }
      });
    } else {
      this.setState({ userBonusValue: cartValue }, () => {
        if (this.state.userBonusValue < this.state.walletValue.balance) {
          this.setState({ finalCartValue: this.state.userBonusValue }, () => {
            this.props.dispatch(setBonusPoint(this.state.finalCartValue));
          });
        } else {
          this.setState(
            { finalCartValue: this.state.walletValue.balance },
            () => {
              this.props.dispatch(setBonusPoint(this.state.finalCartValue));
            }
          );
        }
      });
    }

    this.setState(
      {
        promoapllied: false,
        ShowPromo: false,
        ShowToster: false,
        PromotionData: {},
        UserPromoCode: "",
      },
      () => {
        this.props.dispatch(setPromotionSucess({}));
      }
    );
  };

  addonsFromRestuarantBodyFunc = (arr) => {
    this.setState({ addonsFromRestuarantBody: arr });
  };

  // Close Promo Code
  handleClosePromo = (data) => {
    data
      ? this.setState({ Promo: false, promoapllied: true, ClosePromo: true })
      : "";

    const { myCart, rewardValue } = this.props;

    let cartValue =
      myCart && myCart.accounting
        ? (myCart.accounting.finalTotal * 10) / 100
        : "";

    if (cartValue > rewardValue.usageLimitMax) {
      this.setState({ userBonusValue: rewardValue.usageLimitMax }, () => {
        if (this.state.userBonusValue < this.state.walletValue.balance) {
          this.setState({ finalCartValue: this.state.userBonusValue }, () => {
            this.props.dispatch(setBonusPoint(this.state.finalCartValue));
          });
        } else {
          this.setState(
            { finalCartValue: this.state.walletValue.balance },
            () => {
              this.props.dispatch(setBonusPoint(this.state.finalCartValue));
            }
          );
        }
      });
    } else {
      this.setState({ userBonusValue: cartValue }, () => {
        if (this.state.userBonusValue < this.state.walletValue.balance) {
          this.setState({ finalCartValue: this.state.userBonusValue }, () => {
            this.props.dispatch(setBonusPoint(this.state.finalCartValue));
          });
        } else {
          this.setState(
            { finalCartValue: this.state.walletValue.balance },
            () => {
              this.props.dispatch(setBonusPoint(this.state.finalCartValue));
            }
          );
        }
      });
    }
  };

  // Open Promo Code
  handleOpenPromo = () => {
    this.setState({ Promo: true });
  };

  // Getting User PromoCode value from Child to Parent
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

  // Contactless Delivery Module
  handleDelivery = (item) => {
    this.setState(
      {
        contactLessDeliveryReason: item._id,
        contactLessDelivery: item.reason,
      },
      () => {
        this.props.handleContactDelivery(this.state.contactLessDelivery, true);
      }
    );
  };

  // Dropdown Open/Close Module
  handleNoteChange = (panel) => (event, expanded) => {
    this.setState({
      expanded: expanded ? panel : false,
    });
  };

  // Apply Promo Post API Call
  hanldePromoCall = () => {
    const { myCart, userProfileData, city, city_id, country, country_id } =
      this.props;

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
          data:{
            message: "Promo Code Applied",
            variant: "success",
            message: message,
            vertical: "bottom",
            horizontal: "left",
            timeout: 3000,
            open: true,
            PromotionData: data && data.data ? data.data : "",
          }
        });
      })
      .catch((err) => {
        this.throwError(err.response);
      });
  };

  // Show Promo API Error
  throwError = (errData) => {
    switch (errData ? errData.status : "DEFAULT") {
      case 400:
        this.props.dispatch({
          type: SHOW_SNACKBAR, 
          data:{
            message: errData.data.message,
            variant: "error",
            message: message,
            vertical: "bottom",
            horizontal: "left",
            timeout: 3000,
            open: true,
          }
        });
        break;

      default:
        this.props.dispatch({
          type: SHOW_SNACKBAR, 
          data:{
            message: errData.data.message,
            variant: "error",
            message: message,
            vertical: "bottom",
            horizontal: "left",
            timeout: 3000,
            open: true,
            
          }
        });
        break;
    }
  };

  render() {
    const {
      classes,
      myCart,
      Promotion,
      PromotionCoupon,
      country_id,
      driverFees,
    } = this.props;
    const {
      expanded,
      cancelReasons,
      customItem,
      PromotionData,
      driverTip,
      activeTip,
    } = this.state;
    const { totalDiscount, sellers } = myCart || {};

    const currency = myCart
      ? myCart.currencySymbol || DEFAULT_CURRENCY_SYMBOL
      : DEFAULT_CURRENCY;

    const isCartAvailable = sellers && sellers.length > 0;

    // check if the tax data is available or not, and is having any valid name or not.
    const isTaxAvailable =
      myCart &&
      myCart.accounting &&
      myCart.accounting.tax &&
      myCart.accounting.tax.length > 0 &&
      myCart.accounting.tax.filter(
        (tax) => tax.taxName && tax.taxName.length > 0
      ) &&
      myCart.accounting.tax.filter(
        (tax) => tax.taxName && tax.taxName.length > 0
      ).length > 0;

    return (
      <Wrapper>
        <Context.Consumer>
          {(context) => {
            const { locale } = this.props;
            return (
              <Wrapper>
                <div className="bill_detail">
                  {/* Contactless Delivery Module */}
                  {this.props.hideShow ? (
                    <div className={classes.Collapseroot}>
                      <ExpansionPanel
                        expanded={expanded === "panel2"}
                        onChange={this.handleChange("panel2")}
                      >
                        <ExpansionPanelSummary expandIcon={<ExpandMoreIcon />}>
                          <Typography className={classes.heading}>
                            Contactless Delivery
                          </Typography>
                        </ExpansionPanelSummary>
                        <ExpansionPanelDetails style={{ flexWrap: "wrap" }}>
                          <Wrapper>
                            <div
                              className="text-right w-100"
                              style={{ color: Theme_Yellow, cursor: "pointer" }}
                              onClick={this.handleclear}
                              // onClick={this.props.handleAllClear}
                            >
                              Clear All
                            </div>
                            {cancelReasons &&
                              cancelReasons.map((item) => (
                                <div className="contact-delivery">
                                  <Radio
                                    checked={
                                      this.state.contactLessDeliveryReason ===
                                      item._id
                                    }
                                    onChange={this.handleDelivery.bind(
                                      this,
                                      item
                                    )}
                                    value={this.state.value}
                                    color="primary"
                                    style={{ padding: "4px" }}
                                  />
                                  <label>{item.reason}</label>
                                </div>
                              ))}
                          </Wrapper>
                        </ExpansionPanelDetails>
                      </ExpansionPanel>
                    </div>
                  ) : (
                    ""
                  )}

                  {/* Delivery Notes Module */}
                  <div className={`my-3 ${classes.Collapseroot}`}>
                    <ExpansionPanel
                      expanded={expanded === "notes"}
                      onChange={this.handleNoteChange("notes")}
                    >
                      <ExpansionPanelSummary expandIcon={<ExpandMoreIcon />}>
                        <Typography className={classes.heading}>
                          Delivery Notes (Optional)
                        </Typography>
                      </ExpansionPanelSummary>
                      <ExpansionPanelDetails style={{ flexWrap: "wrap" }}>
                        <textarea
                          className="col-12 marginEqual customTextArea px-2"
                          onChange={this.props.storeDeliveryNote}
                        />
                      </ExpansionPanelDetails>
                    </ExpansionPanel>
                  </div>

                  {/* Bill Details Module */}
                  <div className="bill-detail-container">
                    <h5 className="order-detail">Order Details</h5>
                    <div style={{ maxHeight: "300px", overflowY: "auto" }}>
                      {myCart && myCart.sellers
                        ? myCart.sellers.map((data, index) => (
                          <div key={index} className="col-12 checkout_box">
                            {data.products
                              ? data.products.map((innerproduct) => (
                                <div className="py-3 row border-top">
                                  <div className="col product_details">
                                    <p className="m-0 product_name">
                                      {innerproduct.name}
                                      {/* {innerproduct.brandName} */}
                                    </p>
                                    <div>
                                      <span className="seller_name">
                                        {locale.productsold} :
                                      </span>{" "}
                                      <span className="seller_namepro">
                                        {data.name}
                                      </span>
                                    </div>
                                    <p className="m-0 product_nameseller">
                                      {/* {innerproduct.name} */}
                                      {innerproduct.brandName}
                                    </p>

                                    {innerproduct.manufactureName ? (
                                      <div>
                                        <span className="seller_name">
                                          Mfg By :
                                        </span>{" "}
                                        <span className="seller_namepro">
                                          {innerproduct.manufactureName}
                                        </span>
                                      </div>
                                    ) : (
                                      ""
                                    )}
                                  </div>

                                  <div className="pl-0 col-4 text-right">
                                    {this.state.dropdown
                                      ? this.getCartDropDown(innerproduct)
                                      : ""}

                                    {/* Final Price  */}
                                    <p className="m-0 total_price">
                                      {myCart.currencySymbol ||
                                        DEFAULT_CURRENCY}{" "}
                                      {convertToFloat(
                                        innerproduct.accounting &&
                                        innerproduct.accounting
                                          .finalTotal,
                                        2
                                      )}
                                    </p>

                                    {/* Offer Price  */}
                                    <p className="m-0 unit_price">
                                      {myCart.currencySymbol ||
                                        DEFAULT_CURRENCY}{" "}
                                      {convertToFloat(
                                        innerproduct.accounting &&
                                        innerproduct.accounting.unitPrice,
                                        2
                                      )}
                                    </p>

                                    {/* Remove Product */}
                                    <p className="m-0 remove_checkout">
                                      <a
                                        onClick={this.removeProductFromCart.bind(
                                          this,
                                          innerproduct
                                        )}
                                      >
                                        Remove
                                      </a>
                                    </p>
                                  </div>
                                </div>
                              ))
                              : ""}
                          </div>
                        ))
                        : " "}
                    </div>
                  </div>

                  {/* Coupon Module */}
                  <div className="col-12 checkout-box-total px-0 py-0">
                    {country_id ? (
                      <div>
                        <div className="py-4 m-0 row">
                          <div className="col-12">
                            {PromotionData && PromotionData.total_amt ? (
                              this.state.ShowPromo ? (
                                ""
                              ) : (
                                <input
                                  className="checkout_coupon"
                                  value={
                                    this.state.UserPromoCode
                                      ? this.state.UserPromoCode
                                      : locale.coupon
                                  }
                                  placeholder={locale.coupon}
                                />
                              )
                            ) : (
                              <input
                                type="text"
                                className="checkout_coupon apply_promo"
                                placeholder={locale.coupon}
                                value={locale.coupon}
                                onClick={this.handleOpenPromo}
                              ></input>
                            )}

                            {this.state.promoapllied ? (
                              PromotionData && PromotionData.total_amt ? (
                                <a
                                  className="remove_coupon"
                                  onClick={this.handleRemoveCode}
                                >
                                  Remove
                                </a>
                              ) : (
                                ""
                              )
                            ) : (
                              ""
                            )}
                          </div>
                        </div>
                      </div>
                    ) : (
                      ""
                    )}

                    <h5
                      className="order-detail"
                      style={{
                        borderTop: "1px solid #dee2e6",
                        padding: "15px 15px",
                        borderBottom: "1px solid #dee2e6",
                      }}
                    >
                      Billing Details
                    </h5>

                    {/* Pricing Module */}
                    <div className="col-12">
                      {/* SubTotal Module */}
                      <div className="pt-3">
                        <div className="row cart_pricing">
                          <div className="col-6 text-left">
                            <p className="m-0">{locale.Subtotal}</p>
                          </div>
                          <div className="col-6 text-right">
                            <p className="m-0">
                              {currency}{" "}
                              {convertToFloat(
                                myCart.accounting &&
                                myCart.accounting.finalUnitPrice,
                                2
                              )}
                            </p>
                          </div>
                        </div>

                        {/* Shipping Fees Module */}

                        {/* <div className="row cart_pricing">
                          <div className="col-6 text-left">
                            <p className="m-0">{locale.ShippingFees}</p>
                          </div>
                          <div className="col-6 text-right">
                            <p className="m-0">
                              {currency}{" "}
                              {convertToFloat(
                                this.props.deliveryFees
                                  ? this.props.deliveryFees
                                  : 0,
                                2
                              )}
                            </p>
                          </div>
                        </div> */}

                        {/* Tax Module */}
                        {isTaxAvailable ? (
                          myCart &&
                            myCart.accounting &&
                            myCart.accounting.tax &&
                            myCart.accounting.tax.length > 0 ? (
                            <div className="row cart_pricing">
                              <div className="col-6 text-left">
                                <p className="m-0">Taxes :</p>
                              </div>
                              <div className="col-6 text-right"></div>
                            </div>
                          ) : (
                            ""
                          )
                        ) : (
                          ""
                        )}

                        {/* Tax Module */}
                        {isTaxAvailable
                          ? myCart &&
                          myCart.accounting &&
                          myCart.accounting.tax &&
                          myCart.accounting.tax.length > 0 &&
                          myCart.accounting.tax.map((data, index) => (
                            <Wrapper>
                              <div key={index} className="row cart_pricing">
                                <div className="col-6 text-left">
                                  <p className="m-0 tax_value">
                                    {data.taxName}
                                  </p>
                                </div>
                                <div className="col-6 text-right">
                                  <p className="m-0">
                                    {currency}{" "}
                                    {convertToFloat(data.totalValue, 2)}
                                  </p>
                                </div>
                              </div>
                            </Wrapper>
                          ))
                          : ""}
                      </div>

                      {/* Reward Bonus Module */}
                      {this.props.pointChecked ? (
                        <div className="col-12 p-0 mb-2 saving_total">
                          <div className="pt-2 row">
                            <div className="col-6 text-left">
                              <p className="m-0 youSavedCaption youSavedAmount">
                                Reward Applied
                              </p>
                            </div>
                            <div className="col-6 text-right">
                              <p className="m-0 youSavedAmount">
                                {currency} {this.props.bonusPoint}
                              </p>
                            </div>
                          </div>
                        </div>
                      ) : (
                        ""
                      )}

                      {/* Order Total Module */}
                      <div className="p-0 col-12 cart_Total">
                        <div className="pt-2 row m-0">
                          <div className="col-6 p-0 text-left">
                            <p className="m-0">{locale.orderTotal}</p>
                          </div>
                          <div className="col-6 p-0 text-right">
                            <p className="m-0 mainTotalAmount">
                              {currency}
                              {" "}
                              {convertToFloat(
                                myCart.accounting
                                  ? this.getPrice(PromotionData || "", myCart)
                                  : "",
                                2
                              )}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Coupon Code Module */}
                      {this.state.promoapllied ? (
                        PromotionData && PromotionData.error ? (
                          ""
                        ) : PromotionData && PromotionData.reduced_amt > 0.0 ? (
                          <div className="col-12 p-0 mb-2 saving_total">
                            <div className="pb-2 row">
                              <div className="col-6 text-left">
                                <p className="m-0 youSavedCaption youSavedAmount">
                                  Coupon Applied
                                </p>
                              </div>
                              <div className="col-6 text-right">
                                <p className="m-0 youSavedAmount">
                                  {currency}{" "}
                                  {convertToFloat(
                                    PromotionData && PromotionData.reduced_amt,
                                    2
                                  )}
                                </p>
                              </div>
                            </div>
                          </div>
                        ) : (
                          ""
                        )
                      ) : (
                        ""
                      )}

                      {/* Saving Module */}
                      {convertToFloat(
                        myCart.accounting
                          ? myCart.accounting.offerDiscount
                          : "",
                        2
                      ) > 0.0 ? (
                        <div className="col-12 p-0 mb-2 saving_total">
                          <div className="pb-2 row">
                            <div className="col-6 text-left">
                              <p className="m-0 youSavedCaption youSavedAmount">
                                {locale.YouSaved}
                              </p>
                            </div>
                            <div className="col-6 text-right">
                              <p className="m-0 youSavedAmount">
                                {currency}{" "}
                                {convertToFloat(
                                  myCart.accounting &&
                                  myCart.accounting.offerDiscount,
                                  2
                                )}
                              </p>
                            </div>
                          </div>
                        </div>
                      ) : (
                        ""
                      )}
                    </div>
                  </div>
                  {this.props.selectedPay ?
                    <div className="col-12  checkout-box-total mt-2">
                      <p className="header_module pb-2">Confirm & Place Order</p>
                      <Button
                        onClick={() => this.props.handleOrder()}
                        className="addCardBtnpay"
                      >
                        {locale.confirm}
                      </Button>
                    </div>
                    : ""}
                </div>


              </Wrapper>
            );
          }}
        </Context.Consumer>

        {/* Add Promo Code Drawer */}
        <MainDrawer open={this.state.Promo} onClose={this.handleClosePromo}>
          <PromoCode
            handleClosePromo={this.handleClosePromo}
            PromotionCoupon={PromotionCoupon}
            handleCouponData={this.props.handleCouponData}
            handleUserPromoCode={this.handleUserPromoCode}
          />
        </MainDrawer>
        <style jsx>{`
          .checkout-box-total {
            background: #fff;
            box-shadow: 0px 1px 6px rgba(0, 0, 0, 0.1);
            padding: 15px 15px;
          }

          .bill_detail {
            position: sticky;
            top: 94px;
          }

          .fchooseBtn {
            border: 1px solid #00184e;
            padding: 5px;
            color: #00184e;
            font-weight: 550;
            dispay: flex;
            justify-content: center;
            align-items: center;
            background: #fff;
            height: 50px !important;
            cursor: pointer;
            width: 215px;
          }
          .header_module{
            margin: 0;
            font-size: 14px;
            //font-weight: 600;
          }
          .schooseBtn {
            border: 2px solid #00184e;
            text-transform: uppercase;
            padding: 5px;
            color: #fff;
            background: #00184e;
            font-weight: 550;
            dispay: flex;
            justify-content: center;
            align-items: center;
            height: 50px !important;
            cursor: pointer;
            width: 215px;
          }

          .apply_promo {
            text-align: center;
            padding: 8px !important;
            margin-top: 20px;
            cursor: pointer;
          }
          :global(.addCardBtnpay) {
            height: 35px;
            font-size: 12px;
            width: 100%;
            color: ${WHITE_COLOR} !important;
            margin-top: 5px;
            border-width: initial;
            border-style: none;
            border-color: initial;
            border-image: initial;
            padding: 1px 15px;
            border-radius: 3px;
            background: ${THEME_COLOR};
          }
          .driver_tip {
            border: 1px solid ${BLACK_COLOR};
            padding: 5px 20px;
            cursor: pointer;
          }

          .driver_Activetip {
            border: 1px solid ${THEME_COLOR} !important;
            background: ${THEME_COLOR};
            color: ${WHITE_COLOR};
            padding: 5px 20px;
            cursor: pointer;
          }

          .order-detail {
            font-size: 14px;
            //font-weight: 600;
            padding-bottom: 10px;
            padding-left: 15px;
            margin: 5px 0;
            text-transform: uppercase;
          }

          .total_price {
            font-size: 13px;
            padding-top: 5px;
            // font-weight: 500;
          }

          .unit_price {
            font-size: 11px;
            padding: 5px 0;
            text-decoration: line-through;
          }

          .cart_pricing p {
            color: #000000;
            font-size: 13px;
            font-weight: 400;
            margin-bottom: 5px !important;
          }

          :global(.cart_pricing .taxRow) {
            font-size: 10px;
          }

          .apply_coupon {
            position: absolute;
            right: 25px;
            top: 10px;
            font-size: 14px;
            cursor: pointer;
            // font-weight: 500;
          }

          .remove_coupon {
            position: absolute;
            right: 25px;
            top: 30px;
            font-size: 14px;
            cursor: pointer;
            // font-weight: 500;
            color: red !important;
          }

          .cart_Total {
            border-bottom: 1.5px solid rgb(247, 247, 247);
            border-top: 1.5px solid rgb(247, 247, 247);
            padding: 5px 0px 5px 0px;
          }

          .saving_total {
            border-bottom: 1.5px solid rgb(247, 247, 247);
          }

          .youSavedAmount {
            font-size: 12px;
            color: ${GREEN_COLOR};
            // font-weight: 500;
          }

          .cart_Total p {
            font-size: 14px;
            //font-weight: 600;
          }

          .remove_checkout {
            font-size: 11px;
            color: rgb(58, 58, 191);
            cursor: pointer;
            text-transform: uppercase;
            // font-weight: 500;
          }

          :global(.checkout_coupon) {
            width: 100%;
            background: transparent;
            padding: 8px;
            font-size: 15px;
            border: 2px dashed green;
            text-align: left;
            color: green;
            //font-weight: 600;
            padding-left: 10px;
            padding-right: 60px;
            margin-bottom: 5px;
            margin-top: 20px;
          }

          .checkout_bill {
            border-bottom: 1px solid #bababa;
          }

          .checkout_bill > div p {
            font-size: 13px;
          }

          .checkout_amount p {
            font-size: 14px;
            //font-weight: 600;
          }

          .checkout_product p:nth-child(1) {
            font-size: 14px;
            // font-weight: 500;
          }

          .contact-delivery {
            display: block;
            width: 100%;
          }

          .checkout_product p:nth-child(2) {
            font-size: 12px;
            color: #979797;
          }

          .checkout_note {
            border-bottom: 1px solid #bababa;
          }

          .checkout_note > div input {
            width: 100%;
            border: none;
            background: #efefef;
            padding: 8px;
            font-size: 12px;
          }

          .product_details .product_name {
            font-size: 13px;
            // font-weight: 500;
          }

          .product_details .product_nameseller {
            font-size: 11px;
            color: #979797;
          }

          .seller_name {
            font-size: 10px;
            color: rgb(151, 151, 151);
            text-transform: uppercase;
            // font-weight: 500;
          }

          .seller_namepro {
            font-size: 12px;
            color: rgb(58, 58, 191);
            text-transform: capitalize;
          }

          .popupPara {
            padding-bottom: 5px;
            color: #282c3f;
            //font-weight: 600;
            font-size: 20px;
          }

          .validatePopUp {
            -webkit-box-shadow: 0px 3px 17px 0px rgba(0, 0, 0, 0.75);
            -moz-box-shadow: 0px 3px 17px 0px rgba(0, 0, 0, 0.75);
            box-shadow: 0px 3px 17px 0px rgba(0, 0, 0, 0.75);
            z-index: 999 !important;
          }

          .bill-detail-container {
            box-shadow: rgba(0, 0, 0, 0.1) 0px 1px 6px;
            background: ${WHITE_COLOR};
            padding: 15px 0px;
          }
        `}</style>
      </Wrapper>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    selectedLang: state.selectedLang,
    locale: state.locale,
    Promotion: state.Promotion,
    myCart: state.myCart,
    PromotionData: state.PromotionData,
    deliveryFees: state.deliveryFees,
    driverFees: state.driverFees,
    pointChecked: state.pointChecked,
    bonusPoint: state.bonusPoint,
  };
};

export default connect(mapStateToProps)(withStyles(styles)(BillDetails));
