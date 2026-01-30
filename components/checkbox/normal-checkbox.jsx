import React, { Component } from "react";
import Wrapper from "../../hoc/wrapper";
import { FormControlLabel, Checkbox, withStyles } from "@material-ui/core";
import { THEME_COLOR, GREY_VARIANT_9 } from "../../lib/config";

const styles = () => ({
  labelRoot: {
    margin: "0 !important",
  },
  label: {
    padding: "0",
    position: "relative",
    left: "-0.366vw",
    margin: "0 !important",
    color: `${GREY_VARIANT_9}`,
    letterSpacing: "0.0219vw !important",
    fontSize: "0.878vw",
  },
  root: {
    paddingLeft: "0 !important",
    "&:hover": {
      backgroundColor: "transparent !important",
    },
  },
  checked: {
    color: `${THEME_COLOR} !important`,
  },
});

class NormalCheckbox extends Component {
  render() {
    const { onChange, label, classes } = this.props;
    return (
      <Wrapper>
        <FormControlLabel
          classes={{
            root: classes.labelRoot,
            label: classes.label,
          }}
          control={
            <Checkbox
              classes={{
                root: classes.root,
                checked: classes.checked,
              }}
              size="small"
              {...this.props}
              onChange={onChange}
            />
          }
          label={label}
        />
      </Wrapper>
    );
  }
}

export default withStyles(styles)(NormalCheckbox);
