import React from "react";
import CustomizedCollapse from "../../components/collapse/collapse";
import CustomizedCollapse1 from "../../components/collapse/collapse-cat";
import StoreCollapes from "../../components/collapse/store-collapese"
import Wrapper from "../../hoc/wrapper";
// import Context from "../../context/context";
import Categories from "../filters/categories/categories";
import {
  BLACK_COLOR,
  MINUS,
  NORMAL_BLACK,
  PLUS,
  BRAND_FILTER,
  SIZE_FILTER,
  COLOR_FILTER,
  THEME_COLOR,
  COLOR_Down_arrow,
  COLOR_Up_arrow,
} from "../../lib/config";
import {
  MIN_PRICE_NAME_Q,
  MAX_PRICE_NAME_Q,
  CAT_NAME_Q,
  SUB_CAT_NAME_Q,
  SUB_SUB_CAT_NAME_Q,
  FACET_NAME_Q,
} from "../../fixtures/filters/filter-params";
import RangeSelector from "../../containers/filters/range-selector/range-selector";
import { getSubFilters } from "../../services/filterApis";
import CategoriesHierarchy from "./categories/category-hierarchy";
import { getLocalStorage, setLocalStorage } from "../../lib/session";
import Image from "../../components/image/image";

// Material - UI Components
import { withStyles } from "@material-ui/core/styles";
import MuiExpansionPanel from "@material-ui/core/ExpansionPanel";
import MuiExpansionPanelSummary from "@material-ui/core/ExpansionPanelSummary";
import MuiExpansionPanelDetails from "@material-ui/core/ExpansionPanelDetails";
import Radio from "@material-ui/core/Radio";
import RadioGroup from "@material-ui/core/RadioGroup";
import FormControlLabel from "@material-ui/core/FormControlLabel";
import FormControl from "@material-ui/core/FormControl";
import Typography from "@material-ui/core/Typography";
import Chip from "@material-ui/core/Chip";
import Paper from "@material-ui/core/Paper";
import CustomCheckbox from "../../components/checkbox/rating-checkbox";

const catData = [
  {
    name: "men",
    id: "5df840532f39cd6b2ff0b5ec",
    categoryData: [
      { name: "Sports & Fitness Store", id: "5df840632f39cd6b2ff0b62a", childCount: 0, penCount: 733 },
      { name: "Bottom wear", id: "5df840582f39cd6b2ff0b606", childCount: 10, penCount: 733 },
      { name: "Smart Watches", id: "5df840632f39cd6b2ff0b62b", childCount: 0, penCount: 733 },
      { name: "Top wear", id: "5df840572f39cd6b2ff0b5fe", childCount: 15, penCount: 733 },
      { name: "Fabrics", id: "5df840582f39cd6b2ff0b605", childCount: 0, penCount: 733 },
      { name: "Watches", id: "5df8405d2f39cd6b2ff0b61c", childCount: 6, penCount: 733 },
      { name: "Men's Grooming", id: "5df840552f39cd6b2ff0b5f7", childCount: 6, penCount: 733 },
      { name: "Smart Bands", id: "5df840632f39cd6b2ff0b62c", childCount: 0, penCount: 733 },
      { name: "Accessories", id: "5df840612f39cd6b2ff0b622", childCount: 7, penCount: 733 },
      { name: "Clothing", id: "5df840562f39cd6b2ff0b5fd", childCount: 0, penCount: 733 },
      { name: "Kurta, Pyjama & more", id: "5df840582f39cd6b2ff0b604", childCount: 0, penCount: 733 },
      { name: "Personal Care Appliances", id: "5df840632f39cd6b2ff0b62d", childCount: 3, penCount: 733 },
      { name: "Seasonal Wear", id: "5df8405a2f39cd6b2ff0b60c", childCount: 8, penCount: 733 },
      { name: "Footwear", id: "5df840532f39cd6b2ff0b5ed", childCount: 12, penCount: 733 },
      { name: "Innerwear & Sleepwear", id: "5df8405c2f39cd6b2ff0b617", childCount: 4, penCount: 733 },
      { name: "Ties, Socks, Caps & more", id: "5df840582f39cd6b2ff0b603", childCount: 5, penCount: 733 },
      { name: "Sports wear", id: "5df8405b2f39cd6b2ff0b612", childCount: 4, penCount: 733 }
    ],
    penCount: 20
  },
  {
    name: "women",
    id: "5df840642f39cd6b2ff0b631",
    categoryData: [
      { name: "Slippers & Flip- Flop's", id: "5df8406d2f39cd6b2ff0b65b", childCount: 0, penCount: 4 },
      { name: "Beauty & Grooming", id: "5df8406f2f39cd6b2ff0b662", childCount: 6, penCount: 4 },
      { name: "Jewellery", id: "5df840702f39cd6b2ff0b668", childCount: 3, penCount: 4 },
      { name: "Accessories", id: "5df840712f39cd6b2ff0b66c", childCount: 11, penCount: 4 },
      { name: "Ballerinas", id: "5df8406d2f39cd6b2ff0b65a", childCount: 0, penCount: 4 },
      { name: "Sandals", id: "5df8406b2f39cd6b2ff0b652", childCount: 6, penCount: 4 },
      { name: "Ethnic Wear", id: "5df840682f39cd6b2ff0b645", childCount: 32, penCount: 4 },
      { name: "Smart Watches", id: "5df8406d2f39cd6b2ff0b65d", childCount: 0, penCount: 4 },
      { name: "Shoes", id: "5df8406c2f39cd6b2ff0b656", childCount: 8, penCount: 4 },
      { name: "Sports Wear", id: "5df8406a2f39cd6b2ff0b650", childCount: 0, penCount: 4 },
      { name: "Swim & Beachwear", id: "5df840672f39cd6b2ff0b642", childCount: 0, penCount: 4 },
      { name: "Footwear", id: "5df8406b2f39cd6b2ff0b651", childCount: 0, penCount: 4 },
      { name: "Personal Care Appliances", id: "5df8406e2f39cd6b2ff0b65e", childCount: 3, penCount: 4 },
      { name: "Western Wear", id: "5df840652f39cd6b2ff0b633", childCount: 22, penCount: 4 },
      { name: "Party Dresses", id: "5df840682f39cd6b2ff0b644", childCount: 0, penCount: 4 },
      { name: "Lingerie & Sleepwear", id: "5df840662f39cd6b2ff0b63b", childCount: 6, penCount: 4 },
      { name: "Winter & Seasonal Wear", id: "5df840682f39cd6b2ff0b643", childCount: 0, penCount: 4 },
      { name: "Watches", id: "5df8406d2f39cd6b2ff0b65c", childCount: 0, penCount: 4 },
      { name: "Fashion", id: "61e01ac8ac03042111528225", childCount: 0, penCount: 4 }
    ],
    penCount: 20
  }
]

