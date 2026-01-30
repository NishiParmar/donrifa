import React from "react";
import _JSXStyle from "styled-jsx/style";
import Accordion from "@material-ui/core/Accordion";
// import AccordionDetails from "@material-ui/core/AccordionDetails";
import AccordionSummary from "@material-ui/core/AccordionSummary";
import { on_the_way } from "../../lib/config";
import moment from "moment";

class OrderDelivered extends React.Component {
  state = {
    from: "details",
  };
  shouldEnable;
  Accordion = () => {
    let { currentOrderStatus } = this.props;
    let curStatus =
      currentOrderStatus &&
      currentOrderStatus.status &&
      currentOrderStatus.status.status;
    if (curStatus === 7) {
      return true;
    } else {
      return false;
    }
  };

  renderTextBoxBasedOnStatus = () => {
    let { currentOrderStatus } = this.props;
    let curStatus =
      currentOrderStatus &&
      currentOrderStatus.status &&
      currentOrderStatus.status.status;
    if (curStatus === 7) {
      return (
        <div className="completed_Step d-flex align-items-center justify-content-center">
          DONE
        </div>
      );
    } else if (curStatus === 6 || curStatus === 5) {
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

  renderTime = () => {
    let { currentOrderStatus } = this.props;
    if (
      currentOrderStatus &&
      currentOrderStatus.status &&
      currentOrderStatus.status.status === 7
    ) {
      let t = currentOrderStatus.orderStatus[5].time;
      let calcTime = t * 1000;
      return `${moment(calcTime).format("dddd")}, ${moment(calcTime).format(
        "hh"
      )}: ${moment(calcTime).format("mm")} ${moment(calcTime).format("a")}`;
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

  render() {
    let { currentOrderStatus } = this.props;

    let curStatus =
      currentOrderStatus &&
      currentOrderStatus.status &&
      currentOrderStatus.status.status;

    return (
      <>
        <Accordion
          //
          expanded={this.props.expanded === "panel3"}
          onChange={this.props.handleChange("panel3")}
          className={
            this.shouldEnableAccordion()
              ? "applyLatestStatus"
              : "disabledButVisible"
          }
        >
          <AccordionSummary
            disabled={!this.shouldEnableAccordion()}
            // expandIcon={<ExpandMoreIcon />}
            aria-controls="panel1bh-content"
            id="panel1bh-header"
          >
            <div className="w-100">
              <div className={`d-flex`}>
                <div className="pt-1" style={{ width: "30px" }}>
                  <img
                    className="state-img"
                    src={on_the_way}
                    alt="next_checked"
                  />
                  {this.renderTextBoxBasedOnStatus()}
                </div>
                <div className="pl-2">
                  <div
                    className={`state-heading`}
                    style={
                      this.props.isExpanded && this.props.expanded === "panel3"
                        ? {}
                        : {}
                    }
                  >
                    Delivered
                  </div>
                  <div style={{ fontWeight: 500, fontSize: "11px" }}>
                    <p>
                      {this.renderTime() === undefined ? "" : this.renderTime()}
                    </p>
                  </div>
                </div>
              </div>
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
            .fontColor {
                color: #858AA8;
            }
            .height {
                width: 33.3%
                height: 25px;
                display: flex;
                align-items: center;
                font-size: 12px;
            }
            .underline {
                border-bottom: 3px solid #3A3ABF;
                color: #3A3ABF;
            }
            .track-button {
                background-color: #3A3ABF;
                color: white;
                font-size: 12px;
                // font-weight: 500;
                height: 25px;
                width: 55px;
                border-radius: 3px;
            }
            .state-of-order {

            }
            .separate {
                background-color: #F8F8FA;
                height: 5px;
            }
            .state-img {
                width: 14px;
                margin-bottom: 5px;
                margin-left: 5px;
            }
            .state-tag {
                color: #AAAFCB;
                border: 1px solid #AAAFCB;
                font-size: 8px;
                width: 24px;
                height: 10px;
            }
            .state-heading {
              color: ${this.shouldEnableAccordion() ? "#16B59D" : "#000"};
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

export default OrderDelivered;
