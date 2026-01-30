import React, { Component } from "react";
import _JSXStyle from "styled-jsx/style";

import Wrapper from "../../../../hoc/wrapper";
import Checkbox from "@material-ui/core/Checkbox";
import { THEME_COLOR } from "../../../../lib/config";
import { withStyles } from "@material-ui/core/styles";
import { FormControlLabel } from "@material-ui/core";

const styles = theme => ({
  checkboxRoot: {
    width: "8px !important",
    height: "8px !important",
    margin: "5px"
  },
  label: {
    fontSize: "9px"
  },
  FormControlRoot: {
    margin: "0 !important"
  }
});

class SellerFilterSec extends Component {
  handleChange = name => event => {
    this.setState({ [name]: event.target.checked });
  };
  render() {
    const { classes } = this.props;
    return (
      <Wrapper>
        <div>
          <p id="filterHeader">
            Refine by <span>Clear All</span>
          </p>
          <ul className="list-unstyled selectionOption">
            <li>
              <div className="selectionSec">
                <p className="m-0">Pay on Delivery</p>
                <FormControlLabel
                  classes={{
                    label: classes.label,
                    root: classes.FormControlRoot
                  }}
                  control={
                    <Checkbox
                      classes={{ root: classes.checkboxRoot }}
                      onChange={this.handleChange("cod")}
                      value="cod"
                    />
                  }
                  label="Eligible for pay on Delivery"
                />
              </div>
            </li>
            <li>
              <div className="selectionSec">
                <p className="m-0">Shipping</p>
                <FormControlLabel
                  classes={{
                    label: classes.label,
                    root: classes.FormControlRoot
                  }}
                  control={
                    <Checkbox
                      classes={{ root: classes.checkboxRoot }}
                      onChange={this.handleChange("freeShipping")}
                      value="freeShipping"
                    />
                  }
                  label="Free Shipping"
                />
                <FormControlLabel
                  classes={{
                    label: classes.label,
                    root: classes.FormControlRoot
                  }}
                  control={
                    <Checkbox
                      classes={{ root: classes.checkboxRoot }}
                      onChange={this.handleChange("expressShipping")}
                      value="expressShipping"
                    />
                  }
                  label="Express Shipping"
                />
              </div>
            </li>
            <li>
              <div className="selectionSec">
                <p className="m-0">Condition</p>
                <FormControlLabel
                  classes={{
                    label: classes.label,
                    root: classes.FormControlRoot
                  }}
                  control={
                    <Checkbox
                      classes={{ root: classes.checkboxRoot }}
                      onChange={this.handleChange("new")}
                      value="new"
                    />
                  }
                  label="New"
                />
              </div>
            </li>
          </ul>
        </div>
        <style jsx>
          {`
            #filterHeader {
              font-size: 10px;
              margin: 0;
            }
            #filterHeader span {
              color: ${THEME_COLOR};
            }
            .selectionSec {
              padding: 0 0 0 10px;
            }
            .selectionSec p {
              font-size: 13px;
              //font-weight: 600;
            }
            .selectionSec label {
              font-size: 10px;
            }
            .selectionOption li {
              padding: 8px 0;
            }
          `}
        </style>
      </Wrapper>
    );
  }
}

export default withStyles(styles)(SellerFilterSec);
