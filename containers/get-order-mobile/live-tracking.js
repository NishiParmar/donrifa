import React from "react";
import Context from "../../context/context";
import Wrapper from "../../hoc/wrapper";
import _JSXStyle from "styled-jsx/style";
import { connect } from "react-redux";
import { FatClose, GEOLOCATION_TEST_KEY } from "../../lib/config";
import { formatOrderDate } from "../../lib/date-operation/date-operation";
import OrderReceived from "./order-accordions/m-order-received";
import moment from "moment";
import MobilePickingStarted from "./order-accordions/m-picking-started";
import MobilePickingCompleted from "./order-accordions/m-picking-completed";
import MobileCheckoutPacking from "./order-accordions/m-checkout-packing";
import MobileDeliveryAssigned from "./order-accordions/m-delivery-assigned";
import MobileOrderDelivered from "./order-accordions/m-order-delivered";
import MobileDriverOnTheWayToStore from "./order-accordions/m-driver-on-the-way";
import ChatDrawerV2 from "../../components/Drawer/ChatDrawerV2";
import MPickerDrawer from "./drawers/picker-drawer";
import { sendMessageToDeliveryGuy } from "../../services/order";
import { getCookie } from "../../lib/session";
import  CallStore from "./order-accordions/m-call-store-driver";
import {
  storeMessages,
  storeMessagesForPicker,
  updateMqttMsg,
} from "../../redux/actions/mqtt/mqtt";
import MBikerDrawer from "./drawers/biker-drawer";
import uploadPresciptionAWS from "../../lib/file-manager/single-file-image-prescription";
import MobileFoodBeingPrepared from "./order-accordions/m-food-being-prepared";
import MobileOrderReadyToPickup from "./order-accordions/m-order-ready-to-pickup";
import MyMapComponent from "../../components/OrderDrawer/googleMap";

class LiveTracking extends React.Component {
  state = {
    isExpanded: false,
    expanded: false,
    pickerDrawer: false,
    driverDrawer: false,
    text: "",
    driverText: "",
    fileToUpload: "",
    directionArray: [],
  };

  storeImage = (event) => {
    this.uploadFilesV1(event.target.files);
    this.setState({ fileToUpload: event.target.files });
  };

  storeImageV2 = (event) => {
    this.uploadFilesV2(event.target.files);
    this.setState({ fileToUpload: event.target.files });
  };

  /** in dev mode the messages would appear twice, in live it would not, if it did just fix it */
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

  /** in dev mode the messages would appear twice, in live it would not, if it did just fix it */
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

  inputHandler = (e) => this.setState({ text: e.target.value });

  driverTextHandler = (e) => this.setState({ driverText: e.target.value });

  togglePickerDrawer = () => {
    this.setState({ pickerDrawer: !this.state.pickerDrawer });
  };

  toggleDriverDrawer = () => {
    this.setState({ driverDrawer: !this.state.driverDrawer });
  };

