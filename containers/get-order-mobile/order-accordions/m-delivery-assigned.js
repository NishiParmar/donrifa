import React from "react";
import _JSXStyle from "styled-jsx/style";
import Accordion from "@material-ui/core/Accordion";
import AccordionDetails from "@material-ui/core/AccordionDetails";
import AccordionSummary from "@material-ui/core/AccordionSummary";
import { connect } from "react-redux";
import { on_the_way, FONT_FAMILY, smiley, orderDrawerCall, orderDrawerMessage, GEOLOCATION_TEST_KEY } from "../../../lib/config";
import { toggleOrderTrackingMap } from "../../../redux/actions/mqtt/mqtt";
import { sendMessageToDeliveryGuy } from "../../../services/order";
import { getCookie } from "../../../lib/session";
import { updateMqttMsg } from "../../../redux/actions/mqtt/mqtt";
import { PlaceholderIMG, MeamoOrderStatus5 } from "../../../lib/config";
import MyMapComponent from "../../../components/OrderDrawer/googleMap";
import ExpandMoreIcon from "@material-ui/icons/ExpandMore";
import moment from "moment";

class DeliveryAssigned extends React.Component {
  state = {
    Model: false,
    from: "",
    text: "",
    pageNo: 0,
  };

  renderTextBoxBasedOnStatus = () => {
    let { currentOrderStatus } = this.props;
    let curStatus = currentOrderStatus && currentOrderStatus.status && currentOrderStatus.status.status;
    if (curStatus === 4 || curStatus === 5 || curStatus === 6) {
      return <div className="completed_Step-2 d-flex align-items-center justify-content-center">NOW</div>;
    } else if (curStatus === 7) {
      return <div className="inComplete_Step-2 d-flex align-items-center justify-content-center">DONE</div>;
    } else if (curStatus === 8) {
      return <div className="completed_Step_box-2 d-flex align-items-center justify-content-center">NEXT</div>;
    } else {
      return <div className="inComplete_Step-2 d-flex align-items-center justify-content-center">LATER</div>;
    }
  };

  shouldEnableAccordion = () => {
    let { currentOrderStatus } = this.props;
    let curStatus = currentOrderStatus && currentOrderStatus.status && currentOrderStatus.status.status;
    if (
      curStatus === 4 ||
      curStatus === 5 ||
      curStatus === 6 ||
      curStatus === 7 ||
      curStatus === 14 ||
      curStatus === 13 ||
      curStatus === 16 ||
      curStatus === 17 ||
      curStatus === 18
    ) {
      return true;
    }
  };

  renderStatusBasedOnOrder = () => {
    let { currentOrderStatus } = this.props;
    if (currentOrderStatus.storeCategory == "Supermarket" && currentOrderStatus && currentOrderStatus.shopPickerAndPackerBy == 2) {
      return "On the way to deliver";
    } else {
      if (currentOrderStatus && currentOrderStatus.driverDetails && currentOrderStatus.driverDetails.firstName) {
        return "Driver Assigned";
      } else {
        return "Waiting for Driver To Be Assigned";
      }
    }
  };

  renderSmallText = () => {
    let { currentOrderStatus } = this.props;
    if (currentOrderStatus.storeCategory == "Supermarket" && currentOrderStatus && currentOrderStatus.shopPickerAndPackerBy == 2) {
    } else {
      let status = currentOrderStatus && currentOrderStatus.status && currentOrderStatus.status.status;
      let driverDetails = currentOrderStatus && currentOrderStatus.driverDetails;
      if (status === 14) {
        return `${driverDetails.firstName} ${driverDetails.lastName} is at the store picking up for you`;
      } else if (status === 13 || status === 6) {
        return `${driverDetails.firstName} ${driverDetails.lastName} is at the store picking up your order`;
      }
    }
  };

  sendTextMessage = () => {
    let obj = {
      type: 1, // 1 is for driver , 2 is for picker
      contentType: 1, // 1 for normal text and 2 for image
      timestamp: parseInt(new Date().getTime()),
      content: this.state.text,
      fromID: getCookie("uid"),
      storeOrderId: this.props.currentOrderStatus.storeOrderId,
      targetId: this.props.currentOrderStatus.driverDetails.driverId,
      fromCustomer: 1,
      fromName: this.props.userProfileData.firstName,
    };
    sendMessageToDeliveryGuy(obj)
      .then((res) => {
        this.setState({ text: "" });
        this.props._updateMqttMsg(obj);
      })
      .catch((err) => {});
  };

  renderTime = () => {
    let { currentOrderStatus } = this.props;
    if (
      (currentOrderStatus && currentOrderStatus.status && currentOrderStatus.status.status === 6) ||
      (currentOrderStatus && currentOrderStatus.status && currentOrderStatus.status.status === 14) ||
      (currentOrderStatus && currentOrderStatus.status && currentOrderStatus.status.status === 7)
    ) {
      let t = currentOrderStatus.orderStatus[6].time;
      let calcTime = t * 1000;
      return `${moment(calcTime).format("dddd")}, ${moment(calcTime).format("hh")}: ${moment(calcTime).format("mm")} ${moment(
        calcTime
      ).format("a")}`;
    } else {
      return "";
    }
  };

