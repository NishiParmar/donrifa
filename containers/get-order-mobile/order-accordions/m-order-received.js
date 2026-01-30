import React from "react";
import _JSXStyle from "styled-jsx/style";
import Accordion from "@material-ui/core/Accordion";
import AccordionDetails from "@material-ui/core/AccordionDetails";
import AccordionSummary from "@material-ui/core/AccordionSummary";
import { MeamoOrderStatus1, THEME_COLOR, PhoneCall } from "../../../lib/config";
import CommonInfoHeader from "../info-header/common-info-header";
import { cancelOrder } from "../../../services/order";
import ExpandMoreIcon from "@material-ui/icons/ExpandMore";
import moment from "moment";

class OrderRecieved extends React.Component {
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

  renderStatusBasedOnOrder = () => {
    let { currentOrderStatus } = this.props;
    let curStatus =
      currentOrderStatus &&
      currentOrderStatus.status &&
      currentOrderStatus.status.status;

    if (
      currentOrderStatus.storeCategory == "Supermarket" &&
      currentOrderStatus &&
      currentOrderStatus.shopPickerAndPackerBy == 2
    ) {
      if (curStatus == 2) {
        return "Order Received";
      } else {
        return "Order Accepted";
      }
    } else {
      if (curStatus === 1) {
        return "Order Received";
      } else if (curStatus !== 3) {
        return "Order Accepted";
      } else if (curStatus === 3) {
        if (
          currentOrderStatus &&
          currentOrderStatus.storeCategory === "Restaurants"
        ) {
          return "Order Denied";
        } else {
          return "Order Cancelled";
        }
      }
    }
  };

  renderPharmacyStoreStep1Context = () => {
    let { currentOrderStatus } = this.props;
    let curStatus =
      currentOrderStatus &&
      currentOrderStatus.status &&
      currentOrderStatus.status.status;
    if (curStatus === 1) {
      return `We are waiting for ${currentOrderStatus.storeName} to confirm your order`;
    } else if (curStatus === 3) {
      return `${currentOrderStatus.storeName} has cancelled your order`;
    } else if (
      curStatus == 2 &&
      currentOrderStatus.storeCategory == "Supermarket" &&
      currentOrderStatus &&
      currentOrderStatus.shopPickerAndPackerBy == 2
    ) {
      return `We are waiting for a driver to accept your order`;
    }
  };

