import React from "react";
import _JSXStyle from "styled-jsx/style";
import ReactPaginate from "react-paginate";
import {
  EMPTY_SCREEN,
  WHITE_COLOR,
  NORMAL_BLACK,
  DEFAULT_PAGE_SIZE,
  DUMMY_IMAGE,
  THEME_COLOR,
  GREY_VARIANT_4,
  CROSS_ICON,
  Loader,
} from "../../lib/config";
import Wrapper from "../../hoc/wrapper";
import CustomTabs from "../../components/custom-tabs/custom-tabs";
import CustomBreadCrumbs from "../../components/breadcrumbs/breadcrumbs";
import Image from "../../components/image/image";
import Context from "../../context/context";
import { SEARCH_URL } from "../../fixtures/path/path";
import Banner from "../../containers/banner/banner";
import FilterSideBar from "../filters/filter-sidebar";
import PLPFilter from "../filters/plp-filter";
import ProductGrid from "../product-grid/product-grid";
import ProductCardLoader from "../chimer-loader/product-card-loader";
import NoProductsFound from "../empty-screens/no-products";
import { FilterLabels } from "../../fixtures/filters/filters";
import { isSuperMarket } from "../../lib/flow-manager/flow-detection";
import { convertFilterStrings } from "../../lib/language/convertInLanguage";
import { isQueryPresentInURL } from "../../lib/url/isQueryPresent";
import { removeQueryString } from "../../lib/url/removeQuery";
import { UrlToStringParser } from "../../lib/url/parser";
import CircularUnderLoad from "../../components/loader/circular-loader";
import Drawer from "@material-ui/core/Drawer";
import { getSimilarProduct } from "../../services/similar-product";
import { getCookie } from "../../lib/session";
class ProductListSection extends React.Component {
  state = {
    pageCount: 10,
    initialPageCount: 1,
    endPageCount: DEFAULT_PAGE_SIZE,
    productDrawer: false,
    similarProduct: [],
    boxView: true,
    arrowView: false,
    loading: false,
  };

  componentDidMount = () => {
    setTimeout(() => {
      const { prodListCount } = this.props;
      this.setState({ pageCount: prodListCount / DEFAULT_PAGE_SIZE });
    }, 1000);
  };

  handlePriceFilterUI = () => {
    this.setState({ isPriceFilterRendered: true });
  };

  closeDrawer = () => {
    this.setState({
      productDrawer: false,
    });
  };

  // Similar Product API Call
  handleSimilarProduct = (parentProductId) => {
    this.setState({
      loading: true,
      SelectedparentProductId: parentProductId,
    });

    getSimilarProduct(parentProductId)
      .then((data) => {
        this.setState({
          productDrawer: !this.state.productDrawer,
          similarProduct:
            data && data.data && data.data.products ? data.data.products : [],
          loading: false,
        });
      })
      .catch((err) => {
        this.setState({
          productDrawer: !this.state.productDrawer,
          similarProduct: [],
          loading: false,
        });
      });
  };

  // Change Box View Module
  handleView = () => {
    this.setState({
      boxView: true,
      arrowView: false,
    });
  };

  // Change Box View Module
  handleViewArrow = () => {
    this.setState({
      arrowView: true,
      boxView: false,
    });
  };

