import React from "react";
import _JSXStyle from "styled-jsx/style";
import {
  log_icon,
  Order_Summary_Home,
  Order_Summary_Marker,
  Order_Summary_Received,
  GEOLOCATION_TEST_KEY,
  FoodPlaceholder,
  orderDrawerMessage,
  orderDrawerCall,
  THEME_COLOR,
} from "../../lib/config";
import Drawer from "@material-ui/core/Drawer";
import OrderRecieved from "./orderRecieved.js";
import PickingStarted from "./pickingStarted.js";
import PickingCompleted from "./pickingCompleted.js";
import CheckoutPacking from "./checkoutPacking";
import DeliveryAssigned from "./deliveryAssigned.js";
import OrderDelivered from "./orderDelivered.js";
// import { getChatForOrderedProduct } from "../../services/order";
import NormalTabs from "../../components/tabs/normal-tabs";
import Button from "../../components/button/button";
import moment from "moment";
import HelpContent from "./TabsContent/Help";
import ItemDetails from "./TabsContent/ItemDetails";
import { sendMessageToDeliveryGuy, cancelOrder } from "../../services/order";
import {
  toggleOrderTrackingMap,
  updateMqttMsg,
  storeMessagesForPicker,
  togglePickerBottomDrawer,
  toggleBikerDrawer,
} from "../../redux/actions/mqtt/mqtt";
import { connect } from "react-redux";
import BottomChatDrawer from "../../containers/user-profile/orders/bottom-drawer/bottom-chat-drawer";
import { getCookie } from "../../lib/session";
import DriverChatDrawer from "../../containers/user-profile/orders/bottom-drawer/driver-chat-drawer";
import MyMapComponent from "../../components/OrderDrawer/googleMap";
import FoodBeingPrepared from "./r-foodBeingPrepared";
import OrderReadyToPickup from "./r-orderReadyToPickup";
import uploadPresciptionAWS from "../../lib/file-manager/single-file-image-prescription";
import { ORDER_STATUS_OF_MAIN_ORDER } from "../../fixtures/orders/order-status-codes";
import DriverOnTheWayToStore from "./driverOnTheWayToStore";

class OrderDrawer extends React.Component {
  state = {
    progress: [1, 2, 3, 4, 5, 6],
    hoverState: -1,
    expanded: false,
    orderStatus: [],
    productDetails: {},
    billingView: false,
    value: 0,
    currentOrderStatus: {},
    text: "",
    driverText: "",
    pageNo: 0,
    directionArray: [],
  };

  handleCancelOrder = (data) => {
    let obj = {
      type: "masterOrder",
      orderId: data.masterOrderId,
      reason: "",
      comment: "",
      prescriptionRequired: false,
    };
    cancelOrder(obj)
      .then((res) => {
        this.props.onClose();
      })
      .catch((err) => {});
  };

  static getDerivedStateFromProps(props, state) {
    // expanded -> panel 3 -> isExpanded -> faslse
    if (
      props &&
      props.liveStatusOfOrder &&
      props.liveStatusOfOrder.action === 8 &&
      props.liveStatusOfOrder.body.includes("manager has done picking")
    ) {
      return {
        expanded: state.expanded === "panel2" ? false : state.expanded,
        isExpanded: state.expanded === true ? false : state.isExpanded,
      };
    }
    if (
      props &&
      props.liveStatusOfOrder &&
      props.liveStatusOfOrder.action === 6
    ) {
      return {
        expanded: state.expanded === "panel3" ? false : state.expanded,
        isExpanded: state.expanded === true ? false : state.isExpanded,
      };
    }
    if (
      props &&
      props.liveStatusOfOrder &&
      props.liveStatusOfOrder.action === 7
    ) {
      if (
        props &&
        props.drawerData &&
        props.drawerData.storeCategory === "Restaurants"
      ) {
        return {
          expanded: state.expanded === "panel3" ? false : state.expanded,
          isExpanded: state.expanded === true ? false : state.isExpanded,
        };
      } else {
        return {
          expanded: state.expanded === "panel4" ? false : state.expanded,
          isExpanded: state.expanded === true ? false : state.isExpanded,
        };
      }
    }
   
  }

  // componentDidUpdate(prevProps, prevState) {
  //   if (prevProps && prevProps.liveStatusOfOrder && prevProps.liveStatusOfOrder.action === 7) {
  //     prevProps.onClose();
  //   }
  // }

  handleChangeIndex = (index) => {
    this.setState({ value: index });
  };

  toggleView = () => this.setState({ billingView: !this.state.billingView });

  openDrawer = () => {
    this.props.onClose();
    // this.props.openDrawerFunction(false);
    this.setState({
      expanded: false,
    });
  };

