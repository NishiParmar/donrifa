// Main React Components
import React, { Component } from "react";

// Material-UI Components
import { makeStyles, withStyles } from "@material-ui/core/styles";
import clsx from "clsx";
import { Stepper, StepLabel, Step, StepContent } from "@material-ui/core";
import StepConnector from "@material-ui/core/StepConnector";
import Wrapper from "../../../../hoc/wrapper";
import moment from "moment";

// Assets && Colors
import {
  FONTGREY_COLOR,
  LIGHTGREY_COLOR,
  GREY_VARIANT_8,
  THEME_COLOR,
  DarkGreen_Color,
  RIGHTARROW,
  FONT_FAMILY,
  GREEN_COLOR,
  ORDER_TICK,
  FONT_FAMILY_NEWS,
  Stepper_step1,
  STEPPER_RIGHT,
  WHITE_COLOR,
  FONT_FAMILY_LIGHT,
  BLACK_COLOR,
} from "../../../../lib/config";
import { SingleThinLineLoader } from "../../../../components/loader/chimers";
import CustomList from "../../../../components/nested-list/custom-list";

const QontoConnector = withStyles({
  active: {
    "& $line": {
      display: "block",
      borderWidth: 20,
      borderColor: `${DarkGreen_Color}`,
    },
  },
  completed: {
    "& $line": {
      display: "block",
      borderWidth: 20,
      borderColor: `${DarkGreen_Color}`,
    },
  },
  line: {
    display: "none",
    borderColor: `${GREY_VARIANT_8}`,
    borderWidth: 20,
    borderRadius: 1,
  },
})(StepConnector);

const styles = (theme) => ({
  root: {
    width: "100%",
    margin: "0 auto",
  },
  label: {
    color: `#B6B8CE`,
    opacity: "0.8",
    fontFamily: FONT_FAMILY_LIGHT,
  },
  active: {
    color: `${BLACK_COLOR} !important`,
    fontFamily :`${FONT_FAMILY_LIGHT}`,
  },
  completed: {
    color: `${BLACK_COLOR} !important`,
    fontFamily :`${FONT_FAMILY_LIGHT}`,
  },
  TitleRoot: {
    marginLeft: '16px',
    marginTop: '-2px !important',
    marginBottom: '-2px',
    borderColor: '#F6CB02',
    borderLeft: "4px solid #bdbdbd",
  },
});

const useQontoStepIconStyles = makeStyles({
  root: {
    color: "#eaeaf0",
    display: "flex",
    height: 22,
    alignItems: "center",
    margin: "0 9px",
  },
  active: {
    color: `${THEME_COLOR} !important`,
    fontWeight: 500,
  },
  activeCircle: {
    width: 18,
    height: 18,
    borderRadius: "50%",
    backgroundColor: `${THEME_COLOR}`,
  },
  inactiveCircle: {
    width: 18,
    height: 18,
    borderRadius: "50%",
    border: `1px solid ${GREY_VARIANT_8}`,
    backgroundColor: `${WHITE_COLOR}`,
  },
  completedCircle: {
    width: 18,
    height: 18,
    borderRadius: "50%",
    backgroundColor: `${THEME_COLOR}`,
  },
});

class OrderTracking extends Component {
  constructor(props) {
    super(props);
    this.state = {
      activeStep: 0,
      orderTrackingData: [],
      isLoaded: false,
      open: [],
    };
  }

  getSteps = () => {
    const {locale} = this.props;
    const Ordered = (
      <div>
        <h6 className="StepTitle">{locale?.Ordered}</h6>
      </div>
    );
    const Packed = (
      <div>
        <h6 className="StepTitle">{locale?.Packed}</h6>
      </div>
    );
    const Shipped = (
      <div>
        <h6 className="StepTitle">{locale?.Shipped}</h6>
      </div>
    );
    const Delivered = (
      <div>
        <h6 className="StepTitle">{locale?.Delivered}</h6>
      </div>
    );

    return [Ordered, Packed, Shipped, Delivered];
  };

  StepIcon = (props) => {
    const classes = useQontoStepIconStyles();
    const { active, completed } = props;
    return (
      <div
        className={clsx(classes.root, {
          [classes.active]: active,
        })}
      >
        {completed ? (
          <img src={STEPPER_RIGHT} width="18px" alt=""></img>
        ) : active ? (
          <img src={STEPPER_RIGHT} width="18px" alt=""></img>
        ) : (
          <div className={classes.inactiveCircle} />
        )}
      </div>
    );
  };

