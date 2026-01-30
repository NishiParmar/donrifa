import React from "react";
import _JSXStyle from "styled-jsx/style";
import Accordion from "@material-ui/core/Accordion";
import AccordionDetails from "@material-ui/core/AccordionDetails";
import AccordionSummary from "@material-ui/core/AccordionSummary";
// import ExpandMoreIcon from "@material-ui/icons/ExpandMore";
import {
  next_checked,
  next_checked_green,
  orderDrawerCall,
  orderDrawerMessage,
  PlaceholderIMG,
  PhoneCall,
} from "../../lib/config";
import { cancelOrder } from "../../services/order";
// import Header from "./header";
// import ItemInfo from "./itemInfo";
import moment from "moment";
import CommonInfoHeader from "../../containers/get-order-mobile/info-header/common-info-header";

class FoodBeingPrepared extends React.Component {
  state = {
    profilepic: "",
    fileErr: null,
    isDocValid: false,
  };

  renderTextBoxBasedOnStatus = () => {
    let { currentOrderStatus } = this.props;

    let curStatus =
      currentOrderStatus &&
      currentOrderStatus.status &&
      currentOrderStatus.status.status;

    if (curStatus === 2) {
      return (
        <div className="completed_Step-2 d-flex align-items-center justify-content-center">
          NOW
        </div>
      );
    } else if (
      curStatus === 4 ||
      curStatus === 5 ||
      curStatus === 6 ||
      curStatus === 7
    ) {
      return (
        <div className="completed_Step_box-2 d-flex align-items-center justify-content-center">
          NEXT
        </div>
      );
    } else {
      return (
        <div className="inComplete_Step-2 d-flex align-items-center justify-content-center">
          DONE
        </div>
      );
    }
  };

  handleCancelOrder = (data) => {
    let obj = {
      type: "productOrder",
      orderId: data.productOrderId,
      reason: data.reason,
      comment: data.comment,
      prescriptionRequired: data.prescriptionRequired,
    };
    cancelOrder(obj)
      .then((res) => {
        this.props.onClose(); // close drawer if response is 200
      })
      .catch((err) => {});
  };

  onError = (e) => {
    e.target.src = PlaceholderIMG;
  };

  renderTime = () => {
    let { currentOrderStatus } = this.props;
    let status =
      currentOrderStatus &&
      currentOrderStatus.status &&
      currentOrderStatus.status.status;
    if (status >= 3) {
      let t =
        currentOrderStatus &&
        currentOrderStatus.orderStatus &&
        currentOrderStatus.orderStatus[3] &&
        currentOrderStatus.orderStatus[3].time;
      let calcTime = t * 1000;
      return `${moment(calcTime).format("dddd")}, ${moment(calcTime).format(
        "hh"
      )}: ${moment(calcTime).format("mm")} ${moment(calcTime).format("a")}`;
    } else {
      return "";
    }
  };

