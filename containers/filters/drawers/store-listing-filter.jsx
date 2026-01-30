// Main react Components
import React from "react";
import _JSXStyle from "styled-jsx/style";
// import Context from "../../../context/context";

// Wrapper Components
import Wrapper from "../../../hoc/wrapper";
import { FilterLabels } from "../../../fixtures/filters/filters";

// Img && Color
import {
  THEME_COLOR,
  WHITE_COLOR,
  NORMAL_BLACK,
  CROSS,
} from "../../../lib/config";

// Services Components
import {
  MIN_PRICE_NAME_Q,
  MAX_PRICE_NAME_Q,
  CAT_NAME_Q,
  SUB_CAT_NAME_Q,
  SUB_SUB_CAT_NAME_Q,
  FACET_NAME_Q
} from "../../../fixtures/filters/filter-params";

// Imported Components
import Image from "../../../components/image/image";
import VerticalTabs from "../tabs/store-listing-vertical-tabs-filter";

class AllFilterDrawer extends React.Component {
  handleFilterChange = value => {
    let sortQuery = [];
    this.setState({ selectedValue: value });
  };

  applyFilter = () => {
    // this.props.applyMobileFilters();
    this.props.onClose();
    // this.handleFilterSelection();
  };

  // used to wheather check or uncheck the checkbox for filters
  checkTheControlState = filterArray => {
    filterArray &&
      filterArray.map(filterData => {
        if (document.getElementById(filterData)) {
          document.getElementById(filterData).setAttribute("checked", true);
        }
      });
  };
  
  handleFilterSelection = () => {
    setTimeout(() => {
      let selectedFilters = this.props.selectedURLFilters;

      let nonCheckBoxFilters = [
        MIN_PRICE_NAME_Q,
        MAX_PRICE_NAME_Q,
        CAT_NAME_Q,
        SUB_CAT_NAME_Q,
        SUB_SUB_CAT_NAME_Q
      ];

      let priceFilters = [MIN_PRICE_NAME_Q, MAX_PRICE_NAME_Q];
      let isFacetFilter = false;

      selectedFilters &&
        selectedFilters.map(filter => {
          isFacetFilter = filter.key.indexOf(FACET_NAME_Q) > -1;

          if (!nonCheckBoxFilters.includes(filter.key) && !isFacetFilter) {
            this.checkTheControlState(filter.value ? filter.value : []);
          } else if (priceFilters.includes(filter.key) && !isFacetFilter) {
            this.setState({ [filter.key]: filter.value[0] });
          } else {
            this.checkTheControlState(filter.value ? filter.value : []);
          }
        });
    }, 100);
  };

  handleReset = () => window.location.reload();

  componentDidMount = () => {
    this.handleFilterSelection();
  };

  render() {
    let filterData = FilterLabels.map((filter, filterIndex) => ({
      label: filter,
      value: filterIndex + 1
    }));

    const {
      onClose,
      filterList,
      height,
      productList,
      handleFilterSelection,
      handleFilterSlider,
      handleOrderType,
      handleSortFilter,
      handleCuisinesFilter,
      ratingValue,
      priceValue,
    } = this.props;

    return (
      // <Context.Consumer>
      //   {context => {
      //     const { locale, rendered } = context;
      //     return (
            <Wrapper>
              <div className="filterContent">
                {/* Header Sections */}
                <div className="sticky-filter-header">
                  <div className="row filterContainer align-items-center pr-0 mx-0">
                    <div className="col-6 pl-2 text-left pr-0">
                      <h5 className="title m-0">Sort / Filter</h5>
                    </div>
                    <div className="col-6 text-right">
                      <a>
                        <Image
                          src={CROSS}
                          onClick={onClose}
                          className="filterIcons" priority
                        />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Vertical Tabs and Filters */}
                <VerticalTabs
                  CostRange={this.props.CostRange}
                  filterList={filterList}
                  handleFilterSelection={handleFilterSelection}
                  value={this.props.value}
                  ratingValue={ratingValue}
                  priceValue={priceValue}
                  cuisinesFilterList={this.props.cuisinesFilterList}
                  searchKey={this.props.searchKey}
                  handlesetState={this.props.handlesetState}
                  filteredCuisines={this.props.filteredCuisines}
                  handleFilterSlider={handleFilterSlider}
                  handleOrderType={handleOrderType}
                  handleCuisinesFilter={handleCuisinesFilter}
                  handleSortFilter={handleSortFilter}
                  searchCuisines={this.props.searchCuisines}
                  orderTypeArr={this.props.orderTypeArr}
                  organizeBy={this.props.organizeBy}
                  searchCuisines={this.props.searchCuisines}
                ></VerticalTabs>

                {/* Footer Section */}
                <div className="col-12 applyBtnContainer">
                  <div className="row align-items-center">
                    <div className="col-6 pl-4">
                      <a
                        onClick={this.handleReset}
                        className="fontClass"
                      >
                        Clear All
                      </a>
                    </div>
                    <div className="col-6">
                      <button
                        type="button"
                        className="applyBtn fontClass"
                        onClick={this.applyFilter}
                      >
                        Apply
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <style jsx>{`
                .fontClass {
                  font-size: 14px;
                  //font-weight: 600;
                  text-transform: UPPERCASE;
                }
                .title {
                  //font-weight: 600;
                }
                 .filterContainer :global(.filterIcons) {
                  height: 14px;
                  margin: 0 8px;
                }

                .filterContent {
                  width: 100vw;
                  height: ${height ? height : "100vh" };
                  overflowy: auto;
                }
                .sticky-filter-header {
                  padding: 20px 10px;
                  background: ${THEME_COLOR};
                  position: fixed;
                  z-index: 10;
                  width: 100%;
                  background: ${WHITE_COLOR};
                  border-bottom: 2px dashed #e3e3e3
                }

                .applyBtnContainer {
                  position: fixed;
                  bottom: 0px;
                  left: 0;
                  right: 0;
                  padding: 10px 10px;
                  background: ${WHITE_COLOR};
                  overflow-x: hidden;
                  box-shadow: 0px 0 10px rgba(0, 0, 0, 0.2);
                  z-index: 9999;
                }

                .products-message {
                  font-size: 13px;
                }

                .product-count{
                  //font-weight: 600;
                }

                .applyBtn {
                  background: #ffcd00;
                  color: ${THEME_COLOR};
                  border: none;
                  padding: 8px;
                  width: 100%;
                }

                .filterHeading {
                  margin: 0;
                  color: ${NORMAL_BLACK};
                }
              `}</style>
            </Wrapper>
      //     );
      //   }}
      // </Context.Consumer>
    );
  }
}

export default AllFilterDrawer;
