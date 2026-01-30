import React from "react";
import _JSXStyle from "styled-jsx/style";
import Accordion from "@material-ui/core/Accordion";
import AccordionDetails from "@material-ui/core/AccordionDetails";
import AccordionSummary from "@material-ui/core/AccordionSummary";
import { orderDrawerMessage, PlaceholderIMG, MeamoOrderStatus2, orderDrawerCall } from "../../../lib/config";
import { cancelOrder } from "../../../services/order";
import CommonInfoHeader from "../info-header/common-info-header";
import ExpandMoreIcon from "@material-ui/icons/ExpandMore";
import { withStyles } from "@material-ui/core/styles";
import moment from "moment";

const styles = {
  accordionRoot: {
    padding: "0px",
  },
};

class MobilePickingStarted extends React.Component {
  renderTextBoxBasedOnStatus = () => {
    let { currentOrderStatus } = this.props;
    let curStatus = currentOrderStatus && currentOrderStatus.status && currentOrderStatus.status.status;
    if (curStatus === 11) {
      return <div className="completed_Step-2 d-flex align-items-center justify-content-center">NOW</div>;
    } else if (curStatus === 1 || curStatus === 2) {
      return <div className="completed_Step_box-2 d-flex align-items-center justify-content-center">NEXT</div>;
    } else {
      return <div className="inComplete_Step-2 d-flex align-items-center justify-content-center">DONE</div>;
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
    let status = currentOrderStatus && currentOrderStatus.status && currentOrderStatus.status.status;

    if (currentOrderStatus.storeCategory == "Supermarket" && currentOrderStatus && currentOrderStatus.shopPickerAndPackerBy == 2) {
      if (status == 4 || status == 5 || status == 6 || status == 7 || status == 8 || status == 13 || status == 14 || status == 17) {
        let t =
          currentOrderStatus &&
          currentOrderStatus.orderStatus &&
          currentOrderStatus.orderStatus[2] &&
          currentOrderStatus.orderStatus[2].time;
        let calcTime = t * 1000;
        return `${moment(calcTime).format("dddd")}, ${moment(calcTime).format("hh")}: ${moment(calcTime).format("mm")} ${moment(
          calcTime
        ).format("a")}`;
      }
    } else {
      if (status >= 3) {
        let t =
          currentOrderStatus &&
          currentOrderStatus.orderStatus &&
          currentOrderStatus.orderStatus[1] &&
          currentOrderStatus.orderStatus[1].time;
        let calcTime = t * 1000;
        return `${moment(calcTime).format("dddd")}, ${moment(calcTime).format("hh")}: ${moment(calcTime).format("mm")} ${moment(
          calcTime
        ).format("a")}`;
      } else {
        return "";
      }
    }
  };

  render() {
    let { currentOrderStatus, classes } = this.props;
    let curStatus = currentOrderStatus && currentOrderStatus.status && currentOrderStatus.status.status;
    return (
      <>
        <Accordion
          expanded={this.props.expanded === "panel2"}
          onChange={this.props.handleChange("panel2")}
          className={curStatus === 11 ? "applyLatestStatus" : "disabledButVisible"}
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
            expandIcon={curStatus === 11 || curStatus === 8 ? <ExpandMoreIcon /> : ""}
            aria-controls="panel1bh-content"
            id="panel1bh-header"
          >
            <div className="w-100">
              <div className={`d-flex`}>
                <div style={{ width: "30px" }}>
                  <img className="state-img" src={MeamoOrderStatus2} alt="next_checked" height={20} width={20} />
                  {this.renderTextBoxBasedOnStatus()}
                </div>
                <div className="pl-2">
                  <div className={`state-heading`} style={this.props.isExpanded && this.props.expanded === "panel2" ? {} : {}}>
                    Picking Started
                  </div>
                  {curStatus === 1 || curStatus === 2 ? (
                    <div style={{ fontWeight: 500, fontSize: "11px" }}>
                      <p className="m-0">We’ll notify you for any changes to your order.</p>
                    </div>
                  ) : (
                    " "
                  )}
                  <div style={{ fontWeight: 500, fontSize: "11px" }}>{this.renderTime()}</div>
                </div>
              </div>
            </div>
          </AccordionSummary>
          {currentOrderStatus.storeCategory == "Supermarket" && currentOrderStatus && currentOrderStatus.shopPickerAndPackerBy == 2 ? (
            <AccordionDetails classes={{ root: classes.accordionRoot }}>
              <div className="w-100">
                <CommonInfoHeader
                  accordionNumber={2}
                  handleCancelOrder={this.handleCancelOrder}
                  currentOrderStatus={currentOrderStatus}
                  onClose={this.props.onClose}
                />
              </div>
            </AccordionDetails>
          ) : (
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
                      <span style={{ fontSize: "10px", fontWeight: 500, color: "#858AA8" }}>Is Shopping For You</span>
                    </div>
                    <div className="d-flex justify-content-between align-items-center" style={{ width: "15%" }}>
                      <img src={orderDrawerCall} alt="call" height={24} width={24} />
                      <img
                        src={orderDrawerMessage}
                        alt="message"
                        style={{ cursor: "pointer" }}
                        height={24}
                        width={24}
                        onClick={this.props.togglePickerDrawer}
                      />
                    </div>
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
                " "
              )}
            </AccordionDetails>
          )}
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
            :global(.accordion-css > div:nth-child(2) > div:nth-child(2) > div > div > div > div) {
              display: block;
            }
          `}
        </style>
      </>
    );
  }
}

export default withStyles(styles)(MobilePickingStarted);