  render() {
    let { status, latestUpdatedAccordion, currentOrderStatus } = this.props;
    let curStatus =
      currentOrderStatus &&
      currentOrderStatus.status &&
      currentOrderStatus.status.status;

    return (
      <>
        <Accordion
          expanded={this.props.expanded === "panel2"}
          onChange={this.props.handleChange("panel2")}
          className={
            curStatus === 2 ? "applyLatestStatus" : "disabledButVisible"
          }
        >
          <AccordionSummary
            disabled={
              curStatus === 8 ||
              curStatus === 5 ||
              curStatus === 6 ||
              curStatus === 14 ||
              curStatus === 7 ||
              curStatus === 1 ||
              curStatus === 2 ||
              curStatus === 4 ||
              curStatus === 3
            }
            aria-controls="panel2bh-content"
            id="panel2bh-header"
          >
            <div className="w-100">
              <div className={`d-flex`}>
                <div className="pt-1" style={{ width: "30px" }}>
                  <img
                    className="state-img"
                    src={
                      latestUpdatedAccordion === status - 1
                        ? next_checked
                        : next_checked_green
                    }
                    alt="next_checked"
                  />
                  {this.renderTextBoxBasedOnStatus()}
                </div>

                <div className={curStatus === 2 ? "pl-3" : "pl-2"}>
                  <div
                    className={`state-heading`}
                    style={
                      this.props.isExpanded && this.props.expanded === "panel2"
                        ? {}
                        : {}
                    }
                  >
                    {curStatus === 2
                      ? "Food Is Being Prepared"
                      : "Food has been Prepared"}
                  </div>

                  {curStatus === 2 ? (
                    <div className="small-text">
                      Your food is being prepared & will be pickup by one of our
                      delivery patner
                    </div>
                  ) : (
                    ""
                  )}

                  {curStatus === 2 ? (
                    <a
                      href={`tel:${
                        this.props &&
                        this.props.currentOrderStatus &&
                        this.props.currentOrderStatus.storePhone
                      }`}
                      className="pt-2"
                    >
                      <img
                        src={PhoneCall}
                        alt="call-icon"
                        height={10}
                        width={10}
                      />{" "}
                      <span className="pl-1">Call Restaurant</span>
                    </a>
                  ) : (
                    ""
                  )}

                  {curStatus === 3 ? (
                    ""
                  ) : (
                    <div style={{ fontWeight: 500, fontSize: "11px" }}>
                      {this.renderTime()}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </AccordionSummary>

          <AccordionDetails>
            {currentOrderStatus &&
            currentOrderStatus.pickerDetails &&
            currentOrderStatus.pickerDetails.name ? (
              <div className="user-profile d-flex pl-3 pr-3 mt-2 mb-2 w-100">
                <div className="profile-img" style={{ width: "15%" }}>
                  <img
                    src={
                      currentOrderStatus &&
                      currentOrderStatus.pickerDetails &&
                      currentOrderStatus.pickerDetails.profilePic
                    }
                    alt={
                      currentOrderStatus &&
                      currentOrderStatus.pickerDetails &&
                      currentOrderStatus.pickerDetails.name
                    }
                    onError={this.onError}
                    height={30}
                    width={30}
                  />
                </div>
                <div style={{ width: "70%" }}>
                  <span style={{ fontWeight: 700 }}>
                    {currentOrderStatus &&
                      currentOrderStatus.pickerDetails &&
                      currentOrderStatus.pickerDetails.name}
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
                    onClick={this.props.toggleStorePickerFunc}
                  />
                </div>
              </div>
            ) : (
              " "
            )}
            <div className="w-100">
              <CommonInfoHeader
                accordionNumber={2}
                handleCancelOrder={this.handleCancelOrder}
                currentOrderStatus={currentOrderStatus}
                onClose={this.props.onClose}
              />
            </div>
          </AccordionDetails>
        </Accordion>

        <style jsx>
          {`
            :global(.c_disabled) {
              background-color: #f1f1f1 !important;
            }
            :global(.small-text) {
              color: #000;
              // font-weight: 500;
            }
            :global(.applyLatestStatus > div:nth-child(1)) {
              background: #dcfffa !important;
              opacity: 1 !important;
            }
            :global(.disabledButVisible > div:nth-child(1)) {
              opacity: 0.6 !important;
            }
            :global(.completed_Step-2) {
              padding: 0px;
              color: #fff;
              background: rgb(22, 181, 157);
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
              border: 1px solid rgb(22, 181, 157);
              color: rgb(22, 181, 157);
              font-size: 8px;
            }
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
            .state-heading {
              //font-weight: 700;
              font-size: 14px;
              color: ${status - 1 === latestUpdatedAccordion
                ? "#16B59D"
                : "#000"};
            }
            :global(.accordion-css
                > div:nth-child(2)
                > div:nth-child(2)
                > div
                > div
                > div
                > div) {
              display: block;
            }
          `}
        </style>
      </>
    );
  }
}

export default FoodBeingPrepared;
