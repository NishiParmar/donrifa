import React from "react";
import _JSXStyle from "styled-jsx/style";
import Accordion from "@material-ui/core/Accordion";
import AccordionDetails from "@material-ui/core/AccordionDetails";
import AccordionSummary from "@material-ui/core/AccordionSummary";
import ExpandMoreIcon from "@material-ui/icons/ExpandMore";
import { connect } from "react-redux";
import {
  on_the_way,
  FONT_FAMILY,
  smiley,
  orderDrawerCall,
  orderDrawerMessage,
} from "../../lib/config";
import { toggleOrderTrackingMap } from "../../redux/actions/mqtt/mqtt";
import { sendMessageToDeliveryGuy } from "../../services/order";
import { getCookie } from "../../lib/session";
import { updateMqttMsg } from "../../redux/actions/mqtt/mqtt";
import { PlaceholderIMG } from "../../lib/config";
import CommonInfoHeader from "../../containers/get-order-mobile/info-header/common-info-header";
import moment from "moment";
import ItemInfo from "./itemInfo";
import ItemDetails from "./TabsContent/ItemDetails";

class DeliveryAssigned extends React.Component {
  state = {
    Model: false,
    from: "",
    text: "",
    pageNo: 0,
  };

  renderTextBoxBasedOnStatus = () => {
    let { currentOrderStatus } = this.props;
    let curStatus =
      currentOrderStatus &&
      currentOrderStatus.status &&
      currentOrderStatus.status.status;
    if (curStatus === 4 || curStatus === 5 || curStatus === 6) {
      return (
        <div className="completed_Step-2 d-flex align-items-center justify-content-center">
          NOW
        </div>
      );
    } else if (curStatus === 7) {
      return (
        <div className="inComplete_Step-2 d-flex align-items-center justify-content-center">
          DONE
        </div>
      );
    } else if (curStatus === 8) {
      return (
        <div className="completed_Step_box-2 d-flex align-items-center justify-content-center">
          NEXT
        </div>
      );
    } else {
      return (
        <div className="inComplete_Step-2 d-flex align-items-center justify-content-center">
          LATER
        </div>
      );
    }
  };

  shouldEnableAccordion = () => {
    let { currentOrderStatus } = this.props;
    let curStatus =
      currentOrderStatus &&
      currentOrderStatus.status &&
      currentOrderStatus.status.status;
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
    if (
      currentOrderStatus.storeCategory == "Supermarket" &&
      currentOrderStatus &&
      currentOrderStatus.shopPickerAndPackerBy == 2
    ) {
      return "On the way to deliver";
    } else {
      if (
        currentOrderStatus &&
        currentOrderStatus.driverDetails &&
        currentOrderStatus.driverDetails.firstName
      ) {
        return "Driver Assigned";
      } else {
        return "Waiting for Driver To Be Assigned";
      }
    }
  };

