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
  Stepper_step1,
  Steppet_step2,
  FONT_FAMILY_LIGHT,
  FONT_FAMILY,
  FONT_FAMILY3_REGULAR,
  FONT_FAMILY3_BOLD,
} from "../../lib/config";
import moment from "moment";
import { connect } from "react-redux";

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
    padding:"13px !important",
   
  },
  label: {
    color: "#6A6C7B !important",
    opacity: "0.8",
    margin: "5px 0 !important",
   
  },
  iconContainer: {
    cursor: "pointer", 
  },
});

const QontoConnector = withStyles({
  alternativeLabel: {
    top: 14,
    left: "calc(-46% + 8px)",
    right: "calc(54% + 8px)",
    
  },
  active: {
    "& .line": {
      borderColor: "#2F2F2F !important",
    },
  },
  completed: {
    "& $line": {
      borderColor: "#2F2F2F !important",
    },
  },
  line: {
    borderColor: "#eaeaf0",
    borderTopWidth: 3,
    borderRadius: 0,
  },
})(StepConnector);

function QontoStepIcon(props) {
  const { active, completed } = props;
  return (
    <div style={{position:"relative",zIndex:"1"}}>
      {completed || active ? (
        <img src={Stepper_step1} width="30px" alt=""></img>
      ) : (
        <img src={Steppet_step2} width="30px" alt=""></img>
      )}
    </div>
  );
}

class NewStepperDon extends Component {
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

  genarateStep =(step) => {
    const { classes, activelink, locale } = this.props;
    let label = ''
    let isVisible  = true
    switch (step.key) {

      case 'startDateTimeStemp':
        label = locale?.participation;
        isVisible = step.isActive;
        break;

      case 'firstEndDateTimeStemp':
        label = locale?.Extended;
        isVisible = step.isActive;
        break;

      case 'secondParticipationDateTimeStemp':
        isVisible = step.isActive;
        label = locale?.Extended;
        break;
        
      case 'thirdParticipationDateTimeStemp':
        isVisible = step.isActive;
        label = locale?.Extended;
        break;
        
      case 'drawDateTimeStemp':
        label = locale?.DrawedOn;
        isVisible = step.isActive;
        break;

      default:
        break;
    }
    return isVisible ?  
      <Step completed={isVisible} key={step.key}>
        <StepLabel
            classes={{
                label: classes.label,
                iconContainer: classes.iconContainer,
            }}
            StepIconComponent={QontoStepIcon}
            className={isVisible ? "active" : ""}
        >
          <p className="m-0 lable">{moment.unix(step.date).format('DD MMM yyyy')}</p>
        <p className="m-0 lablesub">{label}</p>
        </StepLabel>
      </Step> 
    : <></>
  }

  // Function to GetSteps Title
  getSteps = () => {
    return this.props.stapperData;
  };

  render() {
      const { classes, activelink, handleStep,stapperData } = this.props;
      const steps = this.getSteps();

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
                  this.genarateStep(label)
                    
                    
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
          .lable {
            font-size:12px;
            text-transform: uppercase;
            color:#2F2F2F;
            font-family: ${FONT_FAMILY3_BOLD};
        }
          .lablesub {
            font-size:11px;
            text-transform: uppercase;
            color:#6A6C7B;
            font-family: ${FONT_FAMILY3_REGULAR};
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
            color: #2F2F2F !important;

          }
          :global(.MuiStepper-root) {
            padding:7px !important;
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
  };
};

export default connect(mapStateToProps)(withStyles(styles)(NewStepperDon));
