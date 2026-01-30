import React from "react";
import _JSXStyle from "styled-jsx/style";
import Accordion from "@material-ui/core/Accordion";
import AccordionSummary from "@material-ui/core/AccordionSummary";
import { MeamoOrderStatus6 } from "../../../lib/config";
import moment from "moment";

class MobileOrderDelivered extends React.Component {
  state = {
    from: "details",
  };
  shouldEnableAccordion = () => {
    let { currentOrderStatus } = this.props;
    let curStatus = currentOrderStatus && currentOrderStatus.status && currentOrderStatus.status.status;
    if (curStatus === 7 || curStatus === 16 || curStatus === 6 || curStatus === 17) {
      return true;
    } else {
      return false;
    }
  };
  renderTextBoxBasedOnStatus = () => {
    let { currentOrderStatus } = this.props;
    let curStatus = currentOrderStatus && currentOrderStatus.status && currentOrderStatus.status.status;
    if(curStatus ===6 || curStatus ===17){
      return <div className="completed_Step d-flex align-items-center justify-content-center">NOW</div>;
    }
    else if (curStatus === 7) {
      return <div className="completed_Step d-flex align-items-center justify-content-center">DONE</div>;
    } else if (curStatus === 6 || curStatus === 5) {
      return <div className="completed_Step_box-2 d-flex align-items-center justify-content-center">NEXT</div>;
    } else {
      return <div className="inComplete_Step-2 d-flex align-items-center justify-content-center">LATER</div>;
    }
  };

  renderTime = () => {
    let { currentOrderStatus } = this.props;
    if (currentOrderStatus && currentOrderStatus.status && currentOrderStatus.status.status === 7) {
      let t = currentOrderStatus.orderStatus[5].time;
      let calcTime = t * 1000;
      return `${moment(calcTime).format("hh")}: ${moment(calcTime).format("mm")} ${moment(
        calcTime
      ).format("a")}`;
    }
  };

  renderMainstatusBasedOnOrder = () => {
    let { currentOrderStatus } = this.props;

    // if (currentOrderStatus && currentOrderStatus.driverDetails && currentOrderStatus.driverDetails.firstName) {
    //   return "Driver Assigned";
    // } else {
    //   return "Waiting for Driver To Be Assigned";
    // }
    const curStatus = currentOrderStatus && currentOrderStatus.status && currentOrderStatus.status.status;
    let drivername;
    if(currentOrderStatus && currentOrderStatus.driverDetails && currentOrderStatus.driverDetails.firstName!='' ) {
      drivername = `${currentOrderStatus.driverDetails.firstName +" "+ currentOrderStatus.driverDetails.lastName}`
    }

    return (curStatus == 6 || curStatus == 16 || curStatus == 17)?`Order out for delivery`: `Delivered`;
  }
  renderStatusBasedOnOrder = () => {

    let { currentOrderStatus } = this.props;

    // if (currentOrderStatus && currentOrderStatus.driverDetails && currentOrderStatus.driverDetails.firstName) {
    //   return "Driver Assigned";
    // } else {
    //   return "Waiting for Driver To Be Assigned";
    // }
    const curStatus = currentOrderStatus && currentOrderStatus.status && currentOrderStatus.status.status;
    let drivername;
    if(currentOrderStatus && currentOrderStatus.driverDetails && currentOrderStatus.driverDetails.firstName!='' ) {
      drivername = `${currentOrderStatus.driverDetails.firstName +" "+ currentOrderStatus.driverDetails.lastName}`
    }
    switch(curStatus){
      case 6 || 16 : 
          return `${drivername} is on the way to deliver your food.`
      case 17 : 
          return `${drivername} is at the drop address. Please collect your order.`
    }
  };

  render() {
    return (
      <>
        <Accordion
          expanded={this.props.expanded === "panel3"}
          onChange={this.props.handleChange("panel3")}
          className={this.shouldEnableAccordion() ? "applyLatestStatus" : "disabledButVisible"}
        >
          <AccordionSummary disabled={!this.shouldEnableAccordion()} aria-controls="panel1bh-content" id="panel1bh-header">
            <div className="w-100">
              <div className={`d-flex`}>
                <div className="pt-1" style={{ width: "30px" }}>
                  <img className="state-img" src={MeamoOrderStatus6} alt="next_checked" />
                  {this.renderTextBoxBasedOnStatus()}
                </div>
                <div className="pl-2">
                  <div className={`state-heading`} style={this.props.isExpanded && this.props.expanded === "panel3" ? {} : {}}>
                    {this.renderMainstatusBasedOnOrder()}
                  </div>
                  <div style={{ fontWeight: 500, fontSize: "11px" }}>
                      <p className="m-0">
                      {this.renderStatusBasedOnOrder()}
                      </p>
                    </div>
                  <div style={{ fontWeight: 500, fontSize: "12px", fontFamily: "Poppins" }}>
                    <p>{this.renderTime() === undefined ? "" : this.renderTime()}</p>
                  </div>
                </div>
              </div>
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
                            width: 20px;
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
                            color: #000;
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

export default MobileOrderDelivered;
