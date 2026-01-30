// Main components
import React, { Component } from "react";
import Router from "next/router";

// context components
import Wrapper from "../../hoc/wrapper";

// Material-UI Components
import {
  Stepper,
  Step,
  StepLabel,
  Typography,
  StepIcon,
} from "@material-ui/core";
import { withStyles } from "@material-ui/core/styles";
import Authmodals from "../../containers/authmodals/index";
// Config components
import {
  Stepper_active,
  BLACK_COLOR,
  Stepper_Inactive,
  THEME_COLOR,
  FONTGREY_COLOR,
  tabletWidth,
  mobileWidth,
  FONTGREY_COLOR2,
} from "../../lib/config";
import { connect } from "react-redux";
import { isUserLoggedIn } from "../../lib/user-actions/isUserLoggedIn";

// material-ui styles
const styles = () => ({
  root: {
    width: "100%",
    margin: "0 auto",
  },
  label: {
    color: `${FONTGREY_COLOR2}`,
    opacity: "0.8",
    margin: "5px 0 !important",
    textTransform: 'uppercase',
    // color:'#B6B8CE'
  },
  StepClass: {
    "& .MuiStepConnector-root": {
      top: '9px',
      left: 'calc(-50% + 9px)',
      right: 'calc(50% + 9px)'
    }
  }
});

let activeImg = (
  <div>
    <img src={Stepper_active}  style={{width :"0.987vw"}} alt=""></img>
  </div>
);

let inactiveImg = (
  <div>
    <img src={Stepper_Inactive}  style={{width :"0.987vw", opacity:"0.5" }} alt=""></img>
  </div>
);

class StepperSteps extends Component {
 
  constructor(props) {
    super(props);
    this.state = {
      activeStep: "",
      Cart: false,
      currentScreen: "",
      openstepperModal: false,
    };
  }
  componentDidMount() {
    this.setState({
      openstepperModal: true,
    });
  }

  // Function to GetSteps Title
  getSteps = () => {
    return [
      this.props.locale?.Bag, 
      this.props.locale?.ShippingDetails, 
      this.props.locale?.SECURECHECKOUT
    ];
  };

  // Function to go to the prev Steps
  handleStep = () => {
    this.setState({
      activeStep: this.state.activeStep - 1,
    });
  };

  // Go Back / Next Page Module
  handleNext = (label) => {
    switch (label) {
      case this.props.locale?.Bag:
        Router.push(`/cart`);
        break;

      case this.props.locale?.ShippingDetails:
        if (isUserLoggedIn()) {
          Router.push(`/shipping-address`);
        } else {
          this.handleAuthOpen();
        }
        break;

      case this.props.locale?.SECURECHECKOUT:
        if (isUserLoggedIn()) {
          if (this.props.cartData && this.props.cartData.deliveryAddress) {
            Router.push(`/secure-checkout`);
          }
        } else {
          this.handleAuthOpen();
        }
        break;
    }
  };

  StepActiveIcon = () => {
    return activeImg;
  };

  StepInactiveIcon = () => {
    return inactiveImg;
  };

  StepIcon = (e) => {
    if (e.active) {
      return activeImg;
    } else return inactiveImg;
  };
  handleAuthOpen = () => {
    this.AuthRef.openAuthmodal();
  };
  render() {
    const steps = this.getSteps();
    const { classes, activelink } = this.props;
    const { activeStep } = this.state;
    return (
      <Wrapper>
        <>
          {this.state.openstepperModal ? (
            <div className="sticky_header">
              <div className="col-sm-11 col-md-11 col-lg-12 col-xl-10 border-top mainPadding">
              <div className="">             
                <div className="row justify-content-center">
                  <div className="p-0 col-12">
                    {/* Steps Module */}
                    <div className={classes.root}>
                      <Stepper alternativeLabel activeStep={activeStep}>
                        {steps?.map((label, index) => (
                          <Step key={label} className={classes.StepClass}>
                            <StepLabel
                              classes={{
                                label: classes.label,
                              }}
                              StepIconComponent={
                                this.props.activelink >= index
                                  ? this.StepActiveIcon
                                  : this.StepInactiveIcon
                              }
                              className={
                                this.props.activelink >= index ? "active" : "normal_"
                              }
                              onClick={this.handleNext.bind(this, label)}
                            >
                              {label}
                            </StepLabel>
                          </Step>
                        ))}
                      </Stepper>
                    </div>
                    <div>
                      {activeStep === steps.length ? (
                        ""
                      ) : (
                        <div>
                          <Typography></Typography>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            </div>
          ) : (
            ""
          )}
        </>
        <Authmodals onRef={(ref) => (this.AuthRef = ref)} />
        <style>
          {`
          .mainPadding{
            padding-top: 0.756vw;
          }
          @media only screen and (max-width: 1100px) and (orientation: landscape) {
            .mainPadding{
              // padding-top: 10.756vw;
            }
          }

          // @media screen and (max-width: ${mobileWidth}) {
          //   .mainPadding{
          //     padding-top: 8.756vw;
          //   }
          // }
          .sticky_header{
            position: sticky;
            top: 0px;
            z-index: 1;
            display: flex;
            justify-content: center;
            background: white;

          }
          .ServiceCard{
            display: flex;
            flex-direction: column;
            justify-content: center;
          }
          .ServiceCard img{
            width: 30px;
            margin: 15px auto;
          }
          .ServiceCard h6{
            font-size: 12px;
          }
          :global(.normal_ > span:nth-child(2) span){
            font-size :0.856vw !important;
          }
          .ServiceCard p{
            font-size: 12px;
            margin: 0 0 5px 0;
          }
          .ServiceCard span{
            font-size: 12px;
          }
       
          .ServiceCard a{
            min-width: 100%;
            margin: 0 0 5px 0;
            font-size: 11px;
            color: ${BLACK_COLOR};
            text-decoration: underline;
          }
          .active > span:nth-child(2) span{
            color: ${BLACK_COLOR} !important;
            font-weight: 500;
            cursor: pointer !important;
          }
          `}
        </style>
      </Wrapper>
    );
  }
}
const mapStateToProps = (state) => {
  return {
    cartData: state.cartData,
    locale: state.locale
  };
};
export default connect(mapStateToProps)(withStyles(styles)(StepperSteps));