  render() {
    const {
      productList,
      productLoading,
      filterLoading,
      prodListCount,
      onTabChange,
      filterList,
      handleFilterSelection,
      handleFilterSearch,
      handleSeeAllFilters,
      handlePriceFilter,
      noApiProducts,
      selectedURLFilters,
      bannerData,
      hideTab,
      hideFilters,
      slugStoreTitle,
      StoreName,
      handleChange,
      expanded,
      filterValue,
      filterSelectionData,
      SelectionFilter,
      handleClear,
      storeProfile,
      rendered
    } = this.props;

    let { slugData } = this.props;

    const FilterLabelData = FilterLabels.map((filter) => {
      return convertFilterStrings(filter);
    });

    const {
      initialPageCount,
      endPageCount,
      isPriceFilterRendered,
      boxView,
      arrowView,
    } = this.state;

    slugData = slugData ? slugData.map((item) => removeQueryString(item)) : [];

    let filteredSlugData = slugData
      ? slugData.slice(1, slugData.length)
      : // .map((item) => UrlToStringParser(item))
      []; // remove query string from slug data

    return (
      <Context.Consumer>
        {(context) => {
          // const { rendered } = context;
          const isProductsAvailable = productList && productList.length > 0;

          // Create Products List UI using ProductCard Component, 1. Product Loader, 2. Product List - Grids, 3. No Products Found
          const TabContent = productLoading ? (
            // <ProductCardLoader boxCount={7} />
            ""
          ) : isProductsAvailable ? (
            productList.map((product, plIndex) => (
              <ProductGrid
                tabwidth={this.props.tabwidth}
                key={plIndex}
                {...product}
                product={product}
                handleSimilarProduct={this.handleSimilarProduct}
                arrowView={arrowView}
                loading={this.state.loading}
                SelectedparentProductId={this.state.SelectedparentProductId}
                storeProfile={storeProfile}
              />
            ))
          ) : (
            <NoProductsFound />
          );

          return (
            <Wrapper>
              <div className="row">
                {/* Banners Section */}
                {bannerData && bannerData.length > 0 ? (
                  <Banner
                    banners={bannerData}
                    style={{ height: "310px", width: "100%" }}
                  />
                ) : (
                  ""
                )}

                {filteredSlugData &&
                  filteredSlugData[0] &&
                  filteredSlugData[0] == "justIn" ? (
                  this.props.storeProfile ? (
                    ""
                  ) : (
                    <div className="w-100">
                      {rendered &&
                        filteredSlugData &&
                        filteredSlugData.length > 1 ? (
                        <div className="col-12 breadcrumbs_container">
                          <div className="row breadcrumbs">
                            <CustomBreadCrumbs
                              breadcrumbs={filteredSlugData}
                              isCustomStyle={{ paddingBottom: "0" }}
                              handleCatagories={this.props.handleCatagories}
                              justIn={true}
                            />
                          </div>
                        </div>
                      ) : (
                        ""
                      )}
                    </div>
                  )
                ) : this.props.storeProfile ? (
                  ""
                ) : (
                  <div className="w-100">
                    {rendered &&
                      filteredSlugData &&
                      filteredSlugData.length > 1 ? (
                      <div className="col-12 breadcrumbs_container">
                        <div className="row breadcrumbs">
                          <CustomBreadCrumbs
                            breadcrumbs={filteredSlugData}
                            isCustomStyle={{ paddingBottom: "0" }}
                            handleCatagories={this.props.handleCatagories}
                          />
                        </div>
                      </div>
                    ) : (
                      ""
                    )}
                  </div>
                )}

                {!hideFilters ? (
                  <div
                    className="col-3 pr-2 pl-0 position-relative filter_container"
                    style={{
                      display:
                        !productLoading && isProductsAvailable
                          ? "block"
                          : slugData &&
                            slugData.length > 0 &&
                            slugData[1] == SEARCH_URL
                            ? "none"
                            : !productLoading
                              ? "block"
                              : "",
                    }}
                  >
                    {/* filter section */}
                    <div className="filter_part">
                      <FilterSideBar
                        productLoading={productLoading}
                        filterList={filterList}
                        handleFilterSelection={handleFilterSelection}
                        handleFilterSearch={handleFilterSearch}
                        handleSeeAllFilters={handleSeeAllFilters}
                        handlePriceFilter={handlePriceFilter}
                        handlePriceFilterUI={this.handlePriceFilterUI}
                        isPriceFilterRendered={isPriceFilterRendered}
                        prodListCount={prodListCount}
                        showCategoryHierarchy={true}
                        slugData={slugData}
                        handleChange={handleChange}
                        expanded={expanded}
                        selectedURLFilters={selectedURLFilters}
                        filterValue={filterValue}
                        isProductsAvailable={isProductsAvailable}
                        filterSelectionData={filterSelectionData}
                        SelectionFilter={SelectionFilter}
                        isMobileView={this.props.isMobileView}
                        handleClear={handleClear}
                        storeProfile={storeProfile}
                        isStore={this.props.isStore}
                      />
                    </div>
                  </div>
                ) : (
                  ""
                )}

                {/* product list section */}
                <div className="col-9">
                  {/* Product List Tabs and Content */}
                  {rendered ? (
                    <div>
                      {/* {!productLoading && (
                        <div
                          className={
                            !this.props.storeProfile
                              ? this.props.ScrollValue > 188
                                ? "fixed_filter_top"
                                : "plp_filter"
                              : this.props.ScrollValue > 474
                              ? "fixed_filter_store"
                              : "plp_filter"
                          }
                        >
                          <PLPFilter
                            filterList={filterList}
                            handleChange={handleChange}
                            filterValue={filterValue}
                            handlePriceFilter={handlePriceFilter}
                            prodListCount={prodListCount}
                            onChange={handleFilterSelection}
                            selectedURLFilters={selectedURLFilters}
                            onTabChange={onTabChange}
                            TabLabels={FilterLabelData}
                            TabTitle={FilterLabelData[0]}
                            slugData={slugData}
                            filterSelectionData={filterSelectionData}
                            isProductsAvailable={isProductsAvailable}
                            handleView={this.handleView}
                            handleViewArrow={this.handleViewArrow}
                            arrowView={this.state.arrowView}
                            boxView={this.state.boxView}
                            handleClear={handleClear}
                            storeProfile={storeProfile}
                            loaderAttribute={this.props.loaderAttribute}
                            storeName={this.props.storeName}
                            ScrollValue={this.props.ScrollValue}
                          />
                        </div>
                      )} */}

                      <div className="products">
                        <CustomTabs
                          // TabLabels={FilterLabelData}
                          TabContent={TabContent} // rendering tab content using API response
                          // TabTitle={FilterLabelData[0]}
                          onTabChange={onTabChange}
                          triggerOnChange={true}
                          hideTabs={
                            hideTab ? true : isProductsAvailable ? false : true
                          }
                        // selectedURLFilters={selectedURLFilters}
                        // hideyTab={hideTab}
                        />
                      </div>
                    </div>
                  ) : (
                    ""
                  )}
                </div>

                <div className="col-12 d-flex justify-content-center mt-4">
                  <div className="col-3"></div>
                  {this.props.isApiCalling ? (
                    <div
                      className="col-9 text-center mb-3"
                      style={{ height: "100px" }}
                    >
                      <img src={Loader} width={200} height={200} alt=""/>
                    </div>
                  ) : (
                    ""
                  )}
                </div>
                {/* </div> */}
              </div>

              {/* Similar Product Drawer */}
              <Drawer
                anchor="right"
                open={this.state.productDrawer}
                onClose={this.closeDrawer}
              >
                <div className="col-12">
                  <div className="row d-flex mx-0 mb-3 pb-3 align-items-center drawer_header border-bottom mt-3">
                    <img
                      src={CROSS_ICON}
                      width="15px"
                      onClick={this.closeDrawer}
                      alt=""
                    />
                    <h5 className="m-0 ml-3">Similar Items</h5>
                  </div>

                  <div className="similar_container row">
                    {this.state.similarProduct &&
                      this.state.similarProduct.length > 0 ? (
                      this.state.similarProduct.map((product, plIndex) => (
                        <ProductGrid
                          key={plIndex}
                          {...product}
                          product={product}
                          similarItem={true}
                        />
                      ))
                    ) : (
                      <NoProductsFound similarItem={true} />
                    )}
                  </div>
                </div>
              </Drawer>

              <style jsx>{`
                .productListHeader {
                  background: ${WHITE_COLOR};
                  width: 100%;
                  padding-top: 15px;
                  padding-left: 20px;
                  border-radius: 4px 4px 0px 0px;
                }

                .similar_container {
                  width: 500px;
                }

                .fixed_filter_store {
                  position: fixed;
                  top: ${getCookie("catId") ? "8.758vw" : "94px"};
                  z-index: 1;
                  background: white;
                  width: 100%;
                  padding-top: 10px;
                  left: unset;
                }

                .fixed_filter_top {
                  position: fixed;
                  top: 8.72vw;
                  z-index: 1;
                  background: white;
                  width: 72%;
                  padding-top: 10px;
                }
                .breadcrumbs_container {
                  padding: 15px 30px 15px 30px;
                }

                .breadcrumbs {
                  border-bottom: 1px solid ${GREY_VARIANT_4};
                  padding-bottom: 10px;
                }

                .drawer_header {
                  position: sticky;
                  top: 0;
                  background: ${WHITE_COLOR};
                  z-index: 99;
                  padding-top: 10px;
                }

                .drawer_header img {
                  width: 13px;
                  cursor: pointer;
                }

                .drawer_header h5 {
                  font-size: 19px;
                  //font-weight: 700;
                }

                .products {
                  margin-top: 0px;
                }

                .plp_filter {
                  position: -webkit-sticky;
                  position: sticky;
                  top: ${getCookie("catId") ? "135px" : "95px"};
                  z-index: 11;
                  background: ${WHITE_COLOR};
                  padding-top: 5px;
                  border-bottom: 1px solid ${GREY_VARIANT_4};
                }

                :global(.MuiTypography-body1) {
                  background: ${WHITE_COLOR};
                }

                .filter_container {
                  background: ${WHITE_COLOR};
                }

                .filter_part {
                  background: ${WHITE_COLOR};
                  padding: 0px 15px 20px;
                  position: sticky;
                  top: 163px;
                  z-index: 1;
                }

                .productListHeader h3 {
                  font-size: 20px;
                  //font-weight: 600;
                }

                .itemData {
                  display: block;
                  // font-weight: 500;
                  font-size: 14px;
                }

                .pagination-section {
                  display: flex;
                  align-items: center;
                  justify-content: center;
                }

                .pagination-section :global(.pagination) {
                  margin: 0;
                }

                .pagination-section :global(.pageNumber) {
                  width: 28px;
                  height: 28px;
                  text-align: center;
                }

                .pagination-section :global(a) {
                  color: ${NORMAL_BLACK};
                  font-size: 14px;
                  // font-weight: 500;
                  position: relative;
                  top: 3px;
                }

                .pagination-section :global(a:hover) {
                  cursor: pointer;
                }

                .pagination-section :global(.pageNumber a:focus) {
                  outline: none;
                }

                .pagination-section :global(.pageNumber.active) {
                  border: 1px solid #999;
                }

                .pagination-section :global(.previous, .next) {
                  margin: 2px 10px;
                }
              `}</style>
            </Wrapper>
          );
        }}
      </Context.Consumer>
    );
  }
}

