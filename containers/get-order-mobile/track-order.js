import React, { Component } from "react";
import Wrapper from "../../hoc/wrapper";
import Head from "next/head";

// MAterial-UI Components
import { makeStyles, withStyles } from "@material-ui/core/styles";
import clsx from "clsx";
import { Stepper, StepLabel, Step, StepContent } from "@material-ui/core";
import StepConnector from "@material-ui/core/StepConnector";
import moment from "moment";

// Imported Components
import Image from "../../components/image/image";

// Assets && Color
import {
  FONTGREY_COLOR,
  LIGHTGREY_COLOR,
  THEME_COLOR,
  DarkGreen_Color,
  RIGHTARROW,
  NORMAL_BLACK,
  WHITE_COLOR,
  STEPPER_RIGHT,
  FONT_FAMILY_LIGHT,
  FONT_FAMILY_IM,
  BLACK_COLOR,
  GREY_VARIANT_8,
} from "../../lib/config";
import {
  getOrderTrackingData,
  getOrderTrackingDataProductOrder,
} from "../../services/order";
import { SingleThinLineLoader } from "../../components/loader/chimers";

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
    border: `1px solid #cfc7c7cc`,
    backgroundColor: `${WHITE_COLOR}`,
  },
  completedCircle: {
    width: 18,
    height: 18,
    borderRadius: "50%",
    backgroundColor: `${THEME_COLOR}`,
  },
});
class TrackOrder extends Component {
  constructor(props) {
    super(props);
    this.state = {
      activeStep: 3,
      isLoaded: false,
    };
  }

  componentDidMount = () => {
    const { classes, selectedOrderForTrack } = this.props;
    // this.handleStep((selectedOrderForTrack && selectedOrderForTrack.filter((status) => status.time)).length);
  } 

