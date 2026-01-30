import React from "react";
import _JSXStyle from "styled-jsx/style";
import Accordion from "@material-ui/core/Accordion";
import AccordionDetails from "@material-ui/core/AccordionDetails";
import AccordionSummary from "@material-ui/core/AccordionSummary";
import ExpandMoreIcon from "@material-ui/icons/ExpandMore";
import { checkout_packing, Shopping_ticket } from "../../lib/config";
import moment from "moment";

class CheckoutPacking extends React.Component {
  renderStatusBasedOnOrder = () => {
    let { currentOrderStatus } = this.props;
    let curStatus =
      currentOrderStatus &&
      currentOrderStatus.status &&
      currentOrderStatus.status.status;
    if (curStatus === 8) {
      return "Waiting for Checkout & Packing";
    } else if (
      curStatus === 4 ||
      curStatus === 6 ||
      curStatus === 7 ||
      curStatus === 5 ||
      curStatus === 14 ||
      curStatus === 7
    ) {
      return "Checkout & Packing Completed";
    } else {
      return "Checkout & Packing Pending";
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
      curStatus === 6 ||
      curStatus === 5 ||
      curStatus === 14 ||
      curStatus === 7
    ) {
      return true;
    } else {
      return false;
    }
  };
  renderTextBoxBasedOnStatus = () => {
    let { currentOrderStatus } = this.props;
    let status =
      currentOrderStatus &&
      currentOrderStatus.status &&
      currentOrderStatus.status.status;
    if (status === 8) {
      return (
        <div className="completed_Step d-flex align-items-center justify-content-center">
          NOW
        </div>
      );
    } else if (status === 4 || status === 5 || status === 6 || status === 7) {
      return (
        <div className="inComplete_Step-2 d-flex align-items-center justify-content-center">
          DONE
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

  renderTime = () => {
    let { currentOrderStatus } = this.props;
    let status =
      currentOrderStatus &&
      currentOrderStatus.status &&
      currentOrderStatus.status.status;
    if (
      status === 4 ||
      status === 5 ||
      status === 6 ||
      status === 7 ||
      status === 14
    ) {
      let t = currentOrderStatus.orderStatus[5].time;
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
    return (
      <>
        <Accordion
          expanded={this.props.expanded === "panel5"}
          onChange={this.props.handleChange(false)}
          className={
            currentOrderStatus.storeCategory == "Supermarket" &&
            currentOrderStatus &&
            currentOrderStatus.shopPickerAndPackerBy == 2
              ? (currentOrderStatus &&
                  currentOrderStatus.status &&
                  currentOrderStatus.status.status === 4) ||
                (currentOrderStatus &&
                  currentOrderStatus.status &&
                  currentOrderStatus.status.status === 5) ||
                (currentOrderStatus &&
                  currentOrderStatus.status &&
                  currentOrderStatus.status.status === 8) ||
                (currentOrderStatus &&
                  currentOrderStatus.status &&
                  currentOrderStatus.status.status === 13) ||
                (currentOrderStatus &&
                  currentOrderStatus.status &&
                  currentOrderStatus.status.status === 14)
                ? "applyLatestStatus"
                : "disabledButVisible"
              : currentOrderStatus &&
                currentOrderStatus.status &&
                currentOrderStatus.status.status === 8
              ? "applyLatestStatus"
              : "disabledButVisible"
          }
          // className={!this.shouldEnableAccordion() || currentOrderStatus.status.status === 7 ? "" : ""}
        >
          <AccordionSummary
            disabled={
              !this.shouldEnableAccordion() ||
              currentOrderStatus.status.status === 7
            }
            // expandIcon={<ExpandMoreIcon />}
            aria-controls="panel1bh-content"
            id="panel1bh-header"
          >
            <div className="w-100 d-flex justify-content-between">
              <div className={`d-flex`}>
                <div className="pt-1" style={{ width: "30px" }}>
                  <img
                    className="state-img"
                    src={checkout_packing}
                    alt="order_page"
                  />
                  {this.renderTextBoxBasedOnStatus()}
                </div>
                <div className="pl-2">
                  <div
                    className={`state-heading`}
                    style={
                      this.props.isExpanded && this.props.expanded === "panel5"
                        ? {}
                        : {}
                    }
                  >
                    {this.renderStatusBasedOnOrder()}
                  </div>
                  <div style={{ fontWeight: 500, fontSize: "11px" }}>
                    <p>{this.renderTime()}</p>
                  </div>
                </div>
              </div>
              {/* <img src={Shopping_ticket} style={{ width: "15px" }} alt="Shopping_ticket" /> */}
            </div>
          </AccordionSummary>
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
            .state-heading {
              color: ${status - 1 === latestUpdatedAccordion
                ? "#16B59D"
                : "#000"};
              //font-weight: 700;
              font-size: 14px;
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

export default CheckoutPacking;
