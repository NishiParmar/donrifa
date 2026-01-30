import React, { useEffect, forwardRef, useImperativeHandle, useState, useMemo } from "react";
import PropTypes from "prop-types";
import { makeStyles } from "@material-ui/core/styles";
import Tabs from "@material-ui/core/Tabs";
import Router from "next/router";
import Tab from "@material-ui/core/Tab";
import Typography from "@material-ui/core/Typography";
import Box from "@material-ui/core/Box";
import Wrapper from "../../../hoc/wrapper";
import CustomRangeSliderPrice from "../../../components/rangeSlider/PriceSlider";
import CustomCheckbox from "../../../components/checkbox/checkbox";
import CustomCheckboxBrand from "../../../components/checkbox/rating-checkbox";
import { getPriceSlots } from "../../../lib/filter/filter-operations";
import CircularProgressButton from "../../../components/loader/progress-loader";
import { withStyles } from "@material-ui/core/styles";
// material Ui component
import Radio from "@material-ui/core/Radio";
import RadioGroup from "@material-ui/core/RadioGroup";
import FormControlLabel from "@material-ui/core/FormControlLabel";
import FormControl from "@material-ui/core/FormControl";
import MuiExpansionPanel from "@material-ui/core/ExpansionPanel";
import MuiExpansionPanelSummary from "@material-ui/core/ExpansionPanelSummary";
import MuiExpansionPanelDetails from "@material-ui/core/ExpansionPanelDetails";
// img && Color
import {
  GREY_VARIANT_4,
  THEME_COLOR,
  WHITE_COLOR,
  FONT_FAMILY,
  COLOR_FILTER,
  BRAND_FILTER,
  SIZE_FILTER,
  PRICE_FILTER,
  GREY_VARIANT_8,
  RATINGS,
  CostForTwo,
  Chevron_PLP_RIght,
  BLACK_COLOR,
  BLACK_CROSS,
  BLACK_CROSS_,
  FONT_FAMILY_LIGHT,
} from "../../../lib/config";
import { CAT_URL, PROD_LIST_PAGE } from "../../../fixtures/path/path";
import InputBox from "../../../components/input-box/input-box";
import Image from "../../../components/image/image";


const ExpansionPanel = withStyles({
  root: {
    // border: "1px solid rgba(0, 0, 0, .125)",
    boxShadow: "none",
    padding: 0,
    borderBottom: "1px solid rgba(0,0,0,.1) !important",
    padding: "5px 0",
    backgroundColor: "transparent",
    "&:not(:last-child)": {
      borderBottom: 0,
    },
    "&:before": {
      display: "none",
    },
    "&$expanded": {
      margin: "auto",
    },
  },
  expanded: {},
})(MuiExpansionPanel);
const ExpansionPanelDetails = withStyles((theme) => ({
  root: {
    padding: "10px 0",
    background: "transparent",
    margin: "1px 0px",
    flexDirection: "column",
  },
}))(MuiExpansionPanelDetails);
const ExpansionPanelSummary = withStyles({
  root: {
    backgroundColor: "transparent",
    // borderBottom: "1px solid rgba(0, 0, 0, .125)",
    marginBottom: -1,
    minHeight: 20,
    padding: 0,
    "&$expanded": {
      minHeight: 20,
    },
  },
  content: {
    "&$expanded": {
      margin: "6px 0",
    },
  },
  expanded: {},
})(MuiExpansionPanelSummary);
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
      <Box pl={1}>{children}</Box>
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
    "&$checked": {
      color: THEME_COLOR,
    },
  },
  labelRoot: {
    fontSize: '14px',
    '&, &.MuiTypography-root': {
      fontSize: '14px',
      color: '#000'
    },
    '& .MuiTypography-root': {
      fontSize: '14px',
      color: '#000'
    },
    '&, &.Mui-checked': {
      color: THEME_COLOR,
    },
    '& .Mui-checked': {
      color: THEME_COLOR,
    },
  },
  tabs: {
    // borderRight: `1px solid ${theme.palette.divider}`,
    backgroundColor: "#f9f9f9",
    width: "120px",
    "&:focus": {
      outline: "none",
    },
  },
  tabsRoot: {
    // paddingLeft: "5px",
  },
  tabWrapper: {
    fontSize: "14px",
    textAlign: "left",
    alignItems: "start",
    color: "#000000",
    fontFamily: FONT_FAMILY_LIGHT,
    fontWeight: "bold"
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
    backgroundColor: THEME_COLOR,
    "& .MuiTab-wrapper": {
      outline: "none",
      color: "#2F2F2F",
    },
    "&:focus": {
      outline: "none",
    },
  },
}));