  getSteps = () => {
    const Ordered = (
      <div>
        <h6 className="StepTitle">Ordered</h6>
      </div>
    );
    const Packed = (
      <div>
        <h6 className="StepTitle">Packed</h6>
      </div>
    );
    const Shipped = (
      <div>
        <h6 className="StepTitle">Shipped</h6>
      </div>
    );
    const Delivered = (
      <div>
        <h6 className="StepTitle">Delivered</h6>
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
  getStepContent = (totalstep, step, orderStatus) => {
    const { formatedDate, otherDetails, time } = orderStatus;

    switch (step) {
      case 0:
        return (
          <p className="StepDesc">
            <span>
              {formatedDate
                ? moment.unix(time).format("D MMM YYYY, h:mm a")
                : ""}{" "}
            </span>
            {otherDetails && otherDetails.trackingId ? (
              <p className="m-0">
                Tracking ID : {otherDetails && otherDetails.trackingId}
              </p>
            ) : (
              ""
            )}
          </p>
        );
      case 1:
        return (
          <p className="StepDesc">
            <span>
              {formatedDate
                ? moment.unix(time).format("D MMM YYYY, h:mm a")
                : ""}{" "}
            </span>
            {otherDetails && otherDetails.trackingId ? (
              <p className="m-0">
                Tracking ID : {otherDetails && otherDetails.trackingId}
              </p>
            ) : (
              ""
            )}
          </p>
        );
      case 2:
        return (
          <p className="StepDesc">
            <span>
              {formatedDate
                ? moment.unix(time).format("D MMM YYYY, h:mm a")
                : ""}{" "}
            </span>
            {otherDetails && otherDetails.trackingId ? (
              <p className="m-0">
                Tracking ID : {otherDetails && otherDetails.trackingId}
              </p>
            ) : (
              ""
            )}
          </p>
        );
      case 3:
        return (
          <p className="StepDesc">
            <span>
              {formatedDate
                ? moment.unix(time).format("D MMM YYYY, h:mm a")
                : ""}{" "}
            </span>
            {otherDetails && otherDetails.trackingId ? (
              <p className="m-0">
                Tracking ID : {otherDetails && otherDetails.trackingId}
              </p>
            ) : (
              ""
            )}
          </p>
        );
      default:
    }
  };

  handleStep = (step) => {
    this.setState({
      activeStep: step,
    });
  };

  render() {
    const steps = this.getSteps();
    const { classes, selectedOrderForTrack, locale } = this.props;
    const { activeStep, isLoaded } = this.state;

    return (
      <Wrapper>
        <Head>
          <link
            rel="stylesheet"
            href="https://use.fontawesome.com/releases/v5.8.1/css/all.css"
          />
        </Head>

        <div className="Order_mobiletracking">
          {/* Header Sections */}
          <div className="col-12 py-3 border-bottom sticky-filter-header">
            <div className="row filterContainer align-items-center pr-0 mx-0">
              <div
                className="col-3 pl-0 text-left"
                onClick={this.props.onClose}
              >
                <a>
                  <Image
                    src={RIGHTARROW}
                    onClick={this.handleBack}
                    className="filterIcons"
                    style={{ height: "13px" }}
                    priority
                  />
                </a>
              </div>
              <div className="col-5 text-center pr-0">
                <h6 className="title m-0">{locale?.TrackShipment}</h6>
              </div>
              <div className="col-4 text-right pr-0"></div>
            </div>
          </div>

          {/* Body Module */}
          {this.props.splitProduct && (
            <div className="mx-0 py-2 row align-items-center border-bottom">
              <div className="col-1">
                <i className="fas fa-box-open box_icon"></i>
              </div>
              <div className="col-10">
                <h6 className="m-0 box_title">
                  Box {this.props.SelectedProductIndex + 1}
                </h6>
                <p className="m-0 packge_id">
                  {this.props.SelectedProduct &&
                  this.props.SelectedProduct.packageId
                    ? `PID : ${this.props.SelectedProduct.packageId}`
                    : ""}
                </p>
              </div>
            </div>
          )}

          <div className="m-0 row">
            <div className="p-0 col-12">
              <div className={classes.root}>
                <Stepper
                  orientation="vertical"
                  activeStep={
                    (selectedOrderForTrack && selectedOrderForTrack.filter((status) => status.time)).length - 1 || 0
                    // true
                  }
                  className={classes.StepClass}
                  connector={<QontoConnector />}
                >
                  {selectedOrderForTrack ? (
                    selectedOrderForTrack.map((orderStatus, index) => (
                      <Step key={index} active={orderStatus.formatedDate ? true : false} >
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
                        <StepContent classes={{root: classes.TitleRoot}}>
                          {this.getStepContent(
                            orderStatus.status,
                            activeStep,
                            orderStatus
                          )}
                        </StepContent>
                      </Step>
                    ))
                  ) : (
                    <Wrapper>
                      <SingleThinLineLoader width="100%" />
                      <SingleThinLineLoader width="90%" />
                      <SingleThinLineLoader width="90%" />
                      <SingleThinLineLoader width="80%" />
                      <SingleThinLineLoader width="80%" />
                      <SingleThinLineLoader width="70%" />
                      <SingleThinLineLoader width="70%" />
                      <SingleThinLineLoader width="60%" />
                      <SingleThinLineLoader width="60%" />
                      <SingleThinLineLoader width="50%" />
                      <SingleThinLineLoader width="50%" />
                    </Wrapper>
                  )}
                </Stepper>
              </div>
            </div>
          </div>
        </div>

        <style>
          {`
            .Order_mobiletracking {
              width: 100vw;
              height: 100vh;
            }

            .MuiStepper-root {
              padding: 24px 15px !important;
              padding-top: 10px !important;
            }

            .MuiStepConnector-lineVertical {
              min-height: 0 !important;
            }
      
            .StepDesc {
              margin: 0;
              font-size: 12px;
              font-family:${FONT_FAMILY_LIGHT};
              color:#B6B8CE;
              padding-bottom: 30px;
              padding-left: 4px;
            }

            :gloabl(.MuiStepContent-root) {
              margin-top: 0;
            }

            .MuiStepContent-root {
              margin-top: 0;
            }

            .box_icon {
              font-size: 17px;
              color: red;
            }

            .MuiStep-root.MuiStep-vertical {
              // margin-bottom : 5px;
            }
           .MuiStepContent-last {
              border-left:none !important;
            }
            .MuiStepConnector-vertical {
              display:none;
            }
          `}
        </style>
      </Wrapper>
    );
  }
}

export default (makeStyles(useQontoStepIconStyles), withStyles(styles))(
  TrackOrder
);
