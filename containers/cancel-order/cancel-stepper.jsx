import React from "react";
import _JSXStyle from "styled-jsx/style";
import { connect } from "react-redux";
import Router from "next/router";

// Scss
// import "../../public/scss/signupmodel.scss";

// Content Components
import Context from "../../context/context";
import Wrapper from "../../hoc/wrapper";

// Config
import {
  GREY_VARIANT_1,
  FONT_FAMILY,
  THEME_COLOR,
  WHITE_COLOR,
  GREY_VARIANT_3,
  FONT_FAMILY2,
} from "../../lib/config";

import { ORDER_URL } from "../../fixtures/path/path";

// Material-UI Components
import { withStyles } from "@material-ui/core/styles";
import Stepper from "@material-ui/core/Stepper";
import Step from "@material-ui/core/Step";
import StepLabel from "@material-ui/core/StepLabel";
import StepContent from "@material-ui/core/StepContent";

import ActionResponseCheckout from "../../containers/action-loaders/action-loader-checkout";

// Action Components

import { cancelOrder } from "../../services/order";

import { ReasonSelection } from "./reason-section";
import { RefundSection } from "./refund-section";

const styles = (theme) => ({
  root: {
    width: "100%",
  },
  button: {
    marginTop: theme.spacing.unit,
    marginRight: theme.spacing.unit,
  },
  actionsContainer: {
    marginBottom: theme.spacing(2),
  },
  resetContainer: {
    padding: theme.spacing(3),
  },
  rootselect: {
    display: "flex",
    flexWrap: "wrap",
  },
  formControl: {
    margin: 0,
    minWidth: 67,
  },
  selectEmpty: {
    marginTop: 0,
    border: "1px solid",
    textAlign: "center",
    height: "25px",
    borderRadius: "4px",
  },
});

const stepLabels = [
  {
    name: "Reason For Cancellation",
    showChange: true,
  },

];

// Add New  - 0
// Edit - 1

class CancelOrderStepper extends React.Component {
  state = {
    activeStep: 0,
    dropdown: false,
    address: false,
    useraddcart: false,
    stepper: true,
    type: 0,
    signUpPayload: {},
    selectedAddress: "",
    loadingMsg: false,
    CurrentStepper: 1,
  };

  componentDidMount() {
    this.setState({
      dropdown: true,
      stepper: true,
    });
  }

  // Common Next Step Module
  handleNext = () => {
    this.setState((state) => ({
      activeStep: state.activeStep + 1,
    }));
  };

  // Common Back Step Module
  handleBack = () => {
    this.setState((state) => ({
      activeStep: state.activeStep - 1,
    }));
  };

  startLoading = () => {
    this.setState({ loading: true });
  };

  stopLoading = () => {
    this.setState({ loading: false });
  };

  onReasonSelect = (e) => {
    this.setState({ selectedReason: e.target.value });
  };

  handleComments = (e) => {
    this.setState({ comment: e.target.value });
  };

  handleCancelOrder = () => {
    const { masterOrderId, productOrderId } = this.props;
    const { comment, selectedReason } = this.state;

    this.setState(
      {
        successMsg: null,
        actionErrMsg: null,
        loadingMsg: "Cancelling your order..",
      },
      () => {
        this.ActionLoader.openDialog();
      }
    );

    let payload = {
      reason: selectedReason,
    };

    if (productOrderId) {
      payload = {
        ...payload,
        type: "productOrder",
        orderId: productOrderId,
        comment: comment,
      };
    } else {
      payload = {
        ...payload,
        type: "masterOrder",
        orderId: masterOrderId,
        comment: comment,
      };
    }

    cancelOrder(payload).then(() => {
      this.setState({
        successMsg: "Your order has been cancelled successfully.",
        actionErrMsg: null,
        loadingMsg: null,
      });
      Router.push(ORDER_URL);
    });
  };

