import React from "react";
import _JSXStyle from "styled-jsx/style";
import Router from "next/router";
import Rating from "react-rating";

// Content Components
import Context from "../../context/context";
import Wrapper from "../../hoc/wrapper";

// Material-UI Components
import { withStyles } from "@material-ui/core/styles";

// Imported Components
import MainDrawer from "../../components/Drawer/Drawer";
import Image from "../../components/image/image";
import FiberManualRecordIcon from "@material-ui/icons/FiberManualRecord";
import ArrowRightIcon from "@material-ui/icons/KeyboardArrowRight";
import { BLACK_CROSS, FILTER_ORDER, FONT_FAMILY, FONT_FAMILY_LIGHT } from "../../lib/config";
import EcomNewHeader from "../../containers/header/Ecom-header";
import { getUserProfile as getUserProfileData } from "../../redux/actions/profile/profile";
import { CANCEL_ORDER_URL, ORDER_URL, MOBILE_ORDER_URL, CART_URL } from "../../fixtures/path/path";
import { NEW, ACCEPTED, CANCELLED, PACKED, READY_FOR_PICKUP, IN_DISPATCH, COMPLETED, RETURN_CANCELLED, ORDER_STATUS_OF_MAIN_ORDER, ORDER_STATUS_OF_MAIN_ORDER_COLOR, RETURN_COMPLETED, Payment } from "../../fixtures/orders/order-status-codes";
import { MASTER_ORDER, PRODUCT_ORDER } from "../../fixtures/orders/order-types";
import CustomLink from "../../components/link/link";
import moment from "moment";
import { postuserreview, getReviewsDataForOrder } from "../../services/post-review";
import Button from "../../components/button/button";
import { getUserType } from "../../lib/user-actions/getUserType";
import { storeMessagesForPicker, storeMessages } from "../../redux/actions/mqtt/mqtt";



const RafflesDrawer = dynamic(() => import("./raffles-order"),{ ssr: false });
const GetOrderMobileReview = dynamic(() => import("./getorder-review"));
const ReviewMobileService = dynamic(() => import("./service-review"));
const GetOrderMobileFilter = dynamic(() => import("./getorder-filter"),{ ssr: false });

// Images
import {
  PRODUCT_CART,
  StoreImg,
  DEFAULT_CURRENCY,
  GREEN_COLOR,
  GREY_VARIANT_3,
  GREY_VARIANT_2,
  GREY_VARIANT_5,
  DULL_YELLOW,
  SEARCH,
  CROSS,
  APP_NAME,
  THEME_COLOR,
  WHITE_COLOR,
  FILTER_WISHLIST,
  DUMMY_IMAGE,
  RIGHTARROW,
  Ecom_Menu,
  Chevron_Left,
  DEFAULT_STORE_ICON,
  DISTRIBUTOR_TYPE,
  FatLeftArrow,
  FatSearch,
  RightArrowMeat,
  FatClose,
  MeamoMarker,
  MeamoStore,
  MeamoReceipt,
  M_Cancelled,
  M_Accepted,
  BLACK_COLOR,
  CARD,
  Cash,
  STORE_TYPE,
} from "../../lib/config";
import { convertToFloat } from "../../lib/math/convertToFloat";
import { formatOrderDate, formatOrderDateWithYear } from "../../lib/date-operation/date-operation";
import { getStoreLevelPriceCurrency, getProductImage, getAttributes, getDistributorData } from "../../lib/order/store-orders";
import GetorderProduct from "../../containers/get-order-mobile/getorder-product";
import GetorderReturnProduct from "../../containers/get-order-mobile/getorder-return-product";

import CancleOrder from "../../containers/get-order-mobile/cancle-order";
import EmptyOrdersMobile from "../../containers/empty-screens/empty-orders-mobile";
import LiveTracking from "./live-tracking";
// Redux Components
import { connect } from "react-redux";

// API
import {
  cancelOrder,
  getCanellationReason,
  getChatForOrderedProduct,
  getCurrentOrderStatus,
  getOrder,
  getOrderDetails,
  getOrderTrackingDataProductOrder,
  getPackageOrderDetails,
  getReasonsToCancelOrder,
  reorderApi,
} from "../../services/order";
import OrderTrackingButton from "./order-data/order-split";
import { funcToStoreDataInDrawer, storeOrdersFunc } from "../../redux/actions/orders/orders";
import { subscribeToDriverTopic, subscribeToPickerTopic } from "../../lib/mqtt/utlis";
import ReportDrawer from "./report-drawer";
import CircularUnderLoad from "../../components/loader/circular-loader";
import { getMegaMenu } from "../../services/menu";
import { getUserProfile } from "../../services/profile";
import BuyAgain from "../user-profile/orders/buy-again";
import { getRecentlyBought } from "../../services/categories";
import { getCartAction } from "../../redux/actions/cart/cart";
import { manageUserCart } from "../../lib/cart/cart-operation";
import { SET_MEGA_MENU_DATA } from "../../redux/actions/actionTypes";
import dynamic from "next/dynamic";

const styles = (theme) => ({});

const getProductStatus = (product) => {
  return product.status ? product.status.status : 99;
};

