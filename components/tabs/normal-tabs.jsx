// Main React Components
import React, { Component } from "react";
import _JSXStyle from "styled-jsx/style";
import Wrapper from "../../hoc/wrapper";

// Prop-Type Checker
import PropTypes from "prop-types";

// materail-UI Components
import { withStyles } from "@material-ui/core/styles";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import Typography from "@material-ui/core/Typography";

// asstes and colors
import { THEME_COLOR, BLACK_COLOR, FONT_FAMILY, WHITE_COLOR } from "../../lib/config";
function TabContainer(props) {
  return <Typography component="div">{props.children}</Typography>;
}

const styles = (theme) => ({
  root: {
    flexGrow: 1,
    backgroundColor: theme.palette.background.paper,
  },
  tabLabel: {
    fontSize: "14px",
    padding: "0 0 0px 0",
    textTransform: "capitalize",
    minWidth: "115px",
    fontWeight: "500",
    color: `${BLACK_COLOR}`,
    fontFamily: FONT_FAMILY,
    opacity: "0.7",
    "&:focus, &:active": {
      outline: "none",
      color: THEME_COLOR,
      fontWeight: "600",
    },
    [theme.breakpoints.between("sm", "md")]: {
      fontSize: "11px",
    },
  },
  indicator: {
    // background: `none`,
    background: THEME_COLOR,
    top: "46px",
  },
  indicator2: {
    background: BLACK_COLOR,
    top: "46px",
  },
  indicatoress: {
    background: `none`,
    top: "46px",
  },
  flexContainer: {
    color: "black",
    // maxHeight: "35px",
    width: "100%",
  },
  tabRoot: {
    borderBottom: `1px solid #0000003d`,

  }
});

class NormalTabs extends Component {
  state = {
    value: this.props.activeTab || 0,
  };

  handleChange = (event, value) => {
    this.setState({ value });
    this.props.onTabChange ? this.props.onTabChange(value) : "";
  };

  render() {
    const { classes, tabs, tabContent, innerSec, activeTabCss,fromCategory } = this.props;
    const { value } = this.state;
    return (
      <Wrapper>
        <div className={classes.root}>
          <div className="tabBar">
            <Tabs
              value={value}
              onChange={this.handleChange}
              classes={{
                indicator: innerSec
                  ? classes.indicatoress
                  : activeTabCss
                  ? classes.indicator2
                  : classes.indicator,
                flexContainer: classes.flexContainer,
                root: classes.tabRoot
                // selected: innerSec ? classes.allselected classes:  classes.unSelected,
              }}
              style={{ ...this.props.sty }}
            >
              {tabs.map((tab, key) =>
                tab && tab.label ? (
                  <Tab
                    key={key}
                    icon={tab.icon && tab.icon}
                    className={classes.tabLabel}
                    label={tab.label}
                    classes={{
                      selected: classes.selected,
                    }}
                    style={{
                      width: tabs && 100 / tabs.length + "%",
                      ...this.props.stylee,
                    }}
                  />
                ) : (
                  ""
                )
              )}
            </Tabs>
          </div>
          {tabContent.map((tabContent, key) =>
            tabContent && tabContent.content && key === value ? (
              <TabContainer key={key}>{tabContent.content}</TabContainer>
            ) : (
              ""
            )
          )}
        </div>

        <style jsx>{`
          :global(.tabBar > div) {
            width: 100%;
          }

          .tabBar {
            position: sticky;
            top: ${this.props.filterTab ? "0px" : "55px"};
            background-color:${this.props.fromCategory ? THEME_COLOR : WHITE_COLOR} ;
            z-index: 9;
          }

          :global(.NormalTabs-tabLabel-54:focus, .NormalTabs-tabLabel-54:active) {
            color:${this.props.fromCategory ? BLACK_COLOR : THEME_COLOR} !important;
          }
          :global(.MuiTab-textColorInherit.Mui-selected){
            color:${this.props.fromCategory ? BLACK_COLOR : THEME_COLOR} !important;
            //font-weight: 700;
            font-family: sans-serif !important;
          }
        `}</style>
      </Wrapper>
    );
  }
}

NormalTabs.propTypes = {
  classes: PropTypes.object.isRequired,
};

TabContainer.propTypes = {
  children: PropTypes.node.isRequired,
};

export default withStyles(styles)(NormalTabs);
