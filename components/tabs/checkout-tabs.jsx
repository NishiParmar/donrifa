// Main React Components
import React from "react";

// Material UI Components
import PropTypes from "prop-types";
import { withStyles } from "@material-ui/core/styles";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import Typography from "@material-ui/core/Typography";

import { FONT_FAMILY, THEME_COLOR, BLACK_COLOR } from "../../lib/config";

function TabContainer(props) {
  return <Typography component="div">{props.children}</Typography>;
}

const styles = (theme) => ({
  root: {
    flexGrow: 1,
  },
  tabsRoot: {
    borderBottom: "0.3px solid #e0e0e0",
    backgroundColor: "transparent",
  },
  tabsIndicator: {
    backgroundColor: THEME_COLOR,
    height: "6px",
  },
  tabRoot: {
    textTransform: "initial",
    minWidth: 80,
    // fontWeight: 600,
    marginRight: theme.spacing(4),
    fontSize: "1.12rem",
    fontFamily: FONT_FAMILY,
    height: "60px",
    color: BLACK_COLOR,
    "&$tabSelected": {
      color: THEME_COLOR,
      // fontWeight: 600,
      outline: "none",
      fontSize: "1.12rem",
    },
    "&:focus": {
      color: THEME_COLOR,
    },
  },
  tabSelected: {},
  typography: {
    padding: "10px",
  },
});

class SimpleTabs extends React.Component {
  state = {
    value: 0,
  };

  handleChange = (event, value) => {
    this.setState({ value });
    this.props.onTabChange ? this.props.onTabChange(value) : "";
  };

  componentDidMount(){
    this.props.onRef(this)
  }

  onNextHendler = async() => {
    await this.setState((preState) => {
      return{
        ...preState,
        value : preState.value + 1
      }
    });
    
    return this.state.value
  }

  onPrevHendler = async() => {
    await this.setState((preState) => {
      return{
        ...preState,
        value : preState.value - 1
      }
    });

    return this.state.value
  }

  render() {
    const { classes, tabs, tabContent } = this.props;
    const { value } = this.state;

    return (
      <div className={classes.root}>
        <Tabs
          value={value}
          onChange={this.handleChange}
          classes={{
            root: classes.tabsRoot,
            indicator: classes.tabsIndicator,
          }}
        >
          {tabs.map((tab, index) => (
            <Tab
              key={index}
              classes={{
                root: classes.tabRoot,
                selected: classes.tabSelected,
              }}
              label={tab.label}
              disabled={ tab.isValid ? true : false}
            />
          ))}
        </Tabs>
        <Typography className={classes.typography}>
          {tabContent.map((tabContent, key) =>
            key === value ? (
              <TabContainer key={key}>{tabContent.content}</TabContainer>
            ) : (
              ""
            )
          )}
        </Typography>
      </div>
    );
  }
}

SimpleTabs.propTypes = {
  classes: PropTypes.object.isRequired,
};

export default withStyles(styles)(SimpleTabs);