  handleChange = (panel) => (event, isExpanded) => {
    this.setState({ expanded: isExpanded ? panel : false, isExpanded });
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

  render() {
    let { locale, drawerData } = this.props;

    return (
      <Context.Provider value={{ locale: locale }}>
        <Wrapper>
          <section className="getorder_content">
            <div className="py-3 col-12 border-bottom main_heaeder">
              <div className="m-0 align-items-center row">
                <div className="p-0 col-1" onClick={this.props.onClose}>
                  <img src={FatClose} alt="close" height={18} width={18} />
                </div>
                <div className="col-10 text-left">
                  <p className="m-0">
                    <span className="central-store-header">ORDER NO:</span>
                    <span className="central-store-id pl-1">
                      {drawerData.masterOrderId}
                    </span>
                  </p>
                  <p className="m-0 placed-order-timing">
                    {moment(drawerData.createdTimeStamp * 1000).format("dddd")}{" "}
                    {formatOrderDate(drawerData.createdTimeStamp * 1000)}
                  </p>
                </div>
              </div>
            </div>
            <div>
              {/* Accrodian Module */}
              {drawerData && drawerData.storeCategory === "Restaurants" ? ( //orderType 1 - pickup 2 - Delivery 
               <section>
                {drawerData.orderType === 2 ?(
                <section>
                  {/* Map Module */}
                  <div className="my_custom_modal">
                    <div
                      style={{ height: "50vh", width: "100vw", zIndex: 2000 }}
                    >
                      <MyMapComponent
                        googleMapURL={`https://maps.googleapis.com/maps/api/js?key=${GEOLOCATION_TEST_KEY}&libraries=places`}
                        isMarkerShown
                        loadingElement={<div style={{ height: `100%` }} />}
                        containerElement={<div style={{ height: `50vh` }} />}
                        mapElement={<div style={{ height: `100%` }} />}
                        drawerData={drawerData}
                        directionArray={this.state.directionArray}
                      />
                    </div>
                  </div>
                  {drawerData.status.status >=5 &&
                   drawerData.status.status !=7  ?(
                  <CallStore
                    currentOrderStatus={drawerData}
                  />):("")}
                  <OrderReceived
                    currentOrderStatus={drawerData}
                    expanded={this.state.expanded}
                    isExpanded={this.state.isExpanded}
                    handleChange={this.handleChange}
                    onClose={this.props.simpleCloseToggle}
                    handleCancelOrder={this.props.handleCancelOrder}
                  />
                  <MobileFoodBeingPrepared
                    currentOrderStatus={drawerData}
                    expanded={this.state.expanded}
                    isExpanded={this.state.isExpanded}
                    handleChange={this.handleChange}
                    onClose={this.props.simpleCloseToggle}
                    handleCancelOrder={this.props.handleCancelOrder}
                    togglePickerDrawer={this.togglePickerDrawer}
                  />
                  <MobileOrderReadyToPickup
                    currentOrderStatus={drawerData}
                    expanded={this.state.expanded}
                    isExpanded={this.state.isExpanded}
                    handleChange={this.handleChange}
                    onClose={this.props.simpleCloseToggle}
                    handleCancelOrder={this.props.handleCancelOrder}
                    toggleDriverDrawer={this.toggleDriverDrawer}
                  />
                  <MobileOrderDelivered
                    currentOrderStatus={drawerData}
                    expanded={this.state.expanded}
                    isExpanded={this.state.isExpanded}
                    handleChange={this.handleChange}
                    onClose={this.props.simpleCloseToggle}
                    handleCancelOrder={this.props.handleCancelOrder}
                    togglePickerDrawer={this.togglePickerDrawer}
                  />
                </section>) : // Pickup Order 
                (
                  <section>
                  {/* Map Module */}
                  <div className="my_custom_modal">
                    <div
                      style={{ height: "50vh", width: "100vw", zIndex: 2000 }}
                    >
                      <MyMapComponent
                        googleMapURL={`https://maps.googleapis.com/maps/api/js?key=${GEOLOCATION_TEST_KEY}&libraries=places`}
                        isMarkerShown
                        loadingElement={<div style={{ height: `100%` }} />}
                        containerElement={<div style={{ height: `50vh` }} />}
                        mapElement={<div style={{ height: `100%` }} />}
                        drawerData={drawerData}
                        directionArray={this.state.directionArray}
                      />
                    </div>
                  </div>

                  <OrderReceived
                    currentOrderStatus={drawerData}
                    expanded={this.state.expanded}
                    isExpanded={this.state.isExpanded}
                    handleChange={this.handleChange}
                    onClose={this.props.simpleCloseToggle}
                    handleCancelOrder={this.props.handleCancelOrder}
                  />
                  <MobileFoodBeingPrepared
                    currentOrderStatus={drawerData}
                    expanded={this.state.expanded}
                    isExpanded={this.state.isExpanded}
                    handleChange={this.handleChange}
                    onClose={this.props.simpleCloseToggle}
                    handleCancelOrder={this.props.handleCancelOrder}
                    togglePickerDrawer={this.togglePickerDrawer}
                  />
                  <MobileOrderReadyToPickup
                    currentOrderStatus={drawerData}
                    expanded={this.state.expanded}
                    isExpanded={this.state.isExpanded}
                    handleChange={this.handleChange}
                    onClose={this.props.simpleCloseToggle}
                    handleCancelOrder={this.props.handleCancelOrder}
                    toggleDriverDrawer={this.toggleDriverDrawer}
                  />
                  </section>)}
              </section>
              ) : (
                <>
                  <OrderReceived
                    currentOrderStatus={drawerData}
                    expanded={this.state.expanded}
                    isExpanded={this.state.isExpanded}
                    handleChange={this.handleChange}
                    onClose={this.props.simpleCloseToggle}
                    handleCancelOrder={this.props.handleCancelOrder}
                  />

                  {drawerData.storeCategory == "Supermarket" &&
                  drawerData &&
                  drawerData.shopPickerAndPackerBy == 2 ? (
                    <MobileDriverOnTheWayToStore
                      handleChange={this.handleChange}
                      expanded={this.state.expanded}
                      isExpanded={this.state.isExpanded}
                      storeOrderDetails={this.props.storeOrderDetails} // product [tablet info]
                      status={2}
                      currentOrderStatus={drawerData}
                      latestUpdatedAccordion={this.state.latestUpdatedAccordion}
                      onClose={this.props.onClose}
                    />
                  ) : (
                    ""
                  )}

                  <MobilePickingStarted
                    currentOrderStatus={drawerData}
                    expanded={this.state.expanded}
                    isExpanded={this.state.isExpanded}
                    handleChange={this.handleChange}
                    onClose={this.props.simpleCloseToggle}
                    handleCancelOrder={this.props.handleCancelOrder}
                    togglePickerDrawer={this.togglePickerDrawer}
                  />

                  <MobilePickingCompleted
                    currentOrderStatus={drawerData}
                    expanded={this.state.expanded}
                    isExpanded={this.state.isExpanded}
                    handleChange={this.handleChange}
                    onClose={this.props.simpleCloseToggle}
                    handleCancelOrder={this.props.handleCancelOrder}
                  />

                  <MobileCheckoutPacking
                    currentOrderStatus={drawerData}
                    expanded={this.state.expanded}
                    isExpanded={this.state.isExpanded}
                    handleChange={this.handleChange}
                    onClose={this.props.simpleCloseToggle}
                  />

                  <MobileDeliveryAssigned
                    currentOrderStatus={drawerData}
                    expanded={this.state.expanded}
                    isExpanded={this.state.isExpanded}
                    handleChange={this.handleChange}
                    toggleDriverDrawer={this.toggleDriverDrawer}
                  />

                  <MobileOrderDelivered
                    currentOrderStatus={drawerData}
                    expanded={this.state.expanded}
                    isExpanded={this.state.isExpanded}
                    handleChange={this.handleChange}
                  />
                </>
              )}

              {/* Chat Drawer */}
              <ChatDrawerV2
                open={this.state.pickerDrawer}
                onClose={this.togglePickerDrawer}
              >
                {drawerData &&
                drawerData.pickerDetails &&
                drawerData.pickerDetails.name ? (
                  <MPickerDrawer
                    pickerChatMessages={this.props.pickerChatMessages}
                    drawerData={drawerData}
                    closeDrawer={this.togglePickerDrawer}
                    inputHandler={this.inputHandler}
                    sendTextMessage={this.sendTextMessage}
                    pickerBikerDrawer={this.state.pickerDrawer}
                    text={this.state.text}
                    uploadFiles={this.uploadFilesV1}
                    storeImage={this.storeImage}
                  />
                ) : (
                  ""
                )}
              </ChatDrawerV2>

              <ChatDrawerV2
                open={this.state.driverDrawer}
                onClose={this.togglePickerDrawer}
              >
                {drawerData &&
                drawerData.driverDetails &&
                drawerData.driverDetails.firstName ? (
                  <MBikerDrawer
                    pickerChatMessages={this.props.chatMessages}
                    drawerData={drawerData}
                    closeDrawer={this.toggleDriverDrawer}
                    inputHandler={this.driverTextHandler}
                    sendTextMessage={this.sendTextMessage}
                    pickerBikerDrawer={this.state.driverDrawer}
                    text={this.state.driverText}
                    uploadFiles={this.uploadFilesV2}
                    storeImage={this.storeImageV2}
                  />
                ) : (
                  ""
                )}
              </ChatDrawerV2>
            </div>
          </section>

          <style jsx>
            {`
              .getorder_content {
                width: 100vw;
                height: 100vh;
                font-family: Poppins;
              }
              .central-store-header {
                color: #888888;
                font-size: 14px;
              }
              .central-store-id {
                color: #242a4b;
                //font-weight: 700;
                font-family: Poppins;
                font-size: 14px;
              }
              .main_heaeder {
                position: sticky;
                top: 0;
                background: #fff;
                z-index: 999;
              }
              .placed-order-timing {
                color: #58595b;
                font-size: 13px;
                // font-weight: 500;
              }
              :global(.blueBox){
                position: absolute;
                /* top: 0px; */
                z-index: 9999;
                margin-top: -89px;
                background: #3a235f;
                left: 6px;
                padding: 10px;
                color: #fff;
                border-radius: 5px;
            }
            `}
          </style>
        </Wrapper>
      </Context.Provider>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    locale: state.locale,
    pickerChatMessages: state.pickerChatMessages, // picker messages
    chatMessages: state.chatMessages, // driver (biker) messages
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    _storeMessagesForDriver: (array) => dispatch(storeMessages(array)),
    _storeMessagesForPicker: (array, type) =>
      dispatch(storeMessagesForPicker(array, type)),
    _updateMqttMsg: (obj) => dispatch(updateMqttMsg(obj)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(LiveTracking);