  closeDrawer = () => {
    this.props._togglePickerBottomDrawer(false);
  };

  sendMessageForPicker = () => {
    let obj = {
      type: 2, // 1 is for driver, 2 is for picker
      contentType: 1, // 1 for normal text and 2 for image
      timestamp: parseInt(new Date().getTime()),
      content: this.state.text,
      fromID: getCookie("uid"),
      storeOrderId: this.props.drawerData.storeOrderId,
      targetId: this.props.drawerData && this.props.drawerData.storeId,
      fromCustomer: 1,
      fromName: this.props.userProfileData && this.props.userProfileData.name,
    };
    sendMessageToDeliveryGuy(obj)
      .then((res) => {
        this.props._storeMessagesForPicker(obj, 2);
        this.setState({ text: "" });
      })
      .catch((err) => {});
  };

  sendTextMessage = (msgType) => {
    let obj = {
      type: msgType, // 1 is for driver, 2 is for picker
      contentType: 1, // 1 for normal text and 2 for image
      timestamp: parseInt(new Date().getTime()),
      content: msgType === 2 ? this.state.text : this.state.driverText,
      fromID: getCookie("uid"),
      storeOrderId: this.props.drawerData.storeOrderId,
      targetId:
        msgType === 2
          ? this.props.drawerData &&
            this.props.drawerData.pickerDetails &&
            this.props.drawerData.pickerDetails.id
          : this.props.drawerData &&
            this.props.drawerData.driverDetails &&
            this.props.drawerData.driverDetails.driverId,
      fromCustomer: 1,
      fromName:
        this.props.userProfileData && this.props.userProfileData.firstName,
    };
    if (msgType === 2) {
      sendMessageToDeliveryGuy(obj)
        .then((res) => {
          this.props._storeMessagesForPicker(obj, 2);
          this.setState({ text: "" });
        })
        .catch((err) => {});
    } else if (msgType === 1) {
      sendMessageToDeliveryGuy(obj)
        .then((res) => {
          this.props._updateMqttMsg(obj);
          this.setState({ driverText: "" });
        })
        .catch((err) => {});
    }
  };

  driverInputHandler = (e) => this.setState({ driverText: e.target.value });

  inputHandler = (e) => this.setState({ text: e.target.value });

  handleChange = (panel) => (event, isExpanded) => {
    this.setState({ expanded: isExpanded ? panel : false, isExpanded });
    /** if accordion is open and drawer is closed then don't do anything, goes for both drawers */
    // if (panel === "panel4") {
    //   if (this.props.pickerBikerDrawer === false && this.state.expanded) return;
    //   this.props._toggleBikerDrawer(!this.props.pickerBikerDrawer);
    // }
    // if (panel === "panel2") {
    //   if (this.props.pickerBottomDrawer === false && this.state.expanded) return;
    //   this.props._togglePickerBottomDrawer(!this.props.pickerBottomDrawer);
    // }
  };

  /** fucntion executes on click to open and close bottom drawer */
  toggleBikerDrawerFunc = () => {
    this.props._toggleBikerDrawer(!this.props.pickerBikerDrawer);
  };

  /** fucntion executes on click to open and close bottom drawer */
  toggleStorePickerFunc = () => {
    this.props._togglePickerBottomDrawer(!this.props.pickerBottomDrawer);
  };

  storeImageV2 = (event) => {
    this.uploadFilesV2(event.target.files);
    this.setState({ fileToUpload: event.target.files });
  };

  /** this is for driver */
  uploadFilesV2 = (file) => {
    return new Promise((resolve, reject) => {
      uploadPresciptionAWS(file)
        .then((data) => {
          // this is for picker
          this.sendImageMessage(1, data);
          return resolve(data);
        })
        .catch((err) => {
          return reject(err);
        });
    });
  };

  storeImageV1 = (event) => {
    this.uploadFilesV1(event.target.files);
    this.setState({ fileToUpload: event.target.files });
  };

  /** this is for picker */
  uploadFilesV1 = (file) => {
    return new Promise((resolve, reject) => {
      uploadPresciptionAWS(file)
        .then((data) => {
          // this is for picker
          this.sendImageMessage(2, data);
          return resolve(data);
        })
        .catch((err) => {
          return reject(err);
        });
    });
  };

  onError = (e) => {
    e.target.src = FoodPlaceholder;
  };

