import React from "react";
import _JSXStyle from "styled-jsx/style";
import ReactPaginate from "react-paginate";

import {
  EMPTY_SCREEN,
  WHITE_COLOR,
  NORMAL_BLACK,
  DEFAULT_PAGE_SIZE,
  DUMMY_IMAGE
} from "../../lib/config";

import Wrapper from "../../hoc/wrapper";
import CustomTabs from "../../components/custom-tabs/custom-tabs";
import CustomBreadCrumbs from "../../components/breadcrumbs/breadcrumbs";
import Image from "../../components/image/image";
import Context from "../../context/context";
import { SEARCH_URL } from "../../fixtures/path/path";

import FilterSideBar from "../filters/filter-sidebar";
import ProductGrid from "../product-grid/product-grid";
import ProductCardLoader from "../chimer-loader/product-card-loader";
import NoProductsFound from "../empty-screens/no-products";
import CategoryCard from "../category-cards/category-card";

import { FilterLabels } from "../../fixtures/filters/filters";

const brandHeaderStyles = {
  padding: "20px 20px"
};

const brandHeadingStyles = {
  margin: 0,
  fontSize: "16px"
};

class ProductListSectionBrands extends React.Component {
  state = {
    pageCount: 10,
    brandImages: [1, 2, 3, 4]
  };

  handlePageClick = data => {
    this.props.handlePagination(data.selected + 1);
  };

  handlePriceFilterUI = () => {
    this.setState({ isPriceFilterRendered: true });
  };

  componentDidMount = () => {
    setTimeout(() => {
      const { prodListCount } = this.props;

      this.setState({ pageCount: prodListCount / DEFAULT_PAGE_SIZE });
    }, 1000);
  };

  render() {
    const {
      productList,
      slugData,
      productLoading,
      filterLoading,
      prodListCount,
      onTabChange,
      filterList,
      handleFilterSelection,
      handlePriceFilter,
      categoryData
    } = this.props;
    const FilterLabelData = FilterLabels;

    const { brandImages } = this.state;

    const isProductsAvailable = productList && productList.length > 0;

    let currentListTitle =
      slugData && slugData.length > 0
        ? slugData[1] == SEARCH_URL
          ? `Search Result for "${slugData[slugData.length - 1]}"`
          : slugData[slugData.length - 1]
        : "";

    let filteredSlugData = slugData ? slugData : [];

    return (
      <Context.Consumer>
        {context => {
          const { locale, rendered, isBrandPage } = context;

          // Create Products List UI using ProductCard Component, 1. Product Loader, 2. Product List - Grids, 3. No Products Found
          const TabContent = productLoading ? (
            <ProductCardLoader boxCount={6} />
          ) : isProductsAvailable ? (
            productList.map((product, plIndex) => (
              <ProductGrid key={plIndex} {...product} product={product} />
            ))
          ) : (
            <NoProductsFound />
          );

          return (
            <Wrapper>
              <div className="row">
                <div
                  className="col col-md-3 col-xl pr-2"
                  style={{
                    maxWidth: "300px",
                    display: isProductsAvailable ? "block" : "none"
                  }}
                >
                  {/* filter section */}
                  <div
                    className="leftPart"
                    style={{
                      background: WHITE_COLOR,
                      padding: "20px 15px",
                      boxShadow: "0 3px 5px -1px rgba(0, 0, 0, 0.27)"
                    }}
                  >
                    <FilterSideBar
                      filterLoading={filterLoading}
                      filterList={filterList}
                      handleFilterSelection={handleFilterSelection}
                      showSubCategory={true}
                      handlePriceFilterUI={this.handlePriceFilterUI}
                      handlePriceFilter={handlePriceFilter}
                      isBrandPage={true || isBrandPage}
                      slugData={slugData}
                    />
                  </div>
                </div>

                <div className="col-9 col-xl-9">
                  {/* product list section */}
                  <div className="row rightPart">
                    <div className="w-100">
                      {rendered ? (
                        <CustomBreadCrumbs breadcrumbs={filteredSlugData} />
                      ) : (
                        ""
                      )}
                    </div>

                    {/* Category Cards Section */}
                    {categoryData && categoryData.length > 0 ? (
                      <div className="row mx-0 w-100">
                        {categoryData.map((category, key) => (
                          <CategoryCard
                            key={"cat-card-brand-page" + key}
                            {...category}
                            slugData={slugData}
                          />
                        ))}
                      </div>
                    ) : (
                      ""
                    )}

                    {/* Product List Heading Section */}
                    <div
                      className="productListHeader"
                      style={isBrandPage ? { ...brandHeaderStyles } : {}}
                    >
                      <h3 style={isBrandPage ? { ...brandHeadingStyles } : {}}>
                        {locale.topSellingProd}
                        {/* {currentListTitle} */}
                      </h3>
                    </div>

                    {/* Product List Tabs and Content */}
                    {rendered ? (
                      <CustomTabs
                        TabLabels={FilterLabelData}
                        TabContent={TabContent} // rendering tab content using API response
                        TabTitle={FilterLabelData[0]}
                        onTabChange={onTabChange}
                        triggerOnChange={true}
                        hideTabs={true}
                      />
                    ) : (
                      ""
                    )}
                  </div>
                </div>

                <div className="col-12 d-flex pagination-section mt-4">
                  {isProductsAvailable ? (
                    <Wrapper>
                      <span className="itemData">
                        {prodListCount} {locale.items} |{" "}
                      </span>
                      <ReactPaginate
                        previousLabel={"<"}
                        nextLabel={">"}
                        breakLabel={"..."}
                        breakClassName={"break-me"}
                        pageCount={this.state.pageCount}
                        marginPagesDisplayed={2}
                        pageRangeDisplayed={5}
                        onPageChange={this.handlePageClick}
                        containerClassName={"pagination"}
                        subContainerClassName={"pages pagination"}
                        activeClassName={"active"}
                        pageClassName={"pageNumber"}
                      />
                    </Wrapper>
                  ) : (
                    ""
                  )}
                </div>
              </div>

              <style jsx>{`
                .productListHeader {
                  background: ${WHITE_COLOR};
                  width: 100%;
                  padding-top: 15px;
                  padding-left: 20px;
                  border-radius: 4px 4px 0px 0px;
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
                  margin: 0px 10px;
                }
              `}</style>
            </Wrapper>
          );
        }}
      </Context.Consumer>
    );
  }
}

export default ProductListSectionBrands;
