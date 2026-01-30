import React from "react";
import PropTypes from "prop-types";
import { makeStyles } from "@material-ui/core/styles";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import Typography from "@material-ui/core/Typography";
import Box from "@material-ui/core/Box";
import Wrapper from "../../hoc/wrapper";
import CustomCheckbox from "../../components/checkbox/checkbox";
import CustomRangeSlider from "../rangeSlider";
import {
  GREY_VARIANT_4,
  THEME_COLOR,
  WHITE_COLOR,
  FONT_FAMILY,
  GREY_VARIANT_8,
} from "../../lib/config";

function TabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <Typography
      component="div"
      role="tabpanel"
      hidden={value !== index}
      id={`vertical-tabpanel-${index}`}
      aria-labelledby={`vertical-tab-${index}`}
      {...other}
    >
      <Box pl={3}>{children}</Box>
    </Typography>
  );
}

TabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.any.isRequired,
  value: PropTypes.any.isRequired,
};

function a11yProps(index) {
  return {
    id: `vertical-tab-${index}`,
    "aria-controls": `vertical-tabpanel-${index}`,
  };
}

const useStyles = makeStyles((theme) => ({
  root: {
    flexGrow: 1,
    backgroundColor: theme.palette.background.paper,
    display: "flex",
    height: "85vh",
  },
  tabs: {
    // borderRight: `1px solid ${theme.palette.divider}`,
    backgroundColor: "#FCFBFA",
    "&:focus": {
      outline: "none",
    },
  },
  indicator: {
    left: "0px",
    width: "5px",
    backgroundColor: THEME_COLOR,
  },
  selected: {
    backgroundColor: WHITE_COLOR,
    // fontWeight: 600,
    "&:focus": {
      outline: "none",
    },
  },
  wrapper: {
    fontSize: "12px",
    fontFamily: FONT_FAMILY,
    textTransform: "capitalize",
    padding: "10px 0px",
  },
  tabRoot: {
    padding: "20px 10px",
    fontFamily: FONT_FAMILY,
    borderBottom: `1px solid ${GREY_VARIANT_8}`,
    fontSize: "13px",
    // textTransform: "capitalize"
  },
  tabSelected: {
    backgroundColor: WHITE_COLOR,
    "&:focus": {
      outline: "none",
    },
  },
}));

export default function VerticalTabs(props) {
  const classes = useStyles();
  const [value, setValue] = React.useState(0);
  const [ratingVal, setRatingVal] = React.useState({ min: 1, max: 5 });
  let minPriceSelected = 0;
  let maxPriceSelected = 0;

  function handleChange(event, newValue) {
    setValue(newValue);
  }

  const { filterList, handleFilterSelection } = props;

  return (
    <div className={classes.root} style={{ width: "400px" }}>
      <Tabs
        orientation="vertical"
        variant="scrollable"
        value={value}
        onChange={handleChange}
        aria-label="Mobile Filters PLP"
        className={classes.tabs}
        classes={{ indicator: classes.indicator }}
      >
        {/* Tab Names */}
        {filterList &&
          filterList.map((filter, filterIndex) => (
            <Tab
              label={filter.name.toString()}
              classes={{ root: classes.tabRoot, selected: classes.tabSelected }}
              {...a11yProps(filterIndex)}
            />
          ))}
      </Tabs>

      {/* Tab Content */}
      <div className="tabContent ">
        {/* {filterList && filterList.map((filter,filterIndex)=>( */}
        <TabPanel>
          {filterList &&
            filterList[value].data.map((filterValue, filterValIndex) => {
              let inputField = null;
              switch (filterList[value].selType) {
                case 0:
                  inputField = (
                    <CustomCheckbox
                      label={filterValue.name}
                      onCBChange={handleFilterSelection}
                      parent={filterList[value].name}
                      key={"filter-desk-" + filterValIndex}
                    />
                  );

                  break;
                case 2:
                  inputField = (
                    <CustomRangeSlider
                      name={filterList[value].name}
                      data={filterValue}
                      onCBChange={handleFilterSelection}
                      minValue={0}
                      maxValue={5}
                    />
                  );
                  break;
              }
              return (
                <div className="filter-selection-control w-100">
                  <div className={"price-filter w-100"}>{inputField}</div>
                </div>
              );
            })}
        </TabPanel>
      </div>

      <Wrapper>
        <style>
          {`
          .tabContent{
            width: 74%;
            background: ${WHITE_COLOR};
            padding: 15px 10px;
          }

          /* The container */
        .container {
          margin: 24px 0!important;
        }

        .container:first-child {
          margin-top: 10px !important;
        }

          .filter-selection-control{
            padding: 10px 10px;
          }

          .filter-selection-control :global(.cbLabel){
            font-size: 15px;
          }

          .onScreenColor {
            height: 18px;
            width: 22px;
            border-radius: 2px;
            margin-right: 20px;
            margin-top: -2px;
            // border: 2px solid ${GREY_VARIANT_4}
          }

          .price-filter .container{
            margin-bottom: 20px;
          }
          
        `}
        </style>
      </Wrapper>
    </div>
  );
}