  sendImageMessage = (msgType, image) => {
    let obj = {
      type: msgType, // 1 is for driver, 2 is for picker
      contentType: 2, // 1 for normal text and 2 for image
      timestamp: parseInt(new Date().getTime()),
      content: image,
      fromID: getCookie("uid"),
      storeOrderId: this.props.drawerData.storeOrderId,
      targetId:
        msgType === 2
          ? this.props.drawerData &&
            this.props.drawerData.pickerDetails &&
            this.props.drawerData.pickerDetails.id
          : this.props.drawerData &&
            this.props.drawerData.driverDetails &&
            this.props.drawerData.driverDetails.driverId,
      fromCustomer: 1,
      fromName:
        this.props.userProfileData && this.props.userProfileData.firstName,
    };
    if (msgType === 2) {
      sendMessageToDeliveryGuy(obj)
        .then((res) => {
          this.props._storeMessagesForPicker(obj, 2);
          this.setState({ text: "", fileToUpload: "" });
        })
        .catch((err) => {});
    } else if (msgType === 1) {
      sendMessageToDeliveryGuy(obj)
        .then((res) => {
          this.props._updateMqttMsg(obj);
          this.setState({ driverText: "", fileToUpload: "" });
        })
        .catch((err) => {});
    }
  };

  componentWillUnmount() {
    if (this.props.pickerBottomDrawer) {
      this.props._togglePickerBottomDrawer(false);
    }
    if (this.props.pickerBikerDrawer) {
      this.props._toggleBikerDrawer(false);
    }
  }

  /** biker drawer */
  closeDriverDrawer = () => {
    this.props._toggleBikerDrawer(false);
  };