const multiSelectionTypes = [1, 2, 4];

const styles = (theme) => ({
  root: {
    display: "flex",
    flexWrap: "wrap",
    paddingTop: "10px",
    boxShadow: "none !important",
  },
  chip: {
    margin: theme.spacing.unit / 2,
    marginBottom: "10px",
    textTransform: "capitalize",
  },
});

const ExpansionPanel = withStyles({
  root: {
    // border: "1px solid rgba(0, 0, 0, .125)",
    boxShadow: "none",
    padding: 0,
    // borderBottom: "1px solid rgba(0,0,0,.1) !important",
    boxShadow: '1px 1px 6px #00000026!important',
    borderRadius: '13px',
    padding: "5px 15px",
    margin: '10px 0px 10px 0px!important',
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

const ExpansionTopBorder = withStyles({
  root: {
    // border: "1px solid rgba(0, 0, 0, .125)",
    boxShadow: "none",
    padding: 0,
    borderTop: "1px solid rgba(0,0,0,.1) !important",
    // boxShadow: '1px 1px 6px #00000026!important',
    // borderRadius: '20px',
    padding: "5px 0px",
    // margin: '10px 0px!important',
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

const ExpansionPanelFilter = withStyles({
  root: {
    // border: "1px solid rgba(0, 0, 0, .125)",
    boxShadow: "none",
    padding: 0,
    borderBottom: "1px solid rgba(0,0,0,.1) !important",
    // boxShadow: '1px 1px 6px #00000026!important',
    // borderRadius: '20px',
    padding: "5px 0px",
    // margin: '10px 0px!important',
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

const ExpansionPanelSummary = withStyles({
  root: {
    backgroundColor: "transparent",
    // borderBottom: "1px solid rgba(0, 0, 0, .125)",
    marginBottom: -1,
    minHeight: 20,
    padding: 0,
    '&:focus': {
      backgroundColor: "transparent !important",
    },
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

const ExpansionPanelDetails = withStyles((theme) => ({
  root: {
    padding: "10px 0",
    background: "transparent",
    margin: "1px 0px",
    flexDirection: "column",
  },
}))(MuiExpansionPanelDetails);

const CategoryExpansionPanelDetails = withStyles((theme) => ({
  root: {
    padding: "10px 0 0px",
    background: "transparent",
    margin: "1px 0px",
    flexDirection: "column",
  },
}))(MuiExpansionPanelDetails);


const FormControls = withStyles((theme) => ({
  root: {
    maxHeight: '173px',
    overflow: 'auto',
    width: '100%',
  },
}))(FormControl);

class FilterSideBar extends React.PureComponent {
  state = {
    discount: false,
    chipData: [
      { key: 0, label: "Angular" },
      { key: 1, label: "jQuery" },
      { key: 2, label: "Polymer" },
      { key: 3, label: "React" },
      { key: 4, label: "Vue.js" },
    ],
    SortBy: false,
    discountValue: [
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
    ],
    review: false,
    price: false,
    isCategory: false,
    isSubCategory: false,
    ratingValue: [
      { value: "4_5", name: "4 & Above" },
      { value: "3_5", name: "3 & Above" },
      { value: "2_5", name: "2 & Above" },
      { value: "1_5", name: "1 & Above" },
    ],
    SortValue: [
      { value: "popular_score", name: "Popularity" },
      { value: "price_desc", name: "Price - High to Low" },
      { value: "price_asc", name: "Price - Low to High" },
      { value: "newest_first", name: "Newest first" },
      // { value: "relevance", name: "Relevance" },
    ],
    sortSetValue: "popular_score"
  };

  componentDidMount = () => {
    const { selectedFilter } = this.props;
    // let ObjectMaking;
    // console.log("selectedFilters", selectedFilter)
    // ObjectMaking = selectedFilter.map((items) => (
    //   items.key == "bid" ? 
    // )
    // )

    setTimeout(() => {
      let selectedFilters = this.props.selectedURLFilters;
      let nonCheckBoxFilters = [
        MIN_PRICE_NAME_Q,
        MAX_PRICE_NAME_Q,
        CAT_NAME_Q,
        SUB_CAT_NAME_Q,
        SUB_SUB_CAT_NAME_Q,
      ];
      this.setState({ appliedFilter: JSON.parse(getLocalStorage("query")) })
      let priceFilters = [MIN_PRICE_NAME_Q, MAX_PRICE_NAME_Q];
      let isFacetFilter = false;

      selectedFilters &&
        selectedFilters.map((filter) => {
          isFacetFilter = filter.key.indexOf(FACET_NAME_Q) > -1;
          if (!nonCheckBoxFilters.includes(filter.key) && !isFacetFilter) {
            this.checkTheControlState(filter.value ? filter.value : []);
          } else if (priceFilters.includes(filter.key) && !isFacetFilter) {
            this.setState({ [filter.key]: filter.value[0] });
          } else {
            this.checkTheControlState(filter.value ? filter.value : []);
          }
        });
    }, 2000);

    if (selectedFilter?.length > 0) {
      let isFacetFilter = false;
      let priceFilters = [MIN_PRICE_NAME_Q, MAX_PRICE_NAME_Q];

      selectedFilter &&
        selectedFilter.map((filter) => {
          isFacetFilter = filter.key.indexOf(FACET_NAME_Q) > -1;
          if (priceFilters.includes(filter.key) && !isFacetFilter) {
            this.setState({ [filter.key]: filter.value[0] });
          }
        });
    }
  };

  // used to wheather check or uncheck the checkbox for filters
  checkTheControlState = (filterArray) => {
    filterArray &&
      filterArray.map((filterData) => {
        if (document.getElementById(filterData)) {
          document.getElementById(filterData).setAttribute("checked", true);
        }
      });
  };

  // Clear Filter Module
  clearFilter = () => {
    this.props.handleFilterClear();
    this.setState({ sortSetValue: "popular_score", DiscountSet: "" });
  };

  // Discount Module
  handleDiscount = () => {
    this.setState({
      discount: !this.state.discount,
    });
  };

  // Review Module
  handleReview = () => {
    this.setState({
      review: !this.state.review,
    });
  };
  handlePrice = () => {
    this.setState({
      price: !this.state.price,
    });
  };
  handleisCategory = () => {
    this.setState({
      isCategory: !this.state.isCategory,
    });
  };
  handleisSubCategory = (data) => {
    if (this.state.subCategory === data) {
      this.setState({
        subCategory: "",
      });
    } else {
      this.setState({
        subCategory: data,
      });
    }
  };
  handleSort = () => {
    this.setState({
      SortBy: !this.state.SortBy,
    })
  }
  // Send Discount Module data to PLP for Fitler
  handleDiscountChange = (name, event) => {
    this.props.handleFilterSelection(name, event);
    this.setState({ DiscountSet: event.target.value })
  };
  handleSortFilter = (name, event) => {
    this.setState({ sortSetValue: event.target.value })
    this.props.handleFilterSelection(name, event);
  }
  handleDelete = (key, vlaue, type) => () => {
    // this.setState((state) => {
    //   const chipData = [...state.chipData];
    //   const chipToDelete = chipData.indexOf(data);
    //   chipData.splice(chipToDelete, 1);
    //   return { chipData };
    // });
    if (type == "discount") {
      this.setState({ DiscountSet: '' })
    }
    if (key == "sort") {
      this.setState({ sortSetValue: "popular_score" })
    }
    this.props.handleDeletFunction(key, vlaue)
  };

  render() {
    const {
      filterList,
      handleFilterSelection,
      handleSeeAllFilters,
      handlePriceFilter,
      isBrandPage,
      handleChange,
      expanded,
      filterValue,
      classes,
      SelectionFilter,
      handleClear,
      selectedFilter,
    } = this.props;
    const { maxprice, minprice, discount, discountValue, review, ratingValue, SortBy, SortValue, isCategory, isSubCategory, appliedFilter, price } =
      this.state;
    const Visiblityfilter = selectedFilter.filter((data) => data.key != "minprice" && data.key != "maxprice")
    const isChecked = (filterName, filterValue) => {
      const { selectedFilter } = this.props;

      let checked;

      selectedFilter?.length > 0
        ? selectedFilter.map((data) => {
          if (data.key.indexOf(`ratingFilter`) > -1) {
            let filterIndex = data.value.findIndex(
              (value) => value.toLowerCase() == filterValue
            );

            filterIndex > -1 ? (checked = true) : (checked = false);
          }
        })
        : "";

      return checked;
    };
    return (
      <Wrapper>
        {/* <Context.Consumer>
          {(context) => {
            return ( */}
        <div>
          {isBrandPage && (
            <p className="refineHeaderBrands">{"Categories"}</p>
          )}
          <div className="filterContainer">
            {/* {categoryFilterData ? <hr /> : ""} */}

            <Wrapper>
              {Visiblityfilter.length > 0 ?
                <div className="col-12 py-3 pb-2 filterBgBox" style={{ padding: '0px 12px' }}>

                  <div className="row m-0">
                    <div className="col-6 px-0">
                      <h6 className="m-0 h6tag">FILTERS</h6>
                    </div>

                    <div className="col-6 text-right pr-0">
                      {Visiblityfilter.length > 0 ? (
                        <a
                          className="clear_filter"
                          onClick={this.clearFilter}
                        >
                          Clear All
                        </a>
                      ) : (
                        ""
                      )}
                    </div>
                  </div>
                  {selectedFilter && selectedFilter.length > 0 ? (
                    <Paper className={classes.root}>
                      {selectedFilter &&
                        selectedFilter.map((data, index) =>
                          data.key == "minprice" || data.key == "maxprice" ? "" :

                            data.key == "sort" ? (
                              data.value.map((items, index) => (
                                <Chip
                                  key={index}
                                  label={items == "price_asc" ? "Price - Low to High" :
                                    items == "price_desc" ? "Price - High to Low" :
                                      items == "newest_first" ? "Newest first" :
                                        items == "popular_score" ? "Popularity" :
                                          items}
                                  onDelete={this.handleDelete(data.key, items, "discount")}
                                  className={classes.chip}
                                />
                              ))
                            ) : (
                              data.key == "discountFilter" ?
                                data.value.map((items, index) => (
                                  <Chip
                                    key={index}
                                    label={items == "5_100" ? "5% and above" :
                                      items == "10_100" ? "10% and above" :
                                        items == "20_100" ? "20% and above" :
                                          items == "30_100" ? "30% and above" :
                                            items == "40_100" ? "40% and above" :
                                              items == "50_100" ? "50% and above" :
                                                items == "60_100" ? "60% and above" :
                                                  items == "70_100" ? "70% and above" :
                                                    items == "80_100" ? "80% and above" :
                                                      items == "90_100" ? "90% and above" :
                                                        items}
                                    onDelete={this.handleDelete(data.key, items, "discount")}
                                    className={classes.chip}
                                  />
                                ))
                                :
                                data.key == "ratingFilter" ?
                                  data.value.map((items, index) => (
                                    <Chip
                                      key={index}
                                      label={items == "1_5" ? "1 & Above" : items == "2_5" ? "2 & Above" : items == "3_5" ? "3 & Above" : items == "4_5" ? "4 & Above" : items}
                                      onDelete={this.handleDelete(data.key, items)}
                                      className={classes.chip}
                                    />
                                  ))
                                  :
                                  data.key == "bid" ? data.value.map((items, index) => (
                                    <Chip
                                      key={index}
                                      label={this.props.BrandData?.[index]}
                                      onDelete={this.handleDelete(data.key, items)}
                                      className={classes.chip}
                                    />
                                  )) :
                                    data.value.map((items, index) => (
                                      <Chip
                                        key={index}
                                        label={items}
                                        onDelete={this.handleDelete(data.key, items)}
                                        className={classes.chip}
                                      />
                                    ))

                            )
                        )}
                    </Paper>
                  ) : (
                    " "
                  )}
                </div>
                : ""}

              <ExpansionPanel
                square
                expanded={SortBy ? true : false}
                onChange={() => this.handleSort("CUSTOMER RATINGS")}
              >
                <ExpansionPanelSummary
                  aria-controls="panel1d-content"
                  id="panel1d-header"
                >
                  <Typography className="collapseHeading">
                    {"SORT BY"}
                    {SortBy == true ? (
                      <Image
                        src={COLOR_Down_arrow}
                        alt="Minus-Icon"
                        // height="12px"
                        className="collapseIndicator"
                        priority
                      />
                    ) : (
                      <Image
                        src={COLOR_Up_arrow}
                        alt="Plus-Icon"
                        // height="12px"
                        className="collapseIndicator"
                        priority
                      />
                    )}
                  </Typography>
                </ExpansionPanelSummary>

                <ExpansionPanelDetails
                  style={{ flexDirection: "column" }}
                >
                  <Typography className="collapseBodyText">
                    <FormControl component="fieldset">
                      <RadioGroup
                        aria-label="rating-filter"
                        name="rating-filter"
                        // value={currentPrice}
                        onChange={(event) =>
                          this.handleSortFilter("sort", event)
                        }
                      >
                        {SortValue && SortValue.length > 0
                          ? SortValue.map((rating, ratingIndex) => (
                            <FormControlLabel
                              key={"rating-desk-price" + ratingIndex}
                              value={rating.value}
                              className="sortTitle"
                              control={
                                <Radio
                                  checked={
                                    rating.value == this.state.sortSetValue
                                  }
                                />
                              }
                              label={rating.name}
                            />
                          ))
                          : ""}
                      </RadioGroup>
                    </FormControl>
                  </Typography>
                </ExpansionPanelDetails>
              </ExpansionPanel>
              <div className="filterBgBox" style={{ padding: '0px 15px' }}>
                {filterList && filterList.length > 0
                  ? filterList.map((filter, filterIndex) =>
                    multiSelectionTypes.includes(filter.selType) &&
                      (filter.name == "CATEGORY") ? ( // handle attributes specially
                        // this.props.slugData && this.props.slugData.length !== 9 ? (
                          <div className="">
                            {/* Customer Review Radio Button Module */}
                            {this.props.slugData[1] !== "search" && <CustomizedCollapse1
                              filterName={filter.name}
                              // filterData={filter.data}
                              showItems={filter.showItems}
                              key={"main-filter-" + filterIndex}
                              handleFilterSelection={handleFilterSelection}
                              handleSeeAllFilters={handleSeeAllFilters}
                              handlePriceFilter={handlePriceFilter}
                              handleChange={handleChange}
                              expanded={expanded}
                              filterData={this.props.filterValue1}
                              {...filter}
                              handleClear={handleClear}
                              selectedFilter={selectedFilter}
                              slugData={this.props.slugData}
                              handleExpandCategory={
                                this.props.handleExpandCategory
                              }
                              selectedCategoryId={this.props.selectedCategoryId}
                              innerCategory={this.props.innerCategory}
                              selectedCategory={this.props.selectedCategory}
                            />}
                            {/* <ExpansionPanelFilter
                            square
                            expanded={isCategory ? true : false}
                            onChange={() => this.handleisCategory("PRICE")}
                          >
                            <ExpansionPanelSummary
                              aria-controls="panel1d-content"
                              id="panel1d-header"
                            >
                              <Typography className="collapseHeading">
                                {"CATEGORY"}
                                {isCategory == true ? (
                                  <Image
                                    src={MINUS}
                                    alt="Minus-Icon"
                                    height="12px"
                                    className="collapseIndicator"
                                  />
                                ) : (
                                  <Image
                                    src={PLUS}
                                    alt="Plus-Icon"
                                    height="12px"
                                    className="collapseIndicator"
                                  />
                                )}
                              </Typography>
                            </ExpansionPanelSummary>

                            <CategoryExpansionPanelDetails  
                              style={{ flexDirection: "column" }}
                            >
                              <Typography className="collapseCategorySection">

                                {catData.map((data, index) => (
                                  <ExpansionTopBorder
                                    square
                                    expanded={this.state.subCategory === data.id}
                                    onChange={() => this.handleisSubCategory(data.id)}
                                    key={index}
                                  >
                                    <ExpansionPanelSummary
                                      aria-controls="panel1d-content"
                                      id="panel1d-header"
                                    >
                                      <Typography className="CategorycollapseHeading">
                                        <div className="d-flex w-100">
                                          <CustomCheckbox
                                            label={data.name}
                                            key={"filter-desk-" + index}
                                            parent={"ratingFilter"}
                                            RatingName={data.name}
                                            penCount={data.penCount}
                                            checked={isChecked("ratingFilter",data.name)}
                                          />
                                          {this.state.subCategory === data.id == true ? (
                                            <Image
                                              src={MINUS}
                                              alt="Minus-Icon"
                                              height="12px"
                                              className="subcollapseIndicator"
                                            />
                                          ) : (
                                            <Image
                                              src={PLUS}
                                              alt="Plus-Icon"
                                              height="12px"
                                              className="subcollapseIndicator"
                                            />
                                          )}
                                        </div>
                                      </Typography>
                                    </ExpansionPanelSummary>

                                    <CategoryExpansionPanelDetails
                                      style={{ flexDirection: "column" }}
                                    >
                                      <Typography className="collapseBodyText">
                                        {data.categoryData.map((subCatData, index) => (
                                          <div className="px-2" key={index}>
                                            <CustomCheckbox
                                              label={subCatData.name}
                                              key={"filter-desk-" + index}
                                              parent={"ratingFilter"}
                                              RatingName={subCatData.name}
                                              penCount={subCatData.penCount}
                                              checked={isChecked("ratingFilter",subCatData.name)}
                                            />
                                          </div>
                                        ))}
                                      </Typography>
                                    </CategoryExpansionPanelDetails>
                                  </ExpansionTopBorder>
                                ))}

                              </Typography>
                            </CategoryExpansionPanelDetails>
                          </ExpansionPanelFilter> */}
                          </div>
                        // ) : ""
                    ) : filter.name == "PRICE" ? (
                      <div className="">
                        {/* <p className="filterPriceTag">PRICE</p> */}
                        {/* <div className="border-bottom pb-2" /> */}
                        {/* Customer Review Radio Button Module */}
                        <ExpansionPanelFilter
                          square
                          expanded={price ? true : false}
                          onChange={() => this.handlePrice("PRICE")}
                        >
                          <ExpansionPanelSummary
                            aria-controls="panel1d-content"
                            id="panel1d-header"
                          >
                            <Typography className="collapseHeading">
                              {"PRICE"}
                              {price == true ? (
                                <Image
                                  src={MINUS}
                                  alt="Minus-Icon"
                                  height="12px"
                                  className="collapseIndicator" priority
                                />
                              ) : (
                                <Image
                                  src={PLUS}
                                  alt="Plus-Icon"
                                  height="12px"
                                  className="collapseIndicator" priority
                                />
                              )}
                            </Typography>
                          </ExpansionPanelSummary>

                          <ExpansionPanelDetails
                            style={{ flexDirection: "column" }}
                          >
                            <Typography className="collapseBodyText">
                              <div className="px-2 priceRangeSelector webPriceSelector">
                                <RangeSelector
                                  min={
                                    minprice ||
                                    filter?.data[0]?.minPrice?.toFixed(2)
                                  }
                                  max={
                                    maxprice ||
                                    filter?.data[0]?.maxPrice?.toFixed(2)
                                  }
                                  unitSymbol={filter.currency}
                                  onComplete={handlePriceFilter}
                                  sliderClassName="sliderMainSection"
                                />
                              </div>
                            </Typography>
                          </ExpansionPanelDetails>
                        </ExpansionPanelFilter>
                      </div>
                    ) : filter.name == "DISCOUNT RANGE" ? (
                       this.props.slugData[1] !== "offers" ? (
                        <div className="">
                          {/* Discount Radio Button Module */}
                          <ExpansionPanelFilter
                            square
                            expanded={discount ? true : false}
                            onChange={() => this.handleDiscount("DISCOUNT RANGE")}
                          >
                            <ExpansionPanelSummary
                              aria-controls="panel1d-content"
                              id="panel1d-header"
                            >
                              <Typography className="collapseHeading">
                                {"DISCOUNT RANGE"}
                                {discount == true ? (
                                  <Image
                                    src={MINUS}
                                    alt="Minus-Icon"
                                    height="12px"
                                    className="collapseIndicator" priority
                                  />
                                ) : (
                                  <Image
                                    src={PLUS}
                                    alt="Plus-Icon"
                                    height="12px"
                                    className="collapseIndicator" priority
                                  />
                                )}
                              </Typography>
                            </ExpansionPanelSummary>

                            <ExpansionPanelDetails
                              style={{ flexDirection: "column" }}
                            >
                              <Typography className="collapseBodyText">
                                <FormControls component="fieldset" className="fieldsetGroup">
                                  <RadioGroup
                                    aria-label="discount-filter"
                                    name="discount-filter"
                                    // value={currentPrice}
                                    onChange={(event) => {
                                      this.handleDiscountChange(
                                        "discountFilter",
                                        event
                                      )
                                    }
                                    }
                                  >
                                    {discountValue && discountValue.length > 0
                                      ? discountValue.map(
                                        (discount, discountIndex) => (
                                          <FormControlLabel
                                            key={
                                              "discount-desk-price" + discountIndex
                                            }
                                            value={discount.value}
                                            control={
                                              <Radio
                                                checked={
                                                  discount.value ==
                                                  this.state.DiscountSet
                                                }
                                              />
                                            }
                                            label={discount.name}
                                          />
                                        )
                                      )
                                      : ""}
                                  </RadioGroup>
                                </FormControls>
                              </Typography>
                            </ExpansionPanelDetails>
                          </ExpansionPanelFilter>
                        </div>
                       ) : ""
                    ) : filter.name == "CUSTOMER RATINGS" ? (
                      <div className="">
                        {/* Customer Review Radio Button Module */}
                        <ExpansionPanelFilter
                          square
                          expanded={review ? true : false}
                          onChange={() => this.handleReview("CUSTOMER RATINGS")}
                        >
                          <ExpansionPanelSummary
                            aria-controls="panel1d-content"
                            id="panel1d-header"
                          >
                            <Typography className="collapseHeading">
                              {"CUSTOMER RATINGS"}
                              {review == true ? (
                                <Image
                                  src={MINUS}
                                  alt="Minus-Icon"
                                  height="12px"
                                  className="collapseIndicator" priority
                                />
                              ) : (
                                <Image
                                  src={PLUS}
                                  alt="Plus-Icon"
                                  height="12px"
                                  className="collapseIndicator" priority
                                />
                              )}
                            </Typography>
                          </ExpansionPanelSummary>

                          <ExpansionPanelDetails
                            style={{ flexDirection: "column" }}
                          >
                            <Typography className="collapseBodyText">
                              <FormControls component="fieldset" className="fieldsetGroup">
                                {/* <RadioGroup
                                        aria-label="rating-filter"
                                        name="rating-filter"
                                        // value={currentPrice}
                                        onChange={(event) =>
                                          this.handleDiscountChange("ratingFilter", event)
                                        }
                                      > */}
                                {ratingValue && ratingValue.length > 0
                                  ? ratingValue.map((rating, ratingIndex) => (
                                    // <FormControlLabel
                                    //   key={"rating-desk-price" + ratingIndex}
                                    //   value={rating.value}
                                    //   control={
                                    //     <Radio
                                    //     // checked={
                                    //     //   JSON.stringify(priceSlot) ==
                                    //     //   JSON.stringify(currentPrice)
                                    //     // }
                                    //     />
                                    //   }
                                    //   label={rating.name}
                                    // />
                                    <CustomCheckbox
                                      label={rating.value}
                                      key={"filter-desk-" + ratingIndex}
                                      onCBChange={handleFilterSelection}
                                      parent={"ratingFilter"}
                                      RatingName={rating.name}
                                      checked={isChecked("ratingFilter", rating.value)}
                                    />
                                  ))
                                  : ""}
                                {/* </RadioGroup> */}
                              </FormControls>
                            </Typography>
                          </ExpansionPanelDetails>
                        </ExpansionPanelFilter>
                      </div>
                    ) : filter.name == "Attributes" ? (
                      filter.data &&
                      filter.data.map(
                        (attributeFilter, attributeFilterIndex) => (
                          <CustomizedCollapse
                            filterName={attributeFilter.name}
                            filterData={attributeFilter.data}
                            showItems={filter.showItems}
                            key={
                              "attribute-filter-" + attributeFilterIndex
                            }
                            handleFilterSelection={handleFilterSelection}
                            handleSeeAllFilters={handleSeeAllFilters}
                            handlePriceFilter={handlePriceFilter}
                            {...filter}
                            handleClear={handleClear}
                            selectedFilter={selectedFilter}
                          />
                        )
                      )
                    ) : this.props.isStore ?
                        filter.name != "Attributes" ? ( // handle attributes specially
                          <StoreCollapes
                            filterName={filter.name}
                            // filterData={filter.data}
                            showItems={filter.showItems}
                            key={"main-filter-" + filterIndex}
                            handleFilterSelection={handleFilterSelection}
                            handleSeeAllFilters={handleSeeAllFilters}
                            handlePriceFilter={handlePriceFilter}
                            handleChange={handleChange}
                            expanded={expanded}
                            filterData={filterValue}
                            {...filter}
                            handleClear={handleClear}
                            selectedFilter={selectedFilter}
                            newData={this.props.newData}
                            filterNameApplied={this.props.filterNameApplied}
                          />
                        ) : (
                          ""
                        )
                        :
                        filter.name != "Attributes" && (this.props.slugData[1] !== "brands" && (this.props.slugData[3] !== "Brands" && this.props.slugData[3] !== "search")) ? ( // handle attributes specially
                          <CustomizedCollapse
                            filterName={filter.name}
                            // filterData={filter.data}
                            showItems={filter.showItems}
                            key={"main-filter-" + filterIndex}
                            handleFilterSelection={handleFilterSelection}
                            handleSeeAllFilters={handleSeeAllFilters}
                            handlePriceFilter={handlePriceFilter}
                            handleChange={handleChange}
                            expanded={expanded}
                            filterData={filterValue}
                            {...filter}
                            handleClear={handleClear}
                            selectedFilter={selectedFilter}
                            newData={this.props.newData}
                            filterNameApplied={this.props.filterNameApplied}
                          />
                        ) : (
                          ""
                        )
                  )
                  : ""}
              </div>
            </Wrapper>
          </div>
        </div>
        {/* );
          }}
        </Context.Consumer> */}
        <style>
          {`
            /* Track */
            .fieldsetGroup::-webkit-scrollbar-track { 
              background: #E6E6E6; 
              border-radius: 10px;
            }

            .priceRangeSelector{
              overflow: hidden;
              height: 52px;
            }

            // .webPriceSelector > div{
            //   width: 75%;
            //   margin: auto;
            // }

            /* Handle */
            .fieldsetGroup::-webkit-scrollbar-thumb {
              background:  #acacac; 
              border-radius: 10px;
            }

            /* Handle on hover */
            .fieldsetGroup::-webkit-scrollbar-thumb:hover {
              background: #555555; 
            }

            .sortTitle span{
              font-weight: 100!important;
            }
            
            .filterPriceTag {
              margin: 0;
              // font-weight: 500;
              font-size: 0.856vw;
              width: 100%;
              display: flex;
              align-items: center;
              text-transform: uppercase;
              margin-bottom: 10px;
            }

            .filterBgBox{
              box-shadow: 1px 1px 6px #00000026;
              border-radius: 13px;
              margin: 10px 0px;
              // margin-left: 8px;
            }

            .filterContainer{
              padding: 0px 8px;
            }

            .MuiExpansionPanelSummary-root {
              padding: 0;
            }

            .MuiPaper-elevation1 {
              box-shadow: none;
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
              font-size: 13px;
              // font-weight: 500;
              font-family: inherit;
            }

            .collapseBodyText{
              font-size: 12px;
              // font-weight: 500;
            }

            .collapseIndicator{
              position: absolute;
              right: 0;
               width: 12px;
              // height : 0.79vw !important;
            }

            .subcollapseIndicator{
              // position: absolute;
              right: 0;
              margin: 5px 0px;
               width: 12px;
              // height : 0.79vw !important;
            }

            .CategorycollapseHeading {
              display: flex;
              width: 100%;
            }

            .CategorycollapseHeading .container{
              margin-bottom: 0!important;
            }

            .filter_shimmer {
              margin-top: 50px;
            }

            .clear_filter {
              color: ${THEME_COLOR} !important;
              font-size: 13px; 
              cursor: pointer;
            }
            
            .main-category-link {
              display: block;
              font-size: 13px;
              // font-weight: 500;
              color: #696868;
              margin: 8px 0px 8px 0;
            }
            .h6tag{
              font-size : 0.856vw !important;
              //font-weight: 900;
            }
            .main-category-link::before {
              content: "";
              font-family: fontawesome;
              margin-right: 10px;              
              font-size: 13px;
              //font-weight: 600;
            }
            :global(.filterBgBox .MuiPaper-root){
              background-color: transparent !important;
            
            }
            .main-category-link:hover {
              color: ${BLACK_COLOR};
            }

            .refineHeaderBrands{
              border-bottom: 2px solid;
              border-width: 0px;
              position: relative;
              font-size: 15px;
              text-transform: uppercase;
              //font-weight: 600;
                font-size: 15px;
                margin-bottom: 35px;
            }

            p.refineHeaderBrands:after {
              content: "";
              height: 2px;
              width: 15%;
              background: #403f3f;
              position: absolute;
              bottom: -12px;
              left: 0;
            }

            hr{
              margin: 10px 0px;
            }

            
        `}
        </style>
      </Wrapper>
    );
  }
}

export default withStyles(styles)(FilterSideBar);

// let categoryFilterIndex =
// filterList && filterList?.length > 0
//   ? filterList.findIndex((filter) => filter.name === "CATEGORIES")
//   : "";

// let categoryFilterData =
// categoryFilterIndex > -1 ? filterList[categoryFilterIndex] : null;

/* {categoryFilterData &&
                    categoryFilterData.data &&
                    categoryFilterData.data.map((filter, filterIndex) => (
                      <div>
                        <Wrapper>
                          <CustomLink
                            href={
                              getCookie("flowtype") == 1
                                ? `${PROD_LIST_PAGE_CANNABIS}/${CAT_URL}/${filter.name}`
                                : `${PROD_LIST_PAGE}/${CAT_URL}/${filter.name}`
                            }
                          >
                            <a
                              className="main-category-link"
                              key={"cat-filter" + filterIndex}
                            >
                              {filter.name}
                            </a>
                          </CustomLink>

                          Category Module
                          {showCategoryHierarchy ? (
                            <CategoriesHierarchy
                              slugData={slugData}
                              level={2}
                              filterValue={filter.name}
                            />
                          ) : (
                            ""
                          )}
                        </Wrapper>
                      </div>
                    ))} */
  