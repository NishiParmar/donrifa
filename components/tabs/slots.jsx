import React, { useEffect } from "react";
import PropTypes from "prop-types";
import { makeStyles } from "@material-ui/core/styles";
import AppBar from "@material-ui/core/AppBar";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import Typography from "@material-ui/core/Typography";
import Box from "@material-ui/core/Box";
import { THEME_COLOR, FONT_FAMILY, WHITE_COLOR } from "../../lib/config";
import { getCookie } from "../../lib/session";

function TabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`scrollable-auto-tabpanel-${index}`}
      aria-labelledby={`scrollable-auto-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box p={3}>
          <Typography>{children}</Typography>
        </Box>
      )}
    </div>
  );
}

TabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.any.isRequired,
  value: PropTypes.any.isRequired,
};

function a11yProps(index) {
  return {
    id: `scrollable-auto-tab-${index}`,
    "aria-controls": `scrollable-auto-tabpanel-${index}`,
  };
}

const useStyles = makeStyles((theme) => ({
  root: {
    flexGrow: 1,
    width: "fit-content",
    backgroundColor: theme.palette.background.paper,
  },
  tabRoot: {
    fontSize: "12px",
    minWidth: "115px",
    fontFamily: FONT_FAMILY,
  },
  selected: {
    backgroundColor: THEME_COLOR,
    color: `${WHITE_COLOR} !important`,
  },
  indicator: {
    backgroundColor: "transparent",
  },
}));

export default function CustomSlotsTab(props) {
  const classes = useStyles();
  const { tabsData } = props;
  const [value, setValue] = React.useState(props.activeSlotTab || 0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
    props.setActiveSlotTab && props.setActiveSlotTab(newValue);
  };

  useEffect(() => {
    props.activeSlotTab && setValue(props.activeSlotTab);
  }, [props.activeSlotTab]);

  return (
    <div className={classes.root}>
      <AppBar
        position="static"
        color="default"
        style={{
          padding: 0,
          boxShadow: "none",
          border: "1px solid #ececec",
          borderBottom: "none",
        }}
      >
        <Tabs
          value={value}
          onChange={handleChange}
          indicatorColor="primary"
          textColor="primary"
          variant="scrollable"
          scrollButtons="auto"
          aria-label="scrollable auto tabs example"
          classes={{ indicator: classes.indicator }}
        >
          {tabsData &&
            tabsData.map((item, itemIndex) => (
              <Tab
                classes={{ selected: classes.selected, root: classes.tabRoot }}
                label={item.label}
                {...a11yProps(itemIndex)}
              />
            ))}
        </Tabs>
      </AppBar>
      {tabsData &&
        tabsData.map((item, itemIndex) => (
          <TabPanel
            style={{ border: "1px solid #ececec" }}
            value={value}
            index={itemIndex}
          >
            {item.content}
          </TabPanel>
        ))}
    </div>
  );
}
