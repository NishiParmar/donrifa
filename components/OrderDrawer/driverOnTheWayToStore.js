import React from "react";
import _JSXStyle from "styled-jsx/style";
import Accordion from "@material-ui/core/Accordion";
import AccordionDetails from "@material-ui/core/AccordionDetails";
import AccordionSummary from "@material-ui/core/AccordionSummary";
import ExpandMoreIcon from "@material-ui/icons/ExpandMore";
import { next_checked, next_checked_green, orderDrawerCall, orderDrawerMessage, PlaceholderIMG } from "../../lib/config";
import { cancelOrder } from "../../services/order";
// import Header from "./header";
// import ItemInfo from "./itemInfo";
import moment from "moment";
// import CommonInfoHeader from "../../containers/get-order-mobile/info-header/common-info-header";

class DriverOnTheWayToStore extends React.Component {
  state = {
    profilepic: "",
    fileErr: null,
    isDocValid: false,
  };

  renderTextBoxBasedOnStatus = () => {
    let { currentOrderStatus } = this.props;
    let curStatus = currentOrderStatus && currentOrderStatus.status && currentOrderStatus.status.status;
    if (curStatus != 1 && curStatus != 2) {
      return <div className="completed_Step_box-2 d-flex align-items-center justify-content-center">DONE</div>;
    }
  };

  renderTime = () => {
    let { currentOrderStatus } = this.props;
    let status = currentOrderStatus && currentOrderStatus.status && currentOrderStatus.status.status;
    if (status >= 3) {
      let t =
        currentOrderStatus && currentOrderStatus.orderStatus && currentOrderStatus.orderStatus[2] && currentOrderStatus.orderStatus[2].time;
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
    let curStatus = currentOrderStatus && currentOrderStatus.status && currentOrderStatus.status.status;
    return (
      <>
        <Accordion className={"disabledButVisible"}>
          <AccordionSummary disabled={true} aria-controls="panel2bh-content" id="panel2bh-header">
            <div className="w-100">
              <div className={`d-flex`}>
                <div className="pt-1" style={{ width: "30px" }}>
                  <img
                    className="state-img"
                    src={latestUpdatedAccordion === status - 1 ? next_checked : next_checked_green}
                    alt="next_checked"
                  />
                  {this.renderTextBoxBasedOnStatus()}
                </div>
                <div className="pl-2">
                  <div className={`state-heading`} style={this.props.isExpanded && this.props.expanded === "panel2" ? {} : {}}>
                    {curStatus === 11 ? "Driver reached the store" : "On the way to store"}
                  </div>
                  <div style={{ fontWeight: 500, fontSize: "11px" }}>{this.renderTime()}</div>
                </div>
              </div>
            </div>
          </AccordionSummary>
        </Accordion>
        <style jsx>
          {`
            :global(.c_disabled) {
              background-color: #f1f1f1 !important;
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
              color: ${status - 1 === latestUpdatedAccordion ? "#16B59D" : "#000"};
            }
            :global(.accordion-css > div:nth-child(2) > div:nth-child(2) > div > div > div > div) {
              display: block;
            }
          `}
        </style>
      </>
    );
  }
}

export default DriverOnTheWayToStore;
