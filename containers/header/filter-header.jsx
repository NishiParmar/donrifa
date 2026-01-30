import React from "react";
import _JSXStyle from "styled-jsx/style";
import { connect } from "react-redux";
// import Context from "../../context/context";
import Wrapper from "../../hoc/wrapper";
import SortFilterDrawer from "../filters/drawers/sort-filter";
import AllFilterDrawer from "../filters/drawers/all-filter";
import Image from "../../components/image/image";
import MainDrawer from "../../components/Drawer/Drawer";
import BottomDrawer from "../../components/Drawer/bottom-drawer";
import { getCartAction } from "../../redux/actions/cart/cart";
import {
  SORT_ICON,
  FILTER_ICON,
  WHITE_COLOR,
  NORMAL_BLACK,
  FILTER_TO,
} from "../../lib/config";

class FilterHeader extends React.Component {
  state = {
    sortFilter: false,
    allFilter: false,
    lastActiveTab: 0,
  };

  componentDidMount() {
    this.props.dispatch(getCartAction()); // Get Cart Action
  }

  // Open / Close Filter
  handleFitler = () => {
    this.setState({ sortFilter: !this.state.sortFilter });
  };

  // Set last Tab Active Index
  setaLastActiveTab = (tabNumber) => {
    this.setState({
      lastActiveTab: tabNumber,
    });
  };

  // Open / Close All Filter Drawer
  handleAllFilter = () => {
    this.setState({ allFilter: !this.state.allFilter });
  };

  render() {
    const { sortFilter, allFilter } = this.state;
    const {
      handleSortFilter,
      handleFilterSelection,
      handleCategoriesFilter,
      filterList,
      productList,
      applyMobileFilters,
      selectedURLFilters,
      filterSelectionData,
      handleMobileTabs,
      filterValue,
      handlePriceFilter,
    } = this.props;

    // sort filters
    const SortFilterContent = (
      <SortFilterDrawer
        onClose={this.handleFitler}
        handleSortFilter={handleSortFilter}
      />
    );

    // other filters
    const AllFilterContent = (
      <AllFilterDrawer
        onClose={this.handleAllFilter}
        handleSortFilter={handleSortFilter}
        filterList={filterList}
        productList={productList}
        handleFilterSelection={handleFilterSelection}
        applyMobileFilters={applyMobileFilters}
        selectedURLFilters={selectedURLFilters}
        handleMobileTabs={handleMobileTabs}
        filterValue={filterValue}
        handlePriceFilter={handlePriceFilter}
        lastActiveTab={this.state.lastActiveTab}
        setaLastActiveTab={this.setaLastActiveTab}
        handleCategoriesFilter={handleCategoriesFilter}
        filterSelectionData={filterSelectionData}
        savingValue={this.props.savingValue}
      />
    );

    return (
      // <Context.Consumer>
      //   {(context) => {
      //     const { locale, rendered } = context;
      //     return (
            <Wrapper>
              <div className="sticky-mobile-header">
                <div className="row mx-0 filterContainer">
                  <div className="col">
                    <p className={"filterName sortFilter"}>
                      <a onClick={this.handleFitler}>
                        <Image src={SORT_ICON} className="filterIcons" priority/>
                        {"Sort"}
                      </a>
                    </p>
                  </div>
                  <div className="col">
                    <p className={"filterName"}>
                      <a onClick={this.handleAllFilter}>
                        <Image src={FILTER_ICON} className="filterIcons" priority/>
                        {"Filter"} (
                        {Object.keys(filterSelectionData).length})
                      </a>
                    </p>
                  </div>
                </div>
              </div>

              {/* Sort Filter Drawer */}
              <BottomDrawer open={sortFilter} onClose={this.handleFitler}>
                {SortFilterContent}
              </BottomDrawer>

              {/* All Filter Drawer */}
              <MainDrawer open={allFilter}>{AllFilterContent}</MainDrawer>

              <style jsx>{`
                .sticky-mobile-header {
                  position: ${this.props.storeView ? "sticky" : "relative"};
                  top: ${this.props.storeView ? "54px" : "0px"};
                 z-index: 99;
                 background: ${WHITE_COLOR};
                 overflow-x: hidden;
                 margin-bottom: 1px;
                }
                .filterContainer {
                  padding: 15px 0;
                  box-shadow: 1px 1px 5px 1px rgba(0, 0, 0, 0.3);
                }
                .filterContainer :global(.filterIcons) {
                  height: 18px;
                  margin: 0 8px;
                }
                .filterName {
                  margin: 0;
                  // font-weight: 500;
                  font-size: 15px;
                  display: flex;
                  align-items: center;
                  justify-content: center;
                  color: ${NORMAL_BLACK};
                }

                .sortFilter {
                  position: relative;
                }
              `}</style>
            </Wrapper>
      //     );
      //   }}
      // </Context.Consumer>
    );
  }
}

const mapStateToProp = (state) => {
  return {
    myCart: state.myCart,
    locale: state.locale,
  };
};

export default connect(mapStateToProp)(FilterHeader);