  // FUnction for Toggle
  handleLinkToggle = (data) => {
    let tempState = [...this.state.open];
    let existsIndex = tempState.findIndex((item) => item == data.storeName);

    existsIndex < 0
      ? tempState.push(data.storeName)
      : tempState.splice(existsIndex, 1);

    this.setState({
      open: tempState,
    });
  };

  // Tracking UI for Dc Tracking
  getDcStepContent = (totalstep, step, orderStatus) => {
    const { formatedDate, time } = orderStatus;

    switch (step) {
      case 0:
        return (
          <p className="StepDesc">
            <span>
              {formatedDate ? moment.unix(time).format("Do MMM Y hh:mm a") : ""}
            </span>
            {orderStatus &&
            orderStatus.otherDetails &&
            orderStatus.otherDetails.name ? (
              <div className="pack_details">
                <p className="m-0">
                  (Shipping Partner :{" "}
                  {orderStatus &&
                  orderStatus.otherDetails &&
                  orderStatus.otherDetails.name
                    ? orderStatus.otherDetails.name
                    : ""}
                  )
                </p>
                <p className="m-0">
                  (Tracking Id 111:{" "}
                  {orderStatus &&
                  orderStatus.otherDetails &&
                  orderStatus.otherDetails.trackingId
                    ? orderStatus.otherDetails.trackingId
                    : ""}
                  )
                </p>
              </div>
            ) : (
              ""
            )}
          </p>
        );
      default:
        <p className="StepDesc">Empty</p>;
    }
  };