const VerticalTabs = forwardRef((props, ref) => {
  const { filterList = [], handleFilterSelection, filterValue, handleMobileTabs, slugData } = props;

  
  const [searchStore, setSearchStore] = useState("");
  const handleStoreFilter = (e) => {
    setSearchStore(e.target.value);
  };
  const handlecorss = () => {
    setSearchStore("");
  }
  // useEffect(() => {
  //   clearInputStore === true && setSearchStore("");
  // }, [clearInputStore]);

  // searchStore === "" && setClearInputStore(false);
  
  const storeSearchdata = useMemo(() => {
      const storeSearchData = filterValue?.filter((item) => item?.name?.toLowerCase()?.startsWith(searchStore.trim().toLowerCase()));
     return storeSearchData
  }, [searchStore]);

  const classes = useStyles();
  const [state, setState] = React.useState({
    valueChecked: false,
  });
  const [value, setValue] = React.useState(props.lastActiveTab || 0);
  const [ratingValue, setRatingValue] = React.useState({ max: 5, min: 0 });
  const [currentPrice, setPriceFilter] = React.useState();
  const [currentdiscount, setDiscountFilter] = React.useState();
  const [currentrating, setCurrentratingFilter] = React.useState();
  const [discount, setDiscount] = React.useState([
    { value: "5_100", name: "5% and above" },
    { value: "10_100", name: "10% and above" },
    { value: "20_100", name: "20% and above" },
    { value: "30_100", name: "30% and above" },
    { value: "40_100", name: "40% and above" },
    { value: "50_100", name: "50% and above" },
    { value: "60_100", name: "60% and above" },
    { value: "70_100", name: "70% and above" },
    { value: "80_100", name: "80% and above" },
    { value: "90_100", name: "90% and above" },
  ]);
  const [review, setReview] = React.useState([
    { value: "4_5", name: "4 & Above" },
    { value: "3_5", name: "3 & Above" },
    { value: "2_5", name: "2 & Above" },
    { value: "1_5", name: "1 & Above" },
  ]);

  useEffect(() => {
    const { selectedFilter } = props;
    handleGetFilterValues();
  }, []);

  const handleGetFilterValues = () => {
    const { selectedFilter } = props;

    selectedFilter?.length > 0
    ? selectedFilter.map((data) => {
      if (data.key == "discountFilter") {
        // if (data.key.indexOf(`discountFilter`) > -1) {
          data.value.findIndex(
            (value) => {
              setDiscountFilter(value);
            }
          );
        // }
      } else if(data.key == "ratingFilter") {
        // if (data.key.indexOf(`ratingFilter`) > -1) {
          data.value.findIndex(
            (value) => {
              setCurrentratingFilter(value);
            }
          );
        // }
      }
    }) : ""
  }

  let minPriceSelected = 0;
  let maxPriceSelected = 0;

  useImperativeHandle(ref, () => {
    return {
      setPriceFilter: setPriceFilter, // which method or variable u want to pass in parent component
    };
  });

  const handleTabChange = (event, newValue) => {
    setValue(newValue);
    props.setaLastActiveTab(newValue);
  };

  const handlePriceFilterSelection  = (a, event) => {
    let selectedRange = JSON.parse(event.target.value);
    let obj = {
      min: selectedRange.minPrice,
      max: selectedRange.maxPrice,
    };
    setPriceFilter(selectedRange);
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
    props.handleFilterSelection(a, obj);
  }

  // Send Discount Module data to PLP for Fitler
  const handleDiscountChange = (name, event) => {
    // let dicountVal = JSON.parse(event.target.value);
    if(name == "discountFilter"){
      setDiscountFilter(event.target.value);
    } else if (name == "ratingFilter"){
      setCurrentratingFilter(event.target.value);
    } else {

    }
    props.handleFilterSelection(name, event);
  };

  let DiscountObj = {
    data: discount,
    filterType: 24,
    name: "DISCOUNT",
    selType: 24,
  };

  let ReviewObj = {
    data: review,
    filterType: 25,
    name: "REVIEW",
    selType: 25,
  };

  let priceFilter =
    filterList?.length > 0
      ? filterList.findIndex((filter) => filter.name == "PRICE")
      : -1;

  let range = priceFilter > -1 ? filterList[priceFilter].data[0] : null;
  let priceSlots = range ? getPriceSlots(range.minPrice, range.maxPrice) : [];

  let finalFilter = [...filterList]

  // const handleCategory = (mainCategory, selectedCategory, innerCategory) => {
  //   window.location.href = `${PROD_LIST_PAGE}/${CAT_URL}/${mainCategory
  //     .replace(/&/g, "%26")
  //     .replace("é", "e")
  //     .replace("&", "")}/${selectedCategory
  //       .replace(/&/g, "%26")
  //       .replace("é", "e")
  //       .replace("&", "")}/${innerCategory?.name
  //         .replace(/&/g, "%26")
  //         .replace("é", "e")
  //         .replace("&", "")}`;
  // };
  const handleCategory = (mainCategory, selectedCategory, innerCategory, mainCategoryId, selectedCategoryId) => {
    Router.push(`${PROD_LIST_PAGE}/${CAT_URL}/${mainCategory
      // .replace(/&/g, "%26")
      .replace(/ /g, "-")
      // .replace("&", "")
    }/${selectedCategory
        // .replace(/&/g, "%26")
        .replace(/ /g, "-")
        // .replace("&", "")
      }/${innerCategory?.name
          // .replace(/&/g, "%26")
          .replace(/ /g, "-")
          // .replace("&", "")
        }/id/${mainCategoryId
            // .replace(/&/g, "%26")
            .replace(/ /g, "-")
            // .replace("&", "")
          }/${selectedCategoryId
              // .replace(/&/g, "%26")
              .replace(/ /g, "-")
              // .replace("&", "")
            }/${innerCategory?.id
                // .replace(/&/g, "%26")
                .replace(/ /g, "-")
                // .replace("&", "")
              }`)
    // window.location.href = `${PROD_LIST_PAGE}/${CAT_URL}/${mainCategory
    //   .replace(/&/g, "%26")
    //   .replace("é", "e")
    //   .replace("&", "")}/${selectedCategory
    //     .replace(/&/g, "%26")
    //     .replace("é", "e")
    //     .replace("&", "")}/${innerCategory?.name
    //       .replace(/&/g, "%26")
    //       .replace("é", "e")
    //       .replace("&", "")}`;
  };
  // To check the Checkbox
  const isChecked = (filterName, filterValue) => {
    const { selectedFilter } = props;
    let checked;

    if (filterName == COLOR_FILTER || filterName == SIZE_FILTER) {
      selectedFilter?.length > 0
        ? selectedFilter.map((data) => {
          if (
            data.key.toLowerCase().indexOf(`${filterName.toLowerCase()}`) > -1
          ) {
            let filterIndex = data.value.findIndex(
              (value) => value.toLowerCase() == filterValue
            );

            filterIndex > -1 ? (checked = true) : (checked = false);
          }
        })
        : "";
    } else if (filterName == BRAND_FILTER) {
      selectedFilter?.length > 0
        ? selectedFilter.map((data) => {
          if (data.key == "bid") {
            if (data.key.toLowerCase().indexOf(`bid`) > -1) {
              let filterIndex = data.value.findIndex(
                (value) => value.toLowerCase() == filterValue
              );
  
              filterIndex > -1 ? (checked = true) : (checked = false);
            }
          } else {
            if (data.key.toLowerCase().indexOf(`_${filterName}`) > -1) {
              let filterIndex = data.value.findIndex(
                (value) => value.toLowerCase() == filterValue
              );
  
              filterIndex > -1 ? (checked = true) : (checked = false);
            }
          }
        })
        : "";
    } else {
      selectedFilter?.length > 0
        ? selectedFilter.map((data) => {
          if (data.key.indexOf(`_${filterName}`) > -1) {
            let filterIndex = data.value.findIndex(
              (value) => value.toLowerCase() == filterValue
            );

            filterIndex > -1 ? (checked = true) : (checked = false);
          }
        })
        : "";
    }

    return checked;
  };

  return (
    <Wrapper>
      <div className={classes.root}>
        <Tabs
          orientation="vertical"
          variant="scrollable"
          value={value}
          onChange={handleTabChange}
          aria-label="Mobile Filters PLP"
          className={classes.tabs}
          classes={{ root: classes.tabsRoot, indicator: classes.indicator }}
        >
          {/* Tab Names */}
          {finalFilter &&
            finalFilter
              .filter((filter) => (filter.name !== "CATEGORIES"))
              // .filter((filter) => (filter.name == "CATEGORY" ? props.slugData.length !== 9 && filter.name : filter.name ))
              .filter((filter) => (filter.name == "BRAND" ? props.slugData[1] !== "brands" && filter.name : filter.name))
              .filter((filter) => (filter.name == "DISCOUNT RANGE" ? props.slugData[1] !== "offers" && filter.name : filter.name))
              // .filter((filter) => (filter.name != "CATEGORIES" && filter.name != "CATEGORY"))
              .map((filter, filterIndex) => (
                <Tab
                  onClick={() =>
                    handleMobileTabs(filter.selectType, filter.name.toString())
                  }
                  label={filter.name.toString()}
                  classes={{
                    root: classes.tabRoot,
                    selected: classes.tabSelected,
                    wrapper: classes.tabWrapper,
                  }}
                  {...a11yProps(filterIndex)}
                />
              ))}
        </Tabs>

        {/* Tab Content */}
        <div className="tabContent">
          {finalFilter &&
            finalFilter
            .filter((filter) => (filter.name != "CATEGORIES"))
            // .filter((filter) => (filter.name == "CATEGORY" ? props.slugData.length !== 9 && filter.name : filter.name ))
            .filter((filter) => (filter.name == "BRAND" ? props.slugData?.[1] !== "brands" && filter.name : filter.name))
            .filter((filter) => (filter.name == "DISCOUNT RANGE" ? props.slugData[1] !== "offers" && filter.name : filter.name))
              // .filter((filter) => (filter.name != "CATEGORIES" && filter.name != "CATEGORY"))
            .map((filter, filterIndex) => (
              <TabPanel value={value} index={filterIndex}>
                {(filter.name == "DISCOUNT RANGE") ? (
                  <FormControl component="fieldset">
                    <RadioGroup
                      aria-label="discount-filter"
                      name="discount-filter"
                      // value={currentPrice}
                      value={currentdiscount}
                      onChange={(event) =>
                        handleDiscountChange("discountFilter", event)
                      }
                    >
                      {discount && discount.length > 0
                        ? discount.map((discount, discountIndex) => (
                          <FormControlLabel
                            key={"discount-desk-price" + discountIndex}
                            value={discount.value}
                            className={classes.labelRoot}
                            control={
                              <Radio
                                checked={
                                  currentdiscount == discount.value
                                }
                              />
                            }
                            label={discount.name}
                          />
                        ))
                        : ""}
                    </RadioGroup>
                  </FormControl>
                ) : (filter.name == "CUSTOMER RATINGS") ? (
                  <FormControl component="fieldset">
                    <RadioGroup
                      aria-label="rating-filter"
                      name="rating-filter"
                      value={currentrating}
                      onChange={(event) =>
                        handleDiscountChange("ratingFilter", event)
                      }
                    >
                      {review && review.length > 0
                        ? review.map((rating, ratingIndex) => (
                          <FormControlLabel
                            key={"rating-desk-price" + ratingIndex}
                            value={rating.value}
                            className={classes.labelRoot}
                            control={
                              <Radio
                              checked={
                                currentrating == rating.value
                              }
                              />
                            }
                            label={rating.name}
                          />
                        ))
                        : ""}
                    </RadioGroup>
                  </FormControl>
                ) : (filter.selType == 3) ? (
                  <div className={"price-filter"}>
                    <FormControl component="fieldset">
                      <RadioGroup
                        aria-label="price-filter"
                        name="price-filter"
                        value={currentPrice}
                        onChange={(event) =>
                          handlePriceFilterSelection(filter.name, event)
                        }
                      >
                        {priceSlots &&
                          priceSlots.map((priceSlot) => (
                            <FormControlLabel
                              key={"filter-desk-price" + filterIndex}
                              value={JSON.stringify(priceSlot)}
                              className={classes.labelRoot}
                              control={
                                <Radio
                                  checked={
                                    JSON.stringify(priceSlot) ==
                                    JSON.stringify(currentPrice)
                                  }
                                />
                              }
                              label={
                                <span className="rangeOptions">
                                  <span className={"min-range"}>
                                    {filter.currency} {priceSlot.minPrice}
                                  </span>{" "}
                                  -{" "}
                                  <span className={"max-range"}>
                                    {filter.currency} {priceSlot.maxPrice}
                                  </span>
                                </span>
                              }
                            />
                          ))}
                      </RadioGroup>
                    </FormControl>
                  </div>
                ) : (filter.selType == 2) ?
                      (props.filterValue1 && props.filterValue1.length) > 0 ? (
                        <Wrapper>
                          <ExpansionPanel
                            square
                            expanded={true}
                          // onChange={handleCategoryChange(filterValue.name)}
                          >
                            <ExpansionPanelDetails
                              style={{ flexDirection: "column" }}
                            >
                              <Typography className="collapseBodyText">
                                {props.filterValue1 && props.filterValue1.length > 0
                                  ? props.filterValue1.map((category) =>

                                    <>
                                      <ExpansionPanelSummary
                                        aria-controls="panel1d-content"
                                        id="panel1d-header"
                                      >
                                        <Typography className="collapseHeading">
                                          <p className="main_category">
                                            {category.name}
                                          </p>
                                          {/* {category == filterValue.name ? (
                                        <img
                                          src={MINUS}
                                          height="12px"
                                          alt="Minus-Icon"
                                          className="collapseIndicator"
                                        />
                                      ) : (
                                        <img
                                          src={PLUS}
                                          height="12px"
                                          alt="Plus-Icon"
                                          className="collapseIndicator"
                                        />
                                      )} */}
                                        </Typography>
                                      </ExpansionPanelSummary>
                                      {category?.categoryData && category?.categoryData.length > 0 ?
                                        category?.categoryData?.map(
                                          (data, dataIndex) => (
                                            <p
                                              key={dataIndex}
                                              className={
                                                data.childCount > 0
                                                  ? "ecom_category"
                                                  : "ecom_nocategory"
                                              }
                                              onClick={
                                                () =>
                                                  props.handleExpandCategory(
                                                    category.name,
                                                    data
                                                  )
                                                // redirectCategory(
                                                //   filterValue.name,
                                                //   data
                                                // )
                                              }
                                            >
                                              {data.name}

                                              {props.selectedCategory ==
                                                data.name
                                                ? props.innerCategory &&
                                                  props.innerCategory
                                                    .length > 0
                                                  ? props.innerCategory.map(
                                                    (innerCategory) => (
                                                      <p
                                                        className="ecom_subcategory"
                                                        onClick={() =>
                                                          handleCategory(
                                                            category.name,
                                                            props.selectedCategory,
                                                            innerCategory,
                                                            category.id,
                                                            props.selectedCategoryId
                                                          )
                                                        }
                                                      >
                                                        <p className="subcategory_name">
                                                          <p />
                                                          {
                                                            innerCategory.name
                                                          }
                                                        </p>
                                                      </p>
                                                    )
                                                  )
                                                  : ""
                                                : ""}
                                            </p>
                                          )
                                        )
                                        : ""}
                                    </>
                                  )
                                  : ""}
                              </Typography>
                            </ExpansionPanelDetails>
                          </ExpansionPanel>
                        </Wrapper>
                      ) : (
                        ""
                      )
                  : (filterValue && filterValue.length > 0) ? (
                    <>
                      {filter.name == "BRAND" ? (
                        <div className="position-relative">

                          <InputBox
                            type="text"
                            onClick={(e) => e.stopPropagation()}
                            placeholder="Search Brand"
                            value={searchStore}
                            className="searchInput"
                            onChange={(e) => handleStoreFilter(e)}
                          />

                          
                            {searchStore.length > 0 ? (

                              <p onClick={handlecorss} className="crossImg">
                                  <img src={BLACK_CROSS_} style={{width: "100%",}} alt="cross" />
                              </p>
                            )

                            :" "}
                        </div>
                      ) : ""}
                      
                      {filter.name == "BRAND" && (
                        <>
                          {storeSearchdata && storeSearchdata.length > 0 || searchStore ? (
                            storeSearchdata && storeSearchdata.length > 0 ? storeSearchdata.map((filterValue, filterValIndex) => (
                              <>
                                <CustomCheckboxBrand
                                  label={filterValue._id}
                                  key={"filter-desk-" + filterValIndex}
                                  onCBChangeCat={handleFilterSelection}
                                  parent={filter.name}
                                  penCount={filterValue.penCount}
                                  checked={isChecked(filter.name, filterValue._id)}
                                  RatingName={filterValue.name}
                                  brand={true}
                                /> 
                              </>
                            )) : (
                              <div className="text-center">NO Brands Found..!</div>
                            )
                          ) : filterValue.map((filterValue, filterValIndex) => (
                            <>
                              <CustomCheckboxBrand
                                label={filterValue._id}
                                key={"filter-desk-" + filterValIndex}
                                onCBChangeCat={handleFilterSelection}
                                parent={filter.name}
                                penCount={filterValue.penCount}
                                checked={isChecked(filter.name, filterValue._id)}
                                RatingName={filterValue.name}
                                brand={true}
                              /> 
                            </>
                          ))}
                        </>
                      )}

                      {filterValue.map((filterValue, filterValIndex) => (
                        filter.name !== "BRAND" ? (
                          <CustomCheckbox
                            label={filterValue.name}
                            key={"filter-desk-" + filterValIndex}
                            onCBChangeCat={handleFilterSelection}
                            parent={filter.name}
                            penCount={filterValue.penCount}
                            isMobile={true}
                            checked={isChecked(filter.name, filterValue.name)}
                          />
                          ) : ""
                      ))}
                    </>
                  ) : (
                    ""
                  )}
              </TabPanel>
            ))}
        </div>
        <style>
          {`
          .tabContent{
            width: 74%;
            background: ${WHITE_COLOR};
            padding: 15px 10px;
            height: calc(100vh - 139px);
            overflow: auto;
          }
          .crossImg{
            position: absolute;
            right: 11px;
            top: 6px;
            margin: 0px;
            width: 10px;
          }

          .rangeOptions{
            font-size: 14px;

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
          }

          .searchInput{
            width: 100%;
            border-radius: 33px;
            border: 1px solid #747474;
            outline: none;
            padding: 6px;
            margin-bottom: 20px;
          }

          .MuiRadio-colorSecondary.Mui-checked {
            color: ${THEME_COLOR};
          }

          .price-filter .container{
            margin-bottom: 20px;
          }

          .container{
            // margin: 0px 0px 20px 0px!important;
          }

          .clearText {
            font-size: 15px;
            //font-weight: 600;
            color: ${THEME_COLOR}!important;
          }
          .collapseHeading{
            // font-weight: 500;
            font-family: inherit;
            font-size: 14px !important;
            width: 100%;
            display: flex;
            align-items: center;
          }

          .main_category {
            // font-weight: 500;
            font-size: 14px;
            text-transform: capitalize;
            margin: 0;
          }
        
          .main_category::before {
            content: "\f078";
            font-family: fontawesome;
            margin-right: 10px;
            font-size: 10px;
          }

          .MuiFormControlLabel-root {
            margin-right: 0;
            margin-bottom: 0;
          }

          .PrivateSwitchBase-root-43 {
            padding: 8px;
          }
     
          .MuiRadio-colorSecondary.Mui-checked {
            color: ${THEME_COLOR};
          }

          .MuiTypography-body1 {
            font-size: 14px;
          }

          .ecom_category::before {
            background-image: url("${Chevron_PLP_RIght}");
            background-size: 10px 20px;
            display: inline-block;
            width: 18px;
            height: 15px;
            content: "";
            background-repeat: no-repeat;
          }

          .ecom_category {
            margin-bottom: 10px;
            margin-left: 5px;
            cursor: pointer;
            font-size: 14px;
          }

          .ecom_nocategory {
            margin-bottom: 10px;
            margin-left: 5px;
            cursor: pointer;
            font-size: 12px;
          }

          .ecom_subcategory {
            margin-bottom: 10px;
            margin-left: 20px;
            cursor: pointer;
            font-size: 12px;
          }

          .subcategory_name {
            display: flex;
            align-items: center;
            margin: 0;
            margin-top: 10px;
          }

          .subcategory_name p {
            background-color: ${BLACK_COLOR};
            border: 1px solid ${BLACK_COLOR};
            height: 6px;
            border-radius: 50%;
            width: 6px;
            margin-right: 15px;
            position: relative;
            top: 7px;
          }

          .collapseBodyText{
            font-size: 12px;
            // font-weight: 500;
          }

          .collapseIndicator{
            position: absolute;
            right: 0;
            height : 0.79vw !important;
          }
          
          .seeAllLink{
            font-size: 12px;
            text-decoration: underline !important;
            margin-top: 8px;
            cursor:pointer;
          }

          .onScreenColor {
            height: 20px;
            width: 22px;
            border-radius: 50%;
            margin-right: 10px;
            border: 2px solid ${GREY_VARIANT_4}
          }
              
          
        `}
        </style>
      </div>
    </Wrapper>
  );
});