  onError = (e) => {
    e.target.src = PlaceholderIMG;
  };

  render() {
    let { currentOrderStatus } = this.props;
    return (
      <>
        <Accordion
          // className={
          //   !this.shouldEnableAccordion() || (currentOrderStatus.status && currentOrderStatus.status.status === 7) ? "c_disabled" : ""
          // }
          className={
            currentOrderStatus.storeCategory == "Supermarket" && currentOrderStatus && currentOrderStatus.shopPickerAndPackerBy == 2
              ? (currentOrderStatus && currentOrderStatus.status && currentOrderStatus.status.status === 6) ||
                (currentOrderStatus && currentOrderStatus.status && currentOrderStatus.status.status === 17)
                ? "applyLatestStatus"
                : "disabledButVisible"
              : (currentOrderStatus && currentOrderStatus.status && currentOrderStatus.status.status === 6) ||
                (currentOrderStatus && currentOrderStatus.status && currentOrderStatus.status.status === 5) ||
                (currentOrderStatus && currentOrderStatus.status && currentOrderStatus.status.status === 13) ||
                (currentOrderStatus && currentOrderStatus.status && currentOrderStatus.status.status === 14) ||
                (currentOrderStatus && currentOrderStatus.status && currentOrderStatus.status.status === 16) ||
                (currentOrderStatus && currentOrderStatus.status && currentOrderStatus.status.status === 17) ||
                (currentOrderStatus && currentOrderStatus.status && currentOrderStatus.status.status === 18)
              ? "applyLatestStatus"
              : "disabledButVisible"
          }
          expanded={this.props.expanded === "panel4"}
          onChange={this.props.handleChange("panel4")}
        >
          <AccordionSummary
            expandIcon={
              currentOrderStatus.storeCategory == "Supermarket" && currentOrderStatus && currentOrderStatus.shopPickerAndPackerBy == 2 ? (
                ""
              ) : currentOrderStatus && currentOrderStatus.status && currentOrderStatus.status.status === 6 ? (
                <ExpandMoreIcon />
              ) : (
                ""
              )
            }
            disabled={
              !this.shouldEnableAccordion() || (currentOrderStatus && currentOrderStatus.status && currentOrderStatus.status.status === 7)
            }
            aria-controls="panel5bh-content"
            id="panel5bh-header"
          >
            <div className="w-100">
              <div className={`d-flex`}>
                <div className="pt-1" style={{ width: "30px" }}>
                  <img className="state-img" src={MeamoOrderStatus5} alt="order_page" height={20} width={20} />
                  {this.renderTextBoxBasedOnStatus()}
                </div>
                <div className="pl-2">
                  <div className={`state-heading`} style={this.props.isExpanded && this.props.expanded === "panel6" ? {} : {}}>
                    {this.renderStatusBasedOnOrder()}
                  </div>
                  <div style={{ fontWeight: 500, fontSize: "12px", fontFamily: "Poppins" }}>
                    <p>{this.renderTime()}</p>
                  </div>
                </div>
              </div>
            </div>
          </AccordionSummary>
          {currentOrderStatus.storeCategory == "Supermarket" && currentOrderStatus && currentOrderStatus.shopPickerAndPackerBy == 2 ? (
            ""
          ) : (
            <AccordionDetails className="p-0 m-0">
              {currentOrderStatus && currentOrderStatus.driverDetails && currentOrderStatus.driverDetails.firstName ? (
                <section>
                  <div className="user-profile d-flex pl-3 pr-3 mt-2 mb-2 w-100">
                    <div className="profile-img" style={{ width: "15%" }}>
                      <img
                        src={currentOrderStatus && currentOrderStatus.driverDetails && currentOrderStatus.driverDetails.profilePic}
                        alt={currentOrderStatus && currentOrderStatus.driverDetails && currentOrderStatus.driverDetails.firstName}
                        onError={this.onError}
                        style={{ borderRadius: "50%" }}
                        height={30}
                        width={30}
                      />
                    </div>
                    <div style={{ width: "70%" }}>
                      <span style={{ fontWeight: 700 }}>
                        {currentOrderStatus && currentOrderStatus.driverDetails && currentOrderStatus.driverDetails.firstName}{" "}
                        {currentOrderStatus && currentOrderStatus.driverDetails && currentOrderStatus.driverDetails.lastName}
                      </span>
                      <br />
                    </div>
                    <div className="d-flex justify-content-between align-items-center" style={{ width: "15%" }}>
                      <img src={orderDrawerCall} alt="call" height={24} width={24} />
                      <img
                        src={orderDrawerMessage}
                        alt="message"
                        style={{ cursor: "pointer" }}
                        height={24}
                        width={24}
                        onClick={this.props.toggleDriverDrawer}
                      />
                    </div>
                  </div>
                  {currentOrderStatus && currentOrderStatus.driverDetails && currentOrderStatus.driverDetails.firstName ? (
                    <div style={{ height: "40vh", width: "100vw", zIndex: 2000 }}>
                      <MyMapComponent
                        googleMapURL={`https://maps.googleapis.com/maps/api/js?key=${GEOLOCATION_TEST_KEY}&libraries=places`}
                        isMarkerShown
                        loadingElement={<div style={{ height: `100%` }} />}
                        containerElement={<div style={{ height: `60vh` }} />}
                        mapElement={<div style={{ height: `100%` }} />}
                        drawerData={this.props && this.props.currentOrderStatus}
                      />
                    </div>
                  ) : (
                    ""
                  )}
                </section>
              ) : currentOrderStatus && currentOrderStatus.driverDetails && currentOrderStatus.driverDetails.firstName ? (
                <div style={{ height: "40vh", width: "100vw", zIndex: 2000 }}>
                  <MyMapComponent
                    googleMapURL={`https://maps.googleapis.com/maps/api/js?key=${GEOLOCATION_TEST_KEY}&libraries=places`}
                    isMarkerShown
                    loadingElement={<div style={{ height: `100%` }} />}
                    containerElement={<div style={{ height: `40vh` }} />}
                    mapElement={<div style={{ height: `100%` }} />}
                    drawerData={this.props && this.props.currentOrderStatus}
                  />
                </div>
              ) : (
                ""
              )}
            </AccordionDetails>
          )}
        </Accordion>
        <style jsx>
          {`
            :global(.m_blueBox) {
              background-color: #4384bb;
              position: absolute;
              bottom: 6%;
              left: 2%;
              padding: 12px;
              border-radius: 5px;
              color: #fff;
              // font-weight: 500;
            }
            :global(.completed_Step-2) {
              padding: 0px;
              color: #fff;
              background: #4a376c;
              font-size: 8px;
            }
            :global(.inComplete_Step-2) {
              padding: 0px;
              border: 1px solid #aaafcb;
              color: #aaafcb;
              font-size: 8px;
            }
            :global(.completed_Step_box-2) {
              padding: 0px;
              border: 1px solid #4a376c !important;
              color: #4a376c;
              font-size: 8px;
            }
            .chat-screen {
              border-top: 1px solid #f0f0f0;
              height: 300px;
              position: relative;
            }
            .chat-options-1 {
              width: 60px;
            }
            .chat-options-2 {
              width: 195px;
            }
            .chat-options-3 {
              width: 100px;
            }
            :global(.chat-options-2-text) {
              border: none;
              font-family: ${FONT_FAMILY};
              height: 100%;
              color: #bbbbbb;
            }
            :global(.chat-options-2-text::placeholder) {
              color: #d6d6d6;
              font-family: ${FONT_FAMILY};
              height: 100%;
            }
            :global(.chat-options-3-send) {
              background: #445f9b;
              color: #fff;
              font-size: 16px;
              border-radius: 3px;
              text-align: center;
              font-family: ${FONT_FAMILY};
              padding: 5px 15px;
              border: none;
              cursor: pointer;
            }
            .chat-scoll-area {
              height: 240px;
              border-bottom: 1px solid #f0f0f0;
              overflow-y: auto;
            }
            .chat-options {
              position: absolute;
              height: 60px;
              border-top: 1px solid #f0f0f0;
              bottom: 0px;
            }
            .cursor-pointer {
              cursor: pointer;
            }
            :global(.c_disabled) {
              background-color: #fff !important;
            }
            .state-img {
              width: 20px;
              margin-bottom: 5px;
              margin-left: 5px;
            }
            .state-tag {
              color: #aaafcb;
              border: 1px solid #aaafcb;
              font-size: 8px;
              width: 24px;
              height: 10px;
            }
            // .profile-img > img {
            //   height: 36px;
            //   width: 36px;
            //   border-radius: 50%;
            //   object-fit: cover;
            // }
            .state-heading {
              color: #000;
              //font-weight: 700;
              font-size: 14px;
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
            .fromDriverChats > li > span {
              background: #f1f1f1;
              color: #555555;
              font-size: 13px;
              padding: 5px 20px;
              font-family: ${FONT_FAMILY};
              border-radius: 20px 20px 20px 0px;
              display: block;
              word-wrap: break-word !important;
              width: max-content;
            }
            // :global(.accordion-css > div:nth-child(2) > div:nth-child(2) > div > div > div > div ) {
            //     display: block;
            // }
          `}
        </style>
      </>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    showTrackingMap: state.showTrackingMap,
    chatMessages: state.chatMessages,
    userProfileData: state.userProfileData,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    _toggleOrderTrackingMap: (bool) => dispatch(toggleOrderTrackingMap(bool)),
    _updateMqttMsg: (obj) => dispatch(updateMqttMsg(obj)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(DeliveryAssigned);
