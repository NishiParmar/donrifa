import React from "react";
import _JSXStyle from "styled-jsx/style";
import Accordion from "@material-ui/core/Accordion";
import AccordionDetails from "@material-ui/core/AccordionDetails";
import AccordionSummary from "@material-ui/core/AccordionSummary";
import { order_page, picking, MeamoOrderStatus3, PlaceholderIMG } from "../../../lib/config";
import ExpandMoreIcon from "@material-ui/icons/ExpandMore";
import moment from "moment";
import CommonInfoHeader from "../info-header/common-info-header";

class MobilePickingCompleted extends React.Component {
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

  onError = (e) => {
    e.target.src = PlaceholderIMG;
  };

  render() {
    const { status, currentOrderStatus } = this.props;
    let realStatus = currentOrderStatus && currentOrderStatus.status && currentOrderStatus.status.status;

    return (
      <>
        <Accordion
          expanded={this.props.expanded === "panel3"}
          onChange={this.props.handleChange("panel3")}
          className={realStatus > 3 && realStatus < 8 && realStatus === 11 ? "disabledButVisible" : "disabledButVisible"}
        >
          <AccordionSummary
            disableRipple={true}
            disableTouchRipple={true}
            disabled={this.shouldEnableAccordion()}
            expandIcon={
              (currentOrderStatus && currentOrderStatus.status && currentOrderStatus.status.status === 8) ||
              (currentOrderStatus && currentOrderStatus.status && currentOrderStatus.status.status === 4) ||
              (currentOrderStatus && currentOrderStatus.status && currentOrderStatus.status.status === 5) ? (
                <ExpandMoreIcon />
              ) : (
                ""
              )
            }
            aria-controls="panel1bh-content"
            id="panel1bh-header"
          >
            <div className="w-100">
              <div className={`d-flex`}>
                <div className="pt-1" style={{ width: "30px" }}>
                  <div style={{ position: "relative" }}>
                    <img className="state-img" src={MeamoOrderStatus3} alt="order_page" />
                  </div>
                  {this.renderTextBoxBasedOnStatus()}
                </div>
                <div className="pl-2">
                  <div className={`state-heading`} style={this.props.isExpanded && this.props.expanded === "panel4" ? {} : {}}>
                    Picking Completed
                  </div>
                  <div style={{ fontWeight: 500, fontSize: "12px", fontFamily: "Poppins" }}>
                    <p className={this.props.isExpanded ? "m-0" : ""}>{this.renderTime()}</p>
                  </div>
                </div>
              </div>
            </div>
          </AccordionSummary>
          <AccordionDetails className="p-0 m-0">
            {currentOrderStatus && currentOrderStatus.pickerDetails && currentOrderStatus.pickerDetails.name ? (
              <div className="w-100">
                <div className="user-profile d-flex pl-3 pr-3 mt-2 mb-2 w-100">
                  <div className="profile-img" style={{ width: "15%" }}>
                    <img
                      src={currentOrderStatus && currentOrderStatus.pickerDetails && currentOrderStatus.pickerDetails.profilePic}
                      alt={currentOrderStatus && currentOrderStatus.pickerDetails && currentOrderStatus.pickerDetails.name}
                      onError={this.onError}
                      height={40}
                      width={40}
                      style={{ borderRadius: "50%" }}
                    />
                  </div>
                  <div style={{ width: "70%" }}>
                    <span style={{ fontWeight: 700, fontSize: "13px" }}>
                      {currentOrderStatus && currentOrderStatus.pickerDetails && currentOrderStatus.pickerDetails.name}
                    </span>{" "}
                    <br />
                    <span style={{ fontSize: "11px", fontWeight: 500, color: "#858AA8" }}>Has shopped For You</span>
                  </div>
                  {/* <div className="d-flex justify-content-between align-items-center" style={{ width: "15%" }}>
                    <img src={orderDrawerCall} alt="call" height={24} width={24} />
                    <img
                      src={orderDrawerMessage}
                      alt="message"
                      style={{ cursor: "pointer" }}
                      height={24}
                      width={24}
                      onClick={this.props.togglePickerDrawer}
                    />
                  </div> */}
                </div>

                <div className="w-100">
                  <CommonInfoHeader
                    handleCancelOrder={this.props.handleCancelOrder}
                    onClose={this.props.onClose}
                    accordionNumber={2}
                    currentOrderStatus={currentOrderStatus}
                  />
                </div>
              </div>
            ) : (
              <div className="w-100">
                <CommonInfoHeader
                  onClose={this.props.onClose}
                  handleCancelOrder={this.props.handleCancelOrder}
                  accordionNumber={3}
                  currentOrderStatus={currentOrderStatus}
                />
              </div>
            )}
          </AccordionDetails>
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

export default MobilePickingCompleted;
