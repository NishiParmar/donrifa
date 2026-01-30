import React from "react";
import _JSXStyle from "styled-jsx/style";
import Accordion from "@material-ui/core/Accordion";
import AccordionSummary from "@material-ui/core/AccordionSummary";
import { PlaceholderIMG, orderDrawerMessage, orderDrawerCall, MeamoOrderStatus4 } from "../../../lib/config";
import { cancelOrder } from "../../../services/order";
import { sendMessageToDeliveryGuy } from "../../../services/order";
import { updateMqttMsg } from "../../../redux/actions/mqtt/mqtt";
import AccordionDetails from "@material-ui/core/AccordionDetails";
import { getCookie } from "../../../lib/session";
import { connect } from "react-redux";
import moment from "moment";

class MobileOrderReadyToPickup extends React.Component {
  state = {
    profilepic: "",
    fileErr: null,
    text: "",
  };

  renderTextBoxBasedOnStatus = () => {
    let { currentOrderStatus } = this.props;
    let curStatus = currentOrderStatus && currentOrderStatus.status && currentOrderStatus.status.status;
    if (
      curStatus === 5 ||
      curStatus === 14 ||
      curStatus === 13 ||
      curStatus === 15 
    ) {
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

  renderStatusBasedOnOrder = () => {
    let { currentOrderStatus } = this.props;
    const curStatus = currentOrderStatus && currentOrderStatus.status && currentOrderStatus.status.status;
    let drivername;
    if(currentOrderStatus && currentOrderStatus.driverDetails && currentOrderStatus.driverDetails.firstName!='' ) {
      drivername = `${currentOrderStatus.driverDetails.firstName +" "+ currentOrderStatus.driverDetails.lastName}`
    }

    switch(curStatus){
      case (curStatus < 5):
        return 'Your food is being picked up by one of our delivery partners.'
      case 5 :
          if(!drivername)
          return 'Waiting for driver to be assigned.'
          else
          return `${drivername} is on the way to the Restaurant to pickup your order`
      case 13 :
          return `${drivername} is on the way to the Restaurant to pickup your order`
      case 14 : 
          return `${drivername} is at the restaurent to pick up your order.`
    }
  };


  renderMainStatusBasedOnOrder = () => {
    let { currentOrderStatus } = this.props;
    const curStatus = currentOrderStatus && currentOrderStatus.status && currentOrderStatus.status.status;
    let drivername;
    if(currentOrderStatus && currentOrderStatus.driverDetails && currentOrderStatus.driverDetails.firstName!='' ) {
      drivername = `${currentOrderStatus.driverDetails.firstName +" "+ currentOrderStatus.driverDetails.lastName}`
    }
    switch(curStatus){
      case 6 || 16 || 17 || 18 :
          return `Order is pickup.`
      default :
          return 'Order is ready for pickup'
    }
  };
  sendTextMessage = () => {
    let obj = {
      type: 1, // 1 is for driver , 2 is for picker
      contentType: 1, // 1 for normal text and 2 for image
      timestamp: parseInt(new Date().getTime()),
      content: this.state.text,
      fromID: getCookie("uid"),
      storeOrderId: this.props.currentOrderStatus.storeOrderId,
      targetId: this.props.currentOrderStatus.driverDetails.driverId,
      fromCustomer: 1,
      fromName: this.props.userProfileData.firstName,
    };
    sendMessageToDeliveryGuy(obj)
      .then((res) => {
        this.setState({ text: "" });
        this.props._updateMqttMsg(obj);
      })
      .catch((err) => {});
  };

  renderTime = () => {
    let { currentOrderStatus } = this.props;
    let status = currentOrderStatus && currentOrderStatus.status && currentOrderStatus.status.status;
    if (status >= 3) {
      let t =
        currentOrderStatus && currentOrderStatus.orderStatus && currentOrderStatus.orderStatus[4] && currentOrderStatus.orderStatus[4].time;
      let calcTime = t * 1000;
      return `${moment(calcTime).format("hh")}: ${moment(calcTime).format("mm")} ${moment(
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
        <Accordion
          expanded={false}
          // onChange={this.props.handleChange("panel3")}
          className={
            curStatus === 5 ||
            curStatus === 13 ||
            curStatus === 14 
              ? "applyLatestStatus"
              : "disabledButVisible"
          }
        >
          <AccordionSummary
            disabled={curStatus === 8 || curStatus === 7 || curStatus === 1 || curStatus === 2 || curStatus === 4 || curStatus === 3}
            aria-controls="panel2bh-content"
            id="panel2bh-header"
          >
            <div className="w-100">
              <div className={`d-flex`}>
                <div className="pt-1" style={{ width: "30px" }}>
                  <img className="state-img" src={MeamoOrderStatus4} alt="next_checked" />
                  {this.renderTextBoxBasedOnStatus()}
                </div>
                <div className="pl-2">
                  <div className={`state-heading`} style={this.props.isExpanded && this.props.expanded === "panel2" ? {} : {}}>
                    {this.renderMainStatusBasedOnOrder()}
                  </div>
                  {curStatus === 3 ? (
                    ""
                  ) : (
                    <div style={{ fontWeight: 500, fontSize: "11px" }}>
                      <p className="m-0">
                      {this.renderStatusBasedOnOrder()}
                      </p>
                    </div>
                  )}
                  {(curStatus === 7 ||curStatus === 6 || curStatus > 15) ? <div style={{ fontWeight: 500, fontSize: "11px" }}>{this.renderTime()}</div> : ""}
                </div>
              </div>
            </div>
          </AccordionSummary>
          {/* <AccordionDetails>
            {currentOrderStatus && currentOrderStatus.driverDetails && currentOrderStatus.driverDetails.firstName ? (
              <div className="w-100">
                <div className="user-profile d-flex mt-2 w-100">
                  <div className="profile-img" style={{ width: "20%" }}>
                    <img
                      src={currentOrderStatus && currentOrderStatus.driverDetails && currentOrderStatus.driverDetails.profilePic}
                      alt={currentOrderStatus && currentOrderStatus.driverDetails && currentOrderStatus.driverDetails.firstName}
                      onError={this.onError}
                      height={60}
                      width={60}
                    />
                  </div>
                  <div style={{ width: "60%" }}>
                    <div style={{ fontWeight: 700 }}>
                    <p style={{ fontSize: "16px", marginTop:"5px", marginBottom:"0px" }}>{currentOrderStatus && currentOrderStatus.driverDetails && currentOrderStatus.driverDetails.firstName}{" "} </p>
                      {currentOrderStatus && currentOrderStatus.driverDetails && currentOrderStatus.driverDetails.lastName} is your delivery
                      patner
                    </div>
                  </div>
                  <div className="d-flex justify-content-between align-items-center" style={{ width: "20%" }}>
                    <img src={orderDrawerCall} alt="call" height={30} width={30} />
                    <img
                      src={orderDrawerMessage}
                      alt="message"
                      style={{ cursor: "pointer" }}
                      height={30}
                      width={30}
                      onClick={this.props.toggleDriverDrawer}
                    />
                  </div>
                </div>
              </div>
            ) : (
              <></>
            )}
          </AccordionDetails> */}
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
              background: #4a376c;
              font-size: 8px;
            }
            :global(.inComplete_Step-2) {
              padding: 0px;
              border: 1px solid #4a376c;
              color: #4a376c;
              font-size: 8px;
            }
            :global(.completed_Step_box-2) {
              padding: 0px;
              border: 1px solid #4a376c;
              color: #4a376c;
              font-size: 8px;
            }
            .state-img {
              width: 14px;
              margin-bottom: 5px;
              margin-left: 5px;
            }
            .state-tag {
              color: #4a376c;
              border: 1px solid #4a376c;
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
            :global(.disabledButVisible, .applyLatestStatus) {
              margin: 0px!important;
          }
          `}
        </style>
      </>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    userProfileData: state.userProfileData,
    liveStatusOfOrder: state.liveStatusOfOrder,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    _updateMqttMsg: (obj) => dispatch(updateMqttMsg(obj)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(MobileOrderReadyToPickup);
