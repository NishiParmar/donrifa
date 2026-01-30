// Material-UI Components
import React, { Component } from 'react';
import { withStyles } from "@material-ui/core/styles";
import {
  RadioGroup,
  FormControl,
  FormControlLabel,
  Radio,
  Box,
} from "@material-ui/core";
import { THEME_COLOR, FONT_FAMILY } from "../../lib/config";
import { getCookie } from "../../lib/session";

const styles = (theme) => ({
  radioRoot: {
    width: "2px !important",
    height: "2px !important",
    margin: "10px",
  },
  checked: {
    color: `${THEME_COLOR}!important`,
  },
  label: {
    // fontSize: "10px",
    width: "100%",
    fontFamily: FONT_FAMILY,
  },
  formControl: {
    width: "100%",
  },
  labelRoot: {
    padding: "5px 0",
    margin: 0,
  },
});

class PositionedRadioButtons extends Component {
  state = {
    value: this.props.value || 0,
  };

  constructor(props) {
    super(props);
    this.handleChange = this.handleChange.bind(this);
  }

  handleChange(event) {
    this.setState({ value: event.target.value });
    this.props.onRadioChange
      ? this.props.onRadioChange(event.target.value)
      : "";
  }

  applyRadioSelection = (value) => {
    this.setState({ value: value });
  };

  componentDidMount = () => {
    this.props.onRef ? this.props.onRef(this) : "";
  };

  render() {
    const { classes, buttonGroupData, radioStyle } = this.props;
    const { value } = this.state;

    return (
      <FormControl classes={{ root: classes.formControl }} component="fieldset">
        <RadioGroup name="Cards" onChange={this.handleChange}>
          {buttonGroupData && buttonGroupData.length > 0
            ? buttonGroupData.map((radioBtn, radioBtnIndex) => (
                <FormControlLabel
                  key={"radio-btn-" + radioBtnIndex}
                  classes={{
                    root: classes.labelRoot,
                    label: classes.label,
                  }}
                  value={radioBtn.value || radioBtn._id}
                  labelPlacement="start"
                  control={
                    <Radio
                      classes={{
                        root: classes.radioRoot,
                        checked: classes.checked,
                      }}
                    />
                  }
                  label={radioBtn.label || radioBtn.reason}
                  checked={value == radioBtn.value || value == radioBtn._id}
                />
              ))
            : ""}
        </RadioGroup>
      </FormControl>
    );
  }
}

export default withStyles(styles)(PositionedRadioButtons);