  renderTextBoxBasedOnStatus = () => {
    let { currentOrderStatus } = this.props;
    let curStatus =
      currentOrderStatus &&
      currentOrderStatus.status &&
      currentOrderStatus.status.status;
    if (curStatus === 1) {
      return (
        <div className="completed_Step d-flex align-items-center justify-content-center">
          NOW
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

  renderTime = () => {
    let { currentOrderStatus } = this.props;
    let status =
      currentOrderStatus &&
      currentOrderStatus.status &&
      currentOrderStatus.status.status;
    if (currentOrderStatus && currentOrderStatus.shopPickerAndPackerBy == 2) {
      if (status > 2) {
        let t =
          currentOrderStatus &&
          currentOrderStatus.orderStatus &&
          currentOrderStatus.orderStatus[0] &&
          currentOrderStatus.orderStatus[0].time;
        let calcTime = t * 1000;
        return `${moment(calcTime).format(
          "hh"
        )}: ${moment(calcTime).format("mm")} ${moment(calcTime).format("a")}`;
      }
    } else if (
      currentOrderStatus &&
      currentOrderStatus.shopPickerAndPackerBy == 1
    ) {
      if (status !== 1) {
        let t =
          currentOrderStatus &&
          currentOrderStatus.orderStatus &&
          currentOrderStatus.orderStatus[0] &&
          currentOrderStatus.orderStatus[0].time;
        let calcTime = t * 1000;
        return `${moment(calcTime).format(
          "hh"
        )}: ${moment(calcTime).format("mm")} ${moment(calcTime).format("a")}`;
      } else {
        return "";
      }
    }
  };

  renderActiveStatusBasedOnCategory = (currentOrderStatus, realStatus) => {
    if (
      currentOrderStatus &&
      currentOrderStatus.storeCategory === "Restaurants"
    ) {
      if (realStatus === 1 || realStatus === 3) {
        return true;
      }
    } else {
      if (
        realStatus === 1 ||
        realStatus === 2 ||
        realStatus === 9 ||
        realStatus === 3
      ) {
        return true;
      }
    }
  };

  render() {
    let { status, currentOrderStatus } = this.props;
    let realStatus =
      currentOrderStatus &&
      currentOrderStatus.status &&
      currentOrderStatus.status.status;
    return (
      <>
        <Accordion
          expanded={this.props.expanded === "panel1"}
          onChange={this.props.handleChange("panel1")}
          className={
            this.renderActiveStatusBasedOnCategory(
              currentOrderStatus,
              realStatus
            )
              ? "applyLatestStatus"
              : "disabledButVisible"
          }
        >
          <AccordionSummary
            expandIcon={
              (realStatus === 10 || realStatus === 3) &&
              currentOrderStatus.storeCategory != "Restaurants" ? (
                <ExpandMoreIcon />
              ) : (
                ""
              )
            }
            aria-controls="panel1bh-content"
            id="panel1bh-header"
            disabled={
              realStatus === 11 ||
              realStatus === 8 ||
              realStatus === 6 ||
              realStatus === 14 ||
              realStatus === 7 ||
              realStatus === 4 ||
              realStatus === 5
            }
          >
            <div className="w-100 pt-2">
              <div className={`d-flex`}>
                <div style={{ width: "30px" }}>
                  <div style={{ position: "relative" }}>
                    <img
                      className="state-img"
                      src={MeamoOrderStatus1}
                      alt="order_page"
                      width={20}
                      height={20}
                    />
                  </div>
                  {this.renderTextBoxBasedOnStatus()}
                </div>
                <div className="pl-2">
                  <div
                    className={realStatus > 2 ? 'state-heading-normal' : 'state-heading'}
                    style={
                      this.props.isExpanded && this.props.expanded === "panel1"
                        ? {}
                        : {}
                    }
                  >
                    {this.renderStatusBasedOnOrder()}
                  </div>
                  <div
                    style={{
                      fontWeight: 500,
                      fontSize: "12px",
                      fontFamily: "Poppins",
                    }}
                  >
                    <p className="mb-2">
                      {this.renderPharmacyStoreStep1Context()}
                    </p>
                  </div>
                  <div style={{ fontWeight: 500, fontSize: "11px" }}>
                    {this.renderTime()}
                  </div>
                  {realStatus === 1 ? (
                    <div
                      className="d-flex align-items-center"
                      style={{ zIndex: "9999" }}
                    >
                      <span>
                        <a
                          href={`tel:${
                            this.props &&
                            this.props.currentOrderStatus &&
                            this.props.currentOrderStatus.storePhone
                          }`}
                        >
                          <img
                            src={PhoneCall}
                            alt="call-icon"
                            height={10}
                            width={10}
                          />{" "}
                          <span className="pl-1">
                            Call{" "}
                            {this.props &&
                            this.props.currentOrderStatus &&
                            this.props.currentOrderStatus.storeCategory ===
                              "Restaurants"
                              ? "Restaurant"
                              : "Store"}{" "}
                          </span>
                        </a>
                      </span>
                    </div>
                  ) : (
                    ""
                  )}
                </div>
              </div>
            </div>
          </AccordionSummary>
          <AccordionDetails className="p-0 m-0">
            <div className="w-100">
              <CommonInfoHeader
                onClose={this.props.onClose}
                handleCancelOrder={this.props.handleCancelOrder}
                accordionNumber={1}
                currentOrderStatus={currentOrderStatus}
              />
            </div>
          </AccordionDetails>
        </Accordion>
        <style jsx>
          {`
            :global(.applyLatestStatus > div:nth-child(1)) {
              background: #dfd7ed !important;
              opacity: 1 !important;
            }
            :global(.disabledButVisible > div:nth-child(1)) {
              opacity: 1 !important;
              background: #fff;
            }
            .orderPrescription_img {
              width: 110px;
              position: relative;
            }
            .orderPrescription_cancelOrder {
              cursor: pointer;
              position: absolute !important;
              right: 7px;
              top: 0px !important;
              z-index: 999;
            }
            .general-button {
              width: 100px;
              height: 25px;
              color: white;
              background-color: ${THEME_COLOR};
              display: flex;
              justify-content: center;
              align-items: center;
            }
            // :global(.accordion-css > div:nth-child(1) > div:nth-child(1) > div) {
            //     margin: 0;
            // }
            .upload-button {
              width: 150px;
              height: 25px;
              background-color: #16b59d;
              color: white;
              cursor: pointer;
            }
            .state-img {
              width: 20px;
              margin-bottom: 5px;
              margin-left: 5px;
            }
            .lines-img {
              position: absolute;
              width: 7px;
              top: 3px;
              left: 6.8px;
            }
            .state-tag {
              color: #aaafcb;
              border: 1px solid #aaafcb;
              font-size: 8px;
              width: 24px;
              height: 10px;
            }
            :global(.completed_Step) {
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
            :global(.completed_Step_box) {
              padding: 0px;
              border: 1px solid #4a376c;
              color: #4a376c;
              font-size: 8px;
            }
            .state-heading {
              //font-weight: 700;
              font-size: 14px;
              color: ${THEME_COLOR};
            }
            .state-heading-normal {
              //font-weight: 700;
              font-size: 14px;
            }
          `}
        </style>
      </>
    );
  }
}

export default OrderRecieved;
