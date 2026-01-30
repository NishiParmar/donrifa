import React from "react";
import _JSXStyle from "styled-jsx/style";
import Router from "next/router";
import { connect } from "react-redux";

import Wrapper from "../../../hoc/wrapper";
import MainDrawer from "../../../components/Drawer/Drawer";
import CustomLink from "../../../components/link/link";
import EmptyOrders from "../../empty-screens/empty-orders";
import { CircularProgress } from "@material-ui/core";
import BuyAgain from "./buy-again";
import { CANCEL_ORDER_URL, ORDER_URL, CART_URL } from "../../../fixtures/path/path";
import { NEW, ACCEPTED, CANCELLED, PACKED, READY_FOR_PICKUP, IN_DISPATCH, COMPLETED } from "../../../fixtures/orders/order-status-codes";
import TrackOrder from "./track-order";
import { SCROLL } from "../../../listeners/listener";
import { attachListener, removeListener } from "../../../lib/eventManagement";
import { detectBottomTouch } from "../../../lib/scroll/scroll-actions";
import { getUserType } from "../../../lib/user-actions/getUserType";
import { getDistributorData } from "../../../lib/order/store-orders";
import { storeOrdersFunc, funcToStoreDataInDrawer } from "../../../redux/actions/orders/orders";
import CartDrawer from "../../../components/Drawer/Drawer";
import CartIndex from "../../../containers/cart/Cart-Drawer";

// Imported Components
import OrderStatus from "./order-status";
import OrderList from "./order-list";
import OrderDrawer from "../../../components/OrderDrawer/orderDrawer";
import { OrderTrackingButtons } from "./order-tracking-buttons";
import { toggleOrderTrackingMap, toggleBikerDrawer, togglePickerBottomDrawer, isDrawerOpen, storeMessages, storeMessagesForPicker } from "../../../redux/actions/mqtt/mqtt";

// Images && Color
import {
  PRODUCT_CART,
  THEME_COLOR,
  FONT_FAMILY,
  FONT_FAMILY_IM,
  DEFAULT_CURRENCY,
  GREEN_COLOR,
  GREY_VARIANT_3,
  GREY_VARIANT_2,
  GREY_VARIANT_5,
  DISTRIBUTOR_TYPE,
  CROSS,
  SeparatorIcon,
  BLACK_COLOR,
  PLACE_HOLDER2,
  CAT_ID,
  STORE_TYPE,
  WHITE_COLOR,
  MEOLAA_CROSS,
  GREY_VARIANT_4,
  SEARCH,
  FONT_FAMILY_LIGHT,
  FONT_FAMILY_NEWS,
  FONT_FAMILY3_REGULAR,
  FONT_FAMILY2,
  FONT_FAMILY3_BOLD,
  DEFAULT_CURRENCY_SYMBOL,
  STORE_CATEGORY_ID,
} from "../../../lib/config";
import { convertToFloat } from "../../../lib/math/convertToFloat";
import { formatOrderDate, formatOrderDatePickup, formatOrderDateUnix } from "../../../lib/date-operation/date-operation";

// Services Components
import { subscribeToDriverTopic, subscribeToPickerTopic, subscribeToSelfTopic } from "../../../lib/mqtt/utlis";
import { getOrder, getOrderDetails, reorderApi, getCurrentOrderStatus, getChatForOrderedProduct, getPackageOrderDetails, getOrderSplitDetails, getPackageReturnOrderDetails } from "../../../services/order";
import { getCookie, setCookie } from "../../../lib/session";

// moment Js
import moment from "moment";
import PopoverItem from "../../../components/popover/popover";
import { getRecentlyBought } from "../../../services/categories";
import { manageUserCart } from "../../../lib/cart/cart-operation";
import { getEmirateRegion } from "../../../services/generic";
import SelectInput  from "../../../components/selectInput/selectInput";
import NormalSelect from "../../../components/selectInput/noramlSelect";

const styles = (theme) => ({
  root: {
    flexGrow: 1,
    backgroundColor: theme.palette.background.paper,
  },
  rootpanel: {
    width: "100%",
    maxWidth: 360,
    backgroundColor: theme.palette.background.paper,
  },
  indicator: {
    backgroundColor: THEME_COLOR,
  },
  nested: {
    paddingLeft: 15,
  },
});



class Orders extends React.Component {

  getFilterOptionPaylods = () => {
    const { locale } = this.props;
    return [
      { label: locale?.SortbyType, value: 0 },
      { label: locale?.OpenOrders, value: 12456 },
      { label: locale?.CancelledOrders, value: 3 },
      { label: locale?.CompletedOrders, value: 7 },
    ];
  };

  getSortByTimeOptionPaylods = () => {
    const { locale } = this.props;
    return [
      { label: locale?.Lastmonth, value: 1 },
      { label: locale?.Last3months, value: 3 },
      { label: locale?.Last12months, value: 12 },
      { label: locale?.Last1year, value: 13 },
    ];
  };
  constructor(props) {
    super(props);
    this.state = {
      value: 0,
      expanded: "panel3",
      expaionpanel: false,
      open: false,
      OrderDetail: false,
      shown: true,
      skip: 0,
      limit: 20,
      totalOrders: [],
      trackorder: false,
      OrderLoading: true,
      statusDrawer: false,
      storeOrderDetails: {},
      storeMainOrderObject: {},
      productCount: 0,
      text: "",
      orderStatus: [],
      pageNo: 0,
      cartOpen: false,
      isSort: false,
      isSortTime: false,
      sortStateValue: 0,
      sortTime: 0,
    };
    this.textInputRef = React.createRef();
    this.handleTextChange = this.handleTextChange.bind(this);
  }
  
