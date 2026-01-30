// Main React Components
import React from "react";
import PropTypes from "prop-types";
import { withStyles } from "@material-ui/core/styles";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import Typography from "@material-ui/core/Typography";

function TabContainer(props) {
  return <Typography component="div">{props.children}</Typography>;
}

const styles = (theme) => ({
  root: {
    flexGrow: 1,
  },
  tabsRoot: {
    borderBottom: "2px solid #d1d1d1",
    borderRight: "2px solid #d1d1d1",
    borderLeft: "2px solid #d1d1d1",
    backgroundColor: "#fff",
  },
  webTabsRoot: {
    backgroundColor: "#fff",
    width: "50% !important",
  },
  tabsIndicator: {
    backgroundColor: "rgb(84,24,113)",
  },
  webTabsIndicator: {
    backgroundColor: "rgb(84,24,113)",
    width: "50% !important",
  },
  tabRoot: {
    textTransform: "initial",
    minWidth: 72,
    fontWeight: "bold",
    // marginRight: theme.spacing.unit * 4,
    fontSize: "12px",
    color: "#787878",
    fontFamily: "Poppins",
    width: "30% !important",
    "&$tabSelected": {
      color: "rgb(84,24,113)",
      fontWeight: "bold",
      outline: "none",
      fontSize: "12px",
      fontFamily: "Poppins",
      width: "30% !important",
    },
    "&:focus": {
      color: "rgb(84,24,113) ",
    },
  },
  webTabRoot: {
    textTransform: "initial",
    width: "50% !important",
    fontWeight: "bold",
    fontFamily: "Poppins",
    marginRight: theme.spacing(4),
    fontSize: "12px",
    color: "#787878",
    "&$tabSelected": {
      width: "50% !important",
      color: "rgb(84,24,113)",
      fontWeight: "bold",
      outline: "none",
      fontSize: "12px",
      fontFamily: "Poppins",
    },
    "&:focus": {
      color: "rgb(84,24,113)",
    },
  },
  webTabSelected: {
    width: "50% !important",
  },
  tabSelected: {},
  typography: {
    padding: "10px",
  },
  webTabsTypography: {
    padding: "0px",
  },
});

class CustomTabs extends React.Component {
  state = {
    value: 0,
  };

  handleChange = (event, value) => {
    this.setState({ value });
  };

  render() {
    const { classes, tabs, tabContent, type } = this.props;
    const { value } = this.state;
    return (
      <div className={classes.root}>
        <Tabs
          value={value}
          onChange={this.handleChange}
          classes={{
            root: type === "webTabs" ? classes.webTabsRoot + " classes_webTabRoot" : classes.tabsRoot,
            indicator: type === "webTabs" ? classes.webTabsIndicator : classes.tabsIndicator,
          }}
        >
          {tabs.map((tab, index) => (
            <Tab
              key={index}
              icon={tab.icon && tab.icon}
              fullWidth={true}
              classes={{
                root: type === "webTabs" ? classes.webTabRoot : classes.tabRoot,
                selected: type === "webTabs" ? classes.webTabSelected : classes.tabSelected,
              }}
              label={tab.label}
            />
          ))}
        </Tabs>
        <Typography className={type === "webTabs" ? classes.type : classes.webTabsTypography}>
          {tabContent.map((tabContent, key) => (key === value ? <TabContainer key={key}>{tabContent.content}</TabContainer> : ""))}
        </Typography>
      </div>
    );
  }
}

CustomTabs.propTypes = {
  classes: PropTypes.object.isRequired,
};

export default withStyles(styles)(CustomTabs);
