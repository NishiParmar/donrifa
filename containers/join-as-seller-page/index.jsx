// React Component
import React, { Component } from "react";

// wrapper hoc
import Wrapper from "../../hoc/wrapper";

// jsx style component
import _JSXStyle from "styled-jsx/style";

// reusable components
import StepperSteps from "./Steeper";
import PersonalInfo from "./personal-info";

// Config components
import { BG_LightGREY_COLOR_3, FONT_FAMILY, Join_as_store_Banner } from "../../lib/config";
import GeneralInfo from "./general-info";
import ContactDetails from "./contact-details";
import CompanyInfo from "./company-info";

class index extends Component {
  state = {
    activeStep: 0,
    Cart: false,
    currentScreen: "",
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
          <PersonalInfo
            handleNext={this.handleNext}
            handleUpdateFormValid={this.handleUpdateFormValid}
          />
        );
        break;
      case 1:
        this.updateScreen(<GeneralInfo handleNext={this.handleNext} />);
        break;
      case 2:
        this.updateScreen(<ContactDetails handleNext={this.handleNext} />);
        break;
      case 3:
        this.updateScreen(<CompanyInfo handleNext={this.handleNext} />);
        break;
    }
  };

  render() {
    const { currentScreen, activeStep } = this.state;
    const { handleNext, handleStep, handleUpdateFormValid } = this;

    return (
      <Wrapper>
        <div className="JoinAsSellerPage">
          <div className="banner_section">
            <img src={Join_as_store_Banner} width="100%" height="100%" alt=""/>
            <h1 className="heading">Join as Brand</h1>
          </div>

          <div className="container my-3">

            <div className="row m-0">
              <div className="col-10 mx-auto">

                {/* Stepper Module */}
                <StepperSteps activelink={activeStep} handleStep={handleStep} />

                {!currentScreen ? (
                  <PersonalInfo
                    handleNext={handleNext}
                    handleUpdateFormValid={handleUpdateFormValid}
                  />
                ) : (
                  currentScreen
                )}
              </div>
            </div>
          </div>
        </div>

        <style jsx>
          {`
            .JoinAsSellerPage {
              background: ${BG_LightGREY_COLOR_3};
              padding-top: 139px;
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