  handleClosePopOver = () => {
    this.setState({ isSort: !this.state.isSort });
  };
  handleCloseTimePopOver = () => {
    this.setState({ isSortTime: !this.state.isSortTime });
  };
  componentDidMount() {
    const { slugData } = this.props;

    this.setState({ expaionpanel: true });
    // console.log('slugDataslugData', slugData);
    attachListener(window, SCROLL, this.handleScroll);
    this.handleBuyAgain();

    if (slugData && slugData.length == 3) {
      let packageId;
      const packageNameSlug = slugData[2] && slugData[2].split("&");
      if (packageNameSlug) {
        packageId = packageNameSlug[1] && packageNameSlug[1].split("=");
      }
      // console.log('slugDataslugData packageId', packageId, packageNameSlug);

      if (slugData && slugData.length == 3 && packageId?.[0] == "rpkid") {
        const productIdArray = slugData[2] && slugData[2].split("-");
        this.setState({
          shown: false,
        });
        productIdArray[0] == "POID" ? this.handleGetReturnOrderProductDetail(packageId?.[1]) : this.handleOrderDetail(null, slugData[2]);
      } else if (slugData && slugData.length == 3 && packageId?.[0] == "pkid") {
        const productIdArray = slugData[2] && slugData[2].split("-");
        this.setState({
          shown: false,
        });
        productIdArray[0] == "POID" ? this.handleGetReturnOrderProductDetail(packageId?.[1]) : this.handleOrderDetail(null, slugData[2]);
      } else {
        const productIdArray = slugData[2] && slugData[2].split("-");
        this.setState({
          shown: false,
        });
        productIdArray[0] == "POID" ? this.handleProductOrderDetails(slugData[2]) : this.handleOrderDetail(null, slugData[2]);
      }
    } else {
      this.handleOrder(); // Get Order API Call
    }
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
  handleRestaurantRoute = (item, data) => {
    setCookie("service", data.storeCategory);
    setCookie("storeid", item.storeId);
    setCookie("catId", item.storeCategoryId);
    let storeName = item.storeName.replace(/[, /]+/g, "-").trim();
    Router.push(`/food/${getCookie("ucity")}/${getCookie("service")}/${storeName}`);
  };

  handleRouteToPdp = (orderData) => {
    setCookie("service", orderData.storeCategory);
    setCookie("storeid", orderData.storeId);
    setCookie("catId", orderData.storeCategoryId);
    let storeName = orderData.storeName.replace(/[, /]+/g, "-").trim();
    Router.push(`/food/${getCookie("ucity")}/${getCookie("service")}/${storeName}`);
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

  handleRoute = (item, data) => {
    let productName;
    if (data.storeCategory == "Restaurants") {
      this.handleRestaurantRoute(item, data);
    } else {
      productName = item.name.replace(/[, /]+/g, "-").trim();
      Router.push(`/product/${productName}?pid=${item.productId}&cpid=${item.centralProductId}`);
    }
  };

  storeOrderDetailsFunc = (data) => {
    let index;
    let count = 0;
    /** this func is to get the main index of order */
    for (let i = 0; i < this.props.totalOrdersRedux.length; i++) {
      for (let j = 0; j < this.props.totalOrdersRedux[i].storeOrders.length; j++) {
        if (this.props.totalOrdersRedux[i].storeOrders[j].storeOrderId === data.storeOrderId) {
          index = i;
        }
      }
    }
    /** this func is to count total products which are ordered */
    this.props.totalOrdersRedux[index].storeOrders.map((k) => {
      return k.products.map((v) => {
        count++;
      });
    });

    this.setState(
      {
        storeOrderDetails: data,
        storeMainOrderObject: this.props.totalOrdersRedux[index],
        productCount: count,
      },
      () => this.getStoreProductDetails(data)
    );
  };

  getStoreProductDetails = (obj) => {
    getCurrentOrderStatus(obj.storeOrderId).then((res1) => {
      if (res1.data.data.status.status > 2 && res1.data.data.shopPickerAndPackerBy == 2) {
        subscribeToPickerTopic(res1.data.data.pickerDetails.mqttTopic);
        this.props.storeOrderDataOnDrawer(res1.data.data);
        this._getChats(obj.storeOrderId, 1, this.state.pageNo);
        this._getChats(obj.storeOrderId, 2, this.state.pageNo);
      }
      if (res1.data.data.status.status === 5) {
        getPackageOrderDetails(res1.data.data.packingDetails[0].packageId, obj.storeOrderId).then((res2) => {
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
        this._getChats(obj.storeOrderId, 1, this.state.pageNo);
        this._getChats(obj.storeOrderId, 2, this.state.pageNo);
        this.props.storeOrderDataOnDrawer(res1.data.data);
      } else {
        this.props.storeOrderDataOnDrawer(res1.data.data);
      }
      this.setState({
        orderStatus: res1.data.data.orderStatus,
      });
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

  // Toggle Tracking Order panel
  toggleStatusDrawer = () => {
    this.setState({ statusDrawer: !this.state.statusDrawer }, () => this.props._isDrawerOpen(!this.state.statusDrawer));
    if (this.state.statusDrawer) {
      if (this.props.pickerBikerDrawer) {
        this.props._toggleBikerDrawer(false);
      }
      if (this.props.pickerBottomDrawer) {
        this.props._togglePickerBottomDrawer(false);
      }
      this.props._toggleOrderTrackingMap(false);
    }
  };

  // remove resources in this life cycle
  componentWillUnmount = () => {
    removeListener(window, SCROLL, this.handleScroll);
  };

  // Open / Close Cart Drawer Module
  handleCart = () => {
    this.setState({ cartOpen: !this.state.cartOpen });
  };

  // Re Order API Call - Per Product
  handleReorder = (orderId, type, event, orderData) => {
    setCookie(CAT_ID, STORE_CATEGORY_ID);

    // event.preventDefault();
    // event.stopPropagation();

    let payload = {
      orderId: orderId.toString(),
      type: type,
    };

    reorderApi(payload)
      .then((data) => {
        if (orderData.storeCategory == "Restaurants") {
          this.handleRouteToPdp(orderData);
        } else {
          this.handleCart();
          // Router.push("/cart")
        }
      })
      .catch((err) => {});
  };

  // Re Order API Call - Per Store
  handleReorderMaster = (type, orderData) => {
    setCookie(CAT_ID, orderData.storeCategoryId);

    let payload = {
      orderId: orderData && orderData.childStoreOrderId,
      type: type,
    };

    reorderApi(payload)
      .then((data) => {
        if (orderData.storeCategory == "Restaurants") {
          this.handleRouteToPdp(orderData);
        } else {
          this.handleCart();
          // Router.push("/cart")
        }
      })
      .catch((err) => {});
  };

  // Track Order Module
  openTrackOrder = (orderProduct, otherData) => {
    this.setState({
      trackorder: true,
      selectedOrderForTrack: { ...orderProduct, ...otherData },
    });
  };

  // Close Tracking Drawer
  closeTrackOrder = () => {
    this.setState({ trackorder: false });
  };

  // On Scroll Order API Call
  handleScroll = () => {
    const { totalOrdersRedux } = this.props;
    const { orderCount, isApiCalling, stopApi, selectedOrder } = this.state;

    if (!selectedOrder) {
      if (detectBottomTouch(1000)) {
        if (!isApiCalling && totalOrdersRedux.length < orderCount && !stopApi) {
          this.setState({ isApiCalling: true, skip: this.state.skip + 10 }, () => {
            this.handleOrder();
          });
        }
      }
    }
  };

  // Function for the Order API Call
  handleOrder = () => {
    const { totalOrdersRedux, _storeOrdersFunc } = this.props;
    let payload = {
      skip: this.state.skip,
      limit: this.state.limit,
      status: this.state.status,
      storeType: 8,
    };

    getOrder(payload)
      .then((data) => {
        if (data.data) {
          let newOrders = data.data.data;
          const { OrderLoading } = this.state;
          _storeOrdersFunc([...totalOrdersRedux, ...newOrders]);
          this.setState({
            // totalOrders: [...totalOrdersRedux, ...newOrders],
            orderCount: data.data.count || 20,
            OrderLoading: false,
            noOrders: !totalOrdersRedux || (totalOrdersRedux && totalOrdersRedux.length < 1) ? true : false,
          });
        }
      })
      .catch((err) => {
        this.setState({ noOrders: true, OrderLoading: false });
      });
  };

  // Seacrh Value Set State Function
  handleChange = (event, value) => {
    this.setState({ value });
  };

  // Open / Close UI for Order Page
  handleClick = () => {
    this.setState((state) => ({ open: !state.open }));
  };

  // Hide and Show Content
  handleOrderDetail = (selectedOrder, selectedOrderId) => {
    getOrderDetails(selectedOrderId || selectedOrder.orderId)
      .then((data) => {
        this.setState({
          selectedOrder: selectedOrder ? selectedOrder : data.data.data,
          shown: false,
          orderDetails: data.data.data,
        });
      })
      .catch((err) => {
        this.setState({ failedFetching: true, noOrderDetails: true });
      });
  };

  // If product Id passed then call this Function
  handleProductOrderDetails = (productOrderId) => {
    getOrderSplitDetails(productOrderId)
      .then((data) => {
        const { orderStatus } = data.data.data;
        this.setState(
          {
            selectedOrder: data.data.data,
            shown: false,
            orderDetails: data.data.data,
            orderTrackingData: orderStatus,
            billingEmiratesRegionId: data.data.data?.billingAddress?.emiratesRegionId,
            deliveryEmiratesRegionId: data.data.data?.deliveryAddress?.emiratesRegionId,
          },
          () => {
            this.handleGetBillinAdressRegion(this.state.orderDetails?.billingAddress?.emiratesCityId);
            this.handleGetDliveryAddressRegion(this.state.orderDetails?.deliveryAddress?.emiratesCityId);
          }
        );
      })
      .catch((err) => {
        this.setState({ failedFetching: true, selectedOrder: [], noOrderDetails: true });
      });
  };

  // If product return initiated then call this Function
  handleGetReturnOrderProductDetail = (returnPackageId) => {
    getPackageReturnOrderDetails(returnPackageId)
      .then((data) => {
        const { orderStatus } = data.data.data;
        this.setState(
          {
            selectedOrder: data.data.data,
            shown: false,
            orderDetails: data.data.data,
            orderTrackingData: orderStatus,
            billingEmiratesRegionId: data.data.data?.billingAddress?.emiratesRegionId,
            deliveryEmiratesRegionId: data.data.data?.deliveryAddress?.emiratesRegionId,
          },
          () => {
            this.handleGetBillinAdressRegion(this.state.orderDetails?.billingAddress?.emiratesCityId);
            this.handleGetDliveryAddressRegion(this.state.orderDetails?.deliveryAddress?.emiratesCityId);
          }
        );
      })
      .catch((err) => {
        this.setState({ failedFetching: true, selectedOrder: [], noOrderDetails: true });
      });
  };

  // Open Order Drawer
  handleOpenDrawer = () => {
    this.setState({ OrderDetail: true });
  };

  // Close Order Drawer
  handleCloseDrawer = () => {
    this.setState({ OrderDetail: false });
  };

  // Order Product Attributes
  getAttributes = (product) => {
    return (
      <div className="">
        {product.attributes &&
          product.attributes.map((attrData, attrIndex) =>
            attrData.value && (attrData.value.length > 0 || attrData.value > 0) ? (
              <Wrapper>
                <span className="cartProductAttrs pt-0">
                  <span>{attrData.attrname}</span>:{" "}
                  <span title={attrData.value}>
                    {attrData.attrname == "Size" || attrData.attrname == "Color" ? "" : product && product.currencyCode} {attrData.value} {attrData.measurementUnitName}
                  </span>{" "}
                </span>{" "}
              </Wrapper>
            ) : (
              ""
            )
          )}
      </div>
    );
  };

  durationAsString = (start, end) => {
    const duration = moment.duration(moment(end).diff(moment(start)));

    //Get Days
    const days = Math.floor(duration.asDays()); // .asDays returns float but we are interested in full days only
    const daysFormatted = days ? `${Math.abs(days)} days ` : ""; // if no full days then do not display it at all

    //Get Hours
    const hours = duration.hours();
    const hoursFormatted = `${Math.abs(hours)} hrs `;

    //Get Minutes
    const minutes = duration.minutes();
    const minutesFormatted = `${minutes}m`;

    return [daysFormatted, hoursFormatted].join("");
  };

  // Apply Filter Clear API Call
  handleFilterOrderClear = () => {
    const { totalOrdersRedux, _storeOrdersFunc } = this.props;
    let payload = {
      skip: 0,
      limit: 10,
    };

    getOrder(payload)
      .then((data) => {
        if (data.data) {
          let newOrders = data.data.data;
          _storeOrdersFunc(newOrders);
          // const { totalOrders, isApiCalling } = this.state;
          this.setState({
            // totalOrders: newOrders,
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
  // Sorting API Call
  handleFilter = (event, index) => {
    if (event == "99") {
      this.handleOrder(); // get all orders and return the flow.
      return;
    }

    let fromDate;
    let toDate = moment().unix();

    if (event == "1") {
      fromDate = moment().subtract(1, "months").unix();
    } else if (event == "3") {
      fromDate = moment().subtract(3, "months").unix();
    } else if (event == "12") {
      fromDate = moment().subtract(12, "months").unix();
    } else if (event == "13") {
      fromDate = moment().subtract(13, "months").unix();
    }

    this.setState(
      {
        startDate: fromDate,
        endDate: toDate,
        sortTime: index,
      },
      () => {
        this.handleFilterOrder(this.state.startDate, this.state.endDate, this.state.UserValue, this.state.SelectedType);
      }
    );
  };

  // Sorting Accroding to the Status
  handleSortFilter = (event, key) => {
    if (event == "99") {
      this.handleOrder(); // get all orders and return the flow.
    }
    this.setState({ SelectedType: event, sortStateValue: key });
    this.handleFilterOrder(this.state.startDate, this.state.endDate, this.state.UserValue, event);
  };

  // Search text API Call
  handleTextChange(event) {
    const usertext = event.target.value;
    this.setState({ UserValue: event.target.value, skip: 0, limit: 20 }, () => {
      this.handleFilterOrder(this.state.startDate, this.state.endDate, this.state.UserValue, this.state.SelectedType);
    });

    if (usertext && usertext.length > 0) {
      this.setState({ showClose: true });
    } else {
      this.setState({ showClose: false });
    }
  }

  // Apply Filter API Call
  handleFilterOrder = (startDate, endDate, Userinput, sort) => {
    const { totalOrdersRedux, _storeOrdersFunc } = this.props;
    this.setState({ OrderLoading: true, status: sort });

    let payload = {
      skip: this.state.skip,
      limit: this.state.limit,
      startorderTime: startDate,
      endorderTime: endDate,
      search: Userinput ? Userinput : "",
      status: sort,
    };

    getOrder(payload)
      .then((data) => {
        if (data.data) {
          let newOrders = data.data.data;
          _storeOrdersFunc(newOrders);
          // const { totalOrders, isApiCalling } = this.state;
          this.setState({
            OrderLoading: false,
            // totalOrders: newOrders,
            orderCount: data.data.count || 20,
            isApiCalling: false,
            noOrders: !totalOrdersRedux || (totalOrdersRedux && totalOrdersRedux.length < 1) ? true : false,
          });
        }
      })
      .catch((err) => {
        this.setState({
          noOrders: true,
          isApiCalling: false,
          OrderLoading: false,
        });
      });
  };

  getStoreLevelFinalPrice = (storeLevelAccounting) => {
    const { finalPrice } = storeLevelAccounting;
    return finalPrice;
  };

  getStoreLevelPriceCurrency = (storeLevelAccounting) => {
    const { currencyCode } = storeLevelAccounting;
    return currencyCode || DEFAULT_CURRENCY;
  };

  // Order Status Module
  getOrderStatus = (order) => {
    return order.status ? order.status.status : 99;
  };

  closeDrawer = () => {
    this.props._togglePickerBottomDrawer(false);
  };

  inputHandler = (e) => this.setState({ text: e.target.value });

  // Render Date
  renderDate = (input) => {
    if (parseInt(moment(input).format("D")) === parseInt(new Date().getDate())) {
      return "Today";
    } else if (parseInt(moment(input).format("D")) === parseInt(new Date().getDate() + 1)) {
      return "Tomorrow";
    } else {
      return moment(input).format("D");
    }
  };

  handleGetBillinAdressRegion = (emiratesCityId) => {
    let payload = {
      emirateId: emiratesCityId,
    };
    getEmirateRegion(payload).then((data) => {
      this.setState({ emirateBillinAdressRegion: data?.data?.data });
    });
  };

  handleGetDliveryAddressRegion = (emiratesCityId) => {
    let payload = {
      emirateId: emiratesCityId,
    };
    getEmirateRegion(payload).then((data) => {
      this.setState({ emirateDliveryAddressRegion: data?.data?.data });
    });
  };

  handleSortTime = () => {
    const { sortTime } = this.state;
    const { locale } = this.props;
    const SelectOrderTime = [
      { label: locale.OrderTime, value: "99" },
      { label: locale.Lastmonth, value: "1" },
      { label: locale.Last3months, value: "3" },
      { label: locale.Last12months, value: "12" },
      { label: locale.Last1year, value: "13" },
    ];
    return (
      <Wrapper>
        <div className="popularity_container">
          <div className="popularity_section">
            <div className="col-12 p-0">
              {SelectOrderTime && SelectOrderTime.length > 0
                ? SelectOrderTime.map((label, index) => {
                    return (
                      index !== 0 && (
                        <div
                          className="row px-2 py-1"
                          onClick={() => this.handleFilter(label.value, index)}
                          // onClick={() => handleSortChange(index)}
                        >
                          <div className="col-12 p-0 px-2">
                            <div className={`popularity_item_container ${sortTime == index ? "activeSort" : ""}`}>
                              <div className="popularity_item">
                                <a>{label.label}</a>
                              </div>
                            </div>
                          </div>
                        </div>
                      )
                    );
                  })
                : ""}
            </div>
          </div>

          <div class="tooltip__arrow"></div>
        </div>
      </Wrapper>
    );
  };
  handleSortContent = () => {
    const { sortStateValue } = this.state;
    const {locale} = this.props

    const TabLabels = [
      { label: locale.allOrders, value: "0" },
      { label: locale.OpenOrders, value: "12456" },
      { label: locale.CancelledOrders, value: "3" },
      { label: locale.CompletedOrders, value: "7" },
    ];
    return (
      <Wrapper>
        <div className="popularity_container">
          <div className="popularity_section">
            <div className="col-12 p-0">
              {TabLabels && TabLabels.length > 0
                ? TabLabels.map((label, index) => {
                    return (
                      <div
                        className="row px-2 py-1"
                        onClick={() => this.handleSortFilter(label.value, index)}
                        // onClick={() => handleSortChange(index)}
                      >
                        <div className="col-12 p-0 px-2">
                          <div className={`popularity_item_container ${sortStateValue == index ? "activeSort" : ""}`}>
                            <div className="popularity_item">
                              <a>{label.label}</a>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })
                : ""}
            </div>
          </div>

          <div class="tooltip__arrow"></div>
        </div>
      </Wrapper>
    );
  };

  render() {
    const { locale, totalOrdersRedux, pickerBottomDrawer, drawerData, slugData } = this.props;
    const { handleFilter, handleSortFilter } = this;
    const { value, totalOrders, selectedOrder, orderDetails, failedFetching, noOrders, showClose, selectedOrderForTrack, isSort, sortStateValue, isSortTime, emirateDliveryAddressRegion, emirateBillinAdressRegion, sortTime } = this.state;

    //  For Businesslocation
    const selectedRegionDelivery = emirateDliveryAddressRegion && emirateDliveryAddressRegion.filter((regionData) => regionData.RegionID == this.state.deliveryEmiratesRegionId);

    //  For Billing Location
    const selectedRegionBilling = emirateBillinAdressRegion && emirateBillinAdressRegion.filter((regionData) => regionData.RegionID == this.state.billingEmiratesRegionId);

    const productDetails = {
      Return_Initiated: [],
      notReturn_Initiated: [],
    };

    const productIdArray = slugData[2] && slugData[2].split("-");
    if (slugData && slugData.length == 3) {
      const productIdArray = slugData[2] && slugData[2].split("-");
      productIdArray[0] == "POID"
        ? ""
        : orderDetails &&
          orderDetails.storeOrders.forEach((store) => {
            const filter2 = { ...store, products: store.products.filter((product) => product.status.statusText === "Return Initiated") };

            const filter1 = { ...store, products: store.products.filter((product) => product.status.statusText !== "Return Initiated") };

            productDetails.Return_Initiated = [...productDetails.Return_Initiated, filter2];
            productDetails.notReturn_Initiated = [...productDetails.notReturn_Initiated, filter1];
          });
    }
    const currency = orderDetails && orderDetails.accounting ? orderDetails.accounting.currencySymbol : DEFAULT_CURRENCY_SYMBOL;
    const { deliveryAddress, billingAddress, pickupAddress } = orderDetails || {};
    const TabLabels = [
      { label: locale.allOrders, value: "99" },
      { label: locale.OpenOrders, value: "12456" },
      { label: locale.CancelledOrders, value: "3" },
      { label: locale.CompletedOrders, value: "7" },
    ];

    const SelectOrderTime = [
      { label: locale.OrderTime, value: "99" },
      { label: locale.Lastmonth, value: "1" },
      { label: locale.Last3months, value: "3" },
      { label: locale.Last12months, value: "12" },
      { label: locale.Last1year, value: "13" },
    ];
    const StatusOrder = <OrderStatus onClose={this.handleCloseDrawer} />;

    // Get Order Type
    const getschudleType = (SelectedOrder, orderDetails) => {
      let SelectedSeller = SelectedOrder && SelectedOrder.sellers && SelectedOrder.sellers[0] ? SelectedOrder.sellers[0] : "";

      let SelectedStoreSeller = SelectedOrder && SelectedOrder.storeOrders && SelectedOrder.storeOrders[0] ? SelectedOrder.storeOrders[0] : "";

      switch (SelectedSeller.bookingType) {
        case 1:
          return <p className="m-0 order_type">Get : {SelectedSeller.bookingTypeText} Delivery</p>;

        case 2:
          return <p className="m-0 order_type">Pickup Scheduled for - {formatOrderDatePickup(SelectedSeller && SelectedSeller.requestedForDelivery && SelectedSeller.requestedForDelivery.requestedTime)}</p>;

        case 3:
          return (
            <p className="m-0 order_type">
              Scheduled for - {this.renderDate(SelectedStoreSeller && SelectedStoreSeller.deliverySlotDetails && SelectedStoreSeller.deliverySlotDetails.startDateTime * 1000)}{" "}
              {moment(SelectedStoreSeller && SelectedStoreSeller.status && SelectedStoreSeller.status.updatedOnTimeStamp * 1000).format("MMM")}{" "}
              {`${moment(SelectedStoreSeller && SelectedStoreSeller.deliverySlotDetails && SelectedStoreSeller.deliverySlotDetails.startDateTime * 1000 - 19800000).format("h")}:${moment(
                SelectedStoreSeller && SelectedStoreSeller.deliverySlotDetails && SelectedStoreSeller.deliverySlotDetails.startDateTime * 1000 - 19800000
              ).format("mm")} ${moment(SelectedStoreSeller && SelectedStoreSeller.deliverySlotDetails && SelectedStoreSeller.deliverySlotDetails.startDateTime * 1000 - 19800000).format("A")}`}{" "}
              -{" "}
              {`${moment(SelectedStoreSeller && SelectedStoreSeller.deliverySlotDetails && SelectedStoreSeller.deliverySlotDetails.endDateTime * 1000 - 19800000).format("h")}:${moment(
                SelectedStoreSeller && SelectedStoreSeller.deliverySlotDetails && SelectedStoreSeller.deliverySlotDetails.endDateTime * 1000 - 19800000
              ).format("mm")} ${moment(SelectedStoreSeller && SelectedStoreSeller.deliverySlotDetails && SelectedStoreSeller.deliverySlotDetails.endDateTime * 1000 - 19800000).format("A")}`}
            </p>
          );
      }
    };

    return (
      <Wrapper>
        {this.state.expaionpanel ? (
          this.state.shown ? (
            <div>
              {/* <BuyAgain BuyAgain={this.state.BuyAgain} addToCart={this.addToCart} myCart={this.props.myCart} isMobile={this.props.isMobile} cartProducts={this.props.cartProducts} /> */}
              <div className="order_content">
                <div className="row">
                  <div className="col-12 col-sm-12 col-md-3 col-lg-2 col-xl-3">
                    <h3 className="Main_title">{locale.ORDERS}</h3>
                  </div>

                  <div className="col-12 col-sm-12 col-md-9 col-lg-10 col-xl-9 pb-3">
                    <div className="row py-3 justify-content-end align-items-center">
                      {/* Search Order Module API Call */}
                      <div className="col-5 position-relative d-flex searchinputBox">
                        <div>
                          <img src={SEARCH} className="search_icon" alt=""/>
                        </div>
                        <input type="seaRCH" placeholder={locale.Search} className="search_webproduct" id="UserInput" onChange={this.handleTextChange} />
                      </div>

                      {/* Order Status API Call */}
                      <div className="col-auto searchBar pl-5 pr-4 order_time_section">
                        <div className="filterList">
                        <NormalSelect
                            placeholder={locale?.SortbyType}
                            options={this.getFilterOptionPaylods()}
                            value={this.state.selectedDate}
                            onChange={this.handleFilter}
                          />
                        </div>
                      </div>

                      {/* Order Time Sorting API Call */}
                      <div className="col-auto searchBar mr-4 order_time_section">
                        <div className="filterList">
                        <NormalSelect
                            placeholder={locale.SortbyTime}
                            options={this.getSortByTimeOptionPaylods()}
                            value={this.state.selectedDate}
                            onChange={this.handleFilter}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Order loading and Order Data Module */}
                {this.state.OrderLoading ? (
                  <div className="order_loader">
                    <CircularProgress />
                  </div>
                ) : (
                  <div id="total-orders-section">
                    {totalOrdersRedux && totalOrdersRedux.length > 0 ? (
                      totalOrdersRedux.map((order, orderIndex) => (
                        <div className="col-12" key={orderIndex}>
                          <div
                            className="row ordercontainer"
                            // onClick={this.handleOrderDetail.bind(this, order)}
                          >
                            {/* Full order detail option */}
                            <div className="col-5">
                              <div className="orderid">
                                <span className="m-0 orderNum">
                                  <span>
                                    {"#"}
                                    {order.orderId}
                                  </span>
                                </span>
                                <p className="mt-1 m-0 orderTime">
                                  {locale.OrderedOn} {formatOrderDate(order.createdTimeStamp * 1000)} <span className="roundSeperator"></span>{" "}
                                  {order.storeOrders && order.storeOrders[0] && order.storeOrders[0].products ? order.storeOrders[0].products.length : 0} {locale.Products}
                                </p>
                              </div>
                            </div>
                            {/* </CustomLink> */}
                            <div className="col-2"></div>
                            <div className="col-5 text-right"></div>
                          </div>

                          {/* Order List Module */}
                          <OrderList
                            orders={order}
                            totalOrders={totalOrdersRedux}
                            currentOrder={order}
                            handleReorder={this.handleReorder}
                            handleReorderMaster={this.handleReorderMaster}
                            openTrackOrder={this.openTrackOrder}
                            storeOrderDetailsFunc={this.storeOrderDetailsFunc}
                            toggleStatusDrawer={this.toggleStatusDrawer}
                            StoreType={order.storeType}
                            handleOrderDetail={this.handleOrderDetail}
                          />
                        </div>
                      ))
                    ) : (
                      <EmptyOrders noOrders={noOrders} totalOrders={totalOrdersRedux} />
                    )}
                  </div>
                )}
              </div>
            </div>
          ) : //  Order Details Module
          orderDetails && selectedOrder ? (
            <div className="col-12 position-relative specificOrder ">
              <div className="row mb-3 align-items-center">
                <div className="col-6 text-right"></div>
              </div>
              {productIdArray[0] == "POID" ? (
                <>
                  <div className="row detilsordercontainer align-items-center border-bottom">
                    <div className="col-5">
                      <div className="orderid">
                        <span className="m-0 orderNum">
                          {locale.ORDERNO} : <span>{orderDetails && orderDetails?.products?.[0]?.productOrderId}</span>
                        </span>
                        <p className="mt-1 m-0 orderTime">
                        {locale.OrderedOn} {formatOrderDateUnix(selectedOrder?.timestamps?.completed)} <span className="roundSeperator"></span> {selectedOrder && selectedOrder?.products ? selectedOrder.products.length : 0} {locale.Products}
                        </p>
                      </div>
                      {/* storeType == 8 is for RetailMall */}
                      {selectedOrder && selectedOrder.storeType != 8 ? getschudleType(selectedOrder, orderDetails) : ""}
                    </div>
                    <div className="col text-right">
                      {this.getOrderStatus(selectedOrder) == CANCELLED || this.getOrderStatus(selectedOrder) == COMPLETED ? (
                        ""
                      ) : (
                        <>
                          {orderDetails?.products?.[0]?.campaignId?.length > 0 ? (
                            ""
                          ) : (
                            <Wrapper>
                              {this.getOrderStatus(selectedOrder) == NEW || this.getOrderStatus(selectedOrder) == ACCEPTED ? (
                                <CustomLink href={`${CANCEL_ORDER_URL}?productCancle=true&moid=${orderDetails.masterOrderId}&poid=${selectedOrder && selectedOrder?.products?.[0].productOrderId}`}>
                                  <button className="Cancel_order">
                                    <img src={MEOLAA_CROSS} width={16} className="pr-1" alt=""/> {locale.CancelOrder}
                                  </button>
                                </CustomLink>
                              ) : (
                                ""
                              )}
                            </Wrapper>
                          )}
                        </>
                      )}
                      <CustomLink href={ORDER_URL}>
                        <button className="close_button ml-3">{locale.CLOSE_BTN}</button>
                      </CustomLink>
                    </div>
                  </div>
                </>
              ) : (
                <div className="row detilsordercontainer align-items-center border-bottom">
                  <div className="col-5">
                    <div className="orderid">
                      <span className="m-0 orderNum">
                      {locale.ORDERNO} : <span>{selectedOrder.orderId}</span>
                      </span>
                      <p className="mt-1 m-0 orderTime">
                      {locale.OrderedOn} {formatOrderDate(selectedOrder.timeStampIso)} <span className="roundSeperator"></span>{" "}
                        {selectedOrder.storeOrders && selectedOrder.storeOrders[0] && selectedOrder.storeOrders[0].products ? selectedOrder.storeOrders[0].products.length : 0} {" "} {locale.Products}
                      </p>
                    </div>
                    {/* storeType == 8 is for RetailMall */}
                    {selectedOrder && selectedOrder.storeType != 8 ? getschudleType(selectedOrder, orderDetails) : ""}
                  </div>
                  <div className="col text-right">
                    {this.getOrderStatus(selectedOrder) == CANCELLED || this.getOrderStatus(selectedOrder) == COMPLETED ? (
                      ""
                    ) : (
                      <>
                        {this.getOrderStatus(selectedOrder) == NEW || this.getOrderStatus(selectedOrder) == ACCEPTED ? (
                          <CustomLink href={`${CANCEL_ORDER_URL}?moid=${selectedOrder.orderId}`}>
                            <button className="Cancel_order">
                              <img src={MEOLAA_CROSS} width={16} className="pr-1" alt=""/> {locale.CLOSE_BTN}
                            </button>
                          </CustomLink>
                        ) : (
                          ""
                        )}
                      </>
                    )}
                    <CustomLink href={ORDER_URL}>
                      <button className="close_button ml-3">{locale.CLOSE_BTN}</button>
                    </CustomLink>
                  </div>
                </div>
              )}

              {/* Address Module */}

              {/* Order Item List Module */}
              <div className="py-3 row ">
                <div className="col-8">
                  {orderDetails && orderDetails.orderType == 1 ? (
                    ""
                  ) : deliveryAddress || pickupAddress ? (
                    <div className="address_section row">
                      {orderDetails.deliveryType == 2 ? (
                        <>
                          <div className="col-6 border-right deliver_address">
                            <h5>{locale.PickupAddress}</h5>
                            <h6>
                              {pickupAddress.name ? (
                                pickupAddress.name
                              ) : (
                                <>
                                  {pickupAddress.firstName} {pickupAddress.lastName}
                                </>
                              )}
                            </h6>
                            {pickupAddress.emiratesCountryId == "971" ? (
                              <p className="address-data">
                                {pickupAddress.flatNumber && pickupAddress.flatNumber.length > 0 ? <>{pickupAddress.flatNumber}, </> : ""}
                                {pickupAddress.addLine1 && pickupAddress.addLine1.length > 0 ? <>{pickupAddress.addLine1}, </> : ""}
                                {pickupAddress.city && pickupAddress.city.length > 0 ? <>{pickupAddress.city}, </> : ""}
                                {pickupAddress.emiratesRegionName && pickupAddress.emiratesRegionName.length > 0 ? <>{pickupAddress.emiratesRegionName}, </> : ""}
                                {pickupAddress.postCode && pickupAddress.postCode.length > 0 ? <>{pickupAddress.postCode}, </> : ""}
                                {pickupAddress.country && pickupAddress.country.length > 0 ? <>{pickupAddress.country}</> : ""}.
                              </p>
                            ) : (
                              <p className="address-data">
                                {pickupAddress.flatNumber && pickupAddress.flatNumber.length > 0 ? <>{pickupAddress.flatNumber}, </> : ""}
                                {pickupAddress.addLine1 && pickupAddress.addLine1.length > 0 ? <>{pickupAddress.addLine1}, </> : ""}
                                {pickupAddress.locality && pickupAddress.locality.length > 0 ? <>{pickupAddress.locality}, </> : ""}
                                {pickupAddress.city && pickupAddress.city.length > 0 ? <>{pickupAddress.city}, </> : ""}
                                {pickupAddress.state && pickupAddress.state.length > 0 ? <>{pickupAddress.state}, </> : ""}
                                {pickupAddress.pincode && pickupAddress.pincode.length > 0 ? <>{pickupAddress.pincode}, </> : ""}
                                {pickupAddress.country && pickupAddress.country.length > 0 ? <>{pickupAddress.country}</> : ""}.
                              </p>
                            )}

                            {pickupAddress.landmark && pickupAddress.landmark.length > 0 ? <p className="m-0 mobile_address text-truncate">{locale.Landmark} : {pickupAddress.landmark}</p> : ""}
                            {pickupAddress?.mobileNumber ? (
                              <p>
                                {locale.Phone}: {pickupAddress.mobileNumberCode} {pickupAddress.mobileNumber}
                              </p>
                            ) : (
                              ""
                            )}
                          </div>
                        </>
                      ) : (
                        <>
                          {orderDetails?.products?.[0]?.campaignId?.length > 0 ? (
                            ""
                          ) : (
                            <Wrapper>
                              <div className="col-6 border-right deliver_address">
                                <h5>{locale.DeliveryAddress}</h5>
                                <h6>
                                  {deliveryAddress.name ? (
                                    deliveryAddress.name
                                  ) : (
                                    <>
                                      {deliveryAddress.firstName} {deliveryAddress.lastName}
                                    </>
                                  )}
                                </h6>
                                <p className="address-data">
                                  {deliveryAddress?.flatNumber} {deliveryAddress.addLine1} {deliveryAddress.addLine2 && deliveryAddress.addLine2.length > 0 ? deliveryAddress.addLine2 + "" : ""} {deliveryAddress?.locality},{" "}
                                  {deliveryAddress.city}, {deliveryAddress.state}, {selectedRegionDelivery?.[0]?.RegionName}, {deliveryAddress.pincode}, {deliveryAddress.country}.
                                </p>
                                {deliveryAddress.landmark && deliveryAddress.landmark.length > 0 ? <p className="m-0 mobile_address text-truncate">{locale.Landmark} : {deliveryAddress.landmark}</p> : ""}
                                <p>
                                {locale.Phone}: {deliveryAddress.mobileNumberCode} {deliveryAddress.mobileNumber}
                                </p>
                              </div>
                            </Wrapper>
                          )}
                        </>
                      )}

                      <div className="col-6 deliver_address">
                        <h5>{locale.BillingAddress}</h5>
                        <h6>
                          {billingAddress.name ? (
                            billingAddress.name
                          ) : (
                            <>
                              {billingAddress.firstName} {billingAddress.lastName}
                            </>
                          )}
                        </h6>
                        <p className="address-data">
                          {billingAddress?.flatNumber} {billingAddress.addLine1} {billingAddress.addLine2 && billingAddress.addLine2.length > 0 ? billingAddress.addLine2 + "" : ""} {billingAddress?.locality}, {billingAddress.city},{" "}
                          {billingAddress.state}, {selectedRegionBilling?.[0]?.RegionName}, {billingAddress.pincode}, {billingAddress.country}.
                        </p>
                        {billingAddress.landmark && billingAddress.landmark.length > 0 ? <p className="m-0 mobile_address text-truncate">{locale.Landmark} : {billingAddress.landmark}</p> : ""}
                        <p>
                        {locale.Phone}: {billingAddress.mobileNumberCode} {billingAddress.mobileNumber}
                        </p>
                      </div>
                    </div>
                  ) : (
                    ""
                  )}
                  {productIdArray[0] == "POID" ? (
                    <Wrapper>
                      <h4 className="productsHeading mb-4 p-0">{locale.PRODUCTS}</h4>
                      <div className="pb-2 row justify-content-center Cart_Continer">
                        <div className="col-12">
                          <div className="row">
                            {/* Product Details Module */}
                            {orderDetails && orderDetails.products.length > 0 ? (
                              orderDetails.products.map((product, productIndex) => (
                                <div className="col-12" style={{ width: "55vw" }}>
                                  <div className=" col-12 cart_box p-0">
                                  <div className="product_text">
                                      {locale.PRODUCTS}
                                      </div>
                                    <div className=" row align-items-center productRow 111">
                                      <div className="col-auto p-0 text-center"> 
                                        <img
                                          src={product.images ? product.images.small || product.images.thumbnail || product.images.image : PRODUCT_CART}
                                          onError={(e) => {
                                            e.target.onerror = null;
                                            e.target.src = PLACE_HOLDER2;
                                          }}
                                          className={"cartProductImage"}
                                          onClick={() => this.handleRoute(product, orderDetails)}
                                          style={{
                                            height: "110px",
                                            width: "156px",
                                            objectFit: "contain",
                                          }}
                                          alt=""
                                        />
                                      </div>
                                      <div className="col cartpro_header">
                                        <div className="m-0 row align-items-center">
                                          <div className="p-0 col-9 text-left">
                                            <h4 className="m-0" onClick={() => this.handleRoute(product, orderDetails)}>
                                              {product.name}
                                            </h4>
                                          </div>
                                          <div className="p-0 col-3 text-right">
                                            <OrderTrackingButtons
                                              totalOrders={totalOrders}
                                              product={product}
                                              fromDetails={true}
                                              handleReorder={this.handleReorder}
                                              handleReorderMaster={this.handleReorderMaster}
                                              openTrackOrder={this.openTrackOrder}
                                              toggleStatusDrawer={this.toggleStatusDrawer}
                                              storeOrderDetailsFunc={this.storeOrderDetailsFunc}
                                              insideOrder={true}
                                              orderData={orderDetails}
                                              StoreType={orderDetails.storeType}
                                              locale={locale}
                                            />
                                            {product.status && product.status.status == COMPLETED && product?.returnPolicy?.isReturn && moment().unix() < product?.returnApplicable ? (
                                              <CustomLink href={`/return-order?productReturn=true&moid=${orderDetails.masterOrderId}&poid=${orderDetails && orderDetails?.products?.[0].productOrderId}`}>
                                                <div className=" orderAction orderCancelBtn">Return</div>
                                              </CustomLink>
                                            ) : (
                                              ""
                                            )}
                                          </div>
                                        </div>

                                        <div className="cartpro_seller">
                                          <span>{locale?.productsold} :</span>{" "}
                                          <span
                                            style={{
                                              textTransform: "capitalize",
                                            }}
                                          >
                                            {orderDetails.storeName}
                                          </span>
                                        </div>
                                        {/* <p className="m-0 pr  oductColor">{product.color}</p> */}
                                        {this.getAttributes(product)}

                                        {getUserType() == DISTRIBUTOR_TYPE ? getDistributorData(product.quantity, product.accounting, product.packaging) : ""}

                                        <div className="row align-items-center">
                                          <div className="col-12">
                                            <p
                                              className="m-0 variants"
                                              style={{
                                                fontSize: "12px",
                                              }}
                                            >
                                              {locale?.Quantity}:{" "}
                                              {product.quantity ? (
                                                <span>
                                                  {product.quantity && product.quantity.value} {product.quantity && product.quantity.unit} (1 x {currency} {product?.sellerSingleUnitPrice?.subTotal})
                                                </span>
                                              ) : (
                                                0
                                              )}
                                            </p>
                                            {getUserType() == DISTRIBUTOR_TYPE ? getDistributorData(product.quantity, product.accounting, product.packaging) : ""}

                                            {product?.status?.status == CANCELLED && (product?.status?.updatedBy == "admin" || product?.status?.updatedBy == "manager" || product?.status?.updatedBy == "user") ? (
                                              <div className="p-0 col-12 my-3">
                                                <div className="Cancel_reason">
                                                  <h6 className="m-0">
                                                    {product?.status?.updatedBy == "user" ? "Customer Cancelled" : "Store Cancelled"} : {product?.quantity ? product.quantity.value : ""} Quantity
                                                  </h6>
                                                  {product?.reason && <p className="m-0">{locale?.Reason} : {product?.reason}</p>}
                                                </div>
                                              </div>
                                            ) : (
                                              ""
                                            )}
                                          </div>
                                          <div className="col-12 pt-2">
                                            <div className="row justify-content-between px-3">
                                              <div className="Product_Price">
                                                <span className="finalPrice">
                                                  {currency} {convertToFloat(product.accounting && product.accounting.finalUnitPrice, 2)}
                                                </span>

                                                {product.accounting && product.accounting.offerDiscount > 0 ? (
                                                  <p className="m-0 discountedPrice pl-2">
                                                    {currency} {convertToFloat(product.accounting && product.accounting.unitPriceWithTax, 2)}
                                                  </p>
                                                ) : (
                                                  ""
                                                )}
                                              </div>
                                              <div className="text-right">
                                                <p className="m-0 productCurrentStatus pl-3">{product.status ? product.status.statusText : ""}</p>
                                                {product.status && product.status.status == COMPLETED && product?.returnPolicy?.isReturn && moment().unix() < product?.returnApplicable ? (
                                                  // <span className="text-right d-flex returnAvaliable">
                                                  //   <span className="pr-1">
                                                  //     {/* Return Available Till : {" "} */}
                                                  //     Can be returned in
                                                  //   </span>{" "}
                                                  //   <span>{this.durationAsString(moment.unix(product?.returnApplicable).format("YYYY-MM-DD HH:mm"), moment(new Date()).format("YYYY-MM-DD HH:mm"))}</span>
                                                  // </span>
                                                  ""
                                                ) : (
                                                  ""
                                                )}
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              ))
                            ) : (
                              <div className="order_loader">
                                <CircularProgress />
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="col-12 pl-0">
                        {orderDetails && orderDetails.reasonData && orderDetails.reasonData.length > 0 ? (
                          <>
                            <div className="header_container__">
                              <h4 className="productsHeading">RETURN DETAILS</h4>
                            </div>
                            <div className="d-flex">
                              <div className="w-100 returnSection">
                                {orderDetails.reasonData.map((datas, index) => (
                                  <Wrapper>
                                    <div className="Save_module d-flex justify-content-between py-1">
                                      <div>
                                        <div className="">
                                          {datas.attributeType === 1 ? (
                                            <Wrapper>
                                              <span className="Quntity_module">
                                                <span key={index} className="ReasonDatas">
                                                  {datas.attributeName}{" "}
                                                </span>
                                              </span>
                                              <div className="">
                                                {datas &&
                                                  datas.data &&
                                                  datas.data.map((Reason, index) => <img src={Reason} width="80px" height={"80px"} alt={`return_img${index}`} style={{ margin: "10px 0px", objectFit: "cover", borderRadius: "8px" }} />)}
                                              </div>
                                            </Wrapper>
                                          ) : datas.attributeType === 2 ? (
                                            <Wrapper>
                                              <span className="Quntity_module">
                                                <span key={index} className="ReasonDatas">
                                                  {datas.attributeName}{" "}
                                                </span>{" "}
                                                :{" "}
                                              </span>
                                              <span style={{ color: "#707070", fontWeight: "500" }}>
                                                {datas &&
                                                  datas.data &&
                                                  datas.data.map((Reason, index) => (
                                                    <span key={index} className="ReasonDatas">
                                                      {Reason}{" "}
                                                    </span>
                                                  ))}
                                              </span>
                                            </Wrapper>
                                          ) : datas.attributeType === 3 ? (
                                            <Wrapper>
                                              <span className="Quntity_module">
                                                <span key={index} className="ReasonDatas">
                                                  {datas.attributeName}{" "}
                                                </span>
                                                :{" "}
                                              </span>
                                              <span style={{ color: "#707070", fontWeight: "500" }}>
                                                {datas &&
                                                  datas.data &&
                                                  datas.data.map((Reason, index) => (
                                                    <span key={index} className="ReasonDatas">
                                                      {Reason}{" "}
                                                    </span>
                                                  ))}
                                              </span>
                                            </Wrapper>
                                          ) : datas.attributeType === 4 ? (
                                            <Wrapper>
                                              <span className="Quntity_module">
                                                <span key={index} className="ReasonDatas">
                                                  {datas.attributeName}{" "}
                                                </span>
                                              </span>
                                              <div className="pt-2">{datas && datas.data && datas.data.map((items, index) => <video src={items} width="100%" height="200px" controls />)}</div>
                                            </Wrapper>
                                          ) : datas.attributeType === 5 ? (
                                            <Wrapper>
                                              <span className="Quntity_module">
                                                <span key={index} className="ReasonDatas">
                                                  {datas.attributeName}{" "}
                                                </span>
                                                :{" "}
                                              </span>
                                              <span style={{ color: "#707070", fontWeight: "500" }}>
                                                {datas &&
                                                  datas.data &&
                                                  datas.data.map((Reason, index) => (
                                                    <span key={index} className="ReasonDatas">
                                                      {Reason}{" "}
                                                    </span>
                                                  ))}
                                              </span>
                                            </Wrapper>
                                          ) : datas.attributeType === 6 ? (
                                            <Wrapper>
                                              <span className="Quntity_module">
                                                <span key={index} className="ReasonDatas">
                                                  {datas.attributeName}{" "}
                                                </span>
                                                :{" "}
                                              </span>
                                              <span style={{ color: "#707070", fontWeight: "500" }}>
                                                {datas &&
                                                  datas.data &&
                                                  datas.data.map((Reason, index) => (
                                                    <span key={index} className="ReasonDatas">
                                                      {Reason}{" "}
                                                    </span>
                                                  ))}
                                              </span>
                                            </Wrapper>
                                          ) : (
                                            ""
                                          )}
                                        </div>
                                      </div>
                                    </div>
                                  </Wrapper>
                                ))}
                              </div>
                            </div>
                          </>
                        ) : (
                          ""
                        )}
                      </div>
                    </Wrapper>
                  ) : (
                    <Wrapper>
                      {productDetails.notReturn_Initiated.filter((data) => data.products && data.products.length > 0).length > 0 ? (
                        <Wrapper>
                          <h4 className="productsHeading">{locale.PRODUCTS}</h4>
                          <div className="pb-2 row justify-content-center Cart_Continer">
                            <div className="col-12">
                              <div className="row">
                                {/* Product Details Module */}
                                {productDetails.notReturn_Initiated && productDetails.notReturn_Initiated.length > 0 ? (
                                  productDetails.notReturn_Initiated.map(
                                    (orderData, orderDataIndex) =>
                                      orderData.products &&
                                      orderData.products.length > 0 &&
                                      orderData.products.map((product, productIndex) => (
                                        <div className="col-12" style={{ width: "55vw" }}>
                                          <div className="border col-12 cart_box">
                                            <div className="py-3 row align-items-center productRow 222">
                                              <div className="col-auto p-0 text-center">
                                                <img
                                                  src={product.images ? product.images.small || product.images.thumbnail || product.images.image : PRODUCT_CART}
                                                  onError={(e) => {
                                                    e.target.onerror = null;
                                                    e.target.src = PLACE_HOLDER2;
                                                  }}
                                                  className={"cartProductImage"}
                                                  onClick={() => this.handleRoute(product, orderData)}
                                                  style={{
                                                    height: "164px",
                                                    width: "156px",
                                                    objectFit: "contain",
                                                  }}
                                                  alt=""
                                                />
                                              </div>
                                              <div className="col cartpro_header">
                                                <div className="m-0 row align-items-center">
                                                  <div className="p-0 col-9 text-left">
                                                    <h4 className="m-0" onClick={() => this.handleRoute(product, orderData)}>
                                                      {product.name}
                                                    </h4>
                                                  </div>
                                                  <div className="p-0 col-3 text-right">
                                                    <OrderTrackingButtons
                                                      totalOrders={totalOrders}
                                                      product={product}
                                                      fromDetails={true}
                                                      handleReorder={this.handleReorder}
                                                      handleReorderMaster={this.handleReorderMaster}
                                                      openTrackOrder={this.openTrackOrder}
                                                      toggleStatusDrawer={this.toggleStatusDrawer}
                                                      storeOrderDetailsFunc={this.storeOrderDetailsFunc}
                                                      insideOrder={true}
                                                      orderData={orderData}
                                                      StoreType={orderDetails.storeType}
                                                    />
                                                    {product.status && product.status.status == COMPLETED && product?.returnPolicy?.isReturn && moment().unix() < product?.returnApplicable ? (
                                                      <CustomLink href={`/return-order?moid=${orderDetails.orderId}&poid=${product?.productOrderId}`}>
                                                        <div className=" orderAction orderCancelBtn">{locale.Return}</div>
                                                      </CustomLink>
                                                    ) : (
                                                      ""
                                                    )}
                                                  </div>
                                                </div>

                                                <div className="cartpro_seller pt-2">
                                                  <span>{locale.productsold} :</span>{" "}
                                                  <span
                                                    style={{
                                                      textTransform: "capitalize",
                                                    }}
                                                  >
                                                    {orderData.storeName}
                                                  </span>
                                                </div>
                                                {/* <p className="m-0 pr  oductColor">{product.color}</p> */}
                                                {this.getAttributes(product)}

                                                {getUserType() == DISTRIBUTOR_TYPE ? getDistributorData(product.quantity, product.accounting, product.packaging) : ""}

                                                <div className="row align-items-center">
                                                  <div className="col-12">
                                                    <p
                                                      className="m-0 variants"
                                                      style={{
                                                        fontSize: "12px",
                                                      }}
                                                    >
                                                      {locale.Quantity}:{" "}
                                                      {product.quantity ? (
                                                        <span>
                                                          {product.quantity && product.quantity.value} {product.quantity && product.quantity.unit} (1 x {currency} {product?.sellerSingleUnitPrice?.subTotal})
                                                        </span>
                                                      ) : (
                                                        0
                                                      )}
                                                    </p>
                                                    {getUserType() == DISTRIBUTOR_TYPE ? getDistributorData(product.quantity, product.accounting, product.packaging) : ""}

                                                    {/* Cancle Order Reason Module */}
                                                    {product.status && product.status.status == CANCELLED && product.status.updatedBy == "user" ? (
                                                      <div className="p-0 col-12 my-3">
                                                        <div className="Cancel_reason">
                                                          <h6 className="m-0">{locale.CustomerCancelled} : {product && product.quantity ? product.quantity.value : ""} Quantity</h6>
                                                          {product && product.reason && <p className="m-0">{locale.Reason} : {product.reason}</p>}
                                                        </div>
                                                      </div>
                                                    ) : (
                                                      ""
                                                    )}

                                                    {product.status && product.status.status == CANCELLED && product.status.updatedBy == "admin" ? (
                                                      <div className="p-0 col-12 my-3">
                                                        <div className="Cancel_reason">
                                                          <h6 className="m-0">{locale.StoreCancelled} : {product && product.quantity ? product.quantity.value : ""} Quantity</h6>
                                                          <p className="m-0">{locale.Reason} : {product.reason}</p>
                                                        </div>
                                                      </div>
                                                    ) : (
                                                      ""
                                                    )}
                                                  </div>
                                                  <div className="col-12 pt-2">
                                                    <div className="row justify-content-between px-3">
                                                      <div className="Product_Price">
                                                        <span className="finalPrice">
                                                          {currency} {convertToFloat(product.accounting && product.accounting.finalUnitPrice, 2)}
                                                        </span>

                                                        {product.accounting && product.accounting.offerDiscount > 0 ? (
                                                          <p className="m-0 discountedPrice pl-2">
                                                            {currency} {convertToFloat(product.accounting && product.accounting.unitPriceWithTax, 2)}
                                                          </p>
                                                        ) : (
                                                          ""
                                                        )}
                                                      </div>
                                                      <p className="m-0 productCurrentStatus pl-3">{product.status ? product.status.statusText : ""}</p>
                                                    </div>
                                                  </div>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                        // </a>
                                        // </CustomLink>
                                      ))
                                  )
                                ) : (
                                  <div className="order_loader">
                                    <CircularProgress />
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        </Wrapper>
                      ) : (
                        ""
                      )}
                      {productDetails.Return_Initiated.filter((data) => data.products && data.products.length > 0).length > 0 ? (
                        <Wrapper>
                          <h4 className="productsHeading pt-3">{locale.RETURNPRODUCTS}</h4>
                          <div className="pb-2 row justify-content-center Cart_Continer">
                            <div className="col-12">
                              <div className="row">
                                {/* Product Details Module */}
                                {productDetails.Return_Initiated && productDetails.Return_Initiated.length > 0 ? (
                                  productDetails.Return_Initiated.map(
                                    (orderData, orderDataIndex) =>
                                      orderData.products &&
                                      orderData.products.length > 0 &&
                                      orderData.products.map((product, productIndex) => (
                                        <div className="col-12" style={{ width: "55vw" }}>
                                          <div className="border col-12 cart_box">
                                            <div className="py-3 row align-items-center productRow 333">
                                              <div className="col-auto p-0 text-center">
                                                <img
                                                  src={product.images ? product.images.small || product.images.thumbnail || product.images.image : PRODUCT_CART}
                                                  onError={(e) => {
                                                    e.target.onerror = null;
                                                    e.target.src = PLACE_HOLDER2;
                                                  }}
                                                  className={"cartProductImage"}
                                                  onClick={() => this.handleRoute(product, orderData)}
                                                  style={{
                                                    height: "164px",
                                                    width: "156px",
                                                    objectFit: "contain",
                                                  }}
                                                  alt=""
                                                />
                                              </div>
                                              <div className="col cartpro_header">
                                                <div className="m-0 row align-items-center">
                                                  <div className="p-0 col-9 text-left">
                                                    <h4 className="m-0" onClick={() => this.handleRoute(product, orderData)}>
                                                      {product.name}
                                                    </h4>
                                                  </div>
                                                  <div className="p-0 col-3 text-right">
                                                    <OrderTrackingButtons
                                                      totalOrders={totalOrders}
                                                      product={product}
                                                      fromDetails={true}
                                                      handleReorder={this.handleReorder}
                                                      handleReorderMaster={this.handleReorderMaster}
                                                      openTrackOrder={this.openTrackOrder}
                                                      toggleStatusDrawer={this.toggleStatusDrawer}
                                                      storeOrderDetailsFunc={this.storeOrderDetailsFunc}
                                                      insideOrder={true}
                                                      orderData={orderData}
                                                      StoreType={orderDetails.storeType}
                                                    />
                                                    {product.status && product.status.status == COMPLETED && product?.returnPolicy?.isReturn && moment().unix() < product?.returnApplicable ? (
                                                      <CustomLink href={`/return-order?moid=${orderDetails.orderId}&poid=${product?.productOrderId}`}>
                                                        <div className=" orderAction orderCancelBtn">{locale.Return}</div>
                                                      </CustomLink>
                                                    ) : (
                                                      ""
                                                    )}
                                                  </div>
                                                </div>

                                                <div className="cartpro_seller pt-2">
                                                  <span>{locale.productsold} :</span>{" "}
                                                  <span
                                                    style={{
                                                      textTransform: "capitalize",
                                                    }}
                                                  >
                                                    {orderData.storeName}
                                                  </span>
                                                </div>
                                                {/* <p className="m-0 pr  oductColor">{product.color}</p> */}
                                                {this.getAttributes(product)}

                                                {getUserType() == DISTRIBUTOR_TYPE ? getDistributorData(product.quantity, product.accounting, product.packaging) : ""}

                                                <div className="row align-items-center">
                                                  <div className="col-12">
                                                    <p
                                                      className="m-0 variants"
                                                      style={{
                                                        fontSize: "12px",
                                                      }}
                                                    >
                                                      {locale.Quantity}:{" "}
                                                      {product.quantity ? (
                                                        <span>
                                                          {product.quantity && product.quantity.value} {product.quantity && product.quantity.unit} (1 x {currency} {product?.sellerSingleUnitPrice?.subTotal})
                                                        </span>
                                                      ) : (
                                                        0
                                                      )}
                                                    </p>
                                                    {getUserType() == DISTRIBUTOR_TYPE ? getDistributorData(product.quantity, product.accounting, product.packaging) : ""}

                                                    {/* Cancle Order Reason Module */}
                                                    {product.status && product.status.status == CANCELLED && product.status.updatedBy == "user" ? (
                                                      <div className="p-0 col-12 my-3">
                                                        <div className="Cancel_reason">
                                                          <h6 className="m-0">{locale.CustomerCancelled} : {product && product.quantity ? product.quantity.value : ""} {locale.Quantity}</h6>
                                                          {product && product.reason && <p className="m-0">{locale.Reason} : {product.reason}</p>}
                                                        </div>
                                                      </div>
                                                    ) : (
                                                      ""
                                                    )}

                                                    {product.status && product.status.status == CANCELLED && product.status.updatedBy == "admin" ? (
                                                      <div className="p-0 col-12 my-3">
                                                        <div className="Cancel_reason">
                                                          <h6 className="m-0">{locale.StoreCancelled} : {product && product.quantity ? product.quantity.value : ""} {locale.Quantity}</h6>
                                                          <p className="m-0">{locale.Reason} : {product.reason}</p>
                                                        </div>
                                                      </div>
                                                    ) : (
                                                      ""
                                                    )}
                                                  </div>
                                                  <div className="col-12 pt-2">
                                                    <div className="row justify-content-between px-3">
                                                      <div className="Product_Price">
                                                        <span className="finalPrice">
                                                          {currency} {convertToFloat(product.accounting && product.accounting.finalUnitPrice, 2)}
                                                        </span>

                                                        {product.accounting && product.accounting.offerDiscount > 0 ? (
                                                          <p className="m-0 discountedPrice pl-2">
                                                            {currency} {convertToFloat(product.accounting && product.accounting.unitPriceWithTax, 2)}
                                                          </p>
                                                        ) : (
                                                          ""
                                                        )}
                                                      </div>
                                                      <p className="m-0 productCurrentStatus pl-3">{product.status ? product.status.statusText : ""}</p>
                                                    </div>
                                                  </div>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                        // </a>
                                        // </CustomLink>
                                      ))
                                  )
                                ) : (
                                  <div className="order_loader">
                                    <CircularProgress />
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        </Wrapper>
                      ) : (
                        ""
                      )}
                    </Wrapper>
                  )}
                </div>
                {orderDetails?.products?.length > 0 && orderDetails?.products?.[0].status.status == 3 ? (
                  ""
                ) : (
                  <div className="pl-0 col-4 product_information_main_section">
                    <h4 className="productsHeading">{locale.PAYMENTINFORMATION}</h4>
                    <div>
                      {/* Product Cart Pricing Module */}
                      <div className="col-12 cart_box">
                        <div className="pt-3">
                          <div className="row cart_pricing">
                            <div className="col-6 text-left">
                              <p className="m-0 pl-0">{locale.Subtotal}</p>
                            </div>
                            <div className="col-6 text-right">
                              <p className="m-0">
                                {currency} {convertToFloat(orderDetails.accounting && orderDetails.accounting.finalUnitPrice, 2)}
                              </p>
                            </div>
                          </div>

                          {orderDetails && orderDetails.orderType == 1 ? (
                            " "
                          ) : (
                            // Shipping Fees Moduule
                            ""
                            // <div className="row cart_pricing">
                            //   <div className="col-6 text-left">
                            //     <p className="m-0">{locale.ShippingFees}</p>
                            //   </div>
                            //   <div className="col-6 text-right">
                            //     <p className="m-0">
                            //       {currency} {convertToFloat(orderDetails.accounting && orderDetails.accounting.deliveryFee, 2)}
                            //     </p>
                            //   </div>
                            // </div>
                          )}
                        </div>
                        {orderDetails.accounting && orderDetails.accounting.promoDiscount > 0 ? (
                          <div className="row cart_pricing">
                            <div className="col-6 text-left">
                              <p className="m-0">{locale.PromoDiscount}</p>
                            </div>
                            <div className="col-6 text-right">
                              <p className="m-0">
                                {currency} {convertToFloat(orderDetails.accounting && orderDetails.accounting.promoDiscount, 2)}
                              </p>
                            </div>
                          </div>
                        ) : (
                          ""
                        )}
                        {orderDetails && orderDetails.accounting && orderDetails.accounting.tax && orderDetails.accounting.tax.length > 0 ? <div className="row cart_pricing"></div> : ""}

                        {orderDetails && orderDetails
                          ? orderDetails.accounting && orderDetails.accounting.tax && orderDetails.accounting.tax.length > 0
                            ? orderDetails.accounting.tax.map((producttax) => (
                                <Wrapper>
                                  <div className="row cart_pricing">
                                    <div className="col-6 text-left">
                                      <p className="m-0">{producttax && producttax.taxName}</p>
                                    </div>
                                    <div className="col-6 text-right">
                                      <p className="m-0">
                                        {currency} {convertToFloat(producttax && producttax.totalValue, 2)}
                                      </p>
                                    </div>
                                  </div>
                                </Wrapper>
                              ))
                            : ""
                          : ""}

                        <div className="p-0 mb-2 col-12 cart_Total">
                          <div className="py-2 row">
                            <div className="col-6 text-left">
                              <p className="m-0">{locale.orderTotal}</p>
                            </div>
                            <div className="col-6 text-right">
                              <p className="m-0">
                                {currency} {convertToFloat(orderDetails.accounting && orderDetails.accounting.finalTotal, 2)}
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* Your Saving Module */}
                        {orderDetails && orderDetails ? (
                          orderDetails.accounting && orderDetails.accounting.offerDiscount && orderDetails.accounting.offerDiscount > 0 ? (
                            <div className="row cart_pricing total_saving">
                              <div className="col-6 text-left">
                                <p className="m-0 youSavedCaption youSavedAmount">{locale.YouSaved}</p>
                              </div>
                              <div className="col-6 text-right">
                                <p className="m-0 youSavedAmount">
                                  {currency} {convertToFloat(orderDetails.accounting.offerDiscount, 2)}
                                </p>
                              </div>
                            </div>
                          ) : (
                            ""
                          )
                        ) : (
                          ""
                        )}
                      </div>
                    </div>

                    <h4 className="productsHeading mt-4">{locale.GRANDTOTAL}</h4>
                    <div>
                      {/* Product Cart Pricing Module */}
                      <div className="col-12 cart_box">
                        <div className="py-3 d-flex justify-content-between">
                          {orderDetails.deliveryType == 2 ? (
                            <>
                              {orderDetails.paymentType == 1 && orderDetails.payByWallet ? (
                                <p className="mb-1">{`${locale.PaidByOnline} ${orderDetails.transactionTypeText ? `( ${orderDetails.transactionTypeText} ) ` : ``} + ${locale.wallet}`}</p>
                              ) : orderDetails.paymentType == 1 ? (
                                <p className="mb-1">{`${locale.PaidByOnline} ${orderDetails.transactionTypeText ? `( ${orderDetails.transactionTypeText} )` : ``}`}</p>
                              ) : orderDetails.paymentType == 2 && orderDetails.payByWallet ? (
                                <p className="mb-1">{`${locale.PaidByCash} + ${locale.wallet}`}</p>
                              ) : orderDetails.paymentType == 2 ? (
                                <p className="mb-1">{`${locale.PaidByCash}`}</p>
                              ) : (
                                "Wallet"
                              )}
                              <p>
                                {currency} {convertToFloat(orderDetails.accounting && orderDetails.accounting.finalTotal, 2)}
                              </p>
                            </>
                          ) : (
                            <>
                              {orderDetails && orderDetails.accounting && orderDetails.accounting.payBy && orderDetails.accounting.payBy.card && orderDetails.accounting.payBy.card > 0 ? (
                                <div className="row m-0 w-100 cart_pricing">
                                  <div className="col-6 text-left pl-0">
                                    <p className="m-0" style={{ fontSize: "14px"}}>
                                      {" "}
                                      {orderDetails.paymentTypeText == "Online Payment + Wallet" ? "Online Payment" : orderDetails.paymentTypeText} ({orderDetails.transactionTypeText})
                                    </p>
                                  </div>
                                  <div className="col-6 text-right pr-0">
                                    <p className="m-0">
                                      {currency} {convertToFloat(orderDetails.accounting.payBy.card, 2)}
                                    </p>
                                  </div>
                                </div>
                              ) : (
                                ""
                              )}

                              {orderDetails && orderDetails.accounting && orderDetails.accounting.payBy && orderDetails.accounting.payBy.cash && orderDetails.accounting.payBy.cash > 0 ? (
                                <div className="row m-0 w-100 cart_pricing">
                                  <div className="col-6 text-left pl-0">
                                    <p className="m-0">{orderDetails?.orderStatus && orderDetails?.orderStatus[5]?.time ? `${locale.PaidByCash}` : `${locale.PaidByCash}`}</p>
                                  </div>
                                  <div className="col-6 text-right pr-0">
                                    <p className="m-0">
                                      {currency} {orderDetails.accounting.payBy.cash ? convertToFloat(orderDetails.accounting.payBy.cash, 2) : 0.0}
                                    </p>
                                  </div>
                                </div>
                              ) : (
                                ""
                              )}

                              {orderDetails && orderDetails.accounting && orderDetails.accounting.payBy && orderDetails.accounting.payBy.rewardWallet && orderDetails.accounting.payBy.rewardWallet > 0 ? (
                                <div className="row cart_pricing">
                                  <div className="col-6 text-left">
                                    <p className="m-0">{locale.PaidByRewardPoint}</p>
                                  </div>
                                  <div className="col-6 text-right">
                                    <p className="m-0">
                                      {currency} {orderDetails.accounting.payBy.rewardWallet ? convertToFloat(orderDetails.accounting.payBy.rewardWallet, 2) : 0.0}
                                    </p>
                                  </div>
                                </div>
                              ) : (
                                ""
                              )}

                              {orderDetails && orderDetails.accounting && orderDetails.accounting.payBy && orderDetails.accounting.payBy.wallet && orderDetails.accounting.payBy.wallet > 0 ? (
                                <div className="row cart_pricing">
                                  <div className="col-6 text-left">
                                    <p className="m-0">{locale.PaidByWallet}</p>
                                  </div>
                                  <div className="col-6 text-right">
                                    <p className="m-0">
                                      {currency} {orderDetails.accounting.payBy.wallet ? convertToFloat(orderDetails.accounting.payBy.wallet, 2) : 0.0}
                                    </p>
                                  </div>
                                </div>
                              ) : (
                                ""
                              )}
                            </>
                          )}
                        </div>

                        {/* Final Total Module */}
                        <div className="p-0 mb-2 col-12 cart_Total">
                          <div className="py-2 row">
                            <div className="col-6 text-left">
                              <p className="m-0">{locale.Total}</p>
                            </div>
                            <div className="col-6 text-right">
                              <p className="m-0">
                                {currency} {convertToFloat(orderDetails.accounting && orderDetails.accounting.finalTotal, 2)}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : failedFetching ? (
            <div>
              {/* Order Error Module */}
              <h4>{locale.ordererror}</h4>
            </div>
          ) : (
            <div className="order_loader">
              <CircularProgress />
            </div>
          )
        ) : (
          " "
        )}

        {/* Single Product Track Order Module */}
        {this.state.trackorder ? (
          <MainDrawer open={this.state.trackorder} onClose={this.closeTrackOrder}>
            <TrackOrder selectedOrderForTrack={selectedOrderForTrack} onClose={this.closeTrackOrder} />
          </MainDrawer>
        ) : (
          ""
        )}

        {/* Order Status Drawer Module */}
        <MainDrawer open={this.state.OrderDetail} onClose={this.handleCloseOrder}>
          {StatusOrder}
        </MainDrawer>

        {/* Order Tracking Drawr Module */}
        <MainDrawer open={this.state.statusDrawer} onClose={this.toggleStatusDrawer}>
          <OrderDrawer
            storeMainOrderObject={this.state.storeMainOrderObject}
            storeOrderDetails={this.state.storeOrderDetails}
            productCount={this.state.productCount}
            orderStatus={this.state.orderStatus}
            onClose={this.toggleStatusDrawer}
            open={this.state.statusDrawer}
          />
        </MainDrawer>

        {/* Cart Drawer Module */}
        <CartDrawer open={this.state.cartOpen} onClose={this.handleCart}>
          <CartIndex myCart={this.props.myCart} onClose={this.handleCart} cartProducts={this.props.cartProducts} />
        </CartDrawer>

        <style jsx>{`
          .prow:hover {
            cursor: pointer;
          }

          .order_loader {
            height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
          }

          // .border {
          // border: 0.5px solid #f0f0f1 !important;
          // }

          .Main_title {
            margin: 0.317vw 0;
            font-size: 20px;
            font-family: ${FONT_FAMILY2};
          }
  
          .address_section{
            border-bottom: 1px solid #dee2e6;
            margin-bottom:20px;
            padding-bottom:20px;
        }

          .orderTime {
            font-size: 0.79vw !important;
          }

          .main_order {
            color: ${BLACK_COLOR} !important;
          }

          :global(.cartProductAttrs) {
            margin: 0;
            font-size: 11px !important;
            text-transform: capitalize;
            display: block;
            color: #b6b8ce;
          }

          .specificOrder .productsHeading {
            font-size: 18px;
            //font-weight: 600;
            text-transform: uppercase;
            font-family: ${FONT_FAMILY2};
          }
          .product_text{
            font-size: 12px;
            text-transform: uppercase;
            background: #C00AD82B;
            display: inline-block;
            padding: 5px 50px;
            color: #C00AD8;
            text-align: center;
            font-family: ${FONT_FAMILY2};

          }
          .productsHeading{
            padding-left:15px;
          }

          .Cancel_reason {
            background: #ffbfc7;
            border: 1px solid red;
            padding: 10px 15px;
            font-size: 13px;
          }

          .Cancel_reason > p {
            color: #000 !important;
          }

          .cart_box p {
            font-size: 12px !important;
          }

          .cart_box .variants {
            font-size: 0.724vw !important;
            color: #b6b8ce;
          }

          .roundSeperator {
            height: 8px;
            width: 8px;
            background: ${GREY_VARIANT_5};
            display: inline-block;
            border-radius: 50%;
            margin: 0px 5px;
          }

          .youSavedAmount {
            color: green !important;
          }

          .order_content {
            padding: 0px 10px 0px !important;
          }
          .order_time_section{
            text-transform: uppercase;
            font-family:${FONT_FAMILY3_REGULAR}
            font-size: 16px;
          }

          .filter_wishlist {
            font-size: 13px;
            border: 1.5px solid #bbb;
            height: 30px;
            border-radius: 7px;
            width: 100%;
            padding: 0 10px;
          }

          .filter_wishlist > option {
            padding: 0 10px !important;
            font-size: 13px !important;
          }

          .close_order {
            background: no-repeat;
            border: none;
            cursor: pointer;
            font-size: 12px;
          }

          .myorder_detail {
            color: #989898;
            font-size: 12px;
            margin-bottom: 0px;
          }

          .returnAvaliable {
            background: #f7f8ff;
            padding: 5px;
          }

          .discountedPriceoff {
            font-size: 13px;
            color: #527d47;
          }

          .orderType {
            text-transform: capitalize;
          }

          .deliver_address h5 {
            font-size: 16px;
            font-family: ${FONT_FAMILY2};
            margin-bottom: 15px;
            text-transform: uppercase;
            
          }

          .search_icon {
            width: 1.317vw;
            height: 0.987vw;
            opacity: 0.7;
          }

          .close_icon {
            position: absolute;
            right: 8px;
            top: 7px;
            width: 14px;
          }

          .search_webproduct {
            background: white;
            height: 2.304vw;
            border: none;
            width: 100%;
            font-size: 0.79vw;
            text-transform: uppercase;
            color:#B6B8CC;
            fonts-family:${FONT_FAMILY_NEWS}
          }

          .borderBottom {
            border-bottom: 1px solid #e7e9fa;
          }

          .searchinputBox {
            border: 1px solid rgb(187, 187, 187);
            border-radius: 4px;
            align-items: center;
          }

          .deliver_address h6 {
            font-size: 15px;
            margin-bottom: 10px;
            text-transform: capitalize;
            font-family: ${FONT_FAMILY2};
          }

          .linkarchor {
            text-decoration: none;
            color: #000;
          }

          .deliver_address p {
            font-size: 13px;
            margin: 0;
            color:#333333;
            font-family: ${FONT_FAMILY_NEWS}
          }

          .address-data {
            margin: 10px 0 !important;
          }

          #total-orders-section {
            padding-bottom: 40px;
          }

          .Cancel_order {
            text-transform: uppercase;
            color: #464646;
            font-size: 14px;
            border: 1px solid rgb(202, 202, 202);
            background: rgb(255, 255, 255);
            padding: 10px 15px;
            text-decoration: none;
            font-family: ${FONT_FAMILY2};
            border-radius: 4px;
         
            
          }
          .close_button {
            color: #464646;
            background: white;
            padding: 10px 44px;
            border: 1px solid #F6CD46;
            font-size: 14px;
            font-family: ${FONT_FAMILY2};
            border-radius: 4px;
            
          }
          .productCurrentStatus {
            font-size: 12px;
            text-transform: uppercase;
            // font-weight: 500;
            color: purple !important;
          }

          :global(.order_type) {
            font-size: 13px;
            color: black;
            margin-top: 5px !important;
          }

          .order_status {
            font-weight: 400;
            font-size: 10px;
            color: rgb(153, 153, 153);
          }

          .track_btn {
            background: #fff;
            color: #6f6fd1;
            padding: 3px 15px;
            border: 1px solid #6f6fd1;
            font-size: 16px;
          }

          .track_btn > i {
            font-size: 12px;
            margin-right: 5px;
          }

          .mainstore_total {
            font-size: 15px;
          }

          .mainstore_total span {
            //font-weight: 600;
          }

          .store_name {
            font-size: 14px;
            color: rgb(0, 0, 0);
            // font-weight: normal;
            text-transform: capitalize;
          }

          .edit_profile {
            position: absolute;
            top: 15px;
            right: 30px;
          }

          .edit_profile button {
            background: transparent none repeat scroll 0% 0%;
            border: 2px solid ${THEME_COLOR};
            color: ${THEME_COLOR};
            // font-weight: normal;
            padding: 5px 25px;
          }

          .detilsordercontainer {
            cursor: pointer;
            background: #f7f8ff;
            padding: 20px 0px;
          }

          .ordercontainer {
            background: #f7f8ff;
            padding: 1.317vw 0;
            cursor: pointer;
            align-items: center;
          }

          .orderdetails {
            background: #ffffff;
          }

          .orderid .orderNum {
            font-family: ${FONT_FAMILY3_REGULAR};
            font-size: 18px;
          }

          .orderid .orderNum span {
            color: ${BLACK_COLOR};
            font-family: ${FONT_FAMILY2};
            font-size: 16px;
          }

          .orderid p:nth-child(2) {
            color:#9699B6;
            font-size: 13px;
            font-family: ${FONT_FAMILY_NEWS}
          }

          .orderprice p:nth-child(1) {
            // font-weight: 500;
            font-size: 14px;
            font-family: ${FONT_FAMILY_LIGHT};
          }

          .orderprice a {
            color: ${THEME_COLOR};
            font-size: 12px;
            cursor: pointer;
            font-family: ${FONT_FAMILY_LIGHT};
          }

          .storename p:nth-child(1) {
            font-size: 15px;
            color: #000;
            // font-weight: 500;
          }
          .storename p:nth-child(2) {
            font-size: 12px;
            color: #707070;
          }

          .productdetails p:nth-child(1) {
            font-size: 14px;
            // font-weight: normal;
            margin-bottom: 5px !important;
          }

          .productdetails p:nth-child(2) {
            font-size: 11px;
            color: #7a7a7a;
            font-weight: inherit;
          }

          .productdetails p:nth-child(3) {
            font-size: 11px;
            color: #7a7a7a;
            font-weight: inherit;
          }

          .productdetails p:nth-child(4) {
            font-size: 12px;
            color: #000000;
            font-weight: inherit;
          }

          .productdetailprice p:nth-child(1) {
            // font-weight: 500;
            font-size: 1.053vw;
          }

          .productdetailprice p:nth-child(2) {
            // font-weight: 500;
            font-size: 12px;
            text-decoration: line-through;
            color: #999;
          }
          .styleh5 {
            font-size: 0.856vw;
            margin-bottom: 0px;
            text-transform: capitalize !important;

          }
          .trackproduct {
            background: transparent;
            border: 2px solid ${THEME_COLOR};
            color: ${THEME_COLOR};
            font-weight: normal;
            padding: 5px 25px;
          }

          .cancelproduct {
            background: transparent;
            border: 2px solid #cf4444;
            color: #cf4444;
            // font-weight: normal;
            padding: 5px 15px;
          }

          .Cancel_order ::after {
            content: "";
            
          }
          .details_button {
            // border: 1px solid ${THEME_COLOR};
            padding: 0.461vw 2.304vw;
            border-radius: 24px;
            background: ${THEME_COLOR};
            color: white;
            font-size: 0.79vw;
          }
          .Cancel_order p:nth-child(1) {
            font-size: 18px;
            // font-weight: 500;
            text-transform: uppercase;
          }

          .Cancel_order p:nth-child(2) {
            font-size: 13px;
            color: #707070;
            text-transform: uppercase;
          }

          .storedeatils {
            color: ${THEME_COLOR};
            font-size: 16px;
            cursor: pointer;
          }

          .productRow:hover {
            cursor: pointer;
          }

          .cart_details p {
            font-size: 16px;
            // font-weight: 500;
            border-bottom: 1.5px solid ${GREY_VARIANT_2};
            margin-top: 2px !important;
            text-transform: capitalize;
          }

          .cartpro_header h4 {
            font-size: 14px;
            //font-weight: 600;
            font-family: ${FONT_FAMILY_NEWS}
          }

          .cartpro_header p {
            font-size: 12px;
            color: #979797;
          }

          .cartpro_seller span:nth-child(1) {
            font-size: 10px;
            color: #979797;
            // text-transform: uppercase;
            // font-weight: 500;
          }

          .cartpro_seller span:nth-child(2) {
            font-size: 12px;
            color: ${THEME_COLOR};
          }
          .Product_Price {
            display: flex;
            align-items: center;
          }
          .Product_Price .finalPrice {
            font-size: 18px;
            font-family: ${FONT_FAMILY2};
            
          }

          .Product_Price .discountedPrice {
            color: ${GREY_VARIANT_3};
            text-decoration: line-through;
            font-size: 13px;
            // font-weight: 500;
            color: #999 !important;
          }

          .Product_Price .offerTag {
            color: ${GREEN_COLOR};
            font-size: 13px;
            // font-weight: 500;
          }

          .cart_empty {
            clear: both;
            font-size: 12px;
            color: ${THEME_COLOR};
            cursor: pointer;
            text-transform: uppercase;
            // font-weight: 500;
          }

          .cartProductImage {
            // height: auto;
            // max-height: 100px;
            // width: auto;
            // max-width: 100%;
            width: 80px;
            height: 80px;
          }

          .productColor {
            text-transform: capitalize;
            font-size: 10px !important;
            // font-weight: 500;
          }

          .cart_box {
            background: #fff;
            // box-shadow: 0px 1px 6px rgba(0, 0, 0, 0.1);
          }

          .cart_pricing p {
            color: #000000;
            font-size: 13px;
            // font-weight: 400;
            margin-bottom: 5px !important;
            font-family:${FONT_FAMILY_NEWS}
          }

          .cart_Total {
            border-top: 1.5px solid rgb(247, 247, 247);
            padding: 5px 0px 5px 0px;
          }

          .cart_Total p {
            font-size: 14px;
            //font-weight: 600;
          }

          .cart_terms p {
            color: #000;
            font-size: 11px;
          }

          .cartPrice p {
            border-bottom: 1.5px solid ${GREY_VARIANT_2};
            font-size: 16px;
            //font-weight: 600;
            height: 50px;
            display: flex;
            align-items: center;
          }

          :global(.reorder button) {
            font-size: 16px;
            border: none;
            font-family:${FONT_FAMILY2};
            color: ${BLACK_COLOR};
            padding: 7px 25px;
            border-radius: 1px;
            background: ${THEME_COLOR};
            height: auto;
            border-radius: 4px;
            margin-left: 0.987vw;
            font-family:${FONT_FAMILY3_BOLD}
          }
          .drawer-button {
            background-color: ${THEME_COLOR};
            color: white;
            height: 30px;
            width: 100px;
            border-radius: 5px;
            cursor: pointer;
          }
          .chatArea {
            height: 50px;
            border-radius: 24px;
            border: 1px solid #edf1f4;
            width: 82%;
          }
          .orderCancelBtn {
            border: 1px solid;
            padding: 7px 39px;
            align-items: center;
            margin-top: 6px;
            position: absolute;
            right: 0px;
            justify-content: center;
            height: 35px;
            display: flex;
            border-radius: 24px;

            color: rgb(153, 153, 153);
          }
          :global(.d_chatTextArea) {
            border: none !important;
            width: 100%;
            display: flex;
            align-items: center;
            height: 100%;
            padding-left: 10px;
            border-radius: 24px;
            border: 1px solid #edf1f4;
          }
          :global(.d_chatSendButton) {
            display: flex;
            justify-content: center;
            width: 18%;
          }
          :global(.chatSendButton) {
            border-radius: 50%;
            background: #3a3abf !important;
            height: 50px;
            width: 50px;
            border: none !important;
          }
          .fromCustomerChats {
            display: flex;
            justify-content: flex-end;
          }
          .fromCustomerChats > li {
            list-style-type: none;
            display: block;
            max-width: 65%;
            width: max-content;
          }
          .fromCustomerChats > li > span {
            background: #3a3abf;
            color: white;
            font-size: 13px;
            font-family: ${FONT_FAMILY};
            border-radius: 20px 20px 0px 20px;
            display: block;
            word-wrap: break-word !important;
            width: max-content;
            padding: 5px 20px;
          }
          .fromDriverChats {
            text-align: left;
          }
          .fromDriverChats > li {
            list-style-type: none;
            display: block;
            max-width: 65%;
            width: max-content;
          }
          :global(.filter_container) {
            position: relative;
          }
          :global(.popularity_container) {
            height: auto;
            width: 160px;
            position: absolute;
            top: 0;
            left: 15%;
            z-index: 3;
            margin-top: -10px;
            background: white;
            box-shadow: 0 0 5px 0 rgba(0, 0, 0, 0.4);
          }

          :global(.popularity_section) {
            padding: 10px 12px;
          }

          :global(.popularity_item_container) {
            display: flex;
            justify-content: center;
            align-items: center;
            border-radius: 33px;
            padding: 6px 4px;
            border: 1px solid ${GREY_VARIANT_4};
            cursor: pointer;
            border-radius: 33px;
          }
          :global(.activeSort) {
            border: 1px solid ${THEME_COLOR} !important;
            color: ${THEME_COLOR} !important;
            border-radius: 33px;
          }
          .fromDriverChats > li > span {
            background: #fff;
            border: 1px solid #dbdbdb;
            color: #484848;
            font-size: 13px;
            padding: 5px 20px;
            font-family: ${FONT_FAMILY};
            border-radius: 20px 20px 20px 0px;
            display: block;
            word-wrap: break-word !important;
            width: max-content;
          }
          :global(.d_pickerHeader_profilePic) {
            height: 2.67809vw;
            width: 2.67809vw;
            border-radius: 50% !important;
            object-fit: cover !important;
          }

          .d_pickerHeader_pickerName {
            color: #fff;
            font-size: 13px;
            font-family: ${FONT_FAMILY_IM};
            //font-weight: 900;
          }
          @media only screen and (min-width: 1001px) and (max-width: 1366px) {
            .d_pickerHeader_pickerName {
              color: #fff !important;
              font-size: 12px !important;
              font-family: ${FONT_FAMILY_IM} !important;
              // font-weight: 900 !important;
            }
          }
          @media only screen and (min-width: 900px) and (max-width: 1000px) {
            .d_pickerHeader_pickerName {
              color: #fff !important;
              font-size: 11px !important;
              font-family: ${FONT_FAMILY_IM} !important;
              // font-weight: 900 !important;
            }
          }
          .d_pickerHeader_message {
            color: #fff;
            font-size: 11px;
            font-family: ${FONT_FAMILY_IM};
          }
          :global(.d_pickerHeader) {
            height: 60px;
            z-index: 2001 !important;
            background: #3a3abf;
          }
          :global(.tooltip__arrow::after) {
            content: "";
            position: absolute;
            width: 0;
            height: 0;
            top: 0;
            left: 5%;
            box-sizing: border-box;
            border: 6px solid white;
            border-color: white white transparent transparent;
            transform-origin: 0 0;
            transform: rotate(-45deg);
            box-shadow: 1px -1px 1px 0 rgba(0, 0, 0, 0.4);
          }
          :global(.d_pickerScrollArea) {
            height: calc(30vw - 120px) !important;
            overflow-y: auto !important;
            z-index: 2001 !important;
          }
          :global(.d_pickerChatArea) {
            z-index: 2001 !important;
            height: 60px;
            box-shadow: 0px -3px 6px #0000000b;
          }
          :global(.Order_Container .MuiPaper-root) {
            position: absolute !important;
            right: 20% !important;
          }
          :global(.d_bikerChatDrawer) {
            bottom: 0px !important;
            position: fixed;
            // left: 45%;
            right: 800px;
            display: block;
            background: #fff;
            height: 30vw;
            width: 22vw;
            z-index: 2001 !important;
          }
          :global(.orderToggle_costDetail_final) {
            font-size: 13px;
            color: #000000;
            //font-weight: 600;
          }
          :global(.d_pickerChatDrawer) {
            bottom: 0px !important;
            position: fixed;
            // left: 45%;
            right: 400px;
            display: block;
            background: #fff;
            height: 30vw;
            width: 22vw;
            z-index: 2001 !important;
          }
          .product_information_main_section{
            border-left:1px solid #F7F8FF;
           padding-left: 10px;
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
    totalOrdersRedux: state.totalOrdersRedux,
    pickerBikerDrawer: state.pickerBikerDrawer,
    pickerBottomDrawer: state.pickerBottomDrawer,
    drawerData: state.drawerData,
    pickerChatMessages: state.pickerChatMessages,
    myCart: state.myCart,
    cartProducts: state.cartProducts,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    _toggleOrderTrackingMap: (bool) => dispatch(toggleOrderTrackingMap(bool)),
    _storeOrdersFunc: (data) => dispatch(storeOrdersFunc(data)),
    _toggleBikerDrawer: (bool) => dispatch(toggleBikerDrawer(bool)), // biker drawer
    _togglePickerBottomDrawer: (bool) => dispatch(togglePickerBottomDrawer(bool)), // picker drawer
    _isDrawerOpen: (bool) => dispatch(isDrawerOpen(bool)),
    storeOrderDataOnDrawer: (data) => dispatch(funcToStoreDataInDrawer(data)),
    _storeMessagesForDriver: (array) => dispatch(storeMessages(array)),
    _storeMessagesForPicker: (array, type) => dispatch(storeMessagesForPicker(array, type)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(Orders);
// export default connect(mapStateToProps, mapDispatchToProps)(withStyles(styles)(Orders));
