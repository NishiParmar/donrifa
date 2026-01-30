import React from "react";
import Paho from "paho-mqtt";
import { setCookie, getCookie } from "../../lib/session";
import { connect } from "react-redux";
import {
  subscribeToDriverSubject,
  subscribeToSelfSubject,
  subscribeToPickerSubject,
} from "./subject";
import {
  subscribeToDriverUtils,
  subscribeToSelfUtils,
  subscribeToPickerUtils,
} from "./mqttPublish";
import {
  orderTracking,
  toggleOrderTrackingMap,
  updateMqttMsg,
  liveStatusUpdate,
  togglePickerBottomDrawer,
  storeMessagesForPicker,
  toggleBikerDrawer,
} from "../../redux/actions/mqtt/mqtt";
import { MQTT_USERNAME, MQTT_PASSWORD, MQTT_LINK } from "../../lib/config";
import _JSXStyle from "styled-jsx/style";
import {
  storeOrdersFunc,
  funcToStoreDataInDrawer,
} from "../../redux/actions/orders/orders";
import {
  updateDrawerDataOnIncomingMqtt,
  updateStatusOfOrderInLive,
} from "../../fixtures/orders/order-status-codes";
import {
  getOrderDetails,
  getCurrentOrderStatus,
  getPackageOrderDetails,
} from "../../services/order";
import {
  subscribeToDriverTopic,
  subscribeToPickerTopic,
} from "../../lib/mqtt/utlis";

