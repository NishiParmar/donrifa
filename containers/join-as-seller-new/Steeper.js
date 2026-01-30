// Main components
import React, { Component } from "react";

// context components
import Wrapper from "../../hoc/wrapper";

// Material-UI Components
import { Stepper, Step, StepLabel } from "@material-ui/core";
import { withStyles } from "@material-ui/core/styles";
import StepConnector from "@material-ui/core/StepConnector";

// Config components
import {
  Stepper_active,
  BLACK_COLOR,
  Stepper_Inactive,
  THEME_COLOR,
  FONTGREY_COLOR,
  WHITE_COLOR,
} from "../../lib/config";

// material-ui styles
const styles = () => ({
  root: {
    width: "100%",
    margin: "0 auto",
    background: `${WHITE_COLOR}`,
  },
  StepperRoot: {
    paddingRight: "0 !important",
    paddingLeft: "0 !important",
  },
  label: {
    color: `${FONTGREY_COLOR}`,
    opacity: "0.8",
    margin: "5px 0 !important",
  },
  iconContainer: {
    cursor: "pointer",
  },
});

const QontoConnector = withStyles({
  alternativeLabel: {
    top: 8,
    left: "calc(-50% + 8px)",
    right: "calc(50% + 8px)",
  },
  active: {
    "& $line": {
      borderColor: `${THEME_COLOR} !important`,
    },
  },
  completed: {
    "& $line": {
      borderColor: `${THEME_COLOR} !important`,
    },
  },
  line: {
    borderColor: "#eaeaf0",
    borderTopWidth: 2,
    borderRadius: 1,
  },
})(StepConnector);

function QontoStepIcon(props) {
  const { active, completed } = props;
  return (
    <div>
      {completed || active ? (
        <img src={Stepper_active} width="15px" alt=""></img>
      ) : (
        <img src={Stepper_Inactive} width="15px" alt=""></img>
      )}
    </div>
  );
}

class StepperSteps extends Component {
  constructor(props) {
    super(props);
    this.state = {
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
      "General Info",
      "VAT Info",
      "Commercial License",
      "Bank Info",
      "Shipping / Delivery Info",
    ];
  };

  render() {
    const steps = this.getSteps();
    const { classes, activelink, handleStep } = this.props;

    return (
      <Wrapper>
        {this.state.openstepperModal ? (
          <div className="p-0 col-12">
            {/* Steps Module */}
            <div className={classes.root}>
              <Stepper
                alternativeLabel
                activeStep={activelink}
                classes={{ root: classes.StepperRoot }}
                connector={<QontoConnector />}
              >
                {steps?.map((label, index) => (
                  <Step key={label}>
                    <StepLabel
                      classes={{
                        label: classes.label,
                        iconContainer: classes.iconContainer,
                      }}
                      StepIconComponent={QontoStepIcon}
                      className={activelink >= index ? "active" : ""}
                      onClick={handleStep.bind(this, index)}
                    >
                      {label}
                    </StepLabel>
                  </Step>
                ))}
              </Stepper>
            </div>
          </div>
        ) : (
          ""
        )}

        <style>
          {`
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
            color: ${THEME_COLOR} !important;
            // font-weight: 500;
          }
          `}
        </style>
      </Wrapper>
    );
  }
}

export default withStyles(styles)(StepperSteps);