  // Order Tracking Normal Flow
  getStepContent = (totalstep, step, orderStatus) => {
    const { formatedDate, time } = orderStatus;
    const { classes } = this.props;
    const { activeStep } = this.state;

    switch (step) {
      case 0:
        return (
          <p className="StepDesc pl-1">
            <span>
              {formatedDate ? moment.unix(time).format("Do MMM Y hh:mm a") : ""}
            </span>

            {orderStatus &&
            orderStatus.otherDetails &&
            orderStatus.otherDetails.name ? (
              <div className="pack_details">
                <p className="m-0">
                  (Shipping Partner :{" "}
                  {orderStatus &&
                  orderStatus.otherDetails &&
                  orderStatus.otherDetails.name
                    ? orderStatus.otherDetails.name
                    : ""}
                  )
                </p>
                <p className="m-0">
                  (Tracking Id :{" "}
                  {orderStatus &&
                  orderStatus.otherDetails &&
                  orderStatus.otherDetails.trackingId
                    ? orderStatus.otherDetails.trackingId
                    : ""}
                  )
                </p>

                {orderStatus &&
                orderStatus.otherDetails &&
                orderStatus.otherDetails.trackingUrl ? (
                  <p className="m-0">
                    (Tracking URL :{" "}
                    {orderStatus &&
                    orderStatus.otherDetails &&
                    orderStatus.otherDetails.trackingUrl
                      ? orderStatus.otherDetails.trackingUrl
                      : ""}
                    )
                  </p>
                ) : (
                  ""
                )}

                {/* {orderStatus.statusText == "In-Delivery"
                  ? orderStatus &&
                    orderStatus.dcOrderStatus &&
                    orderStatus.dcOrderStatus.length > 0
                    ? orderStatus.dcOrderStatus.map((data, index) => (
                        <div className="mt-3">
                          <CustomList
                            name={data.storeName}
                            open={
                              this.state.open &&
                              this.state.open.includes(data.storeName)
                            }
                            onClick={this.handleLinkToggle.bind(this, data)}
                          >
                            <div className="col-12">
                              {data &&
                              data.orderStatus &&
                              data.orderStatus.length > 0 ? (
                                <div className={classes.root}>
                                  <Stepper
                                    orientation="vertical"
                                    connector={<QontoConnector />}
                                  >
                                    {data.orderStatus &&
                                      data.orderStatus.map(
                                        (orderStatus, index) => (
                                          <Step key={index} active={true}>
                                            <StepLabel
                                              classes={{
                                                label: classes.label,
                                                active: classes.active,
                                                completed: classes.completed,
                                              }}
                                              StepIconComponent={this.StepIcon}
                                            >
                                              {orderStatus.statusText}
                                            </StepLabel>
                                            <StepContent>
                                              {this.getDcStepContent(
                                                orderStatus.status,
                                                activeStep,
                                                orderStatus
                                              )}
                                            </StepContent>
                                          </Step>
                                        )
                                      )}
                                  </Stepper>
                                </div>
                              ) : (
                                ""
                              )}
                            </div>
                          </CustomList>
                        </div>
                      ))
                    : ""
                  : ""} */}
              </div>
            ) : (
              ""
            )}
          </p>
        );
      case 1:
        return (
          <p className="StepDesc pl-1">
            <span>
              {formatedDate ? moment.unix(time).format("Do MMM Y hh:mm a") : ""}
            </span>
            {orderStatus &&
            orderStatus.otherDetails &&
            orderStatus.otherDetails.name ? (
              <div className="pack_details">
                <p>
                  (Shipping Partner :{" "}
                  {orderStatus &&
                  orderStatus.otherDetails &&
                  orderStatus.otherDetails.name
                    ? orderStatus.otherDetails.name
                    : ""}
                  )
                </p>
                <p>
                  (Tracking Id :{" "}
                  {orderStatus &&
                  orderStatus.otherDetails &&
                  orderStatus.otherDetails.trackingId
                    ? orderStatus.otherDetails.trackingId
                    : ""}
                  )
                </p>

                {orderStatus &&
                orderStatus.otherDetails &&
                orderStatus.otherDetails.trackingUrl ? (
                  <p>
                    (Tracking URL :{" "}
                    {orderStatus &&
                    orderStatus.otherDetails &&
                    orderStatus.otherDetails.trackingUrl
                      ? orderStatus.otherDetails.trackingUrl
                      : ""}
                    )
                  </p>
                ) : (
                  ""
                )}
              </div>
            ) : (
              ""
            )}
          </p>
        );
      case 2:
        return (
          <p className="StepDesc pl-1">
            <span>
              {" "}
              {formatedDate ? moment.unix(time).format("Do MMM Y hh:mm a") : ""}
            </span>
            {orderStatus &&
            orderStatus.otherDetails &&
            orderStatus.otherDetails.name ? (
              <div className="pack_details">
                <p>
                  (Shipping Partner :{" "}
                  {orderStatus &&
                  orderStatus.otherDetails &&
                  orderStatus.otherDetails.name
                    ? orderStatus.otherDetails.name
                    : ""}
                  )
                </p>
                <p>
                  (Tracking Id :{" "}
                  {orderStatus &&
                  orderStatus.otherDetails &&
                  orderStatus.otherDetails.trackingId
                    ? orderStatus.otherDetails.trackingId
                    : ""}
                  )
                </p>

                {orderStatus &&
                orderStatus.otherDetails &&
                orderStatus.otherDetails.trackingUrl ? (
                  <p>
                    (Tracking URL :{" "}
                    {orderStatus &&
                    orderStatus.otherDetails &&
                    orderStatus.otherDetails.trackingUrl
                      ? orderStatus.otherDetails.trackingUrl
                      : ""}
                    )
                  </p>
                ) : (
                  ""
                )}
              </div>
            ) : (
              ""
            )}
          </p>
        );
      case 3:
        return (
          <p className="StepDesc pl-1">
            <span>
              {formatedDate ? moment.unix(time).format("Do MMM Y hh:mm a") : ""}
            </span>
            {orderStatus &&
            orderStatus.otherDetails &&
            orderStatus.otherDetails.name ? (
              <div className="pack_details">
                <p>
                  (Shipping Partner :{" "}
                  {orderStatus &&
                  orderStatus.otherDetails &&
                  orderStatus.otherDetails.name
                    ? orderStatus.otherDetails.name
                    : ""}
                  )
                </p>
                <p>
                  (Tracking Id :{" "}
                  {orderStatus &&
                  orderStatus.otherDetails &&
                  orderStatus.otherDetails.trackingId
                    ? orderStatus.otherDetails.trackingId
                    : ""}
                  )
                </p>

                {orderStatus &&
                orderStatus.otherDetails &&
                orderStatus.otherDetails.trackingUrl ? (
                  <p>
                    (Tracking URL :{" "}
                    {orderStatus &&
                    orderStatus.otherDetails &&
                    orderStatus.otherDetails.trackingUrl
                      ? orderStatus.otherDetails.trackingUrl
                      : ""}
                    )
                  </p>
                ) : (
                  ""
                )}
              </div>
            ) : (
              ""
            )}
          </p>
        );
      default:
        <p className="StepDesc">{" "}</p>;
    }
  };

  handleStep = (step) => () => {
    this.setState({
      activeStep: step,
    });
  };