class MQTTHOC extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      isMobile: false,
    };
    this.client = "";
    try {
      //   this.subscribeToDriverRxObject = subscribeToDriverSubject.subscribe((payload) => {
      //     subscribeToDriverUtils(payload, this.client, this.props.store);
      //   });
      //   this.subscribeToSelfRxObject = subscribeToSelfSubject.subscribe((payload) => {
      //     subscribeToSelfUtils(payload, this.client, this.props.store);
      //   });
      //   this.subscribeToDriverRxObject = subscribeToPickerSubject.subscribe((payload) => {
      //     subscribeToPickerUtils(payload, this.client, this.props.store);
      //   });
    } catch (e) {}
  }

  componentDidMount() {
    if (getCookie("uid") != null || getCookie("uid") != undefined) {
      console.log("[HOC] mqtt mount");
      this.connection(getCookie("ws-chnl"));
      console.log(
        "%c DID MOUNT SUCCESS",
        "background: #FFFF00; color: #FFFFFF; font-size: 18px;"
      );
    } else {
      console.log(
        "%c DID MOUNT FAIL",
        "background:	#FFFF00; color: #FFFFFF; font-size: 18px;"
      );
    }
    if (window.innerWidth < 576) {
      this.setState({ isMobile: true });
    }
  }

  onMessageArrived = (message) => {
    // console.log("incoming message", message);
    try {
      let data = JSON.parse(message.payloadString);
      // console.log(data, message.topic);
      /*********************** this is to store online tracking of location of driver ************************* */
      if (message.topic.includes("driver_")) {
        this.props.trackOrderDeliveryStatus(data);
      }
      /*********************** this is to store incoming chat from driver ************************* */
      if (message.topic.includes("message")) {
        if (data.data.type === 2) {
          if (data.data.fromCustomer === 0) {
            this.props._storeMessagesForPicker(data.data, 2); // store guy single message updates
          }
        } else {
          if (data.data.fromCustomer === 0) {
            this.props._updateMqttMsg(data.data); // biker messages update
          }
        }
      }
      /*********************** updating status of order ************************* */
      if (
        message.topic.includes(
          this.props.userMqttID && this.props.userMqttID.mqttTopic
        )
      ) {
        this.props._liveStatusUpdate(data);
        // console.log("latest tracking", data);
      }
      /** update data with incoming store picker details */
      try {
        if (
          data &&
          data.body &&
          data.body.includes("Manager has started picking for order no") &&
          data &&
          data.action === 11
        ) {
          getCurrentOrderStatus(data.store_order_id).then((res) => {
            this.props.storeOrderDataOnDrawer(res.data.data);
            if (
              (res.data.data &&
                res.data.data.pickerDetails &&
                res.data.data.pickerDetails.mqttTopic !== "") ||
              (res.data.data &&
                res.data.data.pickerDetails &&
                res.data.data.pickerDetails.mqttTopic !== undefined) ||
              (res.data.data &&
                res.data.data.pickerDetails &&
                res.data.data.pickerDetails.mqttTopic !== null)
            ) {
              subscribeToPickerTopic(
                res.data.data.pickerDetails &&
                  res.data.data.pickerDetails.mqttTopic
              );
              subscribeToPickerTopic(
                res.data.data.pickerDetails && res.data.data.pickerDetails.id
              );
            }
          });
        }
      } catch (e) {}
      /** update data with incoming driver details */
      if (data.action === 6 || data.action === 5) {
        getCurrentOrderStatus(data.store_order_id).then((res) => {
          if (data.action === 6) {
            subscribeToDriverTopic(res.data.data.driverDetails.mqttTopic);
            subscribeToDriverTopic(
              res.data.data.driverDetails.mqttLocationTopic
            );
            subscribeToDriverTopic(res.data.data.driverDetails.driverId);
            this.props.storeOrderDataOnDrawer(res.data.data);
          } else if (data.action === 5) {
            getPackageOrderDetails(data.package_id, data.store_order_id).then(
              (res1) => {
                subscribeToDriverTopic(res1.data.data.driverDetails.mqttTopic);
                subscribeToDriverTopic(
                  res1.data.data.driverDetails.mqttLocationTopic
                );
                subscribeToDriverTopic(res1.data.data.driverDetails.driverId);
                this.props.storeOrderDataOnDrawer({
                  ...res.data.data,
                  driverDetails: res1.data.data.driverDetails,
                });
              }
            );
          }
        });
      }

      if (data.action === 10 || data.action === 4) {
        getCurrentOrderStatus(data.store_order_id).then((res) => {
          console.log(
            "%c STATUS TYPE 10 OR 4",
            "background: #800000; color: #FFFFFF; font-size: 18px;"
          );
          if (!this.props.drawerOpen)
            this.props.storeOrderDataOnDrawer(res.data.data);
          // console.log(res.data.data);
        });
      }

      if (data.action === 8) {
        if (data.body.includes("manager has done picking")) {
          /** close the drawer if already open */
          if (this.props.pickerBottomDrawer)
            this.props._togglePickerBottomDrawer(
              !this.props.pickerBottomDrawer
            );
        }
        getCurrentOrderStatus(data.store_order_id).then((res) => {
          if (!this.props.drawerOpen)
            this.props.storeOrderDataOnDrawer(res.data.data);
        });
      }

      /** add new order when placed. */
      if (data.action === 1) {
        if (data.body.includes("You just unlocked a reward of")) {
        } else {
          let allExisitingOrders = [...this.props.totalOrdersRedux];
          getOrderDetails(data.orderId).then((res) => {
            allExisitingOrders.unshift(res.data.data);
            this.props._storeOrdersFunc(allExisitingOrders);
          });
        }
      }

      if (
        data.action === 3 &&
        (data.body.includes("Picker has recommended a new item") ||
          data.body.includes("A new item has been recommended") ||
          data.body.includes("Item has been removed from"))
      ) {
        // console.log("new recommendation");
        getCurrentOrderStatus(data.store_order_id).then((res) => {
          if (!this.props.drawerOpen)
            this.props.storeOrderDataOnDrawer(res.data.data);
        });
      }

      /** now here open map automatically */
      if (
        data.action === 6 &&
        data.body.includes("has been picked up") &&
        this.props.drawerData.shopPickerAndPackerBy == 1
      ) {
        console.log(
          "%c DRIVER ALIVE",
          "background: #4A5AA2; color: #FFFFFF; font-size: 18px;"
        );
        this.props._toggleOrderTrackingMap(!this.props.showTrackingMap);
      }

      /** close the drawer if already open */
      if (data.action === 7) {
        if (this.props.pickerBikerDrawer)
          this.props._toggleBikerDrawer(!this.props.pickerBikerDrawer);
        if (this.props.showTrackingMap)
          this.props._toggleOrderTrackingMap(!this.props.showTrackingMap);
      }

      /** this is to update the order drawer status */
      if ("store_order_id" in data && "product_order_id" in data) {
        if (data.title == "Loyalty Point Credit") {
          return;
        } else {
          // console.log("inside mqtt incoming status", "background: #000000; color: #FFFFFF; font-size: 18px;");
          let allExisitingOrders = [...this.props.totalOrdersRedux];
          /** this one is to update data from one of the object from object of arrays [...this.props.totalOrdersRedux] */
          updateStatusOfOrderInLive(
            allExisitingOrders,
            data,
            this.props._storeOrdersFunc,
            this.state.isMobile
          );
          /** this one is to update data on object {drawerData} */
          try {
            console.log(
              "%c drawer opened",
              "background: #000000; color: #FFFFFF; font-size: 18px;"
            );
            let objectData = { ...this.props.drawerData };
            updateDrawerDataOnIncomingMqtt(
              objectData,
              data,
              this.props.storeOrderDataOnDrawer
            );
          } catch (e) {
            console.log(
              "%c drawer not opened",
              "background: #000000; color: #FFFFFF; font-size: 18px;"
            );
          }
        }
      }
    } catch (e) {
      console.log("message derived error", e);
    }
  };

  connection = (userId) => {
    if (userId) {
      this.client = new Paho.Client(
        MQTT_LINK,
        `${userId + new Date().getTime().toString()}`
      );
      this.client.connect({
        userName: MQTT_USERNAME,
        password: MQTT_PASSWORD,
        useSSL: true,
        mqttVersion: 3,
        keepAliveInterval: 1000,
        // willMessage: offlineStatus(),
        cleanSession: false,
        reconnect: false,
        onFailure: (e) => {
          // console.log("mqtt connection fail", e);
          // if (e.errorCode === 8) console.log("1111111-5555555555");
          setTimeout(() => {
            this.connection(getCookie("ws-chnl"));
          }, 3000);
        },
        onSuccess: (res) => {
          try {
            this.client.subscribe(userId);
            this.client.subscribe("message/" + userId);
            this.client.subscribe(getCookie("uid"));
            this.client.subscribe("message/" + getCookie("uid"));
            this.client.onMessageArrived = this.onMessageArrived;
            // console.log("mqtt connection success", client.isConnected());
            this.subscribeToDriverRxObject = subscribeToDriverSubject.subscribe(
              (payload) => {
                subscribeToDriverUtils(payload, this.client, this.props.store);
              }
            );
            // this.subscribeToSelfRxObject = subscribeToSelfSubject.subscribe(
            //   (payload) => {
            //     subscribeToSelfUtils(payload, this.client, this.props.store);
            //   }
            // );
            this.subscribeToDriverRxObject = subscribeToPickerSubject.subscribe(
              (payload) => {
                subscribeToPickerUtils(payload, this.client, this.props.store);
              }
            );
            return;
          } catch (e) {
            try {
              this.connection(getCookie("ws-chnl"));
              // console.log("1111111-2222222222");
            } catch (e) {
              // console.log("1111111-33333333333");
              console.log(
                "%c ON SUCCESS REC",
                "background: #FFC0CB; color: #FFFFFF; font-size: 18px;"
              );
            }
          }
        },
      });

      this.client.onConnectionLost = () => {
        try {
          setTimeout(() => {
            // if (!this.client.isConnected()) {
            this.connection(getCookie("ws-chnl"));
            // }
          }, 3000);
        } catch (e) {
          console.log(
            "%c MAJOR FAIL",
            "background: #FFC0CB; color: #FFFFFF; font-size: 18px;"
          );
        }
      };
    }
  };

  /** store picker drawer */
  closeDrawer = () => {
    this.props._togglePickerBottomDrawer(false);
  };

  render() {
    const { _toggleOrderTrackingMap, drawerData, drawerOpen } = this.props;
    return (
      <div>
        {this.props.children}

        {(drawerData &&
          drawerData.driverDetails &&
          drawerData.driverDetails.mqttTopic &&
          !drawerOpen &&
          window.innerWidth > 576 &&
          drawerData &&
          drawerData.status &&
          drawerData.status.status != 7) ||
        (!drawerOpen &&
          drawerData.storeCategory == "Supermarket" &&
          drawerData &&
          drawerData.shopPickerAndPackerBy == 2 &&
          drawerData &&
          drawerData.status &&
          drawerData.status.status > 2 &&
          drawerData &&
          drawerData.status &&
          drawerData.status.status != 3 &&
          window.innerWidth > 576) ? (
          <div
            className="d_orderDrawer_arrow"
            onClick={() => _toggleOrderTrackingMap(!this.props.showTrackingMap)}
          >
            <div className="traingle"></div>
          </div>
        ) : (
          <></>
        )}

        <style jsx>
          {`
            :global(.d_orderDrawer_arrow) {
              box-shadow: 0px 3px 6px #00000029;
              background: #fff;
              height: 50px;
              width: 50px;
              border-radius: 50%;
              position: absolute;
              top: 42%;
              right: 340px;
              z-index: 2002 !important;
              cursor: pointer;
            }
            :global(.traingle) {
              border-color: transparent transparent #3a3abf transparent;
              border-style: solid;
              border-width: 0px 15px 15px 15px;
              height: 0px;
              width: 0px;
              transform: rotate(-90deg);
              top: 17px;
              position: absolute;
              left: 6px;
            }
          `}
        </style>
        {/* <Snackbar type={this.state.variant} message={"hello"} open={showTrackingMap} onClose={this.handleClose} /> */}
      </div>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    showTrackingMap: state.showTrackingMap,
    userMqttID: state.userProfileData,
    firstName: state.userProfileData,
    totalOrdersRedux: state.totalOrdersRedux,
    drawerData: state.drawerData,
    pickerBottomDrawer: state.pickerBottomDrawer, // store picker drawer
    pickerChatMessages: state.pickerChatMessages, // store picker messages
    chatMessages: state.chatMessages, // driver messages
    pickerBikerDrawer: state.pickerBikerDrawer, // biker drawer
    drawerOpen: state.drawerOpen, // the arrow to open map
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    trackOrderDeliveryStatus: (data) => dispatch(orderTracking(data)),
    _toggleOrderTrackingMap: (bool) => dispatch(toggleOrderTrackingMap(bool)),
    _updateMqttMsg: (data) => dispatch(updateMqttMsg(data)),
    _liveStatusUpdate: (data) => dispatch(liveStatusUpdate(data)),
    _storeOrdersFunc: (data) => dispatch(storeOrdersFunc(data)),
    _togglePickerBottomDrawer: (bool) =>
      dispatch(togglePickerBottomDrawer(bool)),
    storeOrderDataOnDrawer: (data) => dispatch(funcToStoreDataInDrawer(data)),
    _storeMessagesForPicker: (data, type) =>
      dispatch(storeMessagesForPicker(data, type)),
    _toggleBikerDrawer: (bool) => dispatch(toggleBikerDrawer(bool)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(MQTTHOC);
