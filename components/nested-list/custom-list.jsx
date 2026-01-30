// Main React Components
import React from "react";
// Prop-Type Checker
import PropTypes from "prop-types";
// material-ui components
import { withStyles } from "@material-ui/core/styles";
import List from "@material-ui/core/List";
import ListItem from "@material-ui/core/ListItem";
import ListItemText from "@material-ui/core/ListItemText";
import Collapse from "@material-ui/core/Collapse";
import ExpandLess from "@material-ui/icons/ExpandLess";
import ExpandMore from "@material-ui/icons/ExpandMore";
import { GREY_VARIANT_3, GREY_VARIANT_4, GREY_VARIANT_6 } from "../../lib/config";

const styles = theme => ({
  root: {
    width: "100%",
    backgroundColor: theme.palette.background.paper
  },
  nested: {
    paddingLeft: theme.spacing(4)
  },
  primary: {
    // fontSize: "12px",
    color:"#00000",
    // opacity: "0.8",
    float: "left",
    [theme.breakpoints.between("sm", "md")]: {
      fontSize: "12px"
    }
  },
  list: {
    padding: "8px 2px",
    padding: "5px 15px",
    border: `1px solid ${GREY_VARIANT_4}`,
    backgroundColor: `${GREY_VARIANT_6}`,
    borderRadius: "4px",
    marginBottom: "15px"
  },
  secondary: {
    float: "right",
    margin: "0 5px",
    fontFamily: "Avenir !important",
    letterSpacing: "0.5px !important",
    [theme.breakpoints.between("sm", "md")]: {
      fontSize: "11px"
    }
  },
  Chevron: {
    fontSize: "18px",
    [theme.breakpoints.between("sm", "md")]: {
      fontSize: "15px"
    }
  }
});

class CustomList extends React.Component {
  render() {
    const { classes, name, subname, open, onClick } = this.props;

    return (
      <List component="nav" className={classes.root}>
        <ListItem onClick={onClick} style={this.props.style || {}} button className={classes.list}>
          <ListItemText
            primary={name}
            classes={{ root: classes.fontFamily, primary: classes.primary }}
          />
          <ListItemText
            secondary={subname}
            classes={{ secondary: classes.secondary }}
          />
          {open ? (
            <ExpandLess className={classes.Chevron} />
          ) : (
            <ExpandMore className={classes.Chevron} />
          )}
        </ListItem>
        <Collapse in={open} timeout="auto" unmountOnExit>
          {this.props.children}
        </Collapse>
      </List>
    );
  }
}

CustomList.propTypes = {
  classes: PropTypes.object.isRequired
};

export default withStyles(styles)(CustomList);
