// React Component
import React, { Component } from "react";

// wrapper hoc
import Wrapper from "../../hoc/wrapper";

// jsx style component
import _JSXStyle from "styled-jsx/style";

// reusable components
import StepperSteps from "./Steeper";

// Config components
import { BG_LightGREY_COLOR_3, FONT_FAMILY } from "../../lib/config";
import PersonalInfo from "./personal-info";
import VehicleInfo from "./vehicle-info";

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

  handleStepperContent = () => {
    switch (this.state.activeStep) {
      case 0:
        this.updateScreen(<PersonalInfo handleNext={this.handleNext} />);
        break;
      case 1:
        this.updateScreen(<VehicleInfo handleNext={this.handleNext} />);
        break;
    }
  };

  render() {
    const { currentScreen, activeStep } = this.state;
    const { handleNext, handleStep } = this;

    return (
      <Wrapper>
        <div className="JoinAsSellerPage">
          <div className="container my-5 py-5">
            <div className="row m-0">
              <div className="col-10 mx-auto">
                <h5 className="heading">Join as Driver</h5>
                {/* Stepper Module */}
                <StepperSteps activelink={activeStep} handleStep={handleStep} />
                {!currentScreen ? (
                  <PersonalInfo handleNext={handleNext} />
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
            }

            .heading {
              text-transform: capitalize;
              color: #1d1a1a;
              font-family: ${FONT_FAMILY};
              font-size: 1.464vw;
              letter-spacing: 0px;
            }
          `}
        </style>
      </Wrapper>
    );
  }
}

export default index;
