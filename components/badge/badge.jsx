// Main react Components
import React from "react";
import Badge from "@material-ui/core/Badge";
import Box from "@material-ui/core/Box";
import { withStyles } from "@material-ui/core/styles";
import IconButton from "@material-ui/core/IconButton";

const StyledBadge1 = withStyles((theme) => ({
  badge: {
    top: "2px",
    borderRadius: "50%",
    border: `1px solid black`,
    padding: "0",
    backgroundColor: "white",
    color: "#000",
    [theme.breakpoints.up("sm")]: {
      fontSize: "8px",
      minWidth: "16px !important",
      height: "17px !important",
      right: "-1px",
    },
    [theme.breakpoints.up("md")]: {
      fontSize: "8px",
      minWidth: "17px !important",
      height: "18px !important",
      right: "-1px",
    },
    [theme.breakpoints.up(1200)]: {
      fontSize: "9px",
      minWidth: "18px !important",
      height: "19px !important",
      right: "-1px",
    },
    [theme.breakpoints.up(1400)]: {
      fontSize: "9px",
      minWidth: "19px !important",
      height: "20px !important",
      right: "2px",
    },
    [theme.breakpoints.up(1900)]: {
      fontSize: "11px",
      minWidth: "23px !important",
      height: "22px !important",
      right: "0px",
    },
  },
  root: {
    margin: 0,
    height: "100%",
  },
}))(Badge);

const styles = {
  root: {
    "&:focus, &:active": {
      outline: "none",
    },
    // "&:hover": {
    //   border: "2px solid rgb(84, 24, 0)",
    // },
  },
};

class CustomizedBadges extends React.Component {
  render() {
    const { classes, badgeContent } = this.props;
    return (
      <Box display="flex">
        <Box m={1} className={this.props.classNames}>
          <IconButton
            aria-label="cart"
            className={classes.root + " " + this.props.classNames}
          >
            <StyledBadge1 badgeContent={badgeContent}>
              {this.props.children}
            </StyledBadge1>
          </IconButton>
        </Box>
      </Box>
    );
  }
}

export default withStyles(styles)(CustomizedBadges);
