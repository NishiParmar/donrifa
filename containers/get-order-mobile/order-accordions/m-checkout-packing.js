import React from "react";
import _JSXStyle from "styled-jsx/style";
import Accordion from "@material-ui/core/Accordion";
import AccordionSummary from "@material-ui/core/AccordionSummary";
import { MeamoOrderStatus4, Shopping_ticket } from "../../../lib/config";
import moment from "moment";

class MobileCheckoutPacking extends React.Component {
  renderStatusBasedOnOrder = () => {
    let { currentOrderStatus } = this.props;
    let curStatus = currentOrderStatus && currentOrderStatus.status && currentOrderStatus.status.status;
    if (curStatus === 8) {
      return "Waiting for Checkout & Packing";
    } else if (curStatus === 4 || curStatus === 6 || curStatus === 7 || curStatus === 5 || curStatus === 14 || curStatus === 7) {
      return "Checkout & Packing Completed";
    } else {
      return "Checkout & Packing Pending";
    }
  };
  shouldEnableAccordion = () => {
    let { currentOrderStatus } = this.props;
    let curStatus = currentOrderStatus && currentOrderStatus.status && currentOrderStatus.status.status;
    if (curStatus === 4 || curStatus === 6 || curStatus === 5 || curStatus === 14 || curStatus === 7) {
      return true;
    } else {
      return false;
    }
  };
  renderTextBoxBasedOnStatus = () => {
    let { currentOrderStatus } = this.props;
    let status = currentOrderStatus && currentOrderStatus.status && currentOrderStatus.status.status;
    if (status === 8) {
      return <div className="completed_Step d-flex align-items-center justify-content-center">NOW</div>;
    } else if (status === 4 || status === 5 || status === 6 || status === 7) {
      return <div className="inComplete_Step-2 d-flex align-items-center justify-content-center">DONE</div>;
    } else {
      return <div className="inComplete_Step-2 d-flex align-items-center justify-content-center">LATER</div>;
    }
  };

  renderTime = () => {
    let { currentOrderStatus } = this.props;
    let status = currentOrderStatus && currentOrderStatus.status && currentOrderStatus.status.status;
    if (status === 4 || status === 5 || status === 6 || status === 7 || status === 14) {
      let t = currentOrderStatus.orderStatus[5].time;
      let calcTime = t * 1000;
      return `${moment(calcTime).format("dddd")}, ${moment(calcTime).format("hh")}: ${moment(calcTime).format("mm")} ${moment(
        calcTime
      ).format("a")}`;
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
            currentOrderStatus.storeCategory == "Supermarket" && currentOrderStatus && currentOrderStatus.shopPickerAndPackerBy == 2
              ? (currentOrderStatus && currentOrderStatus.status && currentOrderStatus.status.status === 4) ||
                (currentOrderStatus && currentOrderStatus.status && currentOrderStatus.status.status === 5) ||
                (currentOrderStatus && currentOrderStatus.status && currentOrderStatus.status.status === 8) ||
                (currentOrderStatus && currentOrderStatus.status && currentOrderStatus.status.status === 13) ||
                (currentOrderStatus && currentOrderStatus.status && currentOrderStatus.status.status === 14)
                ? "applyLatestStatus"
                : "disabledButVisible"
              : currentOrderStatus && currentOrderStatus.status && currentOrderStatus.status.status === 8
              ? "applyLatestStatus"
              : "disabledButVisible"
          }
        >
          <AccordionSummary
            disabled={!this.shouldEnableAccordion() || currentOrderStatus.status.status === 7}
            // expandIcon={<ExpandMoreIcon />}
            aria-controls="panel1bh-content"
            id="panel1bh-header"
          >
            <div className="w-100 d-flex justify-content-between">
              <div className={`d-flex`}>
                <div style={{ width: "30px" }}>
                  <img className="state-img" src={MeamoOrderStatus4} alt="order_page" height={20} width={20} />
                  {this.renderTextBoxBasedOnStatus()}
                </div>
                <div className="pl-2">
                  <div className={`state-heading`} style={this.props.isExpanded && this.props.expanded === "panel5" ? {} : {}}>
                    {this.renderStatusBasedOnOrder()}
                  </div>
                  <div style={{ fontWeight: 500, fontSize: "12px", fontFamily: "Poppins" }}>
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
            .state-heading {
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

export default MobileCheckoutPacking;
