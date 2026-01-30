import React, { Component } from "react";
import Wrapper from "../../../hoc/wrapper";
import { CheckIcon, WHITE_COLOR, RIGHTARROW } from "../../../lib/config";
import { withStyles } from "@material-ui/core/styles";
import Radio from "@material-ui/core/Radio";
import RadioGroup from "@material-ui/core/RadioGroup";
import FormHelperText from "@material-ui/core/FormHelperText";
import FormControlLabel from "@material-ui/core/FormControlLabel";
import FormControl from "@material-ui/core/FormControl";
import FormLabel from "@material-ui/core/FormLabel";
import CircularProgressButton from "../../../components/loader/progress-loader";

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

class ReturnReason extends Component {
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
  handleChange = (dropDownData, event) => {
    this.setState({ value: event.target.value }, () => {
      this.props.SavingReturnReason(dropDownData, this.state.value)
    });
  };
  handleSelect = () => {
    this.props.onClose()
  }

  updateScreen = (screen) => this.setState({ currentScreen: screen });

  render() {
    const { classes, selectedReason, cancelReasons, dropDownData } = this.props;
    return (
      <Wrapper>

        <Wrapper>
          {/* Header Sections */}
          <div className="col-12 py-3 border-bottom sticky-filter-header">
            <div className="row filterContainer align-items-center pr-0 mx-0">
              <div className="col-3 pl-0 text-left">
                <a>
                  <img
                    src={RIGHTARROW}
                    onClick={this.props.onClose}
                    className="filterIcons"
                    style={{ height: "13px" }}
                    alt=""
                  />
                </a>
              </div>
              <div className="col-6 text-center pr-0">
                <h6 className="title m-0">Select Reason</h6>
              </div>
              <div className="col-4 text-right pr-0"></div>
            </div>
          </div>

          <div className="col-12 CancelReasonSec">
                <Wrapper>
                  <RadioGroup
                    aria-label="cancelReason"
                    name="cancelReason"
                    className={classes.group}
                    value={this.props.savingReason}
                    onChange={(event) => this.handleChange(dropDownData, event)}
                    >
                      {dropDownData &&
                        dropDownData.dropDownValue &&
                        dropDownData.dropDownValue.map((reason, index) => (
                          <FormControlLabel
                            classes={{ label: classes.label }}
                            value={reason.title}
                            control={<Radio color="primary" />}
                            label={reason.title}
                            labelPlacement="start"
                          />
                      ))}
                  </RadioGroup>
                </Wrapper>
          </div>

          <div className="col-12 py-2 save_newaddress">
            <CircularProgressButton
              buttonText={"CONFIRM"}
              onClick={this.handleSelect}
              loading={this.state.addressLoading}

              type={"submit"}
            />
          </div>
        </Wrapper>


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
            :global(.save_newaddress) {
              position: fixed;
              bottom: 0;
              left: 0;
              padding: 5px 15px;
              background: #fff;
            }

            :global(.save_newaddress > div > div button) {
              width: 100%;
              height: 45px;
              box-shadow: none;
              //font-weight: 700;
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

export default withStyles(styles)(ReturnReason);
