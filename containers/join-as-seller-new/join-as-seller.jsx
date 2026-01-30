// React Component
import React, { Component } from "react";

// wrapper hoc
import Wrapper from "../../hoc/wrapper";

// jsx style component
import _JSXStyle from "styled-jsx/style";

// reusable components
import StepperSteps from "./Steeper";
import PersonalInfo from "./general-info";

// Config components
import { BG_LightGREY_COLOR_3, FONT_FAMILY, Join_as_store_Banner } from "../../lib/config";
import GeneralInfo from "./general-info";
import VatInfo from "./vat-info";
import ContactDetails from "./bank-info";
import Shippingdelivery from "./shipping-delivery-info";
import Termcondition from "./term-condition";
import CommercialLicense from "./commercial-licence"
import BankInfo from "./bank-info";

class index extends Component {
  state = {
    activeStep: 0,
    Cart: false,
    currentScreen: "",
    termCondition: true
  };

  componentDidMount = () => {
    this.handleStepperContent();
  };

  // Function for changing screen
  updateScreen = (screen) => this.setState({ currentScreen: screen });

  // Function to increment step value
  handleNext = () => {
    this.setState(
      {
        activeStep: this.state.activeStep + 1,
      },
      () => {
        this.handleStepperContent();
      }
    );
  };

  //term and condition handler
  handleTermCondition = () => {
    window.scrollTo(0, 0);
    this.setState({
      termCondition:!this.state.termCondition,
      isClosebtn: false
    })
  }

  handleTermConditionFromSeller = () => {
    this.setState({
      termCondition:!this.state.termCondition,
      isClosebtn: true
    })
  }

  // Function to redirect to any Steps clicked
  handleStep = (index) => {
    this.setState(
      {
        activeStep: index,
      },
      () => {
        this.handleStepperContent();
      }
    );
  };

  // Function to update formValidation Status
  // handleUpdateFormValid = (formName, status) => {
  //   this.setState({
  //     [formName]: status,
  //   });
  // };

  // Function to navigate to stepper content
  handleStepperContent = () => {
    switch (this.state.activeStep) {
      case 0:
        this.updateScreen(
          <GeneralInfo
            handleNext={this.handleNext}
            handleUpdateFormValid={this.handleUpdateFormValid}
            handleTermCondition={this.handleTermConditionFromSeller}
          />
        );
        break;
      case 1:
        this.updateScreen(<VatInfo handleNext={this.handleNext} handleTermCondition={this.handleTermConditionFromSeller} />);
        break;
      case 2:
        this.updateScreen(<CommercialLicense handleNext={this.handleNext} handleTermCondition={this.handleTermConditionFromSeller} />);
        break;
      case 3:
        this.updateScreen(<BankInfo handleNext={this.handleNext} handleTermCondition={this.handleTermConditionFromSeller} />);
        break;
      case 4:
        this.updateScreen(<Shippingdelivery handleNext={this.handleNext} handleTermCondition={this.handleTermConditionFromSeller} />);
        break;
    }
  };

  render() {
    const { currentScreen, activeStep, isClosebtn } = this.state;
    const { handleNext, handleStep, handleUpdateFormValid } = this;

    return (
      <Wrapper>
        <div className="JoinAsSellerPage">
          {this.state.termCondition ? (
            <Wrapper>
              <Termcondition handleTermCondition={this.handleTermCondition} isClosebtn={isClosebtn} />
            </Wrapper>
          ) : (
            <Wrapper>
              <div className="banner_section">
                <img src={Join_as_store_Banner} width="100%" height="100%" alt=""/>
                <h1 className="heading">Join as Seller</h1>
              </div>

              <div className="container my-3">

                <div className="row m-0">
                  <div className="col-10 mx-auto">

                    {/* Stepper Module */}
                    <StepperSteps activelink={activeStep} handleStep={handleStep} />

                    {!currentScreen ? (
                      <PersonalInfo
                        handleNext={handleNext}
                        handleTermCondition={this.handleTermCondition}
                        handleUpdateFormValid={handleUpdateFormValid}
                      />
                    ) : (
                      currentScreen
                    )}
                  </div>
                </div>
              </div>
            </Wrapper>
          )}
        </div>

        <style jsx>
          {`
            .JoinAsSellerPage {
              background: ${BG_LightGREY_COLOR_3};
              padding-top: 139px;
            }

            :global(input:-webkit-autofill,
              input:-webkit-autofill:hover, 
              input:-webkit-autofill:focus, 
              input:-webkit-autofill:active){
                  -webkit-box-shadow: 0 0 0 30px #fff inset !important;
            }

            .heading {
              text-transform: uppercase;
              color: white;
              font-family: ${FONT_FAMILY};
              font-size: 2.464vw;
              letter-spacing: 0px;
              position: absolute;
              top: 0;
              display: flex;
              justify-content: center;
              width: 100%;
              align-items: center;
              height: 155px;
            }
            .banner_section{
              position:relative;
            }
            :global(.css-b1oeib-SingleValue) {
              font-weight: normal !important;
            }
          `}
        </style>
      </Wrapper>
    );
  }
}

export default index;
