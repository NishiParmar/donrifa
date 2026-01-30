import React from "react";
import _JSXStyle from "styled-jsx/style";
import Accordion from "@material-ui/core/Accordion";
import AccordionDetails from "@material-ui/core/AccordionDetails";
import AccordionSummary from "@material-ui/core/AccordionSummary";
import { orderDrawerMessage, PlaceholderIMG, MeamoOrderStatus2, orderDrawerCall, PhoneCall } from "../../../lib/config";
import { cancelOrder } from "../../../services/order";
import CommonInfoHeader from "../info-header/common-info-header";
import ExpandMoreIcon from "@material-ui/icons/ExpandMore";
import moment from "moment";

class MobileFoodBeingPrepared extends React.Component {
  renderTextBoxBasedOnStatus = () => {
    let { currentOrderStatus } = this.props;
    let curStatus = currentOrderStatus && currentOrderStatus.status && currentOrderStatus.status.status;
    if (curStatus < 5 && curStatus  != 2) {
      return <div className=" completed_Step_box-2 d-flex align-items-center justify-content-center">NEXT</div>;
    } else if (curStatus  == 2) {
      return <div className="completed_Step-2 d-flex align-items-center justify-content-center background-dark">NOW</div>;
    } else if (curStatus >= 5) {
      return <div className="inComplete_Step-2 d-flex align-items-center justify-content-center">DONE</div>;
    }
  };
  renderTextStatusBasedOnStatus = () =>{
    let { currentOrderStatus } = this.props;
    let curStatus = currentOrderStatus && currentOrderStatus.status && currentOrderStatus.status.status;
    return curStatus >= 5 ?'Food has been prepared' : 'Food is being prepared';
  }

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
    if (status >= 3) {
      let t =
        currentOrderStatus && currentOrderStatus.orderStatus && currentOrderStatus.orderStatus[3] && currentOrderStatus.orderStatus[3].time;
      let calcTime = t * 1000;
      return `${moment(calcTime).format("hh")}: ${moment(calcTime).format("mm")} ${moment(
        calcTime
      ).format("a")}`;
    } else {
      return "";
    }
  };

  render() {
    let { currentOrderStatus } = this.props;
    let curStatus = currentOrderStatus && currentOrderStatus.status && currentOrderStatus.status.status;
    return (
      <>
        <Accordion
          expanded={this.props.expanded === "panel2"}
          onChange={this.props.handleChange("panel2")}
          className={curStatus === 2 ? "applyLatestStatus" : "disabledButVisible"}
        >
          <AccordionSummary
            // className={
            //   curStatus === 11 ? "applyLatestStatus" : ""
            // }
            // expandIcon={
            //   curStatus === 11 ? <ExpandMoreIcon /> : <span />
            // }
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
                  {this.renderTextStatusBasedOnStatus()}
                  </div>

                  {curStatus === 2 ? (
                    <div className="small-text">Your food is being prepared & will be pickup by one of our delivery patners</div>
                  ) : (
                    ""
                  )}
                  {curStatus === 2 ? (
                    <div className="d-flex align-items-center" style={{ zIndex: "9999" }}>
                      <span>
                        <a href={`tel:${this.props && this.props.currentOrderStatus && this.props.currentOrderStatus.storePhone}`}>
                          <img src={PhoneCall} alt="call-icon" height={10} width={10} /> <span className="pl-1">Call Restaurant</span>
                        </a>
                      </span>
                    </div>
                  ) : (
                    ""
                  )}
                  {curStatus === 3 ? "" : <div style={{ fontWeight: 500, fontSize: "11px" }}>{this.renderTime()}</div>}
                  {/* <div style={{ fontWeight: 500, fontSize: "12px", fontFamily: "Poppins" }}>
                    <p>We’ll notify you for any changes to your order.</p>
                  </div> */}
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
                    </span>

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
        </Accordion>

        <style jsx>
          {`
            .background-dark {
              background: rgb(74, 55, 108);
              color: #fff;
            }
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

export default MobileFoodBeingPrepared;