  getStepContent = (stepIndex) => {
    const { userProfileData, cancelReasons,locale } = this.props;
    const { selectedReason, comment } = this.state;
    switch (stepIndex) {
      case 0:
        return (
          <Wrapper>
            <ReasonSelection
              cancelReasons={cancelReasons}
              onReasonSelect={this.onReasonSelect}
              handleNext={this.handleNext}
              handleComments={this.handleComments}
              selectedReason={selectedReason}
              comment={comment}
              handleCancelOrder={this.handleCancelOrder}
              locale={locale}
            />
            
          </Wrapper>
        );
      // case 1:
      //   return <RefundSection handleCancelOrder={this.handleCancelOrder} />;
    }
  };

  getIconData = (index) => {
    const { activeStep } = this.state;
    switch (index) {
      default:
        return (
          <div
          // className="inactiveSquare"
          // style={{ background: activeStep + 1 == index ? "#444" : "#999" }}
          >
            { }
          </div>
        );
    }
  };

  render() {
    const { classes } = this.props;

    const { activeStep, type, loading, CurrentStepper, cancelReasons } =
      this.state;

    return (
      <Wrapper>
        <Context.Consumer>
          {(context) => {
            const { locale } = this.props;
            return (
              <Wrapper>
                {/* Body Module */}
                {this.state.stepper ? (
                  <div className={`${classes.root} stepperContainer`}>
                    <Stepper activeStep={activeStep} orientation="vertical">
                      {stepLabels.map((label, labelIndex) => (
                        <Step key={labelIndex} style={{ padding: "25px 20px" }}>
                          <StepLabel
                            StepIconComponent={this.getIconData.bind(
                              this,
                              labelIndex + 1
                            )}
                          >
                            <div className="header_container__">
                              <h5>{label.name}</h5>
                            </div>

                            {/* {labelIndex === 0 ? userProfileDataLabel : ""} */}
                          </StepLabel>

                          <StepContent
                            style={
                              labelIndex == 1
                                ? { paddingLeft: "0", marginLeft: "0" }
                                : {}
                            }
                          >
                            {this.getStepContent(labelIndex)}
                            <h5 className="font-weight-bold"></h5>
                            <div className="header_container__">
                              <h5>{locale.RefundStatus}</h5>
                            </div>
                            <div className="px-3 pt-3">
                            <p style={{paddingTop:"10px",fontSize:"13px"}}>
                              {locale.ForOnlineWallete}
                            </p>

                            <p style={{fontSize:"13px"}}>
                           {locale.ForCash}
                            </p>
                            </div>
                            
                          </StepContent>
                        </Step>
                      ))}
                    </Stepper>
                  </div>
                ) : (
                  " "
                )}

                <ActionResponseCheckout
                  onRef={(ref) => (this.ActionLoader = ref)}
                  handleResponseActions={this.handleResponseActions}
                  handleErrResponseActions={this.handleErrResponseActions}
                  loadingMsg={this.state.loadingMsg}
                  actionErrMsg={this.state.actionErrMsg}
                  successMsg={this.state.successMsg}
                  top={65}
                  circleColor="#1ed25f"
                  preventDialogClose={true}
                />
              </Wrapper>
            );
          }}
        </Context.Consumer>
        <style jsx>
          {`
            .stepLabelName {
              font-size: 15px;
            }

            .stepperContainer :global(.MuiPaper-root) {
              background: none !important;
              padding-top: 0 !important;
            }

            .stepperContainer :global(.MuiPaper-root > div:nth-child(3)) {
              min-height: 100px;
            }

            .stepperContainer
              :global(.MuiStepConnector-line, .MuiStepContent-root) {
              border: none !important;
              padding-left : 0px !important;
              margin-left : 8px !important;
            }

            .stepperContainer
              :global(.MuiStep-root.MuiStep-vertical.MuiStep-completed) {
              padding: 15px 25px 40px 25px;
            }
            .header_container__{
              margin-top: 20px;
              background: rgb(247, 248, 255);
              padding: 10px;
              border-radius: 6px;
           }
           .header_container__ h5{
              margin:0px;
              font-size:18px;
              text-transform: uppercase;
              font-family: ${FONT_FAMILY2};
           }
            .stepperContainer
              :global(.MuiStepConnector-root.MuiStepConnector-vertical.MuiStepConnector-active) {
              margin-left: 0 !important;
            }

            .stepperContainer :global(.MuiStep-root.MuiStep-vertical) {
              background: #fff;
              box-shadow: 0px 1px 6px rgba(0, 0, 0, 0.1);
              padding: 25px;
            }

            .stepperContainer :global(.MuiStepConnector-lineVertical) {
              min-height: 20px !important;
            }

            .stepperContainer :global(.cmn_checkcolor) {
              color: #9c9c9c;
              text-transform: capitalize;
            }

            .stepperContainer :global(.cmn_addresscolor) {
              color: ${THEME_COLOR};
              font-size: 13px;
            }

            .stepperContainer :global(.delivery_check) {
              position: absolute;
              top: 40px;
            }

            .stepperContainer :global(.address_show) {
              position: absolute;
              top: 38px;
              color: rgb(156, 156, 156);
            }

            .stepperContainer :global(.Logout_btn) {
              font-size: 13px;
              // font-weight: 500;
              cursor: pointer;
              color: ${THEME_COLOR};
            }

            .stepperContainer :global(.cmn_addbtncheck) {
              height: 25px;
              border: none;
              padding: 1px 15px;
              borderradius: 3px;
              font-size: 12px;
              // font-weight: 500;
              background: #fff;
              width: 50%;
              color: ${THEME_COLOR};
              border: 1px solid ${THEME_COLOR};
              border-radius: 2px;
              // font-weight: 500;
            }

            .stepperContainer :global(.cmn_cursor) {
              cursor: pointer;
            }

            .stepperContainer :global(.login_head) {
              position: absolute;
              top: 20px;
            }

            .stepperContainer :global(p) {
              font-family: ${FONT_FAMILY};
            }

            .stepperContainer :global(.container) {
              display: block;
              position: relative;
              padding-left: 35px;
              margin-bottom: 15px;
              cursor: pointer;
              font-size: 22px;
              -webkit-user-select: none;
              -moz-user-select: none;
              -ms-user-select: none;
              user-select: none;
            }

            .stepperContainer :global(.container input) {
              position: absolute;
              opacity: 0;
              cursor: pointer;
            }

            .stepperContainer :global(.checkmark) {
              position: absolute;
              top: 3px;
              left: 5px;
              height: 16px;
              width: 16px;
              background-color: #eee;
              border-radius: 50%;
            }

            .stepperContainer :global(.container:hover input ~ .checkmark) {
              background-color: #ccc;
            }

            .stepperContainer :global(.container input:checked ~ .checkmark) {
              background-color: ${THEME_COLOR};
              transition: 0.3s;
            }

            .stepperContainer :global(.checkmark:after) {
              content: "";
              position: absolute;
              display: none;
            }

            .stepperContainer
              :global(.container input:checked ~ .checkmark:after) {
              display: block;
            }

            .stepperContainer :global(.container .checkmark:after) {
              top: 4px;
              left: 4px;
              width: 8px;
              height: 8px;
              border-radius: 50%;
              background: white;
            }

            .stepperContainer :global(.addressTitle) {
              font-size: 14px;
              // font-weight: 500;
              margin: 0;
              text-transform: capitalize;
              // margin-top: 30px;
            }

            .stepperContainer :global(.caridtitle) {
              font-size: 14px;
              // font-weight: 500;
              margin: 0;
              margin-top: 20px;
            }

            .stepperContainer :global(.markaddress) {
              // position: absolute;
              // left: 11em;
              // top: 1px;
              // bottom: 60px;
              background: #707070;
              opacity: 0.5;
              color: rgb(255, 255, 255);
              padding: 0px 5px;
              font-size: 10px;
              border-radius: 2px;
            }

            .stepperContainer :global(.userAddress) {
              font-size: 12px;
              color: ${GREY_VARIANT_1};
            }

            .stepperContainer :global(.deliverHereBtn) {
              // height: 35px;
              padding: 1px 15px;
              border-radius: 3px;
              font-size: 12px;
              color: ${THEME_COLOR};
              width: 100%;
              border: 1px solid ${THEME_COLOR};
              background: #fff;
              // font-weight: 500;
              min-width: 135px;
              height: 32px;
            }

            .stepperContainer :global(.conformBtn) {
              height: 35px;
              border: none;
              padding: 1px 15px;
              border-radius: 3px;
              font-size: 12px;
              color: #fff;
              background: ${THEME_COLOR};
              width: 30%;
            }

            .stepperContainer :global(.deliverHereeditBtn) {
              height: 30px;
              border: none;
              padding: 1px 15px;
              border-radius: 3px;
              font-size: 12px;
              background: #e8e8ed;
              color: #232323;
              border: none;
              width: 98%;
              opacity: 0.8;
            }

            .stepperContainer :global(.deliverHereBtn:hover) {
              opacity: 1;
              transition: 0.3s;
            }

            .stepperContainer :global(.wallet_balance) {
              font-size: 16px;
              // font-weight: 500;
            }

            .stepperContainer :global(.cart_add) {
              height: 35px;
              border: none;
              padding: 1px 15px;
              font-size: 12px;
              color: #fff;
              background: ${THEME_COLOR};
              width: 115%;
            }

            .stepperContainer :global(.cart_checkoutbtn) {
              height: 30px;
              border: 1px solid rgb(14, 14, 255);
              padding: 1px 15px;
              font-size: 12px;
              color: ${THEME_COLOR};
              background: rgb(255, 255, 255) none repeat scroll 0% 0%;
              width: 115%;
            }

            .stepperContainer :global(.Login_checkout) {
              height: 35px;
              border: none;
              padding: 1px 15px;
              font-size: 15px;
              color: #fff;
              background: ${THEME_COLOR};
              width: 100%;
              // font-weight: 500;
            }

            .stepperContainer :global(.nextLogin_checkout) {
              height: 35px;
              border: none;
              padding: 1px 15px;
              font-size: 15px;
              color: #fff;
              background: ${THEME_COLOR};
              width: 80%;
              // font-weight: 500;
            }

            .stepperContainer :global(.checkout_ad) {
              font-size: 13px;
            }

            .stepperContainer :global(.checkout_ad > i) {
              color: ${THEME_COLOR};
            }

            .stepperContainer :global(.Checkout_header) {
              font-size: 14px;
              color: #979797;
            }

            .stepperContainer :global(.creditcard input) {
              position: initial;
              opacity: initial;
              font-size: initial;
            }

            .stepperContainer :global(.creditcard > div > div) {
              width: 430px;
              font-size: initial;
              border: 1px solid #000 !important;
              padding: 0 10px !important;
              margin-bottom: 10px;
              cursor: auto;
            }

            :global(.inactiveSquare) {
              height: 22px;
              width: 22px;
              background: ${GREY_VARIANT_3};
              color: ${WHITE_COLOR};
              display: flex;
              align-items: center;
              justify-content: center;
              font-size: 12px;
              border-radius: 1px;
            }

            :global(.stepCustomLable) {
              font-family: ${FONT_FAMILY};
            }
          `}
        </style>
      </Wrapper>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    selectedLang: state.selectedLang,
    locale: state.locale,
    userProfileData: state.userProfileData,
  };
};

export default connect(mapStateToProps)(withStyles(styles)(CancelOrderStepper));