export default ProductListSection;

// let currentListTitle =
// slugData && slugData.length > 0
//   ? slugData[1] == SEARCH_URL
//     ? `Showing ${startDigit} - ${endDigit || 0} of ${
//         prodListCount || 0
//       } results for "${
//         isQueryPresentInURL(slugData[slugData.length - 1])
//           ? slugData[slugData.length - 1]
//               .toString()
//               .substr(
//                 0,
//                 slugData[slugData.length - 1].toString().indexOf("?")
//               )
//           : slugData[slugData.length - 1].toString()
//       }"`
//     : slugData[slugData.length - 1]
//   : "";

//   /* <div className="row"> */

// /* Product List Heading Section */

/* <div className="productListHeader">
<h3 style={{ textTransform: "capitalize" }}>
{slugStoreTitle == "stores"
  ? StoreName
  : filteredSlugData &&
    filteredSlugData[0] &&
    filteredSlugData[0] == "justIn"
  ? "Just In"
  : currentListTitle === "brands"
  ? "Top Selling Products"
  : currentListTitle.replace(/%26/g, "&")}
</h3>
</div> */

// const startDigit = prodListCount > 0 ? initialPageCount : 0;
// const endDigit =
//   prodListCount > DEFAULT_PAGE_SIZE ? endPageCount : prodListCount;
