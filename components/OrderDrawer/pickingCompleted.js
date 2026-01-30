import React from "react";
import _JSXStyle from "styled-jsx/style";
import Accordion from "@material-ui/core/Accordion";
import AccordionDetails from "@material-ui/core/AccordionDetails";
import AccordionSummary from "@material-ui/core/AccordionSummary";
import ExpandMoreIcon from "@material-ui/icons/ExpandMore";
import { order_page, picking } from "../../lib/config";
// import Header from "./header";
// import ItemInfo from "./itemInfo";
import CommonInfoHeader from "../../containers/get-order-mobile/info-header/common-info-header";
import moment from "moment";

class PickingCompleted extends React.Component {
  state = {
    from: "details",
  };
  shouldEnableAccordion = () => {
    let { currentOrderStatus } = this.props;
    if (
      (currentOrderStatus && currentOrderStatus.status && currentOrderStatus.status.status === 11) ||
      (currentOrderStatus && currentOrderStatus.status && currentOrderStatus.status.status === 6) ||
      (currentOrderStatus && currentOrderStatus.status && currentOrderStatus.status.status === 14) ||
      (currentOrderStatus && currentOrderStatus.status && currentOrderStatus.status.status === 7) ||
      (currentOrderStatus && currentOrderStatus.status && currentOrderStatus.status.status === 1) ||
      (currentOrderStatus && currentOrderStatus.status && currentOrderStatus.status.status === 2) ||
      (currentOrderStatus && currentOrderStatus.status && currentOrderStatus.status.status === 3) // testing
    ) {
      return true;
    } else {
      return false;
    }
  };
  renderTextBoxBasedOnStatus = () => {
    let { currentOrderStatus } = this.props;
    let curStatus = currentOrderStatus && currentOrderStatus.status && currentOrderStatus.status.status;
    if (curStatus === 11 || curStatus === 3) {
      return <div className="completed_Step_box-2 d-flex align-items-center justify-content-center">NEXT</div>;
    } else if (curStatus === 4 || curStatus === 5 || curStatus === 6 || curStatus === 7 || curStatus === 8) {
      return <div className="inComplete_Step-2 d-flex align-items-center justify-content-center">DONE</div>;
    } else {
      return <div className="inComplete_Step-2 d-flex align-items-center justify-content-center">LATER</div>;
    }
  };

  renderTime = () => {
    let { currentOrderStatus } = this.props;
    let status = currentOrderStatus && currentOrderStatus.status && currentOrderStatus.status.status;
    if (status === 8 || status === 14 || status === 7 || status === 4 || status === 5 || status === 6) {
      let t = currentOrderStatus.orderStatus[3].time;
      let calcTime = t * 1000;
      return `${moment(calcTime).format("dddd")}, ${moment(calcTime).format("hh")}: ${moment(calcTime).format("mm")} ${moment(
        calcTime
      ).format("a")}`;
    } else {
      return "";
    }
  };

  render() {
    const { latestUpdatedAccordion, status, currentOrderStatus } = this.props;
    let realStatus = currentOrderStatus && currentOrderStatus.status && currentOrderStatus.status.status;
    return (
      <>
        <Accordion
          expanded={this.props.expanded === "panel3"}
          onChange={this.props.handleChange("panel3")}
          // onChange={this.props.handleChange(false)}
          className={realStatus > 3 && realStatus < 8 && realStatus === 11 ? "disabledButVisible" : "disabledButVisible"}
        >
          <AccordionSummary
            onChange={this.props.handleChange("panel3")}
            // className={currentOrderStatus && currentOrderStatus.status && currentOrderStatus.status.status === 8 ? "applyLatestStatus" : ""}
            expandIcon={<ExpandMoreIcon />}
            aria-controls="panel3bh-content"
            disabled={this.shouldEnableAccordion()}
            id="panel3bh-header"
          >
            <div className="w-100">
              <div className={`d-flex`}>
                <div className="pt-1" style={{ width: "30px" }}>
                  <div style={{ position: "relative" }}>
                    <img className="state-img" src={order_page} alt="order_page" />
                    <img className="lines-img" src={picking} alt="order_page" />
                  </div>
                  {this.renderTextBoxBasedOnStatus()}
                </div>
                <div className="pl-2">
                  <div className={`state-heading`} style={this.props.isExpanded && this.props.expanded === "panel4" ? {} : {}}>
                    Picking Completed
                  </div>
                  <div style={{ fontWeight: 500, fontSize: "11px" }}>
                    <p>{this.renderTime()}</p>
                  </div>
                </div>
              </div>
            </div>
          </AccordionSummary>
          <AccordionDetails>
            <div className="user-profile mt-2 mb-2 w-100">
              <CommonInfoHeader
                accordionNumber={3}
                // handleCancelOrder={this.handleCancelOrder}
                currentOrderStatus={currentOrderStatus}
                // onClose={this.props.onClose}
              />
              {/* {currentOrderStatus &&
                currentOrderStatus.products &&
                currentOrderStatus.products.map((k, i) => (
                  <>
                    <Header
                      STATUS={status} // to indicate first part of accordion
                      itemInfo={k}
                    />
                    <ItemInfo
                      handleCancelOrder={this.handleCancelOrder}
                      itemInfo={k}
                      // hideRemove={true}
                      // handleModel={this.handleModel}
                      STATUS={status}
                    />
                  </>
                ))} */}
            </div>
          </AccordionDetails>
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
            .lines-img {
              position: absolute;
              width: 5px;
              top: 2px;
              left: 8px;
            }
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
            // .state-of-order {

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
              //font-weight: 700;
              font-size: 14px;
              color: ${status - 1 === latestUpdatedAccordion ? "#16B59D" : "#000"};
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

export default PickingCompleted;