class GetOrderMobile extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      value: 0,
      // expanded: "panel1",
      expanded: false,
      expaionpanel: false,
      open: false,
      OrderDetail: false,
      shown: true,
      skip: 0,
      limit: 10,
      totalOrders: [],
      filterorder: false,
      Product: false,
      liveTracking: false,
      storeIndexOfSelectedOrder: "",
      selectedOrder: {},
      reportReasons: [],
      drawerData: {}, // this will store the data on the drawer,
      selectedReason: "",
      routeName: "",
      rateService: false,
      loading: true,
    };
  }
  handleBuyAgain = () => {
    getRecentlyBought()
      .then((data) => {
        this.setState({ BuyAgain: data?.data?.data?.list[0] });
      })
      .catch((err) => {
        this.setState({ BuyAgain: {} });
      });
  };
  addToCart = (event, operationType, product, myCart, newQty, callback) => {
    event.preventDefault();
    event.stopPropagation();

    let finalQty = product.mouData && product.mouData.mouQty ? product.mouData.mouQty : 1;

    if (this.props.itemAddedCart?.value > 0) {
      manageUserCart(event, 3, product, myCart, this.props.itemAddedCart?.value + 1, callback);
    } else {
      manageUserCart(event, operationType, product, myCart, finalQty, callback);
    }

    if (this.props.handleSelectVarient) {
      this.props.handleSelectVarient({});
    }
  };
  componentDidMount() {
    this.setState({ expaionpanel: true, routeName: window.location.pathname });
    document.addEventListener("scroll", this.trackScrolling);
    this.handleBuyAgain();
    this.handleOrder(); // Get Order API Call
    this.getMenu(); // Get Menu API Call
    this.handleProfile(); // Get User Profile API Call
    this.handleReason(); // Get Reason API Call
    // this.props.dispatch(getCartAction()); // get the user cart
    let hash = window.location.hash;
    hash = hash && hash.slice(1, hash.length);
    if (hash) {
      let payload = {
        orderId: hash,
      };
      this.handleOrderDetail(payload);
    }

    this.props.getUsersProfileData();
    this.props.getCartAction();
  }

  // remove resources in this life cycle
  componentWillUnmount = () => {
    document.removeEventListener("scroll", this.trackScrolling);
  };

  // Cancel order Module
  toggleReportReasons = () => this.setState({ productcancle: !this.state.productcancle });

  // Detect Bottom Touch
  isBottom(el) {
    return el?.getBoundingClientRect()?.bottom <= window.innerHeight;
  }

  // Get User Profile API Call
  handleProfile = () => {
    if (this.props.userProfileData && Object.keys(this.props.userProfileData && this.props.userProfileData)) {
      this.setState({ userProfileData: this.props.userProfileData });
    } else {
      getUserProfile()
        .then((res) => {
          this.setState({ userProfileData: res && res.data && res.data.data });
        })
        .catch((err) => {
          this.setState({
            userProfileData: {},
          });
        });
    }
  };

  // Get Menu API Call
  getMenu = () => {
    if (this.props.megaMenu && this.props.megaMenu.length > 0) {
      this.setState({
        menu: this.props.megaMenu,
      });
    } else {
      getMegaMenu()
        .then((data) => {
          const responce = data && data.data && data.data.data;
          this.props.dispatch({ type: SET_MEGA_MENU_DATA, data: responce });
          this.setState({ menu: responce });
        })
        .catch((err) => {
          this.setState({ menu: [] });
        });
    }
  };

  // Get Reason API Call
  handleReason = () => {
    getReasonsToCancelOrder()
      .then((res) => {
        this.setState({ reportReasons: res.data.data.reasonData });
      })
      .catch((err) => {
        this.setState({
          reportReasons: [],
        });
      });
  };

  // Scroll API Call
  trackScrolling = () => {
    const { totalOrdersRedux } = this.props;
    const { totalOrders, orderCount, isApiCalling, stopApi, selectedOrder } = this.state;

    const wrappedElement = document.getElementById("Mainorderid");
    if (this.isBottom(wrappedElement)) {
      if (!isApiCalling && totalOrdersRedux.length < orderCount && !stopApi) {
        this.setState({ isApiCalling: true, skip: this.state.skip + 10 }, () => {
          this.handleOrder();
        });
      }
    }
  };

  // Function for the Order API Call
  handleOrder = () => {
    const { totalOrdersRedux, saveAllOrders } = this.props;
    let payload = {
      skip: this.state.skip,
      limit: this.state.limit,
      status: 0,
      storeType: 8,
    };

    getOrder(payload)
      .then((data) => {
        if (data.status === 200) {
          let newOrders = data.data.data;
          const { totalOrders, isApiCalling } = this.state;

          this.setState({
            totalOrders: [...totalOrders, ...newOrders],
            orderCount: data.data.count || 20,
            isApiCalling: false,
            loading: false,
            noOrders: !totalOrdersRedux || (totalOrdersRedux && totalOrdersRedux.length < 1) ? true : false,
          });
          saveAllOrders([...totalOrders, ...newOrders]);
        }
      })
      .catch((err) => {
        this.setState({ noOrders: true, isApiCalling: false, loading: false });
      });
  };

  // Apply Filter API Call
  handleFilterOrder = (startdate, enddate, event, Ordertype) => {
    const { totalOrdersRedux, saveAllOrders } = this.props;

    let UserSearch = event && event.target.value;
    if (UserSearch && UserSearch.length > 0) {
      this.setState({ showClose: true });
    } else {
      this.setState({ showClose: false });
    }

    let payload = {
      skip: 0,
      limit: 10,
      startorderTime: startdate,
      endorderTime: enddate,
      search: UserSearch,
      status: Ordertype || 0,
      storeType: 8,
    };

    getOrder(payload)
      .then((data) => {
        if (data.data) {
          let newOrders = data.data.data;
          const { totalOrders, isApiCalling } = this.state;
          saveAllOrders(newOrders);
          this.setState({
            totalOrders: newOrders,
            orderCount: data.data.count || 20,
            isApiCalling: false,
            noOrders: !totalOrdersRedux || (totalOrdersRedux && totalOrdersRedux.length < 1) ? true : false,
          });
        }
      })
      .catch((err) => {
        this.setState({ noOrders: true, isApiCalling: false });
      });
  };

  /** toggle drawer */
  toggleLiveTracking = (order, orderDataIndex) => {
    this.setState({ liveTracking: !this.state.liveTracking, drawerData: order }, () => {
      if (this.state.liveTracking) {
        getCurrentOrderStatus(order.storeOrders[orderDataIndex].storeOrderId).then((res1) => {
          if (res1.data.data.status.status === 5) {
            getPackageOrderDetails(res1.data.data.packingDetails[0].packageId, order.storeOrderId).then((res2) => {
              if (
                (res2.data.data && res2.data.data.driverDetails && res2.data.data.driverDetails.mqttTopic !== "") ||
                (res2.data.data && res2.data.data.driverDetails && res2.data.data.driverDetails.mqttTopic !== undefined) ||
                (res2.data.data && res2.data.data.driverDetails && res2.data.data.driverDetails.mqttTopic !== null)
              ) {
                subscribeToDriverTopic(res2.data.data.driverDetails.mqttTopic);
                subscribeToDriverTopic(res2.data.data.driverDetails.mqttLocationTopic);
                subscribeToDriverTopic(res2.data.data.driverDetails.driverId);
              }
              this.props.storeOrderDataOnDrawer({
                ...res1.data.data,
                driverDetails: res2.data.data.driverDetails,
              });
            });
          } else if (res1.data.data.status.status === 6) {
            if (
              (res1.data.data && res1.data.data.pickerDetails && res1.data.data.pickerDetails.mqttTopic !== "") ||
              (res1.data.data && res1.data.data.pickerDetails && res1.data.data.pickerDetails.mqttTopic !== undefined) ||
              (res1.data.data && res1.data.data.pickerDetails && res1.data.data.pickerDetails.mqttTopic !== null)
            ) {
              subscribeToPickerTopic(res1.data.data.pickerDetails && res1.data.data.pickerDetails.mqttTopic);
              subscribeToDriverTopic(res1.data.data.driverDetails.mqttTopic);
              subscribeToDriverTopic(res1.data.data.driverDetails.mqttLocationTopic);
              subscribeToDriverTopic(res1.data.data.driverDetails.driverId);
            } else if (
              (res1.data.data && res1.data.data.driverDetails && res1.data.data.driverDetails.mqttTopic !== "") ||
              (res1.data.data && res1.data.data.driverDetails && res1.data.data.driverDetails.mqttTopic !== undefined) ||
              (res1.data.data && res1.data.data.driverDetails && res1.data.data.driverDetails.mqttTopic !== null)
            ) {
              subscribeToDriverTopic(res1.data.data.driverDetails.mqttTopic);
              subscribeToDriverTopic(res1.data.data.driverDetails.mqttLocationTopic);
              subscribeToDriverTopic(res1.data.data.driverDetails.driverId);
            }
            this.props.storeOrderDataOnDrawer(res1.data.data);
          } else {
            this._getChats(order.storeOrderId, 1, 0);
            this._getChats(order.storeOrderId, 2, 0);
            this.props.storeOrderDataOnDrawer(res1.data.data);
          }
        });
      }
    });
  };

  _getChats = (storeId, type, pageNo) => {
    if (type === 2) {
      getChatForOrderedProduct(storeId, type, pageNo)
        .then((res) => {
          try {
            this.props._storeMessagesForPicker(res.data.data, 1);
          } catch (e) {}
        })
        .catch((err) => {});
    } else {
      getChatForOrderedProduct(storeId, type, pageNo)
        .then((res) => {
          try {
            this.props._storeMessagesForDriver(res.data.data);
          } catch (e) {}
        })
        .catch((err) => {});
    }
  };

  simpleCloseToggle = () => {
    this.setState({ liveTracking: !this.state.liveTracking });
  };

  /** accordion index */
  handleChangeIndex = (index) => {
    this.setState({ value: index });
  };

  /** accordion opening */
  handleChange = (panel) => (event, isExpanded) => {
    this.setState({ expanded: isExpanded ? panel : false, isExpanded });
  };

  handleCloseSearch = () => {
    let UserCloseSearch = (document.getElementById("UserInput").value = "");
    this.handleFilterOrderClear();
    this.setState({ showClose: false });
  };

  // Apply Filter Clear API Call
  handleFilterOrderClear = () => {
    const { totalOrdersRedux, saveAllOrders } = this.props;
    let payload = {
      skip: 0,
      limit: 10,
    };

    getOrder(payload)
      .then((data) => {
        if (data.data) {
          let newOrders = data.data.data;
          saveAllOrders(newOrders);
          const { totalOrders, isApiCalling } = this.state;
          this.setState(
            {
              totalOrders: newOrders,
              orderCount: data.data.count || 20,
              isApiCalling: false,
              noOrders: !totalOrdersRedux || (totalOrdersRedux && totalOrdersRedux.length < 1) ? true : false,
            },
            () => {}
          );
        }
      })
      .catch((err) => {
        this.setState({ noOrders: true, isApiCalling: false });
      });
  };

  handleClick = () => {
    this.setState((state) => ({ open: !state.open }));
  };

  // Hide and Show Content
  handleOrderDetail = (selectedOrder, orderIndex) => {
    if (orderIndex === null) {
      this.setState({ storeIndexOfSelectedOrder: orderIndex });
      getOrderDetails(selectedOrder.orderId)
        .then((data) => {
          this.setState({
            selectedOrder: data.data.data,
            shown: false,
            orderDetails: data.data.data,
          });
        })
        .catch((err) => {
          this.setState({ failedFetching: true, noOrderDetails: true });
        });
    } else {
      this.setState({ storeIndexOfSelectedOrder: orderIndex });
      getOrderDetails(selectedOrder.orderId)
        .then((data) => {
          this.setState({
            selectedOrder: data.data.data,
            shown: false,
            orderDetails: data.data.data,
          });
        })
        .catch((err) => {
          this.setState({ failedFetching: true, noOrderDetails: true });
        });
    }
  };

  getAttributes = (product) => {
    return (
      <div className="">
        {product.attributes &&
          product.attributes.map((attrData, attrIndex) =>
            attrData.value && (attrData.value.length > 0 || attrData.value > 0) ? (
              <Wrapper>
                <span className="cartProductAttrs dd">
                  <span>{attrData.attrname}</span>: <span title={attrData.value}>{attrData.value}</span>{" "}
                </span>{" "}
              </Wrapper>
            ) : (
              ""
            )
          )}
      </div>
    );
  };

  // Cancel Order Module
  handleCancelOrder = () => {
    let obj = {};
    if (this.state.storeIndexOfSelectedOrder === null) {
      obj["type"] = "masterOrder";
      obj["orderId"] = this.state.selectedOrder.orderId;
      obj["reason"] = this.state.selectedReason.reason;
      obj["comment"] = "";
      obj["prescriptionRequired"] = this.state.selectedReason.isPrecriptionRequired;
    } else {
      obj["type"] = "storeOrder";
      obj["orderId"] = this.state.selectedOrder.storeOrders[this.state.storeIndexOfSelectedOrder].storeOrderId;
      obj["reason"] = this.state.selectedReason.reason;
      obj["comment"] = "";
      obj["prescriptionRequired"] = this.state.selectedReason.isPrecriptionRequired;
    }
    cancelOrder(obj)
      .then((res) => {
        // this.toggleReportReasons();
        setTimeout(() => {
          //   this.handleBack();
        }, 300);
        window.location.reload();
        // setTimeout(() => {
        //   this.handleBack();
        // }, 300);
      })
      .catch((err) => {});
  };

  // Show Product Images
  getProductImage = (product) => {
    return product.images ? product.images.small || product.images.thumbnail || product.images.image : PRODUCT_CART;
  };

  getStoreLevelFinalPrice = (storeLevelAccounting) => {
    const { finalPrice } = storeLevelAccounting;
    return finalPrice;
  };

  //  Open Product Cancle Drawer
  OpenProductDrawer = (data, name) => {
    this.setState({ [name]: true, singleproduct: data });
  };

  // ReOrder API Call
  handleReorder = (orderId, type, event) => {
    event.preventDefault();
    event.stopPropagation();

    let payload = {
      orderId: String(orderId),
      type: type,
    };

    reorderApi(payload)
      .then((data) => {
        window.location.href = "/" + CART_URL;
      })
      .catch((err) => {});
  };

  // to go back Cart page from order page
  handleOrderPage = () => {
    window.location.href = "/" + CART_URL;
  };

  getStoreLevelPriceCurrency = (storeLevelAccounting) => {
    const { currencySymbol } = storeLevelAccounting;
    return currencySymbol || DEFAULT_CURRENCY;
  };

  getOrderStatus = (order) => {
    return order.status ? order.status.status : 99;
  };

  handleBack = () => {
    this.setState({ shown: true });
  };

  handleSelectedDate = (data, Orderdata, starttimestamp, endtimestamp) => {
    this.setState({
      selecteddate: data,
      OrderType: Orderdata,
      startDate: starttimestamp,
      endDate: endtimestamp,
    });
  };

  // Common Open Drawer
  OpenDrawer = (data, name, orderData) => {
    this.setState({
      [name]: true,
      seletedproduct: data,
      selectedStoreId: orderData.storeOrderId,
      selectedStoreName: orderData.storeName,
    });
  };

  // Common Close Drawer
  closeDrawer = (name) => {
    this.setState({ [name]: false });
  };

  // Open Review Drawer
  closeReviewModal = () => {
    this.setState({ userReview: false });
  };

  // Close Review Drawer
  openReviewModal = (data) => {
    this.setState({ userReview: true, ratingProduct: data });
  };

  // go to HomePage
  handleScreen = () => {
    window.location.href = "/";
  };

  // Function for Rating
  handlRating = (rate, data) => {
    let PostRatingayload = {
      type: "1",
      productId: data && data.centralProductId,
      attributeId: "",
      reviewTitle: "",
      reviewDescription: "",
      rating: rate,
      images: [],
      city: "",
      country: "",
    };

    postuserreview(PostRatingayload).then((data) => {});
  };

  renderTotalBeforeTax = () => {
    let { selectedOrder } = this.state;
    if (this.state.storeIndexOfSelectedOrder == null) {
      return `${selectedOrder && selectedOrder.accounting && selectedOrder.accounting.currencySymbol} ${convertToFloat(selectedOrder && selectedOrder.accounting && selectedOrder.accounting.taxableAmount, 2)}`;
    } else {
      let accounting = selectedOrder && selectedOrder.storeOrders && selectedOrder.storeOrders[this.state.storeIndexOfSelectedOrder] && selectedOrder.storeOrders[this.state.storeIndexOfSelectedOrder].accounting;
      return `${accounting.currencySymbol} ${accounting.taxableAmount}`;
    }
  };

  renderPromoDiscount = () => {
    let { selectedOrder } = this.state;
    if (this.state.storeIndexOfSelectedOrder == null) {
      return `${selectedOrder && selectedOrder.accounting && selectedOrder.accounting.currencySymbol} ${convertToFloat(selectedOrder && selectedOrder.accounting && selectedOrder.accounting.promoDiscount, 2)}`;
    } else {
      let accounting = selectedOrder && selectedOrder.storeOrders && selectedOrder.storeOrders[this.state.storeIndexOfSelectedOrder] && selectedOrder.storeOrders[this.state.storeIndexOfSelectedOrder].accounting;
      return `${accounting.currencySymbol} ${convertToFloat(accounting.promoDiscount, 2)}`;
    }
  };

  // Render the Pricing Module via Cliking on Store Details Order
  renderTotalAfterTax = () => {
    let { selectedOrder } = this.state;
    const { locale } = this.props;

    if (this.state.storeIndexOfSelectedOrder == null) {
      return (
        <section className="pt-1">
          {/* {selectedOrder.accounting &&
            selectedOrder.accounting.tax &&
            selectedOrder.accounting.tax.length > 0 ? (
            <div className="row py-1">
              <div className="col-6 text-left">
                <p className="m-0 selected-order-billing">Taxes :</p>
              </div>
              <div className="col-6 text-right">
                {selectedOrder.accounting.currencySymbol} 0.00
              </div>
            </div>
          ) : (
            ""
          )} */}

          {selectedOrder.accounting && selectedOrder.accounting.tax && selectedOrder.accounting.tax.length > 0
            ? selectedOrder.accounting.tax.map((producttax) => (
                <Wrapper>
                  <div className="row py-1">
                    <div className="col-6 text-left">
                      <p className="m-0 selected-order-billing">{producttax && producttax.taxName} </p>
                    </div>
                    <div className="col-6 text-right">
                      <p className="m-0 selected-order-billing">
                        {selectedOrder.accounting.currencySymbol} {convertToFloat(producttax && producttax.totalValue, 2)}
                      </p>
                    </div>
                  </div>
                </Wrapper>
              ))
            : ""}

          {/* <div className="p-0 col-12">
            <div className="py-1 row">
              <div className="col-6 text-left">
                <p className="m-0 selected-order-billing">
                  {locale.orderTotal}
                </p>
              </div>
              <div className="col-6 text-right">
                <p className="m-0 selected-order-billing">
                  {selectedOrder.accounting.currencySymbol}{" "}
                  {convertToFloat(
                    selectedOrder.accounting &&
                    selectedOrder.accounting.finalTotal,
                    2
                  )}
                </p>
              </div>
            </div>
          </div> */}

          {selectedOrder.accounting && selectedOrder.accounting.offerDiscount && selectedOrder.accounting.offerDiscount > 0 ? (
            <div className="row py-1 cart_pricing total_saving">
              <div className="col-6 text-left">
                <p className="m-0 youSavedCaption youSavedAmount">{locale.YouSaved}</p>
              </div>
              <div className="col-6 text-right">
                <p className="m-0 youSavedAmount">
                  {selectedOrder.accounting.currencySymbol} {convertToFloat(selectedOrder.accounting.offerDiscount, 2)}
                </p>
              </div>
            </div>
          ) : (
            <div className="row py-1 cart_pricing total_saving">
              <div className="col-6 text-left">
                <p className="m-0 youSavedCaption youSavedAmount">{locale.YouSaved}</p>
              </div>
              <div className="col-6 text-right">
                <p className="m-0 youSavedAmount">
                  {selectedOrder.accounting.currencySymbol} {convertToFloat(selectedOrder.accounting.offerDiscount, 2)}
                </p>
              </div>
            </div>
          )}

          {selectedOrder.accounting && selectedOrder.accounting.promoDiscount && selectedOrder.accounting.promoDiscount > 0 ? (
            <div className="row py-1 cart_pricing total_saving">
              <div className="col-6 text-left">
                <p className="m-0 youSavedCaption youSavedAmount">{locale?.PromoDiscount}</p>
              </div>
              <div className="col-6 text-right">
                <p className="m-0 youSavedAmount">
                  {selectedOrder.accounting.currencySymbol} {convertToFloat(selectedOrder.accounting.promoDiscount, 2)}
                </p>
              </div>
            </div>
          ) : (
            ""
          )}
        </section>
      );
    } else {
      let accounting = selectedOrder && selectedOrder.storeOrders && selectedOrder.storeOrders[this.state.storeIndexOfSelectedOrder] && selectedOrder.storeOrders[this.state.storeIndexOfSelectedOrder].accounting;
      return (
        <section className="pt-1">
          {accounting && accounting.tax && accounting.tax.length > 0 ? (
            <div className="row cart_pricing py-1">
              <div className="col-6 text-left">
                <p className="m-0 main_subtotal">Taxes :</p>
              </div>
              <div className="col-6 text-right"></div>
            </div>
          ) : (
            ""
          )}
          {accounting && accounting.tax && accounting.tax.length > 0
            ? accounting.tax.map((producttax) => (
                <Wrapper>
                  <div className="row cart_pricing py-1">
                    <div className="col-6 text-left">
                      <p className="m-0 order-taxes">{producttax && producttax.taxName} </p>
                    </div>
                    <div className="col-6 text-right">
                      <p className="m-0">
                        {accounting.currencySymbol} {convertToFloat(producttax && producttax.totalValue, 2)}
                      </p>
                    </div>
                  </div>
                </Wrapper>
              ))
            : ""}
          <div className="p-0 col-12 cart_Total">
            <div className="py-1 row" style={{ fontWeight: "500", fontSize: "15px" }}>
              <div className="col-6 text-left">
                <p className="m-0">{locale.orderTotal}</p>
              </div>
              <div className="col-6 text-right">
                <p className="m-0">
                  {accounting.currencySymbol} {convertToFloat(accounting && accounting.finalTotal, 2)}
                </p>
              </div>
            </div>
          </div>
          {accounting && accounting.offerDiscount && accounting.offerDiscount > 0 ? (
            <div className="row cart_pricing total_saving py-1">
              <div className="col-6 text-left">
                <p className="m-0 youSavedCaption youSavedAmount">{locale.YouSaved}</p>
              </div>
              <div className="col-6 text-right">
                <p className="m-0 youSavedAmount">
                  {accounting.currencySymbol} {convertToFloat(accounting.offerDiscount, 2)}
                </p>
              </div>
            </div>
          ) : (
            ""
          )}
        </section>
      );
    }
  };

  // Render Date Module
  renderDate = (input) => {
    if (parseInt(moment(input).format("D")) === parseInt(new Date().getDate())) {
      return "Today";
    } else if (parseInt(moment(input).format("D")) === parseInt(new Date().getDate() + 1)) {
      return "Tomorrow";
    } else {
      return moment(input).format("D");
    }
  };

  // Open Rate Service model
  handleServiceRating = (data) => {
    this.setState(
      {
        OrderId: data.storeOrderId,
        driverId: data.driverDetails && data.driverDetails.driverId ? data.driverDetails.driverId : "",
        storeTypeMsg: data.storeTypeMsg,
      },
      () => {
        getReviewsDataForOrder(this.state.driverId, this.state.OrderId, this.state.storeTypeMsg)
          .then((data) => {
            let { driverData, sellerData } = data.data.data;
            this.setState({
              sellerData: sellerData,
              driverData: driverData ? driverData.attribute : [],
              Sellervalue: sellerData && sellerData.sellerReview,
              Drivervalue: driverData && driverData.driverReview,
              driverinfo: driverData,
              rateService: true,
            });
          })
          .catch((err) => {
            this.setState({
              sellerData: [],
              driverData: [],
              rateService: false,
            });
          });
      }
    );
  };

  // Close deliver model
  handlDeliveryRatingClose = () => {
    this.setState({
      rateService: false,
    });
  };

  // go to homepage
  handleFlow = () => {
    this.setState({
      ecomMenu: !this.state.ecomMenu,
    });
  };

  render() {
    const { locale, totalOrdersRedux } = this.props;
    const { selectedOrder, orderDetails,  singleproduct, showClose, loading } = this.state;
    const currency = DEFAULT_CURRENCY;

    const getStoreLogo = (orderData) => {
      let finalLogo = orderData && orderData.storeLogo && orderData.storeLogo.logoImageMobile ? orderData.storeLogo.logoImageMobile || orderData.storeLogo.logoImageweb || DEFAULT_STORE_ICON : orderData.storeLogo || DEFAULT_STORE_ICON;

      return finalLogo;
    };

    const { deliveryAddress, orderAccounting, billingAddress } = orderDetails || {};

    let STATUS_PACK_1 = [NEW, ACCEPTED, PACKED, READY_FOR_PICKUP, IN_DISPATCH];

    return (
      <Context.Provider value={{ locale: locale }}>
        <Wrapper>
          {this.state.shown ? (
            <div className="card_content">
              <div className="main_order_content">
                <EcomNewHeader
                  isLoaded={true}
                  cartProducts={this.props.cartProducts}
                  newEcom={true}
                  menu={this.state.menu}
                  isMobile={true}
                  userProfileData={this.state.userProfileData}
                  loading={true}
                  fromOrder={true}
                />
              </div>
              <div className="master_order">
                {/* <BuyAgain
                  isMobile={true}
                  BuyAgain={this.state.BuyAgain}
                  addToCart={this.addToCart}
                  myCart={this.props.myCart}
                  cartProducts={this.props.cartProducts}
                /> */}
              </div>

              <div className="main_order_content py-2">
                {/* Search Filter Module */}
                <div className="py-2 col-12 text-right">
                  <div className="row">
                    <div className="col pr-0 input_wishlist position-relative">
                      <img src={SEARCH} className="search_icon" alt=""/>
                      <input className="user_input" type="text" placeholder={locale?.SearchOrder} id="UserInput" onChange={this.handleFilterOrder.bind("", "", "")} />
                      {showClose ? <img src={CROSS} className="close_icon" onClick={this.handleCloseSearch} /> : ""}
                    </div>
                    <div className="col-auto px-md-3 px-2 d-flex justify-content-end" onClick={() => this.OpenDrawer("", "filterorder", "")}>
                      <span className="filter_wishlist">
                        <img src={FILTER_ORDER} width="12px" alt=""/>
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Total Order Main Module */}
              {loading ? (
                <div className="row justify-content-center align-items-center" style={{ height: "100vh" }}>
                  <CircularUnderLoad loaderStyle={{ color: THEME_COLOR }} thickness={3} />
                </div>
              ) : (
                <div className="" id="Mainorderid">
                  {totalOrdersRedux && totalOrdersRedux.length > 0 ? (
                    totalOrdersRedux.map((order, index) => (
                      <Wrapper key={index}>
                        {/* Header Module */}
                        <div
                          className="col-12 id_content"
                          // onClick={this.handleOrderDetail.bind(
                          //   this,
                          //   order,
                          //   null
                          // )}
                        >
                          <div className="py-2 m-0 row align-items-center ">
                            <div className="p-0 col">
                              <p className="m-0 order_id_main_selected" style={{ fontSize: "14px" }}>
                                <span className="OrderNumm">#</span> {order.orderId}
                              </p>
                              <p className="m-0 order_id_main_selected_date d-flex">
                                <div>{formatOrderDate(order.createdTimeStamp * 1000)}</div>
                                {/* <div className="pl-2">
                                  <span><FiberManualRecordIcon style={{ color: '#C9CBDD', fontSize: '12px' }} /></span>
                                  <span className="pl-1">
                                    {order.storeOrders &&
                                      order.storeOrders[0] &&
                                      order.storeOrders[0].products
                                      ? order.storeOrders[0].products.length
                                      : 0}{" "}
                                    {locale.Products}
                                  </span>
                                </div> */}
                              </p>
                            </div>
                            <div className="col-auto pl-0 pr-1">{/* <ArrowRightIcon style={{ fontSize: '18px' }} /> */}</div>
                          </div>
                        </div>

                        {/* order Deatils Module */}
                        {order.storeOrders && order.storeOrders.length > 0
                          ? order.storeOrders.map((orderData, orderDataIndex) => (
                              <Wrapper key={orderDataIndex}>
                                {/* <div className="col-12 shop_content">
                                  <div className="py-2 m-0 row align-items-center">
                                    <div className="col-auto px-0">
                                      <Image
                                        src={getStoreLogo(orderData)}
                                        width="45px"
                                        height="45px"
                                      />
                                    </div>
                                    <div className="pl-3 text-left col">
                                      <p className="m-0 shop_name">
                                        {orderData.storeName}
                                      </p>
                                      <div className="d-flex">
                                        <p className="m-0 orderIdClass">
                                          S.Order ID: {orderData.storeOrderId}
                                        </p>
                                      </div>
                                    </div>
                                    {orderData.status.status == 3 ? " " :
                                      <div className="col-auto pl-2 pr-0">
                                        <div>Store Total</div>
                                        <div className="shopePrice">
                                          {orderData.accounting.currencySymbol}{" "}
                                          {convertToFloat(
                                            orderData.accounting &&
                                            orderData.accounting.finalTotal,
                                            2
                                          )}
                                        </div>
                                      </div>
                                    }
                                  </div>
                                </div> */}

                                {/* Product Detail Module */}
                                {orderData &&
                                  orderData.products &&
                                  orderData.products.slice(0, 2).map((product, productIndex) => (
                                    <Wrapper key={productIndex}>
                                      {order?.status?.status == 12 ? (
                                        <div className="col-12">
                                          <div className="d-flex justify-content-between align-items-center my-2">
                                            <div className="return_module">
                                              <div className="return_order">{locale?.ReturnOrder}</div>
                                              <div className="" style={{ color: "#646464" }}>
                                                RO ID : {product.packageId}
                                              </div>
                                            </div>
                                          </div>
                                          <div className="pb-3 m-0 row align-items-center " onClick={() => this.OpenDrawer(product, "Product", orderData)}>
                                            <div className="p-0 text-center col-2 col-md-1 getProductImage">
                                              <Image
                                                src={getProductImage(product)}
                                                style={{
                                                  width: "auto",
                                                  height: "70px",
                                                  maxWidth: "100%",
                                                  maxHeight: "100%",
                                                  objectFit: "contain",
                                                }}
                                                priority
                                              />
                                            </div>
                                            <div className="pr-0 col-9 col-md-10">
                                              <p className="m-0 mpro_name pb-1 text-truncate">{product.name}</p>

                                              {/* Size && Color Module */}
                                              {product.attributes &&
                                                product.attributes.map((attrData, attrIndex) =>
                                                  attrData.value && (attrData.value.length > 0 || attrData.value > 0) ? (
                                                    <p className="cartProductAttrs rr">
                                                      <span className="font-weight-bold">{attrData.attrname}</span>: <span>{attrData.value}</span>{" "}
                                                    </p>
                                                  ) : (
                                                    ""
                                                  )
                                                )}

                                              <Wrapper>
                                                <p className="m-0 pt-1 productCurrentStatus1">{locale?.ReturnInitiated}</p>
                                              </Wrapper>
                                            </div>

                                            <div className="p-0 text-center col-1">
                                              <ArrowRightIcon style={{ fontSize: "18px" }} />
                                            </div>
                                          </div>
                                        </div>
                                      ) : (
                                        <div className="col-12">
                                          <div className="py-3 m-0 row align-items-center product_content" 
                                              onClick={() => this.OpenDrawer(product,product?.campaignId?.length > 0 ? "raffles" :"Product", orderData)}
                                            >
                                            <div className="p-0 text-center col-2 col-md-1">
                                              <Image
                                                src={getProductImage(product)}
                                                style={{
                                                  width: "auto",
                                                  height: "70px",
                                                  maxWidth: "100%",
                                                  maxHeight: "100%",
                                                  objectFit: "contain",
                                                }}
                                                priority
                                              />
                                            </div>
                                            <div className="pr-0 col-9 col-md-10">
                                              <span className="raffles">{product?.campaignId?.length > 0 ? locale?.RAFFLES :locale?.Product}</span>
                                              <p className="m-0 mpro_name pb-1 text-truncate">{product.name}</p>

                                              {/* Size && Color Module */}
                                              <div className="d-flex">
                                                {product.attributes &&
                                                  product.attributes.map((attrData, attrIndex) =>
                                                    attrData.value && (attrData.value.length > 0 || attrData.value > 0) ? (
                                                      <>
                                                        <span className="cartProductAttrs">
                                                          <span className="cartProductAttDetails">
                                                            <span>{attrData.attrname}</span>: <span title={attrData.value}>{attrData.value}</span>
                                                          </span>
                                                          <span className="dotClass">●</span>
                                                        </span>{" "}
                                                      </>
                                                    ) : (
                                                      ""
                                                    )
                                                  )}
                                              </div>
                                              {order.payment_receipt_link != '' && order.status.status == Payment ? 
                                                (
                                                  <div>
                                                    <p className="m-0 productCurrentStatus">{order.status? order.status.statusText: ""}</p>
                                                    {/* <p className="order_date">{UpdatedTime}</p> */}
                                                    <p>{locale?.ManualMessage}</p>
                                                  </div>                              
                                                )
                                                :
                                                                                    
                                                (
                                                  <div>
                                                    {product?.campaignId?.length > 0 ? (
                                                      <Wrapper> 
                                                        <p className="m-0 pt-1 Purchased">{locale?.Purchased}</p>
                                                      </Wrapper>
                                                    ):(
                                                        <Wrapper>
                                                        {order.status && order.status.status && STATUS_PACK_1.includes(order.status.status) ? (
                                                        <Wrapper>
                                                          <p className="m-0 pt-1 productCurrentStatus">{order.status ? order.status.statusText : ""}</p>
                                                        </Wrapper>
                                                      ) : (
                                                        ""
                                                      )}
                                                      {order.status && order.status.status == 0 ? (
                                                        <Wrapper>
                                                          <p className="m-0 pt-1 productCurrentStatus">{order.status ? order.status.statusText : ""}</p>
                                                        </Wrapper>
                                                      ) : (
                                                        ""
                                                      )}
                                                      {/* Cancel Order  */}
                                                      {(order.status && order.status.status == CANCELLED) || order.status.status == RETURN_CANCELLED ? (
                                                        <Wrapper>
                                                          <p className="m-0 productCurrentStatuscancle">{order.status ? order.status.statusText : ""}</p>
                                                        </Wrapper>
                                                      ) : (
                                                        ""
                                                      )}

                                                      {/* Deliverd Order  */}
                                                      {(order.status && order.status.status == COMPLETED) || order.status.status == RETURN_COMPLETED ? (
                                                        <div>
                                                          <p className="m-0 productCurrentStatussuccess">{order.status ? order.status.statusText : ""}</p>
                                                        </div>
                                                      ) : (
                                                        ""
                                                      )}
                                                        </Wrapper>
                                                      )}
                                                  </div>
                                                )}
                                            </div>

                                            <div className="p-0 text-center col-1">
                                              <ArrowRightIcon style={{ fontSize: "18px" }} />
                                            </div>
                                          </div>
                                        </div>
                                      )}

                                      {/* Rating and Review Module */}
                                      {product?.campaignId?.length > 0 ? ("") :(
                                        <Wrapper>
                                          {product.status && product.status.status == COMPLETED ? (
                                            <div className="mb-3 m-0 row align-items-center">
                                              <div className="col-7 pr-0">
                                                {product.status && product.status.status == COMPLETED ? (
                                                  <div className="ratingSec">
                                                    <Rating
                                                      emptySymbol="fa fa-star-o fa-2x"
                                                      className="demo"
                                                      fullSymbol="fa fa-star fa-2x"
                                                      initialRating={convertToFloat(product.rattingData && product.rattingData.rating, 1)}
                                                      readonly={"true"}
                                                      onChange={(rate) => this.handlRating(rate, product)}
                                                    />
                                                  </div>
                                                ) : (
                                                  ""
                                                )}
                                              </div>
                                              {orderData.storeTypeMsg == "Food" ? (
                                                ""
                                              ) : (
                                                <div className="col-5 text-right pl-0">
                                                  {product.status && product.status.status == COMPLETED ? (
                                                    product.rattingData && product.rattingData.isRated == false ? (
                                                      <div onClick={this.openReviewModal.bind(this, product)}>
                                                        <p className="m-0 user_review">{locale?.WriteReview}</p>
                                                      </div>
                                                    ) : (
                                                      <p className="m-0 user_review" onClick={this.openReviewModal.bind(this, product)}>
                                                        {locale?.EditReview}
                                                      </p>
                                                    )
                                                  ) : (
                                                    ""
                                                  )}
                                                </div>
                                              )}
                                            </div>
                                          ) : (
                                            ""
                                          )}

                                        </Wrapper>
                                      )}
                                    </Wrapper>
                                  ))}

                               
                              </Wrapper>
                            ))
                          : ""}
                      </Wrapper>
                    ))
                  ) : (
                    <EmptyOrdersMobile />
                  )}
                </div>
              )}
            </div>
          )  : (
            <Wrapper>
              <div className="getorder_content">
                <section className="section-bg-color">
                  {/* header Module */}
                  <div className="py-3 col-12 border-bottom main_heaeder">
                    <div className="m-0 align-items-center row">
                      <div className="p-0 col-1" onClick={this.handleBack}>
                        <img src={RIGHTARROW} alt="close" height={18} width={18} />
                      </div>
                      <div className="col-10 text-center px-0">
                        <p className="selected-order-header">Order Details</p>
                      </div>
                      <div className="col-1 px-0"></div>
                    </div>
                  </div>
                  <div className="col-12 bg-white">
                    <div className="py-3 m-0 row align-items-center">
                      <div className="p-0 col-9">
                        <p className="m-0 order_id_main_selected" style={{ fontSize: "14px" }}>
                          <span className="OrderNumm">ORDER NO :</span> {selectedOrder.orderId}
                        </p>
                        <p className="m-0 order_id_main_selected_date">{formatOrderDate(selectedOrder.createdTimeStamp * 1000)}</p>
                      </div>

                      <div className="col-3">
                        {this.getOrderStatus(selectedOrder) == CANCELLED || this.getOrderStatus(selectedOrder) == COMPLETED ? (
                          <div className="reorder">
                            <Button onClick={this.handleReorder.bind(this, selectedOrder.orderId, MASTER_ORDER)}>Reorder</Button>
                          </div>
                        ) : (
                          ""
                        )}
                      </div>
                    </div>
                  </div>

                  {/** item info */}
                  {this.state.storeIndexOfSelectedOrder === null
                    ? orderDetails.storeOrders && orderDetails.storeOrders.length > 0
                      ? orderDetails.storeOrders.map(
                          (orderData, orderDataIndex) =>
                            orderData.products &&
                            orderData.products.map((product, productIndex) => (
                              <div className="bg-white border-bottom" id={productIndex}>
                                <CustomLink
                                  href={`/product/${product.name.replace(/\//g, "-")}?pid=${product.productId}&cpid=${product.centralProductId}`}
                                  as={`/product/${product.name.replace(/\//g, "-")}?pid=${product.productId}`.replace(/%20/g, "").replace(/,/g, "").replace(/ /g, "-") + `&cpid=${product.centralProductId}`}
                                >
                                  <div className="col-12 px-0">
                                    <div className="py-2 mx-0 row">
                                      <div className="px-2 text-center col-3 px-md-2 col-md-2 col-lg-2">
                                        <Image
                                          src={this.getProductImage(product)}
                                          style={{
                                            width: "105px",
                                            height: "auto",
                                            maxWidth: "100%",
                                            maxHeight: "100%",
                                            objectFit: "contain",
                                          }}
                                          priority
                                        />
                                      </div>
                                      <div className="pr-0 pl-1 col">
                                        <p className="m-0 order-p-name">{product.name}</p>

                                        {/* Product Qunatity Module */}
                                        <div className="pro_id">
                                          <p
                                            className="m-0"
                                            style={{
                                              fontSize: "12px",
                                            }}
                                          >
                                            <span className="m-0">
                                              {product.quantity ? (
                                                <>
                                                  <span>
                                                    {product.attributes &&
                                                      product.attributes.map((attrData, attrIndex) =>
                                                        attrData.value && (attrData.value.length > 0 || attrData.value > 0) ? (
                                                          <>
                                                            <span className="cartProductAttrs">
                                                              <span className="cartProductAttDetails">
                                                                <span>{attrData.attrname}</span>: <span title={attrData.value}>{attrData.value}</span>
                                                              </span>
                                                              <span className="dotClass">●</span>
                                                            </span>{" "}
                                                          </>
                                                        ) : (
                                                          // <p className="orderDetailcartProductAttrs">
                                                          //   <span className="font-weight-bold">
                                                          //     {
                                                          //       attrData.attrname
                                                          //     }
                                                          //   </span>
                                                          //   :{" "}
                                                          //   <span>
                                                          //     {attrData.value}
                                                          //   </span>{" "}
                                                          //   {attrIndex <
                                                          //     product.attributes
                                                          //       .length -
                                                          //     1 ? (
                                                          //     <span />
                                                          //   ) : (
                                                          //     ""
                                                          //   )}{" "}
                                                          // </p>
                                                          ""
                                                        )
                                                      )}
                                                  </span>
                                                </>
                                              ) : (
                                                0
                                              )}
                                            </span>
                                            {getUserType() == DISTRIBUTOR_TYPE ? getDistributorData(product.quantity, product.accounting, product.packaging) : ""}
                                          </p>
                                        </div>
                                        <div>
                                          <span className="text_lite">Sold by:</span> <span style={{ color: THEME_COLOR }}>{orderData && orderData.storeName}</span>
                                        </div>
                                        {/* <div>
                                        {product.quantity &&
                                          product.quantity.value}{" "}
                                        {product.quantity &&
                                          product.quantity.unit}{" "}
                                        *
                                        {product &&
                                          product.accounting &&
                                          product.accounting.currencySymbol}
                                        {product &&
                                          product.accounting &&
                                          product.accounting.finalTotal.toFixed(
                                            2
                                          )}
                                      </div> */}
                                        <p className="m-0 variants">
                                          {locale.Quantity}:{" "}
                                          {product.quantity ? (
                                            <span>
                                              {product.quantity.value} {product.quantity.unit} {"( 1 "}
                                              <span>
                                                <img src={BLACK_CROSS} style={{ width: "5px" }} alt="cross" />
                                              </span>{" "}
                                              {product.accounting && product.accounting.currencySymbol} {product.singleUnitPrice && convertToFloat(product.singleUnitPrice && product.singleUnitPrice.finalUnitPrice)}
                                              {" )"}
                                            </span>
                                          ) : (
                                            0
                                          )}
                                        </p>
                                      </div>
                                      <div className="col-3 h-100 text-right selected_status_and_price">
                                        <div>{product && product.status && product.status.statusText}</div>
                                        <div>
                                          {product && product.accounting && product.accounting.currencySymbol} {product && product.accounting && product.accounting.finalUnitPrice.toFixed(2)}
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </CustomLink>
                              </div>
                            ))
                        )
                      : ""
                    : ""}

                  {/* Address Module  */}
                  {deliveryAddress ? (
                    <Wrapper>
                      {orderDetails.deliveryType == 2 ? (
                        <>
                          <div className="col-12 bg-white py-2 border-bottom">
                            <div className="row align-items-center">
                              <div className="col-12 order_id_main_selected">Pickup Address</div>
                              <div className="col-12">
                                <p className="m-0 py-1 font-weight-bold selected-order-delivery-name">{selectedOrder && selectedOrder.pickupAddress && selectedOrder.pickupAddress.name}</p>
                              </div>
                              <div className="col-12">
                                {selectedOrder.pickupAddress.emiratesCountryId == "971" ? (
                                  <p className="m-0 py-1 text_lite selected-order-delivery-name">
                                    {selectedOrder.pickupAddress.flatNumber && selectedOrder.pickupAddress.flatNumber.length > 0 ? <>{selectedOrder.pickupAddress.flatNumber}, </> : ""}
                                    {selectedOrder.pickupAddress.addLine1 && selectedOrder.pickupAddress.addLine1.length > 0 ? <>{selectedOrder.pickupAddress.addLine1}, </> : ""}
                                    {selectedOrder.pickupAddress.city && selectedOrder.pickupAddress.city.length > 0 ? <>{selectedOrder.pickupAddress.city}, </> : ""}
                                    {selectedOrder.pickupAddress.emiratesRegionName && selectedOrder.pickupAddress.emiratesRegionName.length > 0 ? <>{selectedOrder.pickupAddress.emiratesRegionName}, </> : ""}
                                    {selectedOrder.pickupAddress.postCode && selectedOrder.pickupAddress.postCode.length > 0 ? <>{selectedOrder.pickupAddress.postCode}, </> : ""}
                                    {selectedOrder.pickupAddress.country && selectedOrder.pickupAddress.country.length > 0 ? <>{selectedOrder.pickupAddress.country}</> : ""}.
                                  </p>
                                ) : (
                                  <p className="m-0 py-1 text_lite selected-order-delivery-name">
                                    {selectedOrder.pickupAddress.flatNumber && selectedOrder.pickupAddress.flatNumber.length > 0 ? <>{selectedOrder.pickupAddress.flatNumber}, </> : ""}
                                    {selectedOrder.pickupAddress.addLine1 && selectedOrder.pickupAddress.addLine1.length > 0 ? <>{selectedOrder.pickupAddress.addLine1}, </> : ""}
                                    {selectedOrder.pickupAddress.locality && selectedOrder.pickupAddress.locality.length > 0 ? <>{selectedOrder.pickupAddress.locality}, </> : ""}
                                    {selectedOrder.pickupAddress.city && selectedOrder.pickupAddress.city.length > 0 ? <>{selectedOrder.pickupAddress.city}, </> : ""}
                                    {selectedOrder.pickupAddress.state && selectedOrder.pickupAddress.state.length > 0 ? <>{selectedOrder.pickupAddress.state}, </> : ""}
                                    {selectedOrder.pickupAddress.pincode && selectedOrder.pickupAddress.pincode.length > 0 ? <>{selectedOrder.pickupAddress.pincode}, </> : ""}
                                    {selectedOrder.pickupAddress.country && selectedOrder.pickupAddress.country.length > 0 ? <>{selectedOrder.pickupAddress.country}</> : ""}.
                                  </p>
                                )}
                              </div>

                              {selectedOrder.pickupAddress.landmark && selectedOrder.pickupAddress.landmark.length > 0 ? (
                                <div className="col-12 py-1">
                                  <span className="selected-order-phone selected-order-delivery-name">landmark:</span> <span className="text_lite">{selectedOrder && selectedOrder.pickupAddress && selectedOrder.pickupAddress.landmark}</span>
                                </div>
                              ) : (
                                ""
                              )}
                              <div className="col-12 py-1">
                                <span className="selected-order-phone  selected-order-delivery-name">Phone:</span>{" "}
                                <span className="text_lite">
                                  {selectedOrder && selectedOrder.pickupAddress && selectedOrder.pickupAddress.mobileNumberCode} {selectedOrder && selectedOrder.pickupAddress && selectedOrder.pickupAddress.mobileNumber}
                                </span>
                              </div>
                            </div>
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="col-12 bg-white py-2 border-bottom">
                            <div className="row align-items-center">
                              <div className="col-12 order_id_main_selected">Delivery Address</div>
                              <div className="col-12">
                                <p className="m-0 py-1 font-weight-bold selected-order-delivery-name">{selectedOrder && selectedOrder.deliveryAddress && selectedOrder.deliveryAddress.name}</p>
                              </div>
                              <div className="col-12">
                                {selectedOrder.deliveryAddress.emiratesCountryId == "971" ? (
                                  <p className="m-0 py-1 text_lite selected-order-delivery-name">
                                    {selectedOrder.deliveryAddress.flatNumber && selectedOrder.deliveryAddress.flatNumber.length > 0 ? <>{selectedOrder.deliveryAddress.flatNumber}, </> : ""}
                                    {selectedOrder.deliveryAddress.addLine1 && selectedOrder.deliveryAddress.addLine1.length > 0 ? <>{selectedOrder.deliveryAddress.addLine1}, </> : ""}
                                    {selectedOrder.deliveryAddress.city && selectedOrder.deliveryAddress.city.length > 0 ? <>{selectedOrder.deliveryAddress.city}, </> : ""}
                                    {selectedOrder.deliveryAddress.emiratesRegionName && selectedOrder.deliveryAddress.emiratesRegionName.length > 0 ? <>{selectedOrder.deliveryAddress.emiratesRegionName}, </> : ""}
                                    {selectedOrder.deliveryAddress.postCode && selectedOrder.deliveryAddress.postCode.length > 0 ? <>{selectedOrder.deliveryAddress.postCode}, </> : ""}
                                    {selectedOrder.deliveryAddress.country && selectedOrder.deliveryAddress.country.length > 0 ? <>{selectedOrder.deliveryAddress.country}</> : ""}.
                                  </p>
                                ) : (
                                  <p className="m-0 py-1 text_lite selected-order-delivery-name">
                                    {selectedOrder.deliveryAddress.flatNumber && selectedOrder.deliveryAddress.flatNumber.length > 0 ? <>{selectedOrder.deliveryAddress.flatNumber}, </> : ""}
                                    {selectedOrder.deliveryAddress.addLine1 && selectedOrder.deliveryAddress.addLine1.length > 0 ? <>{selectedOrder.deliveryAddress.addLine1}, </> : ""}
                                    {selectedOrder.deliveryAddress.locality && selectedOrder.deliveryAddress.locality.length > 0 ? <>{selectedOrder.deliveryAddress.locality}, </> : ""}
                                    {selectedOrder.deliveryAddress.city && selectedOrder.deliveryAddress.city.length > 0 ? <>{selectedOrder.deliveryAddress.city}, </> : ""}
                                    {selectedOrder.deliveryAddress.state && selectedOrder.deliveryAddress.state.length > 0 ? <>{selectedOrder.deliveryAddress.state}, </> : ""}
                                    {selectedOrder.deliveryAddress.pincode && selectedOrder.deliveryAddress.pincode.length > 0 ? <>{selectedOrder.deliveryAddress.pincode}, </> : ""}
                                    {selectedOrder.deliveryAddress.country && selectedOrder.deliveryAddress.country.length > 0 ? <>{selectedOrder.deliveryAddress.country}</> : ""}.
                                  </p>
                                )}
                              </div>
                              {selectedOrder.deliveryAddress.landmark && selectedOrder.deliveryAddress.landmark.length > 0 ? (
                                <div className="col-12 py-1">
                                  <span className="selected-order-phone selected-order-delivery-name">landmark:</span>{" "}
                                  <span className="text_lite">{selectedOrder && selectedOrder.deliveryAddress && selectedOrder.deliveryAddress.landmark}</span>
                                </div>
                              ) : (
                                ""
                              )}
                              <div className="col-12 py-1">
                                <span className="selected-order-phone selected-order-delivery-name">Phone:</span>{" "}
                                <span className="text_lite">
                                  {selectedOrder && selectedOrder.deliveryAddress && selectedOrder.deliveryAddress.mobileNumberCode} {selectedOrder && selectedOrder.deliveryAddress && selectedOrder.deliveryAddress.mobileNumber}
                                </span>
                              </div>
                            </div>
                          </div>
                        </>
                      )}
                      <div className="col-12 bg-white py-2">
                        <div className="row align-items-center">
                          <div className="col-12 order_id_main_selected">Billing Address</div>
                          <div className="col-12">
                            <p className="m-0 py-1 font-weight-bold selected-order-delivery-name">{selectedOrder && selectedOrder.billingAddress && selectedOrder.billingAddress.name}</p>
                          </div>
                          <div className="col-12">
                            {selectedOrder.billingAddress.emiratesCountryId == "971" ? (
                              <p className="m-0 py-1 text_lite selected-order-delivery-name">
                                {selectedOrder.billingAddress.flatNumber && selectedOrder.billingAddress.flatNumber.length > 0 ? <>{selectedOrder.billingAddress.flatNumber}, </> : ""}
                                {selectedOrder.billingAddress.addLine1 && selectedOrder.billingAddress.addLine1.length > 0 ? <>{selectedOrder.billingAddress.addLine1}, </> : ""}
                                {selectedOrder.billingAddress.city && selectedOrder.billingAddress.city.length > 0 ? <>{selectedOrder.billingAddress.city}, </> : ""}
                                {selectedOrder.billingAddress.emiratesRegionName && selectedOrder.billingAddress.emiratesRegionName.length > 0 ? <>{selectedOrder.billingAddress.emiratesRegionName}, </> : ""}
                                {selectedOrder.billingAddress.postCode && selectedOrder.billingAddress.postCode.length > 0 ? <>{selectedOrder.billingAddress.postCode}, </> : ""}
                                {selectedOrder.billingAddress.country && selectedOrder.billingAddress.country.length > 0 ? <>{selectedOrder.billingAddress.country}</> : ""}.
                              </p>
                            ) : (
                              <p className="m-0 py-1 text_lite selected-order-delivery-name">
                                {selectedOrder.billingAddress.flatNumber && selectedOrder.billingAddress.flatNumber.length > 0 ? <>{selectedOrder.billingAddress.flatNumber}, </> : ""}
                                {selectedOrder.billingAddress.addLine1 && selectedOrder.billingAddress.addLine1.length > 0 ? <>{selectedOrder.billingAddress.addLine1}, </> : ""}
                                {selectedOrder.billingAddress.locality && selectedOrder.billingAddress.locality.length > 0 ? <>{selectedOrder.billingAddress.locality}, </> : ""}
                                {selectedOrder.billingAddress.city && selectedOrder.billingAddress.city.length > 0 ? <>{selectedOrder.billingAddress.city}, </> : ""}
                                {selectedOrder.billingAddress.state && selectedOrder.billingAddress.state.length > 0 ? <>{selectedOrder.billingAddress.state}, </> : ""}
                                {selectedOrder.billingAddress.pincode && selectedOrder.billingAddress.pincode.length > 0 ? <>{selectedOrder.billingAddress.pincode}, </> : ""}
                                {selectedOrder.billingAddress.country && selectedOrder.billingAddress.country.length > 0 ? <>{selectedOrder.billingAddress.country}</> : ""}.
                              </p>
                            )}
                          </div>
                          {selectedOrder.billingAddress.landmark && selectedOrder.billingAddress.landmark.length > 0 ? (
                            <div className="col-12 py-1">
                              <span className="selected-order-phone selected-order-delivery-name">landmark:</span> <span className="text_lite">{selectedOrder && selectedOrder.billingAddress && selectedOrder.billingAddress.landmark}</span>
                            </div>
                          ) : (
                            ""
                          )}
                          <div className="col-12 py-1">
                            <span className="selected-order-phone selected-order-delivery-name">Phone:</span>{" "}
                            <span className="text_lite">
                              {selectedOrder && selectedOrder.billingAddress && selectedOrder.billingAddress.mobileNumberCode} {selectedOrder && selectedOrder.billingAddress && selectedOrder.billingAddress.mobileNumber}
                            </span>
                          </div>
                        </div>
                      </div>
                    </Wrapper>
                  ) : (
                    ""
                  )}

                  {/* Pricing Module */}

                  {this.state.selectedOrder && this.state.selectedOrder.status && this.state.selectedOrder.status.status === 3 ? (
                    ""
                  ) : (
                    <div className="pt-3 total_order">
                      <div className="col-12">
                        <p className="m-0 order_id_main_selected pb-2 border-bottom">Price Details</p>
                      </div>
                      {/* <p className="mx-3 pb-2 address_title border_dotted">Billing Details</p> */}
                      <div className="pt-2">
                        <div className="col-12 cart_box pb-2">
                          <div className="border_dotted pb-2">
                            <div className="row py-1">
                              <div className="col-6 text-left">
                                <p className="m-0 selected-order-billing">Total Before tax</p>
                              </div>
                              <div className="col-6 text-right">
                                <p className="m-0 selected-order-billing">{this.renderTotalBeforeTax()}</p>
                              </div>
                            </div>

                            {/* Shipping fees Module */}
                            <div className="col-12 px-0">
                              <div className="row mx-0">
                                <div className="col-6 text-left px-0">
                                  <p className="m-0 selected-order-billing">Shipping Fee</p>
                                </div>
                                <div className="col-6 text-right px-0">
                                  <p className="m-0 selected-order-billing">
                                    {`${selectedOrder.accounting.deliveryFee === 0 ? "Free" : selectedOrder.accounting.currencySymbol + convertToFloat(selectedOrder.accounting && selectedOrder.accounting.deliveryFee, 2)}`}
                                  </p>
                                </div>
                              </div>
                            </div>
                            {selectedOrder.accounting && selectedOrder.accounting.serviceFeeTotal > 0 ? (
                              <div className="col-12 px-0 pt-1">
                                <div className="row mx-0">
                                  <div className="col-6 text-left px-0">
                                    <p className="m-0 selected-order-billing">Service Fee</p>
                                  </div>
                                  <div className="col-6 text-right px-0">
                                    <p className="m-0 selected-order-billing">
                                      {`${selectedOrder.accounting.serviceFeeTotal === 0 ? "" : selectedOrder.accounting.currencySymbol + convertToFloat(selectedOrder.accounting && selectedOrder.accounting.serviceFeeTotal, 2)}`}
                                    </p>
                                  </div>
                                </div>
                              </div>
                            ) : (
                              ""
                            )}
                            {/* Payment Details Show/Hide Tax and Other Discount Module */}
                            {this.renderTotalAfterTax()}
                            {/* Order Total Module */}
                            <div className="p-0 col-12 cart_Total">
                              <div className="py-2 row">
                                <div className="col-6 text-left">
                                  <p className="m-0 order_id_main_selected">Total:</p>
                                </div>
                                <div className="col-6 text-right">
                                  <p
                                    className="m-0"
                                    style={{
                                      // fontWeight: "700",
                                      fontSize: "12px",
                                      color: "#000",
                                    }}
                                  >
                                    {selectedOrder.accounting.currencySymbol} {convertToFloat(selectedOrder.accounting && selectedOrder.accounting.finalTotal, 2)}
                                  </p>
                                </div>
                              </div>
                            </div>
                            {/* Payment Break Down Module */}
                            <div className="pt-2 order_id_main_selected">Payment Breakdown</div>
                          </div>

                          {/* Card Apply Module */}
                          {selectedOrder && selectedOrder.accounting && selectedOrder.accounting.payBy && selectedOrder.accounting.payBy.card > 0 ? (
                            <div className="col-12 px-0 pt-2">
                              <div className="row mx-0">
                                <div className="col-6 text-left px-0">
                                  <p className="m-0 selected-order-billing">
                                    {selectedOrder.paymentTypeText} ({selectedOrder.transactionTypeText})
                                  </p>
                                </div>
                                <div className="col-6 text-right px-0">
                                  <p className="m-0 selected-order-billing">
                                    {selectedOrder && selectedOrder.accounting && selectedOrder.accounting.currencySymbol} {selectedOrder && selectedOrder.accounting && selectedOrder.accounting.payBy && selectedOrder.accounting.payBy.card}
                                  </p>
                                </div>
                              </div>
                            </div>
                          ) : (
                            ""
                          )}

                          {/* COD Apply Module */}
                          {selectedOrder && selectedOrder.accounting && selectedOrder.accounting.payBy && selectedOrder.accounting.payBy.cash > 0 ? (
                            <div className="col-12 px-0 pt-2">
                              <div className="row mx-0">
                                <div className="col-6 text-left px-0">
                                  <p className="m-0 selected-order-billing">Cash on Delivery :</p>
                                </div>
                                <div className="col-6 text-right px-0">
                                  <p className="m-0 selected-order-billing">
                                    {selectedOrder && selectedOrder.accounting && selectedOrder.accounting.currencySymbol} {selectedOrder && selectedOrder.accounting && selectedOrder.accounting.payBy && selectedOrder.accounting.payBy.cash}
                                  </p>
                                </div>
                              </div>
                            </div>
                          ) : (
                            ""
                          )}

                          {/* Wallet Apply Module */}
                          {selectedOrder && selectedOrder.accounting && selectedOrder.accounting.payBy && selectedOrder.accounting.payBy.wallet > 0 ? (
                            <div className="col-12 px-0 pt-2">
                              <div className="row mx-0">
                                <div className="col-6 text-left px-0">
                                  <p className="m-0 selected-order-billing">Wallet :</p>
                                </div>
                                <div className="col-6 text-right px-0">
                                  <p className="m-0 selected-order-billing">
                                    {selectedOrder && selectedOrder.accounting && selectedOrder.accounting.currencySymbol} {selectedOrder && selectedOrder.accounting && selectedOrder.accounting.payBy && selectedOrder.accounting.payBy.wallet}
                                  </p>
                                </div>
                              </div>
                            </div>
                          ) : (
                            ""
                          )}

                          {/* Reward Apply Module */}
                          {selectedOrder && selectedOrder.accounting && selectedOrder.accounting.payBy && selectedOrder.accounting.payBy.rewardWallet > 0 ? (
                            <div className="col-12 px-0 pt-2">
                              <div className="row mx-0">
                                <div className="col-6 text-left px-0">
                                  <p className="m-0 selected-order-billing">Reward Points</p>
                                </div>
                                <div className="col-6 text-right px-0">
                                  <p className="m-0 selected-order-billing">
                                    {selectedOrder && selectedOrder.accounting && selectedOrder.accounting.currencySymbol}{" "}
                                    {selectedOrder && selectedOrder.accounting && selectedOrder.accounting.payBy && selectedOrder.accounting.payBy.rewardWallet}
                                  </p>
                                </div>
                              </div>
                            </div>
                          ) : (
                            ""
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                  {(this.state.selectedOrder && this.state.selectedOrder.status && this.state.selectedOrder.status.status === 1) ||
                  (this.state.selectedOrder && this.state.selectedOrder.status && this.state.selectedOrder.status.status === 2) ? (
                    <div className="col-12 cancel-order py-3" onClick={() => this.toggleReportReasons()}>
                      Cancel Order
                    </div>
                  ) : (
                    ""
                  )}
                </section>
              </div>
            </Wrapper>
          )}


          {/* Raffles Drawer */}
          <MainDrawer onClose={this.closeReviewModal} open={this.state.raffles}>
            <RafflesDrawer seletedproduct={this.state.seletedproduct} IsOpen={this.OpenProductDrawer} onClose={this.closeDrawer} />
          </MainDrawer>

          {/* Product Rating Drawer */}
          <MainDrawer onClose={this.closeReviewModal} open={this.state.userReview}>
            <GetOrderMobileReview ratingProduct={this.state.ratingProduct} handleOrder={this.handleOrder} onClose={this.closeReviewModal} orderreview={true} />
          </MainDrawer>

          {/* Store / Driver Rating Module */}
          <MainDrawer onClose={this.handlDeliveryRatingClose} open={this.state.rateService}>
            <ReviewMobileService
              onClose={this.handlDeliveryRatingClose}
              sellerData={this.state.sellerData}
              driverData={this.state.driverData}
              Sellervalue={this.state.Sellervalue}
              Drivervalue={this.state.Drivervalue}
              driverinfo={this.state.driverinfo}
              OrderId={this.state.OrderId}
              driverId={this.state.driverId}
            />
          </MainDrawer>

          {/* Filter Module */}
          <MainDrawer open={this.state.filterorder} onClose={this.closeFilterDrawer}>
            <GetOrderMobileFilter
              IsOpen={this.OpenDrawer}
              onClose={this.closeDrawer}
              handleFilterOrder={this.handleFilterOrder}
              selecteddate={this.state.selecteddate}
              OrderType={this.state.OrderType}
              startDate={this.state.startDate}
              endDate={this.state.endDate}
              handleSelectedDate={this.handleSelectedDate}
            />
          </MainDrawer>

          {/* Product Module */}
          <MainDrawer open={this.state.Product} onClose={this.closeProductDrawer}>
            <GetorderProduct seletedproduct={this.state.seletedproduct} IsOpen={this.OpenProductDrawer} onClose={this.closeDrawer} selectedStoreId={this.state.selectedStoreId} selectedStoreName={this.state.selectedStoreName} />
          </MainDrawer>

          {/* Return Drawer */}
          <MainDrawer open={this.state.ReturnProduct} onClose={this.closeProductDrawer}>
            <GetorderReturnProduct seletedproduct={this.state.seletedproduct} IsOpen={this.OpenProductDrawer} onClose={this.closeDrawer} selectedStoreId={this.state.selectedStoreId} selectedStoreName={this.state.selectedStoreName} />
          </MainDrawer>

          {/* Store product Cancle Module */}
          <MainDrawer open={this.state.productcancle} onClose={this.toggleReportReasons}>
            <CancleOrder IsOpen={this.OpenProductDrawer} onClose={this.toggleReportReasons} singleproduct={singleproduct} cancleproduct={true} storeproduct={true} selectedOrder={this.state.selectedOrder} />
          </MainDrawer>

          {/* Live Tracking Module */}
          <MainDrawer open={this.state.liveTracking} onClose={this.toggleLiveTracking}>
            <LiveTracking
              onClose={this.toggleLiveTracking}
              drawerData={this.props.drawerData}
              storeIndexOfSelectedOrder={this.state.storeIndexOfSelectedOrder}
              handleChangeIndex={this.handleChangeIndex}
              handleChange={this.handleChange}
              simpleCloseToggle={this.simpleCloseToggle}
              handleCancelOrder={this.handleCancelOrder}
              // selectedOrder={
              //   this.state.selectedOrder && this.state.selectedOrder.storeOrders && this.state.selectedOrder.storeOrders[this.state.storeIndexOfSelectedOrder]
              // }
            />
          </MainDrawer>

          <style jsx>{`
          .raffles {
            background: #C00AD82B;
            padding: 2px;
            color: #C00AD8;
            border-radius: 4px;
            text-transform:uppercase
          }
            .card_content {
              width: 100vw;
              // padding-bottom: 50px;
            }
            .offer__discount {
              font-size: 11px;
              color: #06be4a;
            }
            .order_status {
              color: #e7b239;
              background: #fbf2dd;
              border: 1px solid #e7b239;
              font-size: 10px;
              padding: 3px 10px;
            }
            .deliveryType {
              font-size: 13px;
              // font-weight: 500;
              margin: 0;
              color: #6a6a6a;
            }
            .paymentName {
              font-size: 12px;
              // font-weight: 500;
              color: black;
            }
            .paymentMethod {
              font-size: 16px;
              //font-weight: 600;
              color: black;
              border-bottom: 1px dashed #dee2e6;
            }
            .selected_status_and_price div:nth-child(1) {
              font-size: 11px;
              color: purple;
            }
            .selected_status_and_price div:nth-child(2) {
              font-size: 12px;
              color: ${BLACK_COLOR};
            }
            .order_id_main_selected {
              font-size: 15px;
              color: ${BLACK_COLOR};
              //font-weight: 600;
            }
            .order_id_main_selected_date {
              font-size: 13px;
              font-weight: 400;
              color: ${BLACK_COLOR};
            }
            :global(.backoption) {
              font-size: 15px;
            }

            .selected-order-payment-breakdown {
              font-size: 14px !important;
              //font-weight: 700 !important;
              font-family: Poppins !important;
              color: #ff4c15 !important;
            }
            .selected-order-phone {
              font-size: 13px;
              font-weight: 400;
              font-family: "Poppins";
              color: #000;
            }
            .selected-order-phoneNumber {
              font-size: 13px;
              font-weight: 400;
              font-family: "Poppins";
              color: #0000ff;
            }
            .dotClass {
              color: #82849c;
            }
            :global(.cartProductAttrs:last-child .dotClass) {
              display: none;
            }

            :global(.cartProductAttrs .cartProductAttDetails) {
              padding: 0px 5px;
            }

            :global(.cartProductAttrs:first-child .cartProductAttDetails) {
              padding-left: 0px !important;
            }

            :global(.selected-order-billing) {
              font-size: 13px !important;
              font-family:${FONT_FAMILY_LIGHT};
              color: #2F2F2F !important;
            }
            .selected-order-billing {
              font-size: 13px !important;
              font-family:${FONT_FAMILY_LIGHT};
              color: #2F2F2F !important;
            }
            .selected-order-billing-final {
              font-size: 13px !important;
              font-family:${FONT_FAMILY_LIGHT};
              color: #2F2F2F !important;
            }
            .selected-order-delivery-address {
              font-size: 12px;
              //font-weight: 700;
              font-family: "Poppins";
              margin: 0;
            }
            .selected-order-delivery-name {
              font-size: 13px;
              color: #000;
            }

            .selected-order-header {
              font-size: 16px;
              //font-weight: 600;
              font-family: "Poppins";
              margin: 0;
            }

            .order-date-selected {
              font-size: 12px;
              font-family: Poppins;
              font-weight: normal;
            }
            .cancelled-order {
              background: #fff1ed;
              color: #ff4c15;
              border-radius: 4px;
              border: 1px solid #ff4c15;
              font-size: 11px;
              padding: 3px 12px;
            }
            .final-price {
              font-size: 13px;
              font-family: Poppins;
              //font-weight: 700;
              color: #ff4c15;
            }
            .final-price-with-discount {
              font-size: 14px;
              font-family: Poppins;
              // font-weight: 500;
              color: #888888;
              ext-decoration: line-through;
            }
            .section-bg-color {
              background: #f7f7f7;
            }
            .central-store-id {
              color: #000;
              // font-weight: 500;
              font-size: 12px;
              font-family: Poppins;
            }
            .placed-order-timing {
              color: #58595b;
              font-size: 11px !important;
              font-weight: 400;
            }
            .selected-order-id {
              color: #242a4b;
              // font-weight: 500;
              font-size: 12px;
              font-family: Poppins;
            }
            .order-page-header {
              -webkit-box-shadow: 0px 4px 8px 0px rgba(50, 50, 50, 0.1);
              -moz-box-shadow: 0px 4px 8px 0px rgba(50, 50, 50, 0.1);
              box-shadow: 0px 4px 8px 0px rgba(50, 50, 50, 0.1);
            }
            .delivery-instructions-address {
              color: #888888;
              font-size: 11px;
              font-family: Poppins;
            }
            .order-receipt {
              font-size: 12px;
              color: #242a4b;
              font-family: Poppins;
              // font-weight: 500;
            }
            :global(.order-price-details) {
              color: #222222;
              font-size: 12px;
              font-family: Poppins;
              //font-weight: 900;
            }
            .selected-order-price-details {
              color: #222222;
              font-size: 12px;
              font-family: Poppins;
              //font-weight: 900;
            }
            :global(.order-track-btn) {
              background: ${THEME_COLOR};
              text-transform: uppercase;
              color: #fff;
              border-radius: 3px;
              border: none;
              // font-weight: 500;
              font-size: 12px;
              font-family: Poppins;
              text-align: center;
              padding: 5px;
              width: 100%;
            }
            .order-taxes {
              color: #868686;
              font-size: 14px;
            }
            .order-p-name {
              color: #000;
              // font-weight: 500;
              font-size: 12px;
            }
            .line,
            .line1 {
              position: relative;
            }
            .Product_detailheader {
              background: #fff;
              box-shadow: 0 4px 4px rgba(0, 0, 0, 0.1);
              position: fixed;
              top: 0;
              z-index: 999;
              width: 100%;
            }

            .Product_headertitle {
              font-size: 18px;
              // font-weight: 500;
            }

            .line:after {
              content: "";
              position: absolute;
              left: 23px;
              border-right: 3px dotted ${THEME_COLOR};
              top: 31%;
              bottom: 10%;
              height: 8vh;
            }
            .order_number {
              // font-size: 14px;
              color: #ff4c15;
            }

            .order_tag {
              // font-size: 14px;
              font-weight: 400;
              color: #000000;
            }
            .cancel-order {
              color: #fc0b1e;
              font-size: 16px;
              // font-weight: 500;
            }
            .mainorder_content {
              padding-bottom: 10px;
              height: 70vh;
              display: flex;
              -webkit-box-pack: center;
              justify-content: center;
              -webkit-box-align: center;
              align-items: center;
              text-align: center;
            }

            .roundSeperator {
              height: 8px;
              width: 8px;
              background: ${GREY_VARIANT_5};
              display: inline-block;
              border-radius: 50%;
              margin: 0px 2px;
            }

            .orderaction {
              font-size: 19px;
              color: ${THEME_COLOR} !important;
            }

            .filter_wishlist {
              padding: 11px 15px;
              border-radius: 40px;
              background: #f7f8ff;
            }

            .user_input:focus {
              outline: none;
            }

            .ratingSec :global(span) {
              color: green;
              font-size: 20px;
              height: auto;
              padding-right: 3px;
            }

            .user_review {
              font-size: 14px;
              color: ${THEME_COLOR};
            }

            .master_order {
              margin-top: 50px;
            }

            :global(.Continue_btn > div > div > button) {
              background: ${THEME_COLOR};
              color: #2F2F2F;
              width: 92%;
              position: fixed;
              bottom: 15px;
            }

            .youSavedAmount {
              color: green;
            }
            :global(.youSavedAmount) {
              color: green;
              font-size: 13px !important;
              text-transform: capitalize;
              font-family: Poppins;
            }
            .search_icon {
              position: absolute;
              left: 28px;
              top: 14px;
              width: 15px;
            }

            .sort_title {
              font-size: 18px;
              // font-weight: 500;
            }

            .cartProductAttrs {
              margin: 0;
              font-size: 12px !important;
              text-transform: capitalize;
              font-family: Poppins;
              color: #82849c;
            }

            .orderDetailcartProductAttrs {
              margin: 0;
              font-size: 12px !important;
              text-transform: capitalize;
              font-family: Poppins;
              color: #000;
            }

            .input_wishlist input {
              background: #f7f8ff;
              border: none;
              height: 42px;
              width: 100%;
              color: #888888 !important;
              border-radius: 56px;
              padding-left: 36px;
              padding-right: 50px;
            }

            .close_icon {
              position: absolute;
              right: 13px;
              top: 14px;
              width: 13px;
            }

            .border_dotted_both {
              border-top: 1px dotted rgb(222, 226, 230);
              border-bottom: 1px dotted rgb(222, 226, 230);
            }

            .quntity_price {
              font-weight: 400 !important;
              font-size: 12px;
            }

            .border_dotted {
              border-bottom: 1px dotted rgb(222, 226, 230);
            }

            .border_line {
              border-bottom: 1px dotted rgb(222, 226, 230);
              padding-bottom: 10px !important;
            }

            .border_linetop {
              border-top: 1px dotted rgb(222, 226, 230);
            }

            .border_bottom_dotted {
              border-bottom: 1px dotted rgb(222, 226, 230);
            }

            .order_date {
              font-size: 13px;
              font-weight: normal;
            }

            .total_order {
              background: #fff;
            }

            .shop_content {
              background: #f2f2f2;
            }

            .productCurrentStatus {
              font-size: 12px;
              text-transform: uppercase;
              // font-weight: 500;
              color: purple;
            }
            .Purchased {
              font-size: 12px;
              text-transform: uppercase;
              // font-weight: 500;
              color: #2FA82D;
            }
            .productCurrentStatus1 {
              font-size: 12px;
              text-transform: uppercase;
              // font-weight: 500;
              color: #ffb700;
            }
            .productCurrentStatuscancle {
              font-size: 14px;
              text-transform: uppercase;
              // font-weight: 500;
              color: red;
            }

            .productCurrentStatussuccess {
              font-size: 14px;
              text-transform: uppercase;
              // font-weight: 500;
              color: green;
            }

            .productCurrentStatus_inner {
              font-size: 10px;
              text-transform: uppercase;
              // font-weight: 500;
              color: purple;
            }

            :global(.track_order) {
              background: ${THEME_COLOR};
              color: #fff;
              text-align: center;
              //font-weight: 600;
              font-size: 12px;
              border: none;
              border-radius: 5px;
              padding: 10px;
              width: 100%;
            }

            :global(.details_of_order) {
              background: #fff;
              color: ${THEME_COLOR};
              text-align: center;
              //font-weight: 600;
              font-size: 12px;
              border: 1px solid ${THEME_COLOR};
              border-radius: 5px;
              padding: 8px;
              width: 100%;
            }

            .text_lite {
              color: #858585;
            }

            .productCurrentStatuscancle_inner {
              font-size: 10px;
              text-transform: uppercase;
              // font-weight: 500;
              color: red;
            }

            .productCurrentStatussuccess_inner {
              font-size: 10px;
              text-transform: uppercase;
              // font-weight: 500;
              color: green;
            }

            .shop_name {
              font-size: 13px;
              //font-weight: 700;
              color: ${BLACK_COLOR};
            }
            .shopePrice {
              //font-weight: 700;
            }
            .orderIdClass {
              font-size: 12px;
              font-weight: normal;
            }
            .order-shop_name {
              font-size: 14px;
              // font-weight: 800;
              font-family: ${FONT_FAMILY};
            }
            .return_order {
              background: #ffb701;
              color: white;
              padding: 4px 6px;
              border-radius: 4px;
              text-transform: uppercase;
            }
            .mpro_name {
              font-size: 13px;
              // font-weight: 500;
              width: 96%;
              color: ${BLACK_COLOR};
            }
            .OrderNumm {
              font-size: 14px;
              //font-weight: 600;
              color: ${BLACK_COLOR};
            }
            .discountedPrice {
              font-size: 12px;
              // font-weight: 500;
              color: rgb(153, 153, 153) !important;
              text-decoration: line-through;
            }

            .finalPrice {
              font-size: 15px;
              //font-weight: 600;
            }

            .mpro_statusacc {
              font-size: 14px;
              color: green;
            }

            .mpro_statuscan {
              font-size: 14px;
              color: red;
            }

            .cart_pricing {
              font-size: 14px;
              margin-bottom: 5px;
            }

            .getorder_content {
              width: 100vw;
              height: 100vh;
            }

            .main_heaeder {
              position: sticky;
              top: 0;
              background: #fff;
              z-index: 999;
            }

            :global(.main_subtotal > div > button) {
              left: 50px;
            }
            :global(.heading) {
              font-size: 16px;
              //font-weight: 600;
            }

            .main_order_content {
              position: sticky;
              top: 50px;
              z-index: 999;
              background: #fff;
              width: 100vw;
            }

            .mobileHeaderSection {
              position: sticky;
              top: 0;
              z-index: 999;
              background: #fff;
              width: 100vw;
            }

            .id_content {
              background: #f4f4ff;
            }

            .order_id {
              font-size: 14px;
              color: #393d7f;
              //font-weight: 600;
            }

            .order_date {
              font-size: 13px;
              font-weight: normal;
            }

            .innerpro_name {
              font-size: 14px;
            }

            .innerpro_size {
              font-size: 11px;
              color: #707070;
            }

            .innerpro_seller {
              font-size: 11px;
              color: #707070;
            }

            .pro_name {
              font-size: 11px;
              color: #393d7f;
              // font-weight: 500;
            }

            .product_content {
              padding: 16px 0 !important;
            }

            .reorder {
              font-size: 12px;
              padding: 5px 0;
              border-radius: 3px;
            }

            :global(.reorder button) {
              border: none;
              border: 1px solid ${THEME_COLOR} !important;
              color: ${THEME_COLOR} !important;
              padding: 5px 18px;
              background: none;
            }

            :global(.reorder button:focus) {
              outline: none;
            }

            .order_pro {
              font-size: 12px;
            }

            .order_proship {
              font-size: 12px;
              color: green;
            }

            .pro_status_price {
              font-size: 13px;
              //font-weight: 600;
            }

            .address_title {
              // font-weight: 500;
            }
            :global(.orderToggle_costDetail_final) {
              font-size: 13px;
              color: #000000;
              //font-weight: 600;
            }
            .user_name {
              font-size: 14px;
              // font-weight: 500;
            }
            .additonal-orders {
              font-size: 11px;
              // font-weight: 500;
              color: ${THEME_COLOR};
              text-align: right;
            }

            .user_address {
              font-size: 13px;
            }
          `}</style>
        </Wrapper>
      </Context.Provider>
    );
  }
}

const mapDispatchToProps = (dispatch) => ({
  storeOrderDataOnDrawer: (data) => dispatch(funcToStoreDataInDrawer(data)),
  _storeMessagesForDriver: (array) => dispatch(storeMessages(array)),
  _storeMessagesForPicker: (array, type) => dispatch(storeMessagesForPicker(array, type)),
  saveAllOrders: (data) => dispatch(storeOrdersFunc(data)),
  getUsersProfileData: () => dispatch(getUserProfileData()),
  getCartAction: () => dispatch(getCartAction()),
});

const mapStateToProps = (state) => {
  return {
    megaMenu: state.megaMenu,
    selectedLang: state.selectedLang,
    totalOrdersRedux: state.totalOrdersRedux,
    locale: state.locale,
    cartProducts: state.cartProducts,
    drawerData: state.drawerData,
    userProfileData: state.userProfileData,
    myCart: state.myCart,
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(withStyles(styles)(GetOrderMobile));