  renderSmallText = () => {
    let { currentOrderStatus } = this.props;
    if (
      currentOrderStatus.storeCategory == "Supermarket" &&
      currentOrderStatus &&
      currentOrderStatus.shopPickerAndPackerBy == 2
    ) {
    } else {
      let status =
        currentOrderStatus &&
        currentOrderStatus.status &&
        currentOrderStatus.status.status;
      let driverDetails =
        currentOrderStatus && currentOrderStatus.driverDetails;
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
      (currentOrderStatus &&
        currentOrderStatus.status &&
        currentOrderStatus.status.status === 6) ||
      (currentOrderStatus &&
        currentOrderStatus.status &&
        currentOrderStatus.status.status === 14) ||
      (currentOrderStatus &&
        currentOrderStatus.status &&
        currentOrderStatus.status.status === 7)
    ) {
      let t = currentOrderStatus.orderStatus[6].time;
      let calcTime = t * 1000;
      return `${moment(calcTime).format("dddd")}, ${moment(calcTime).format(
        "hh"
      )}: ${moment(calcTime).format("mm")} ${moment(calcTime).format("a")}`;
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
          expanded={this.props.expanded === "panel4"}
          onChange={this.props.handleChange("panel4")}
          className={
            currentOrderStatus.storeCategory == "Supermarket" &&
            currentOrderStatus &&
            currentOrderStatus.shopPickerAndPackerBy == 2
              ? (currentOrderStatus &&
                  currentOrderStatus.status &&
                  currentOrderStatus.status.status === 6) ||
                (currentOrderStatus &&
                  currentOrderStatus.status &&
                  currentOrderStatus.status.status === 17)
                ? "applyLatestStatus"
                : "disabledButVisible"
              : (currentOrderStatus &&
                  currentOrderStatus.status &&
                  currentOrderStatus.status.status === 6) ||
                (currentOrderStatus &&
                  currentOrderStatus.status &&
                  currentOrderStatus.status.status === 5) ||
                (currentOrderStatus &&
                  currentOrderStatus.status &&
                  currentOrderStatus.status.status === 13) ||
                (currentOrderStatus &&
                  currentOrderStatus.status &&
                  currentOrderStatus.status.status === 14) ||
                (currentOrderStatus &&
                  currentOrderStatus.status &&
                  currentOrderStatus.status.status === 16) ||
                (currentOrderStatus &&
                  currentOrderStatus.status &&
                  currentOrderStatus.status.status === 17) ||
                (currentOrderStatus &&
                  currentOrderStatus.status &&
                  currentOrderStatus.status.status === 18)
              ? "applyLatestStatus"
              : "disabledButVisible"
          }
        >
          <AccordionSummary
            expandIcon={
              currentOrderStatus.storeCategory == "Supermarket" &&
              currentOrderStatus &&
              currentOrderStatus.shopPickerAndPackerBy == 2 ? (
                ""
              ) : currentOrderStatus &&
                currentOrderStatus.status &&
                currentOrderStatus.status.status === 6 ? (
                <ExpandMoreIcon />
              ) : (
                ""
              )
            }
            disabled={
              !this.shouldEnableAccordion() ||
              (currentOrderStatus &&
                currentOrderStatus.status &&
                currentOrderStatus.status.status === 7)
            }
            aria-controls="panel5bh-content"
            id="panel5bh-header"
          >
            <div className="w-100">
              <div className={`d-flex`}>
                <div className="pt-1" style={{ width: "30px" }}>
                  <img
                    className="state-img"
                    src={on_the_way}
                    alt="order_page"
                  />
                  {this.renderTextBoxBasedOnStatus()}
                </div>
                <div className="pl-2">
                  <div
                    className={`state-heading`}
                    style={
                      this.props.isExpanded && this.props.expanded === "panel6"
                        ? {}
                        : {}
                    }
                  >
                    {this.renderStatusBasedOnOrder()}
                  </div>
                  <div>{this.renderSmallText()}</div>
                  <div style={{ fontWeight: 500, fontSize: "11px" }}>
                    <p>{this.renderTime()}</p>
                  </div>
                </div>
              </div>
            </div>
          </AccordionSummary>

          {currentOrderStatus.storeCategory == "Supermarket" &&
          currentOrderStatus &&
          currentOrderStatus.shopPickerAndPackerBy == 2 ? (
            ""
          ) : (
            <AccordionDetails>
              {currentOrderStatus &&
              currentOrderStatus.driverDetails &&
              currentOrderStatus.driverDetails.firstName ? (
                <div>
                  <div className="user-profile d-flex pl-3 pr-3 mt-2 mb-2 w-100">
                    <div className="profile-img" style={{ width: "15%" }}>
                      <img
                        src={
                          currentOrderStatus &&
                          currentOrderStatus.driverDetails &&
                          currentOrderStatus.driverDetails.profilePic
                        }
                        alt={
                          currentOrderStatus &&
                          currentOrderStatus.driverDetails &&
                          currentOrderStatus.driverDetails.firstName
                        }
                        onError={this.onError}
                        height={30}
                        width={30}
                      />
                    </div>
                    <div style={{ width: "70%" }}>
                      <span style={{ fontWeight: 700 }}>
                        {currentOrderStatus &&
                          currentOrderStatus.driverDetails &&
                          currentOrderStatus.driverDetails.firstName}{" "}
                        {currentOrderStatus &&
                          currentOrderStatus.driverDetails &&
                          currentOrderStatus.driverDetails.lastName}
                      </span>
                      <br />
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
                        onClick={this.props.toggleBikerDrawerFunc}
                      />
                    </div>
                  </div>
                  <ItemDetails data={currentOrderStatus} finalData={true} />
                </div>
              ) : (
                <></>
              )}
            </AccordionDetails>
          )}
        </Accordion>
        <style jsx>
          {`
            :global(.applyLatestStatus > div:nth-child(1)) {
              background: #dcfffa !important;
              opacity: 1 !important;
            }
            :global(.disabledButVisible > div:nth-child(1)) {
              opacity: 0.6 !important;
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
              background-color: #f1f1f1 !important;
            }
            // .lines-img {
            //     position: absolute;
            //     width: 5px;
            //     top: 2px;
            //     left: 8px;
            // }
            // .height {
            //     width: 33.3%
            //     height: 25px;
            //     display: flex;
            //     align-items: center;
            //     font-size: 12px;
            // }
            // .underline {
            //     border-bottom: 3px solid #16B59D;
            // }
            // .track-button {
            //     background-color: #16B59D;
            //     color: white;
            //     font-size: 12px;
            //     // font-weight: 500;
            //     height: 25px;
            //     width: 55px;
            //     border-radius: 3px;
            // }
            // .separate {
            //     background-color: #F8F8FA;
            //     height: 5px;
            // }
            .state-img {
              width: 14px;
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
