import React from "react";
import _JSXStyle from "styled-jsx/style";
import Router from "next/router";
import Context from "../../../context/context";
import Wrapper from "../../../hoc/wrapper";
import { FilterLabels } from "../../../fixtures/filters/filters";
import {
  THEME_COLOR,
  WHITE_COLOR,
  NORMAL_BLACK,
  CROSS,
  RIGHTARROW,
  BebasNeue_REGULAR,
  FONT_FAMILY2,
} from "../../../lib/config";
import {
  MIN_PRICE_NAME_Q,
  MAX_PRICE_NAME_Q,
  CAT_NAME_Q,
  SUB_CAT_NAME_Q,
  SUB_SUB_CAT_NAME_Q,
  FACET_NAME_Q,
} from "../../../fixtures/filters/filter-params";

// Re-usable components
import Image from "../../../components/image/image";
import VerticalTabs from "../tabs/vertical-tabs-filters";
import CircularProgressButton from "../../../components/loader/progress-loader";
import { setLocalStorage } from "../../../lib/session";

class AllFilterDrawer extends React.Component {
  componentDidMount = () => {
    this.handleFilterSelection();
  };

  handleFilterChange = (value) => {
    let sortQuery = [];
    this.setState({ selectedValue: value });
  };

  // Show Selected Value in Checkbox
  handleFilterSelection = () => {
    const { selectedFilter } = this.props;

    setTimeout(() => {
      let selectedFilters = this.props.selectedURLFilters;

      let nonCheckBoxFilters = [
        MIN_PRICE_NAME_Q,
        MAX_PRICE_NAME_Q,
        CAT_NAME_Q,
        SUB_CAT_NAME_Q,
        SUB_SUB_CAT_NAME_Q,
      ];

      let priceFilters = [MIN_PRICE_NAME_Q, MAX_PRICE_NAME_Q];
      let isFacetFilter = false;

      selectedFilters &&
        selectedFilters.map((filter) => {
          isFacetFilter = filter.key.indexOf(FACET_NAME_Q) > -1;

          if (!nonCheckBoxFilters.includes(filter.key) && !isFacetFilter) {
            this.checkTheControlState(filter.value ? filter.value : []);
          } else if (priceFilters.includes(filter.key) && !isFacetFilter) {
            this.setState({ [filter.key]: Number(filter.value[0]) });
          } else {
            this.checkTheControlState(filter.value ? filter.value : []);
          }
        });

      const priceFilterValue = {
        minPrice: this.state?.minprice,
        maxPrice: this.state?.maxprice,
      };
      this.forwRef?.setPriceFilter(priceFilterValue);
    }, 200);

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

      const priceFilterValue = {
        minPrice: this.state?.minprice,
        maxPrice: this.state?.maxprice,
      };
      this.forwRef?.setPriceFilter(priceFilterValue);
    }
  };

  componentDidUpdate(prevProps, prevState) {
    if (prevProps.filterValue != this.props.filterValue) {
      this.handleFilterSelection();
    }
  }

  // used to wheather check or uncheck the checkbox for filters
  checkTheControlState = async (filterArray) => {
    (await filterArray) &&
      filterArray.map((filterData) => {
        if (document.getElementById(filterData)) {
          document.getElementById(filterData).setAttribute("checked", true);
        }
      });
  };

  // Reset Filter Module
  handleReset = () => {
    setLocalStorage("query", JSON.stringify([]));
    window.location.href = window.location.pathname;
  };

  // Apply Filter Module
  applyFilter = () => {
    this.props.applyMobileFilters();
    this.props.onClose();
    this.handleFilterSelection();
  };

  render() {
    const {
      onClose,
      filterList,
      productList,
      handleFilterSelection,
      height,
      filterValue,
      handleMobileTabs,
      slugData,
      setaLastActiveTab,
      selectedFilter,
      newPage,
    } = this.props;
    return (
      <Wrapper>
        <div className="filterContent">
          {/* Header Sections */}
          <div className="sticky-filter-header bg-white border-bottom">
            <div className="row filterContainer align-items-center pr-0 mx-0">
              <div className="col-3 pl-0 text-left">
                <a>
                  <Image
                    src={RIGHTARROW}
                    onClick={onClose}
                    className="filterIcons" priority
                  />
                </a>
              </div>
              <div className="col-5 text-center pr-0">
                <h5 className="title m-0">Filters</h5>
              </div>
              <div className="col-4 text-right pr-0 ">
                <a onClick={this.handleReset} className="clearText">
                  Clear Filters
                </a>
              </div>
            </div>
          </div>

          {/* Vertical Tabs and Filters */}
          <VerticalTabs
            filterList={filterList}
            handleFilterSelection={handleFilterSelection}
            filterValue={filterValue}
            handleMobileTabs={handleMobileTabs}
            lastActiveTab={this.props.lastActiveTab}
            setaLastActiveTab={setaLastActiveTab}
            ref={(ref) => (this.forwRef = ref)}
            selectedFilter={selectedFilter}
            newPage={newPage}
            filterValue1={this.props.filterValue1}
            slugData={slugData}
            handleExpandCategory={this.props.handleExpandCategory}
            innerCategory={this.props.innerCategory}
            selectedCategory={this.props.selectedCategory}
            selectedCategoryId={this.props.selectedCategoryId}
          ></VerticalTabs>

          {/* Footer Section */}
          <div className="col-12 applyBtnContainer">
            <div className="row align-items-center">
              <div className="col-6">
                {productList && (
                  <React.Fragment>
                    <span className="product-count">
                      {productList && productList.length > 0
                        ? productList.length
                        : 0}
                    </span>
                    <p className="m-0 products-message">Products Found</p>
                  </React.Fragment>
                )}
              </div>
              <div className="col-6 applyBtn">
                <CircularProgressButton
                  buttonText={"Apply"}
                  onClick={this.applyFilter}
                  type={"submit"}
                />
              </div>
            </div>
          </div>
        </div>

        <style jsx>{`
          .filterContainer :global(.filterIcons) {
            height: 14px;
          }
          :global(.applyBtn button) {
            width: 100%;
            height: 42px;
          }
          .clearText {
            font-size: 12px;
            // font-weight: 500;
          }
          .filterContent {
            width: 100vw;
            height: ${height ? height : "100vh"};
            overflowy: auto;
          }

          .sticky-filter-header {
            position: sticky;
            padding: 20px 10px;
            top: 0;
            z-index: 99;
            margin-bottom: 1px;
          }

          .applyBtnContainer {
            position: fixed;
            bottom: 0px;
            left: 0;
            right: 0;
            background: ${WHITE_COLOR};
            overflow-x: hidden;
            box-shadow: 0px 0 10px rgba(0, 0, 0, 0.2);
          }

          .products-message {
            font-size: 13px;
            color: #9599B9;
          }

          .product-count {
            //font-weight: 600;
            font-family: ${FONT_FAMILY2};
            font-size: 19px;
          }

          .filterHeading {
            margin: 0;
            color: ${NORMAL_BLACK};
          }
        `}</style>
      </Wrapper>
    );
  }
}

export default AllFilterDrawer;
