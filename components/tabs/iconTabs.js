// Main React Components
import React from "react";
import PropTypes from "prop-types";
import { withStyles } from "@material-ui/core/styles";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import Typography from "@material-ui/core/Typography";
import { THEME_COLOR } from "../../lib/config";

function TabContainer(props) {
  return <Typography component="div">{props.children}</Typography>;
}

const styles = (theme) => ({
  root: {
    flexGrow: 1,
    textTransform: "initial",
  },
  tabsRoot: {
    borderBottom: "1px solid #e8e8f0",
    backgroundColor: "#fff",
    textTransform: "initial",
    minHeight: '30px',
    display: 'block'
  },
  webTabsRoot: {
    backgroundColor: "#fff",
    width: "50% !important",
  },
  tabsIndicator: {
    backgroundColor: `${THEME_COLOR}`,
    textTransform: "initial",
  },
  webTabsIndicator: {
    backgroundColor: `${THEME_COLOR}`,
    width: "50% !important",
  },
  tabRoot: {
    textTransform: "initial",
    minWidth: 72,
    fontWeight: "bold",
    // marginRight: theme.spacing.unit * 4,
    fontSize: "14px",
    color: "#787878",
    fontFamily: "Poppins",
    width:  "30% !important",
    "&$tabSelected": {
      color: `${THEME_COLOR}`,
      fontWeight: "bold",
      outline: "none",
      fontSize: "14px",
      fontFamily: "Poppins",
      width:  "30% !important",
    },
    "&:focus": {
      color: `${THEME_COLOR}`,
    },
  },
  wrapper: {
    display: 'inline',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    flexDirection: 'column',
  },
  iconLabelWrapper: {
    flexDirection: "row"
  },
  labelContainer: {
    width: "auto",
    padding: 0
  },
  labelIcons: {
    minHeight: '43px',
    padding: '9px 12px',
    '& .MuiTab-wrapper > *:first-child': {
      marginBottom: '0px',
      paddingRight: '10px'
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
      color: "#F7776A",
      fontWeight: "bold",
      outline: "none",
      fontSize: "12px",
      fontFamily: "Poppins",
    },
    "&:focus": {
      color: "#F7776A",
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

class iconTabs extends React.Component {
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
                wrapper: classes.iconLabelWrapper,
                labelContainer: classes.labelContainer,
                labelIcon: classes.labelIcons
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

iconTabs.propTypes = {
  classes: PropTypes.object.isRequired,
};

export default withStyles(styles)(iconTabs);