  render() {
    const steps = this.getSteps();
    const { classes, orderTrackingData, isLoaded } = this.props;
    const { activeStep, OrderData } = this.state;

    let obje =
      orderTrackingData &&
      orderTrackingData.filter((order) => order.formatedDate);
    return (
      <Wrapper>
        {/* Stepper Module */}
        <div className="row">
          <div className="col-12">
            {isLoaded ? (
              <div className={classes.root}>
                <Stepper
                  orientation="vertical"
                  activeStep={obje && obje.length - 1}
                  className={classes.StepClass}
                  connector={<QontoConnector />}
                >
                  {orderTrackingData &&
                    orderTrackingData.map((orderStatus, index) => (    
                      <Step
                        key={index}
                        active={orderStatus.formatedDate ? true : false}
                      >
                        <StepLabel
                          classes={{
                            label: classes.label,
                            active: classes.active,
                            completed: classes.completed,
                          }}
                          // onClick={this.handleStep(index)}
                          StepIconComponent={this.StepIcon}
                        >
                          {orderStatus.statusText}
                        </StepLabel>
                        <StepContent
                          classes={{root: classes.TitleRoot}}
                        >
                          {this.getStepContent(
                            orderStatus.status,
                            activeStep,
                            orderStatus
                          )}
                        </StepContent>
                      </Step>
                    ))}
                </Stepper>
              </div>
            ) : (
              <Wrapper>
                <SingleThinLineLoader width="70%" />
                <SingleThinLineLoader width="50%" />
                <SingleThinLineLoader width="60%" />
              </Wrapper>
            )}
          </div>
        </div>

        <style>
          {`
        .TrackOrderLayout{
            width: 500px;
            height: 100vh;
        }

        .TrackOrderLayout:focus{
          outline: none !important;
        }

        .TrackOrderLayout >:nth-child(1){
            border-bottom: 1px solid ${GREY_VARIANT_8};
        }
        
        .store_cancel {
          font-size: 14px;
        }

        .product_part {
          border-bottom: 1px solid ${GREY_VARIANT_8};
        }

       .p_title {
            font-size: 14px;
            margin-bottom: 3px;
            font-family:${FONT_FAMILY_NEWS};
        }

        .MuiStepConnector-vertical {
          display: none !important;
        }

        .MuiCollapse-entered {
          padding-bottom: 15px;
        }
        
        .HeaderSec {
            font-size: 15px;
            font-weight: 00;
        }

        .HeaderDec {
            font-size: 12px;
            color: rgb(112, 112, 112);
        }

        .attributes p{
            font-size: 12px;
            color: rgb(112, 112, 112);
            margin: 0;
        }

        :global(.MuiStepper-root) {
            padding: 20px 0 0 0 !important;
        }

        .MuiStepper-root {
            padding: 20px 0 0 0 !important;
        }
        :global(.MuiTypography-root) {
          margin: 0;
          font-size: 13px;
      }
        .p_sold {
            font-size: 12px;
            color: rgb(112, 112, 112);
            margin: 0;
        }

        #oldPrice {        
            font-weight: 400;
            font-size: 14px;
            color: rgb(153, 153, 153);
            text-decoration: line-through;   
        }        

        .BillingTable{
            width: 100%;
            margin-bottom: 8px;
        }

        .BillingTable > tr > th{
            border-bottom: 1px solid ${GREY_VARIANT_8};
            padding: 7px 20px;
            font-size: 12px;
            //font-weight: 700;
            text-transform: uppercase;
        }

        .StepTitle {
            margin: 0;
            font-size: 14px;
        }

        .StepDesc {
            font-size: 11px;
            color:  #B6B8CE;
            font-family:${FONT_FAMILY_LIGHT};
            margin: 0;
        }
        

        .BillingTable #SubTable{
             width: 100%;
        }

        .BillingTable #SubTable > tr > td{
            font-size: 12px;
            padding: 5px 20px;
            font-weight: 400;
        }

        .Invoice {
          border: 1px solid ${THEME_COLOR}; 
          color: ${THEME_COLOR};
          padding: 2px 10px;
          cursor:pointer;
          font-size: 13px;
          text-transform: uppercase;
        }
      
        .BillingTable #SubTable > tr > th{
            border-top: 1px solid ${GREY_VARIANT_8};
            padding: 5px 20px;
            font-size: 14px;
            //font-weight: 600;
        }

        .BillingTable .discount-table > tr > th{
          color: ${GREEN_COLOR};
          font-weight: 400 !important;
          font-size: 12px !important;
        }
        `}
        </style>
      </Wrapper>
    );
  }
}

export default (makeStyles(useQontoStepIconStyles), withStyles(styles))(
  OrderTracking
);
