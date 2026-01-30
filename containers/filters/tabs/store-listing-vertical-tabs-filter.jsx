// Main react Components
import React from "react";
import PropTypes from "prop-types";

// Material Ui
import { makeStyles } from "@material-ui/core/styles";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import Typography from "@material-ui/core/Typography";
import Box from "@material-ui/core/Box";
import FormControlLabel from "@material-ui/core/FormControlLabel";
import FormControl from "@material-ui/core/FormControl";
import RadioGroup from "@material-ui/core/RadioGroup";
import Radio from "@material-ui/core/Radio";
import Checkbox from "@material-ui/core/Checkbox";

// Wrapper Components
import Wrapper from "../../../hoc/wrapper";

// Img && Color
import { CROSS, Border2 } from "../../../lib/config";

import CustomRangeSliderPrice from "../../../components/rangeSlider/PriceSlider";
import CustomCheckbox from "../../../components/checkbox/checkbox";
import CustomRangeSlider from "../../../components/rangeSlider";

// Img && Color
import {
  GREY_VARIANT_4,
  THEME_COLOR,
  WHITE_COLOR,
  FONT_FAMILY,
  COLOR_FILTER,
  PRICE_FILTER,
  GREY_VARIANT_8,
  RATINGS,
  CostForTwo,
  ORDERTYPE,
  SORT,
  CUISINES
} from "../../../lib/config";

// Services Components
import { getPriceSlots } from "../../../lib/filter/filter-operations";
import { isSuperMarket } from "../../../lib/flow-manager/flow-detection";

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
      <Box pl={0}>{children}</Box>
    </Typography>
  );
}

TabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.any.isRequired,
  value: PropTypes.any.isRequired
};

function a11yProps(index) {
  return {
    id: `vertical-tab-${index}`,
    "aria-controls": `vertical-tabpanel-${index}`
  };
}

const useStyles = makeStyles(theme => ({
  root: {
    flexGrow: 1,
    backgroundColor: theme.palette.background.paper,
    display: "flex",
    height: "80vh",
    paddingTop: "74px"
  },
  tabs: {
    // borderRight: `1px solid ${theme.palette.divider}`,
    backgroundColor: "#f9f9f9",
    position: "fixed",
    height: "100%",
    width: "110px",
    "&:focus": {
      outline: "none"
    },
    zIndex: 999,
  },
  indicator: {
    left: "0px",
    width: "5px",
    backgroundColor: THEME_COLOR
  },
  selected: {
    backgroundColor: WHITE_COLOR,
    // fontWeight: 600,
    "&:focus": {
      outline: "none"
    }
  },
  wrapper: {
    alignItems: "start",
    textTransform: "capitalize",
  },
  tabRoot: {
    padding: "20px 10px",
    fontFamily: FONT_FAMILY,
    borderBottom: `1px solid ${GREY_VARIANT_8}`,
    fontSize: "13px"
    // textTransform: "capitalize"
  },
  tabSelected: {
    backgroundColor: WHITE_COLOR,
    "&:focus": {
      outline: "none"
    }
  }
}));

