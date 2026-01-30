import React, { Component } from "react";
import Wrapper from "../../hoc/wrapper";
import { CheckIcon, WHITE_COLOR, RIGHTARROW } from "../../lib/config";
import PropTypes from "prop-types";
import CancleOrder from "./cancle-order";
import { withStyles } from "@material-ui/core/styles";
import Radio from "@material-ui/core/Radio";
import RadioGroup from "@material-ui/core/RadioGroup";
import FormHelperText from "@material-ui/core/FormHelperText";
import FormControlLabel from "@material-ui/core/FormControlLabel";
import FormControl from "@material-ui/core/FormControl";
import FormLabel from "@material-ui/core/FormLabel";

const styles = (theme) => ({
  root: {
    display: "flex",
  },
  formControl: {
    margin: 0,
  },
  group: {
    margin: 0,
  },
  label: {
    width: "100%",
    textAlign: "left",
  },
});

class CancelReasons extends Component {
  state = {
    value: "",
  };

  componentDidMount() {
    if (this.props.selectedReason) {
      this.setState({
        value: this.props.selectedReason,
      });
    }
  }

  // to go back Main Store Cancle Screen
  RetunBackScreen = () => {
    setTimeout(
      this.updateScreen(
        <CancleOrder
          activeLink={this.props.activeLink}
          selectedReason={this.state.value}
          selectedOrder={this.props.selectedOrder}
          canclereason={"true"}
          IsOpen={this.props.IsOpen}
          onClose={this.props.onClose}
          storeproduct={this.props.storeproduct}
        />
      ),
      3000
    );
  };

  // to go back Product Cancle Screen
  RetunProductBackScreen = () => {
    setTimeout(
      this.updateScreen(
        <CancleOrder
          activeLink={this.props.activeLink}
          selectedReason={this.state.value}
          selectedOrder={this.props.selectedOrder}
          singleproduct={this.props.singleproduct}
          cancleproduct={this.props.cancleproduct}
          IsOpen={this.props.IsOpen}
          onClose={this.props.onClose}
          storeproduct={this.props.storeproduct}
        />
      ),
      3000
    );
  };

  handleChange = (event) => {
    this.setState({ value: event.target.value }, () => {
      this.props.cancleproduct
        ? this.RetunProductBackScreen()
        : this.RetunBackScreen();
    });
  };

  updateScreen = (screen) => this.setState({ currentScreen: screen });

  render() {
    const { classes, selectedReason, cancelReasons, locale } = this.props;

    return (
      <Wrapper>
        {!this.state.currentScreen ? (
          <Wrapper>
            {/* Header Sections */}
            <div className="col-12 py-3 border-bottom sticky-filter-header">
              <div className="row filterContainer align-items-center pr-0 mx-0">
                <div className="col-3 pl-0 text-left">
                  <a>
                    <img
                      src={RIGHTARROW}
                      onClick={this.RetunBackScreen}
                      className="filterIcons"
                      style={{ height: "13px" }}
                      alt=""
                    />
                  </a>
                </div>
                <div className="col-6 text-center pr-0">
                  <h6 className="title m-0">{locale?.SelectReason}</h6>
                </div>
                <div className="col-4 text-right pr-0"></div>
              </div>
            </div>

            <div className="col-12 CancelReasonSec">
              {cancelReasons &&
                cancelReasons.reasonData &&
                cancelReasons.reasonData.map((reason, index) => (
                  <Wrapper key={index}>
                    <RadioGroup
                      aria-label="cancelReason"
                      name="cancelReason"
                      className={classes.group}
                      value={this.state.value}
                      onChange={this.handleChange}
                    >
                      <FormControlLabel
                        classes={{ label: classes.label }}
                        value={reason.reason}
                        control={<Radio color="primary" />}
                        label={reason.reason}
                        labelPlacement="start"
                      />
                    </RadioGroup>
                  </Wrapper>
                ))}
            </div>
          </Wrapper>
        ) : (
          this.state.currentScreen
        )}

        <style>
          {`
            .CancelReasonSec {
              background: ${WHITE_COLOR};
              width: 100vw;
            }

            .CancelReasonSec:focuus {
              outline:none;
            }

            .CancelReasonSec > div >label{
                margin: 7px 0;
            }

            .CancelReasonSec > div >label >span{
                padding: 9px 0;
            }
          `}
        </style>
      </Wrapper>
    );
  }
}

export default withStyles(styles)(CancelReasons);