export default VerticalTabs;

{
  /* <div className="my-2">
                    <div className="mr-3">
                      <RangeSelector
                        min={
                          filter &&
                          filter.data &&
                          filter.data[0] &&
                          filter.data[0].minPrice.toFixed(2)
                        }
                        max={
                          filter &&
                          filter.data &&
                          filter.data[0] &&
                          filter.data[0].maxPrice.toFixed(2)
                        }
                        unitSymbol={filter.currencySymbol}
                        onComplete={handlePriceFilter}
                      />
                    </div>
                    <br />
                  </div> */
}

{
  /* {filterList &&
            filterList
              .filter((filter) => filter.name != "CATEGORIES")
              .map((filter, filterIndex) => (
                <TabPanel value={value} index={filterIndex}>
                  {filter.data &&
                    filter.data.map((filterValue, filterValIndex) => (
                      <div className="filter-selection-control">
                        {filter.name == PRICE_FILTER ? (
                          <div className={"price-filter"}>
                            {priceSlots &&
                              priceSlots.map((priceSlot) => (
                                <CustomCheckbox
                                  label={
                                    <span>
                                      <span className={"min-range"}>
                                        {filter.currencySymbol}{" "}
                                        {priceSlot.minPrice}
                                      </span>{" "}
                                      -
                                      <span className={"max-range"}>
                                        {filter.currencySymbol}{" "}
                                        {priceSlot.maxPrice}
                                      </span>
                                    </span>
                                  }
                                  customValue={JSON.stringify(priceSlot)}
                                  key={"filter-desk-" + filterValIndex}
                                  onCBChange={handlePriceFilterSelection}
                                  parent={filter.name}
                                />
                              ))}
                          </div>
                        ) : filter.name != COLOR_FILTER ? (
                          <CustomCheckbox
                            label={filterValue.name}
                            key={"filter-desk-" + filterValIndex}
                            onCBChange={handleFilterSelection}
                            parent={filter.name}
                          />
                        ) : (
                          <div className="d-flex align-items-center">
                            <span
                              className="onScreenColor"
                              style={{
                                background: filterValue.rgb,
                              }}
                            />
                            <CustomCheckbox
                              label={filterValue.name}
                              key={"filter-desk-" + filterValIndex}
                              onCBChange={handleFilterSelection}
                              parent={filter.name}
                            />
                          </div>
                        )}
                      </div>
                    ))}
                </TabPanel>
              ))} */
}
