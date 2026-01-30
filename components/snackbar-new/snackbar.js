// Main React Components
import React, { Component } from "react";

// Material-UI Components
import { withStyles } from "@material-ui/core/styles";
import MySnackbarContentWrapper from "./index";
import Snackbar from "@material-ui/core/Snackbar";

const styles2 = theme => ({
  margin: {
    margin: "10px"
  }
});

class CustomizedSnackbars extends Component {
  render() {
    const { classes, vertical, horizontal, autoHideDuration } = this.props;

    return (
      <div>
        <Snackbar
          anchorOrigin={{
            vertical: vertical || "bottom",
            horizontal: horizontal || "left"
          }}
          open={this.props.open}
          autoHideDuration={autoHideDuration || 1800 }
          onClose={this.props.onClose}
        >
          <MySnackbarContentWrapper
            variant={this.props.type}
            className={classes.margin}
            message={this.props.message}
            onClose={this.props.onClose}
          />
        </Snackbar>
      </div>
    );
  }
}

export default withStyles(styles2)(CustomizedSnackbars);