export default function VerticalTabs(props) {
  const classes = useStyles();
  const [value, setValue] = React.useState(0);

  let minPriceSelected = 0;
  let maxPriceSelected = 0;

  //filter Tab Change
  function handleChange(event, newValue) {
    setValue(newValue);
  }

  function handlePriceFilterSelection(a, event) {
    let selectedRange = JSON.parse(event.target.value);
    if (
      (selectedRange.minPrice && selectedRange.minPrice < minPriceSelected) ||
      minPriceSelected == 0
    ) {
      minPriceSelected = selectedRange.minPrice;
    }

    if (
      (selectedRange.maxPrice && selectedRange.maxPrice > maxPriceSelected) ||
      maxPriceSelected == 0
    ) {
      maxPriceSelected = selectedRange.maxPrice;
    }
  }

  // for radio buttons
  const handleSortFilter = (index, filterValue, event) => {
    props.handleSortFilter(index, filterValue, event);
  };

  const { filterList, handleFilterSelection, orderTypeArr, organizeBy } = props;

  let priceFilter = filterList
    ? filterList.findIndex(filter => filter.name == PRICE_FILTER)
    : -1;
  let range = priceFilter > -1 ? filterList[priceFilter].data[0] : null;

  let priceSlots = range ? getPriceSlots(range.minPrice, range.maxPrice) : [];
  
  return (
    <div className={classes.root}>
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
              classes={{ root: classes.tabRoot, selected: classes.tabSelected, wrapper: classes.wrapper }}
              {...a11yProps(filterIndex)}
            />
          ))}
      </Tabs>

      {/* Tab Content */}
      <div className="tabContent">
        {filterList &&
          filterList.map((filter, filterIndex) => (
            <React.Fragment>
            <TabPanel value={value} index={filterIndex}>
              {filter.name == CUISINES && props.cuisinesFilterList && 
              <React.Fragment>
                <div className="row align-items-center searchbar mx-2 py-2">
                  <div className="d-flex inputForm align-items-center">  
                    <input
                      type="text"
                      placeholder="Search cuisines"
                      className="searchInputbox"
                      value={props.searchKey}
                      onChange={props.searchCuisines}
                    />
                  </div>
                  <div>
                    {props.searchKey != "" && (
                      <img
                        src={CROSS}
                        className="crossIcon "
                        alt="cancel"
                        onClick={props.handlesetState}
                      />
                    )}
                  </div>
                </div>
                {props.cuisinesFilterList &&
                  props.cuisinesFilterList.length > 0 &&
                  props.cuisinesFilterList.map((filterValue, filterValIndex) => (
                  <div className="filter-selection-control">
                    <FormControlLabel
                      control={
                      <Checkbox
                          defaultChecked={
                              props.filteredCuisines &&
                                props.filteredCuisines.findIndex(
                                  (sort) => sort.id == filterValue.id
                                ) != -1
                          }
                          onChange={() =>
                          props.handleCuisinesFilter(
                            filterValue.name,
                            event,
                            filterValue.id,
                            true
                          )
                          }
                          value={filterValue.name}
                      />
                      }
                      label={filterValue.name}
                      className="checked"
                    />
                    </div>
                  ))
                }
              </React.Fragment>
              }    
              {filter.data &&
                filter.data.map((filterValue, filterValIndex) => (
                  <div className={`filter-selection-control`}>
                    {filter.name == SORT ? (
                         <FormControl component="fieldset">
                            <RadioGroup
                              aria-label="filter"
                              name="filter1"
                              value={props.value}
                              onChange={() =>
                                handleSortFilter(
                                  filterValIndex + 1,
                                  filterValue,
                                  event
                                )
                              }
                            >
                              <FormControlLabel
                                value={filterValue.name}
                                control={<Radio color="primary" />}
                                label={filterValue.name}
                              />
                            </RadioGroup>
                          </FormControl>
                      ) : filter.name == RATINGS ? (
                          <Wrapper>
                            <h6>{RATINGS}</h6>
                            <div className="slider">
                              <CustomRangeSlider
                                name={ filter.name }
                                data={filterValue}
                                onCBChange={(value,name) => props.handleFilterSlider(value,name)}
                                minMax={filter}
                                max={filter.data[0].max}
                                min={filter.data[0].min}
                                value={props.ratingValue}
                              />
                            </div>
                        </Wrapper>
                    ) : filter.name == CostForTwo ? (
                        <Wrapper>
                          <h6>{CostForTwo}</h6>
                          <div className="slider">
                            <CustomRangeSliderPrice
                              name={ filter.name }
                              data={filterValue}
                              onCBChange={(value,name) => props.handleFilterSlider(value,name)}
                              minMax={filter}
                              value={props.CostRange}
                            />
                          </div>
                      </Wrapper>
                     ) : filter.name == ORDERTYPE ? (
                          <FormControlLabel
                            control={
                              <Checkbox
                                defaultChecked={
                                  orderTypeArr &&
                                    orderTypeArr.findIndex(
                                      (sort) => sort.name == filterValue.name
                                    ) != -1
                                }
                                onChange={() =>
                                  props.handleOrderType(
                                    filterValIndex + 1
                                  )
                                }
                                value={filterValue.name}
                              />
                            }
                            label={filterValue.name}
                            className="checked"
                          />
                     ) : <React.Fragment></React.Fragment>}
                  </div>
                ))}
            </TabPanel>
            </React.Fragment>
          ))}
      </div>

      <Wrapper>
        <style>
          {`
          .tabContent{
            width: 100%;
            background: ${WHITE_COLOR};
            padding: 15px 22px;
            padding-left: 120px;
          }
          .tabContent .MuiBox-root-16 {
            padding-bottom: 40px;
          }
          .filter-selection-control{
            padding: 2px 10px;
          }
          .slider {
            padding: 120px 10px;
            position: fixed;
            width: 50%;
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
          .searchbar {
            position: sticky!important;
            top: 65px;
            z-index: 9;
            background: white;
          }
          .searchInputbox {
            width: 100%;
            border: none;
            display: block;
            padding: 9px 12px 9px 0px;
            font-size: 12px;
            line-height: 1.5;
            color: #17191b;
            background-color: #f7f7f7;
            background-clip: padding-box;
            border-radius: 0;
            transition: border-color 0.15s ease-in-out,
              box-shadow 0.15s ease-in-out;
          }
          .searchInputbox::placeholder {
            color: gray;
          }
          .crossIcon {
            position: absolute;
            right: 7px;
            top: 19px;
            width: 10px;
            height: 10px;
            cursor: pointer;
          }
          .inputForm {
            width: 100%;
            background: #f7f7f7;
            border-radius: 2px;
            border: ${Border2}
          }
          ::placeholder {
            color: ${THEME_COLOR};
          }
          .searchIcon {
            width: 13px;
            height: 13px;
            margin: 0 8px;
          }
          .price-filter .container{
            margin-bottom: 20px;
          }
          .checked .MuiTypography-body1 {
            color: black !important;
            opacity: 0.8;
            font-size: 14px;
            font-weight:bold
            font-family: ${FONT_FAMILY};
          }
          .checked span {
            color: ${THEME_COLOR} !important;
          }
          
        `}
        </style>
      </Wrapper>
    </div>
  );
}
