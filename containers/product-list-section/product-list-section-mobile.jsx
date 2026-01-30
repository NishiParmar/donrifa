import React from "react";
import _JSXStyle from "styled-jsx/style";
// import Context from "../../context/context";
import Wrapper from "../../hoc/wrapper";
import Button from "../../components/button/button";
import FilterHeader from "../header/filter-header";
import ProductListMobileHeader from "../header/product-list-mobile-header";
import ProductMobileCard from "../product-card/product-card-mobile";
import NoProductsFound from "../empty-screens/no-products";
import { GREY_VARIANT_2, Loader, THEME_COLOR, WHITE_COLOR } from "../../lib/config";
import { UrlToStringParser } from "../../lib/url/parser";
import CircularUnderLoad from "../../components/loader/circular-loader";

class ProductListSectionMobile extends React.Component {
  render() {
    const {
      productList,
      slugData,
      handleSortFilter,
      filterList,
      handleFilterSelection,
      handleCategoriesFilter,
      applyMobileFilters,
      selectedURLFilters,
      productLoading,
      hideTab,
      hideFilters,
      filterSelectionData,
      handleMobileTabs,
      filterValue,
      handlePriceFilter,
      isApiCalling,
      EcomHeader,
      slugTitle,
    } = this.props;

    let currentListTitle =
      slugData && slugData.length > 0 ? slugData[slugData.length - 1] : "";

    currentListTitle = UrlToStringParser(currentListTitle);

    return (
      // <Context.Consumer>
      //   {(context) => {
      //     const { locale, rendered } = context;
      //     return (
            <Wrapper>
              <div className="col-12 px-0 filterPage">
                <div className="header-wrapper">
                  {this.props.storeView ? "" :
                    <ProductListMobileHeader
                      title={slugData || null}
                      slugTitle={slugTitle || null}
                      storeView={this.props.storeView}
                    />
                  }
                  {!hideFilters ? (
                    <FilterHeader
                      handleSortFilter={handleSortFilter}
                      handleFilterSelection={handleFilterSelection}
                      filterList={filterList}
                      productList={productList}
                      applyMobileFilters={applyMobileFilters}
                      selectedURLFilters={selectedURLFilters}
                      filterSelectionData={filterSelectionData}
                      handleMobileTabs={handleMobileTabs}
                      filterValue={filterValue}
                      handlePriceFilter={handlePriceFilter}
                      storeView={this.props.storeView}
                      handleCategoriesFilter={handleCategoriesFilter}
                      savingValue={this.props.savingValue}
                    />
                  ) : (
                    ""
                  )}
                </div>
                {this.props.storeView ?
                  <FilterHeader
                    handleSortFilter={handleSortFilter}
                    handleFilterSelection={handleFilterSelection}
                    filterList={filterList}
                    productList={productList}
                    applyMobileFilters={applyMobileFilters}
                    selectedURLFilters={selectedURLFilters}
                    filterSelectionData={filterSelectionData}
                    handleMobileTabs={handleMobileTabs}
                    filterValue={filterValue}
                    handlePriceFilter={handlePriceFilter}
                    storeView={this.props.storeView}
                    handleCategoriesFilter={handleCategoriesFilter}
                    savingValue={this.props.savingValue}
                  />
                  : ""}
                <div
                  className={EcomHeader ? "" : "filterPageBody"}
                  style={hideFilters ? this.props.storeView ? { marginTop: "10px" } : { marginTop: "60px" } : {}}
                >
                  <div className="row mx-0 pt-1 product-list-mobile">
                    {productList && productList.length > 0
                      ? productList.map((product, pListIndex) => (
                        <ProductMobileCard
                          isMobileView={this.props.isMobileView}
                          key={"plist-" + pListIndex}
                          className="col-6 itemProduct sectionBg"
                          {...product}
                          productLoading={productLoading}
                          product={product}
                          isApiCalling={isApiCalling}
                          similarView={this.props.storeView}
                        />
                      ))
                      : ""}

                    <div className="col-12 d-flex pagination-section mt-4">
                      {this.props.isApiCalling ? (
                        <div
                          className="col-12 text-center mb-3"
                          style={{ height: "100px" }}
                        >
                          {/* <CircularUnderLoad
                            loaderStyle={{
                              color: THEME_COLOR,
                            }}
                            thickness={3}
                          /> */}
                          <img src={Loader} width={200} height={200} alt=""/>
                        </div>
                      ) : (
                        ""
                      )}
                    </div>

                    {(!productList || productList.length < 1) &&
                      !productLoading ? (
                      <NoProductsFound
                        message={
                          "Oops! Could not find the products you are looking for, please try again later or go back to the home page by "
                        }
                      />
                    ) : (
                      ""
                    )}
                  </div>
                </div>
              </div>

              <style jsx>
                {`
                  .header-wrapper {
                    position: fixed;
                    top: 0;
                    z-index: 9;
                    width: 100%;
                    background: ${WHITE_COLOR};
                  }

                  .filterPage {
                    background: ${GREY_VARIANT_2};
                    min-height:${this.props.storeView ? "" : "100vh"} ;
                  }

                  .currentListTitle {
                    padding: 5px 15px;
                    padding-top: 15px;
                    margin-bottom: 10px;
                    display: flex;
                    align-items: center;
                  }

                  .filterPageBody {
                    background: ${WHITE_COLOR};
                    margin-top: 108px;
                  }

                  .currentListTitle h4 {
                    font-size: 20px;
                    //font-weight: 600;
                    margin: 0;
                  }

                  // :global(.product-list-mobile
                  //     .itemProduct:nth-child(1), .product-list-mobile
                  //     .itemProduct:nth-child(2)) {
                  //   margin-top: 4px;
                  // }

                  :global(.product-list-mobile .itemProductInnerMobile) {
                    margin: 0px 4px !important;
                  }
                `}
              </style>
            </Wrapper>
      //     );
      //   }}
      // </Context.Consumer>
    );
  }
}

export default ProductListSectionMobile;