  render() {
    const { drawerData, showTrackingMap } = this.props;

    return (
      <>
        <Drawer
          open={this.props.open}
          onClose={this.props.onClose}
          anchor="right"
        >
          <div className="drawer-order-class pt-5">
            <div className="pl-3 pr-3 mb-3 d-flex align-items-center justify-content-start">
              <div
                onClick={() => this.openDrawer()}
                className="mr-3 d-flex align-items-center justify-content-center icon"
              >
                <i className="fa fa-arrow-left" aria-hidden="true"></i>
              </div>
              <div className="header">Order Tracking</div>
            </div>
            <div className="pl-3 pr-3 mb-3" style={{ fontSize: "10px" }}>
              <div className="d-flex align-items-center justify-content-between">
                <span className="pt-1 pb-1 pl-2 pr-2 key">
                  {drawerData.masterOrderId}
                </span>
                {this.state.expanded !== "panel3" ? (
                  <img
                    src={log_icon}
                    alt="log_icon"
                    className="show_details"
                    onClick={this.toggleView}
                  />
                ) : (
                  <i
                    className="fa fa-times fa-lg"
                    aria-hidden="true"
                    onClick={this.toggleView}
                  ></i>
                )}
              </div>
              <div className="mt-2">
                <span className="mr-3">
                  ORDERED on{" "}
                  {moment(drawerData && drawerData.createdDate).format("Do")}{" "}
                  {moment(drawerData && drawerData.createdDate).format("MMM")}{" "}
                  {moment(drawerData && drawerData.createdDate).format("YYYY")}{" "}
                  {moment(drawerData && drawerData.createdDate).format("LT")}
                </span>
                <span>{this.props && this.props.productCount} Products</span>
              </div>
            </div>
            {this.state.billingView ? (
              <div
                className="drawer-order-class pt-1"
                style={{ width: "365px" }}
              >
                <section>
                  <div className="px-3 mb-1 d-flex align-items-center justify-content-start">
                    <span>
                      <img src={Order_Summary_Home} alt="order-home" />
                    </span>{" "}
                    <span className="px-3 orderToggle_header">
                      {drawerData && drawerData.storeName}
                    </span>
                  </div>
                  <div className="pr-3 c_paddingLeft mb-3 d-flex align-items-center justify-content-start">
                    {drawerData &&
                      drawerData.pickupAddress &&
                      drawerData.pickupAddress.address}
                  </div>
                </section>
                <section>
                  <div className="px-3 mb-1 d-flex align-items-center justify-content-start">
                    <span>
                      <img src={Order_Summary_Marker} alt="order-marker" />
                    </span>{" "}
                    <span className="px-3 orderToggle_header">
                      {drawerData &&
                        drawerData.deliveryAddress &&
                        drawerData.deliveryAddress.name}
                    </span>
                  </div>
                  <div className="pr-3 c_paddingLeft mb-3 d-flex align-items-center justify-content-start">
                    {drawerData &&
                      drawerData.deliveryAddress &&
                      drawerData.deliveryAddress.fullAddress}
                  </div>
                </section>
                <div className="orderToggle_greyDivider" />
                <section>
                  <div className="px-3 pt-3 mb-1 d-flex align-items-center justify-content-start position-relative ">
                    <span>
                      <img
                        src={Order_Summary_Received}
                        width={20}
                        alt="order-marker"
                      />
                    </span>{" "}
                    <span className="px-3 orderToggle_orderReceived">
                      {ORDER_STATUS_OF_MAIN_ORDER(
                        drawerData &&
                          drawerData.status &&
                          drawerData.status.status
                      )}
                    </span>
                    <span>
                      <Button
                        onClick={this.toggleView}
                        className="orderToggle_track"
                      >
                        TRACK
                      </Button>
                    </span>
                  </div>
                  {drawerData.storeCategory !== "Pharmacy" ? (
                    <div className="pt-3 mb-3 d-flex align-items-center justify-content-start">
                      <NormalTabs
                        tabs={[
                          { label: <span>Item Details</span> },
                          { label: <span>Help</span> },
                        ]}
                        tabContent={[
                          {
                            content: (
                              <ItemDetails
                                onError={this.onError}
                                data={this.props.storeMainOrderObject}
                              />
                            ),
                          },
                          { content: <HelpContent /> },
                        ]}
                      />
                    </div>
                  ) : (
                    <div className="pt-3 mb-3 d-flex align-items-center justify-content-start">
                      <NormalTabs
                        tabs={[
                          { label: <span>Item Details</span> },
                          { label: <span>Prescription</span> },
                          { label: <span>Help</span> },
                        ]}
                        tabContent={[
                          {
                            content: (
                              <ItemDetails
                                data={this.props.storeMainOrderObject}
                              />
                            ),
                          },
                          {
                            content: (
                              <div className="pt-3">
                                {drawerData &&
                                  drawerData.orderImages.map((k, i) => (
                                    <img
                                      src={k}
                                      key={i}
                                      alt={k}
                                      height={72}
                                      width={72}
                                    />
                                  ))}
                              </div>
                            ),
                          },
                          { content: <HelpContent /> },
                        ]}
                      />
                    </div>
                  )}
                </section>
                <div className="orderToggle_greyDivider" />
                <section>
                  <div className="px-3 pt-3 mb-3 d-flex align-items-center justify-content-start orderToggle_billingDetails">
                    BILLING DETAILS
                  </div>
                  <div className="col-12">
                    <div className="row">
                      <div className="col-6 orderToggle_costDetail py-1">
                        SubTotal
                      </div>
                      <div className="col-6 text-right orderToggle_costDetail py-1">
                        {drawerData &&
                          drawerData.sellerAccounting &&
                          drawerData.sellerAccounting.currencySymbol}
                        {drawerData &&
                          drawerData.sellerAccounting &&
                          drawerData.sellerAccounting.finalUnitPrice.toFixed(2)}
                      </div>
                      {/* {drawerData &&
                      drawerData.storeCategory !== "Retail Stores" ? (
                        <div className="col-6 orderToggle_costDetail py-1">
                          Delivery fee
                        </div>
                      ) : (
                        <div className="col-6 orderToggle_costDetail py-1">
                          Shipping Fee
                        </div>
                      )} */}

                      {/* <div className="col-6 text-right orderToggle_costDetail py-1">
                        {drawerData &&
                          drawerData.sellerAccounting &&
                          drawerData.sellerAccounting.currencySymbol}
                        {drawerData &&
                          drawerData.sellerAccounting &&
                          drawerData.sellerAccounting.tax &&
                          drawerData.sellerAccounting.tax[0] &&
                          drawerData.sellerAccounting.deliveryFee.toFixed(2)}
                      </div> */}
                      <div className="col-6 orderToggle_costDetail py-1">
                        Tax
                      </div>
                      <div className="col-6 text-right orderToggle_costDetail py-1">
                        {drawerData &&
                          drawerData.sellerAccounting &&
                          drawerData.sellerAccounting.currencySymbol}
                        {drawerData &&
                          drawerData.sellerAccounting &&
                          drawerData.sellerAccounting.tax &&
                          drawerData.sellerAccounting.tax[0] &&
                          drawerData.sellerAccounting.tax[0].totalValue.toFixed(
                            2
                          )}
                      </div>

                      <div className="col-6 orderToggle_costDetail_final py-1">
                        Order Total
                      </div>
                      <div className="col-6 text-right orderToggle_costDetail_final py-1">
                        {drawerData &&
                          drawerData.sellerAccounting &&
                          drawerData.sellerAccounting.currencySymbol}
                        {drawerData &&
                          drawerData.sellerAccounting &&
                          drawerData.sellerAccounting.finalTotal.toFixed(2)}
                      </div>

                      <div className="col-6 orderToggle_costDetail_final pb-1 pt-3">
                        Payment Method
                      </div>
                      <div className="col-6 text-right orderToggle_costDetail_final  pb-1 pt-3">
                        {drawerData && drawerData.paymentTypeText}
                      </div>
                    </div>
                  </div>
                  {drawerData &&
                  drawerData.status &&
                  drawerData.status.status === 1 ? (
                    <div
                      className="col-12 orderToggle_cancelOrder pt-4"
                      onClick={() => this.handleCancelOrder(drawerData)}
                    >
                      Cancel Order
                    </div>
                  ) : (
                    ""
                  )}
                </section>
              </div>
            ) : (
              <div className="accordion-css">
                {drawerData && drawerData.storeCategory === "Restaurants"?( //orderType 1 - pickup 2 - Delivery 
                <section>
                  {drawerData.orderType === 2 ?
                  (<div>
                  <section className="delivery-tracking">
                    <OrderRecieved
                      handleChange={this.handleChange}
                      expanded={this.state.expanded}
                      isExpanded={this.state.isExpanded}
                      status={1} // steps
                      currentOrderStatus={drawerData} // new api that has everything detailed
                      latestUpdatedAccordion={this.state.latestUpdatedAccordion}
                      onClose={this.props.onClose}
                    />
                    <FoodBeingPrepared
                      handleChange={this.handleChange}
                      expanded={this.state.expanded}
                      isExpanded={this.state.isExpanded}
                      storeOrderDetails={this.props.storeOrderDetails} // product [tablet info]
                      status={2}
                      currentOrderStatus={drawerData}
                      latestUpdatedAccordion={this.state.latestUpdatedAccordion}
                      onClose={this.props.onClose}
                      toggleStorePickerFunc={this.toggleStorePickerFunc}
                    />
                    <OrderReadyToPickup
                      handleChange={this.handleChange}
                      expanded={this.state.expanded}
                      isExpanded={this.state.isExpanded}
                      currentOrderStatus={drawerData}
                      latestUpdatedAccordion={this.state.latestUpdatedAccordion}
                      toggleBikerDrawerFunc={this.toggleBikerDrawerFunc}
                      onClose={this.props.onClose}
                    />

                    <div>
                      {drawerData &&
                      drawerData.driverDetails &&
                      drawerData.driverDetails.firstName ? (
                        <div>
                          <div className="user-profile d-flex pl-3 pr-3 my-3 row mx-0 align-items-center w-100">
                            <div
                              className="profile-img"
                              style={{ width: "15%" }}
                            >
                              <img
                                src={
                                  drawerData &&
                                  drawerData.driverDetails &&
                                  drawerData.driverDetails.profilePic
                                }
                                alt={
                                  drawerData &&
                                  drawerData.driverDetails &&
                                  drawerData.driverDetails.firstName
                                }
                                onError={this.onError}
                                height={30}
                                width={30}
                              />
                            </div>
                            <div style={{ width: "70%" }}>
                              <span style={{ fontWeight: 700 }}>
                                {drawerData &&
                                  drawerData.driverDetails &&
                                  drawerData.driverDetails.firstName}{" "}
                                {drawerData &&
                                  drawerData.driverDetails &&
                                  drawerData.driverDetails.lastName}
                              </span>
                              <p className="m-0">is your delivery partner</p>
                            </div>
                            <div
                              className="d-flex justify-content-between align-items-center"
                              style={{ width: "15%" }}
                            >
                              <a
                                href={`tel:${
                                  drawerData.driverDetails &&
                                  drawerData.driverDetails.mobile
                                }`}
                              >
                                <img
                                  src={orderDrawerCall}
                                  alt="call"
                                  height={24}
                                  width={24}
                                />
                              </a>
                              <img
                                src={orderDrawerMessage}
                                alt="message"
                                style={{ cursor: "pointer" }}
                                height={24}
                                width={24}
                                onClick={this.toggleBikerDrawerFunc}
                              />
                            </div>
                          </div>
                          {/* <ItemDetails data={drawerData} finalData={true} /> */}
                        </div>
                      ) : (
                        <></>
                      )}
                    </div>

                    <OrderDelivered
                      handleChange={this.handleChange}
                      expanded={this.state.expanded}
                      isExpanded={this.state.isExpanded}
                      storeOrderDetails={this.props.storeOrderDetails} // product [tablet info]
                      status={6}
                      currentOrderStatus={drawerData}
                    />
                  </section>
                  </div>): // Pickup order 
                    <section>
                    <OrderRecieved
                      handleChange={this.handleChange}
                      expanded={this.state.expanded}
                      isExpanded={this.state.isExpanded}
                      status={1} // steps
                      currentOrderStatus={drawerData} // new api that has everything detailed
                      latestUpdatedAccordion={this.state.latestUpdatedAccordion}
                      onClose={this.props.onClose}
                    />
                    <FoodBeingPrepared
                      handleChange={this.handleChange}
                      expanded={this.state.expanded}
                      isExpanded={this.state.isExpanded}
                      storeOrderDetails={this.props.storeOrderDetails} // product [tablet info]
                      status={2}
                      currentOrderStatus={drawerData}
                      latestUpdatedAccordion={this.state.latestUpdatedAccordion}
                      onClose={this.props.onClose}
                      toggleStorePickerFunc={this.toggleStorePickerFunc}
                    />
                    <OrderReadyToPickup
                      handleChange={this.handleChange}
                      expanded={this.state.expanded}
                      isExpanded={this.state.isExpanded}
                      currentOrderStatus={drawerData}
                      latestUpdatedAccordion={this.state.latestUpdatedAccordion}
                      toggleBikerDrawerFunc={this.toggleBikerDrawerFunc}
                      onClose={this.props.onClose}
                    />

                    <div>
                      {drawerData &&
                      drawerData.driverDetails &&
                      drawerData.driverDetails.firstName ? (
                        <div>
                          <div className="user-profile d-flex pl-3 pr-3 my-3 row mx-0 align-items-center w-100">
                            <div
                              className="profile-img"
                              style={{ width: "15%" }}
                            >
                              <img
                                src={
                                  drawerData &&
                                  drawerData.driverDetails &&
                                  drawerData.driverDetails.profilePic
                                }
                                alt={
                                  drawerData &&
                                  drawerData.driverDetails &&
                                  drawerData.driverDetails.firstName
                                }
                                onError={this.onError}
                                height={30}
                                width={30}
                              />
                            </div>
                            <div style={{ width: "70%" }}>
                              <span style={{ fontWeight: 700 }}>
                                {drawerData &&
                                  drawerData.driverDetails &&
                                  drawerData.driverDetails.firstName}{" "}
                                {drawerData &&
                                  drawerData.driverDetails &&
                                  drawerData.driverDetails.lastName}
                              </span>
                              <p className="m-0">is your delivery partner</p>
                            </div>
                            <div
                              className="d-flex justify-content-between align-items-center"
                              style={{ width: "15%" }}
                            >
                              <a
                                href={`tel:${
                                  drawerData.driverDetails &&
                                  drawerData.driverDetails.mobile
                                }`}
                              >
                                <img
                                  src={orderDrawerCall}
                                  alt="call"
                                  height={24}
                                  width={24}
                                />
                              </a>
                              <img
                                src={orderDrawerMessage}
                                alt="message"
                                style={{ cursor: "pointer" }}
                                height={24}
                                width={24}
                                onClick={this.toggleBikerDrawerFunc}
                              />
                            </div>
                          </div>
                          {/* <ItemDetails data={drawerData} finalData={true} /> */}
                        </div>
                      ) : (
                        <></>
                      )}
                    </div>

                    <OrderDelivered
                      handleChange={this.handleChange}
                      expanded={this.state.expanded}
                      isExpanded={this.state.isExpanded}
                      storeOrderDetails={this.props.storeOrderDetails} // product [tablet info]
                      status={6}
                      currentOrderStatus={drawerData}
                    />
                  </section>}
                  </section>
                ) : (
                  <>
                    {drawerData &&
                    drawerData.pickerDetails &&
                    drawerData.pickerDetails.name &&
                    drawerData.storeCategory == "Supermarket" &&
                    drawerData &&
                    drawerData.shopPickerAndPackerBy == 2 ? (
                      <div className="user-profile d-flex pl-3 pr-3 mt-2 mb-2 w-100">
                        <div className="profile-img" style={{ width: "15%" }}>
                          <img
                            src={
                              drawerData &&
                              drawerData.pickerDetails &&
                              drawerData.pickerDetails.profilePic
                            }
                            alt={
                              drawerData &&
                              drawerData.pickerDetails &&
                              drawerData.pickerDetails.name
                            }
                            onError={this.onError}
                            height={30}
                            width={30}
                          />
                        </div>
                        <div style={{ width: "70%" }}>
                          <span style={{ fontWeight: 700 }}>
                            {drawerData &&
                              drawerData.pickerDetails &&
                              drawerData.pickerDetails.name}
                          </span>{" "}
                          <br />
                          <span
                            style={{
                              fontSize: "10px",
                              fontWeight: 500,
                              color: "#858AA8",
                            }}
                          >
                            Is Shopping For You
                          </span>
                        </div>
                        <div
                          className="d-flex justify-content-between align-items-center"
                          style={{ width: "15%" }}
                        >
                          <img
                            src={orderDrawerCall}
                            alt="call"
                            height={24}
                            width={24}
                          />
                          <img
                            src={orderDrawerMessage}
                            alt="message"
                            style={{ cursor: "pointer" }}
                            height={24}
                            width={24}
                            onClick={this.toggleStorePickerFunc}
                          />
                        </div>
                      </div>
                    ) : (
                      ""
                    )}
                    <OrderRecieved
                      handleChange={this.handleChange}
                      expanded={this.state.expanded}
                      isExpanded={this.state.isExpanded}
                      status={1} // steps
                      currentOrderStatus={drawerData} // new api that has everything detailed
                      latestUpdatedAccordion={this.state.latestUpdatedAccordion}
                      onClose={this.props.onClose}
                    />
                    {drawerData.storeCategory == "Supermarket" &&
                    drawerData &&
                    drawerData.shopPickerAndPackerBy == 2 ? (
                      <DriverOnTheWayToStore
                        handleChange={this.handleChange}
                        expanded={this.state.expanded}
                        isExpanded={this.state.isExpanded}
                        storeOrderDetails={this.props.storeOrderDetails} // product [tablet info]
                        status={2}
                        currentOrderStatus={drawerData}
                        latestUpdatedAccordion={
                          this.state.latestUpdatedAccordion
                        }
                        onClose={this.props.onClose}
                      />
                    ) : (
                      ""
                    )}
                    <PickingStarted
                      handleChange={this.handleChange}
                      expanded={this.state.expanded}
                      isExpanded={this.state.isExpanded}
                      storeOrderDetails={this.props.storeOrderDetails} // product [tablet info]
                      status={2}
                      currentOrderStatus={drawerData}
                      latestUpdatedAccordion={this.state.latestUpdatedAccordion}
                      onClose={this.props.onClose}
                      toggleStorePickerFunc={this.toggleStorePickerFunc}
                    />

                    <PickingCompleted
                      handleChange={this.handleChange}
                      expanded={this.state.expanded}
                      isExpanded={this.state.isExpanded}
                      storeOrderDetails={this.props.storeOrderDetails} // product [tablet info]
                      status={3}
                      currentOrderStatus={drawerData}
                      latestUpdatedAccordion={this.state.latestUpdatedAccordion}
                      onClose={this.props.onClose}
                    />
                    <CheckoutPacking
                      handleChange={this.handleChange}
                      expanded={this.state.expanded}
                      isExpanded={this.state.isExpanded}
                      storeOrderDetails={this.props.storeOrderDetails} // product [tablet info]
                      status={4}
                      onClose={this.props.onClose}
                      currentOrderStatus={drawerData}
                      latestUpdatedAccordion={this.state.latestUpdatedAccordion}
                    />
                    <DeliveryAssigned
                      handleChange={this.handleChange}
                      expanded={this.state.expanded}
                      isExpanded={this.state.isExpanded}
                      storeOrderDetails={this.props.storeOrderDetails} // product [tablet info]
                      status={5}
                      onClose={this.props.onClose}
                      toggleBikerDrawerFunc={this.toggleBikerDrawerFunc}
                      currentOrderStatus={drawerData}
                    />
                    <OrderDelivered
                      handleChange={this.handleChange}
                      expanded={this.state.expanded}
                      isExpanded={this.state.isExpanded}
                      storeOrderDetails={this.props.storeOrderDetails} // product [tablet info]
                      status={6}
                      currentOrderStatus={drawerData}
                    />
                  </>
                )}
              </div>
            )}
          </div>

          {this.props.pickerBottomDrawer &&
          drawerData &&
          drawerData.pickerDetails &&
          drawerData.pickerDetails.name ? (
            <BottomChatDrawer
              pickerChatMessages={this.props.pickerChatMessages}
              drawerData={drawerData}
              closeDrawer={this.closeDrawer}
              inputHandler={this.inputHandler}
              sendTextMessage={this.sendMessageForPicker}
              pickerBikerDrawer={this.props.pickerBikerDrawer}
              text={this.state.text}
            />
          ) : (
            <></>
          )}
          {this.props.pickerBikerDrawer &&
          drawerData &&
          drawerData.driverDetails &&
          drawerData.driverDetails.firstName ? (
            <DriverChatDrawer
              pickerChatMessages={this.props.chatMessages}
              drawerData={drawerData}
              closeDrawer={this.closeDriverDrawer}
              inputHandler={this.driverInputHandler}
              sendTextMessage={this.sendTextMessage}
              text={this.state.driverText}
              storeImage={this.storeImageV2}
              pickerBottomDrawer={this.props.pickerBottomDrawer}
            />
          ) : (
            <></>
          )}
          {(showTrackingMap &&
            drawerData &&
            drawerData.driverDetails &&
            drawerData.driverDetails.firstName) ||
          (showTrackingMap &&
            drawerData.storeCategory == "Supermarket" &&
            drawerData &&
            drawerData.shopPickerAndPackerBy == 2 &&
            drawerData &&
            drawerData.status &&
            drawerData.status.status > 2 &&
            drawerData &&
            drawerData.status &&
            drawerData.status.status != 3) ? (
            <div className="my_custom_modal">
              <div style={{ height: "60vh", width: "70vw", zIndex: 2000 }}>
                <MyMapComponent
                  googleMapURL={`https://maps.googleapis.com/maps/api/js?key=${GEOLOCATION_TEST_KEY}&libraries=places`}
                  isMarkerShown
                  loadingElement={<div style={{ height: `100%` }} />}
                  containerElement={<div style={{ height: `60vh` }} />}
                  mapElement={<div style={{ height: `100%` }} />}
                  drawerData={this.props.drawerData}
                  directionArray={this.state.directionArray}
                />
              </div>
            </div>
          ) : (
            <></>
          )}
        </Drawer>
        <style jsx>
          {`
            :global(.my_custom_modal) {
              width: 70vw;
              top: 50%;
              left: 41%;
              position: fixed;
              transform: translate(-50%, -50%);
              z-index: 2000 !important;
            }
            .drawer-order-class  {
              width:435px;
            }
            :global(.blueBox) {
              background-color: #4384BB;
              position: absolute;
              bottom: 6%;
              left: 2%;
              padding: 12px;
              border-radius: 5px;
              color: #fff;
              // font-weight: 500;
            }
            .confirm {
              position: absolute;
              bottom: 10px;
              left: 0;
              width: 100%;
              background-color: #3a3abf;
              color: white;
              height: 35px;
              font-size: 14px;
            }
            :global(.orderToggle_track) {
              background: #16B59D;
              color: #FFF;
              padding: 7px 14px;
              border-radius: 3px;
              cursor: pointer;
              border: none;
              position: absolute;
              right: 15px;
              top: 12px;
            }
            :global(.orderToggle_orderReceived) {
              color: #242A4B;
              font-size: 14px;
              //font-weight: 600;
            }
            :global(.orderToggle_greyDivider) {
              height: 10px;
              background: #F8F8FA;
              widthL 100%;
            }
            :global(.orderToggle_costDetail) {
              font-size: 13px;
              color: #000000;
              font-weight: 100;
            }
            :global(.orderToggle_costDetail_final) {
              font-size: 13px;
              color: #000000;
              //font-weight: 600;
            }
            :global(.c_paddingLeft) {
              padding-left: 52px !important;
              color: #858aa8 !important;
              font-size: 11px !important;
            }
            :global(.orderToggle_header) {
              color: #242a4b;
              font-size: 14px !important;
              //font-weight: 600;
            }
            :global(.orderToggle_cancelOrder) {
              font-size: 13px;
              color: #fc0b1e;
              font-weight: 200;
              cursor: pointer;
            }
            :global(.orderToggle_billingDetails) {
              color: #000;
              font-size: 16px !important;
              // font-weight: 500;
            }

            :global(.accordion-css .MuiAccordion-rounded:last-child) {
              border-radius: 0;
            }
            :global(.accordion-css .MuiAccordionSummary-content.Mui-expanded) {
              margin: 0;
            }
            :global(.accordion-css > div > div:nth-child(2) > div > div > div > div) {
              padding: 0px;
              display: block;
            }
            .icon {
              color: #a8a8a8;
              border: 2px solid #a8a8a8;
              width: 20px;
              height: 20px;
              border-radius: 3px;
              cursor: pointer;
            }
            .header {
              font-size: 20px;
              //font-weight: 700;
            }
            .key {
              background-color: ${THEME_COLOR};
              color: white;
              font-size: 12px;
            }        
            .show_details {
              width: 20px;
              cursor: pointer;
            }  
          `}
        </style>
      </>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    showTrackingMap: state.showTrackingMap,
    liveStatusOfOrder: state.liveStatusOfOrder,
    drawerData: state.drawerData,
    pickerBottomDrawer: state.pickerBottomDrawer,
    pickerBikerDrawer: state.pickerBikerDrawer,
    userProfileData: state.userProfileData,
    pickerChatMessages: state.pickerChatMessages,
    chatMessages: state.chatMessages,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    _toggleOrderTrackingMap: (bool) => dispatch(toggleOrderTrackingMap(bool)),
    _storeMessagesForDriver: (array) => dispatch(storeMessages(array)),
    _storeMessagesForPicker: (array, type) =>
      dispatch(storeMessagesForPicker(array, type)),
    _togglePickerBottomDrawer: (bool) =>
      dispatch(togglePickerBottomDrawer(bool)),
    _toggleBikerDrawer: (bool) => dispatch(toggleBikerDrawer(bool)),
    _updateMqttMsg: (obj) => dispatch(updateMqttMsg(obj)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(OrderDrawer);
