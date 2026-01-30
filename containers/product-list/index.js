import React, { useState, useEffect, useRef } from "react";
import _JSXStyle from "styled-jsx/style";
import Wrapper from "../../hoc/wrapper";

// Material-UI Components
import { makeStyles } from "@material-ui/core/styles";
import Breadcrumbs from "@material-ui/core/Breadcrumbs";
import Typography from "@material-ui/core/Typography";
import NavigateNextIcon from "@material-ui/icons/NavigateNext";
import Paper from "@material-ui/core/Paper";
import Drawer from "@material-ui/core/Drawer";
import ReactPaginate from "react-paginate";
// Imported Components
import ProductCardLoader from "../chimer-loader/product-card-loader";
import ProductGrid from "../product-grid/product-grid";
import NoProductsFound from "../empty-screens/no-products";
import CircularUnderLoad from "../../components/loader/circular-loader";
import FilterSidebar from "../filters/filter-sidebar";
import PLPFilter from "../filters/plp-filter";
import { convertFilterStrings } from "../../lib/language/convertInLanguage";

// Img && Color
import {
  CROSS_ICON,
  DEFAULT_PAGE_SIZE,
  FONT_FAMILY,
  GREY_VARIANT_4,
  Loader,
  THEME_COLOR,
  WHITE_COLOR,
} from "../../lib/config";

// Serives Component
import { getSimilarProduct } from "../../services/similar-product";
import {
  SingleLineLoader,
  SingleThinLineLoader,
} from "../../components/loader/chimers";
import { getCookie } from "../../lib/session";
import { FilterLabels } from "../../fixtures/filters/filters";
import CustomSnackbars from "../../components/snackbar/snackbar";
import Snackbar from "../../components/snackbar-new/snackbar";
import { SHOW_SNACKBAR } from "../../redux/actions/actionTypes";
import { connect } from "react-redux";
import { analytics_viewItemList } from "../../components/Pixel/Google-Analytics";

const useStyles = makeStyles((theme) => ({
  root: {
    "& > * + *": {
      marginTop: theme.spacing(2),
    },
  },
}));

const listStyle = {
  fontSize: "12px",
};

function ProductListCard(props) {
  const [loading, setLoading] = React.useState(false);
  const [parentProductId, setParentProductId] = React.useState("");
  const [productDrawer, setproductDrawer] = React.useState(false);
  const [similarProduct, setsimilarProduct] = React.useState(false);
  const [boxView, setboxView] = React.useState(true);
  const [arrowView, setarrowView] = React.useState(false);
  const [currentItems, setCurrentItems] = useState(null);
  const [pageCount, setPageCount] = useState(0);
  // Here we use item offsets; we could also use page offsets
  // following the API or data you're working with.
  const [itemOffset, setItemOffset] = useState(0);
  const [state, setState] = React.useState({
    message: '',
    vertical: 'top',
    horizontal: 'center',
  });
  const [isSnakBar, setIsSnakBar] = useState(false);

  useEffect(() => {
    // Fetch items from another resources.
    const endOffset = itemOffset + 20;
    setCurrentItems(productList && productList.slice(itemOffset, endOffset));
    setPageCount(Math.ceil(productList && productList.length / 20));
    analytics_viewItemList(productList, prodListCount)
  }, [itemOffset, 4]);

  const {
    productList,
    productLoading,
    rendered,
    prodListCount,
    slugData,
    isApiCalling,
    filterList,
    filterLoading,
    currencyInFilter,
    handleFilterSelection,
    handleSeeAllFilters,
    handlePriceFilter,
    handleChange,
    expanded,
    filterValue,
    isLoaded,
    onTabChange,
    selectedFilter,
    selectedURLFilters,
    SelectionFilter,
  } = props;

  const classes = useStyles();
 
  const handlePaginationClick = (data) => {
    const newOffset = (data.selected * 20) % props.prodListCount;
    setItemOffset(newOffset);
    props.handlePagination(data.selected + 1);
  };

  const showSnackbar = (message, type, timeout, horizontal, vertical) => {
    setState(
      { message: message, variant: type, timeout: timeout }
    );
    this.props.dispatch({
      type:SHOW_SNACKBAR,
      data:{
        message: message,
        variant: type,
        timeout: 3000,
        horizontal: "left",
        vertical: "bottom",
        open:true,
      }
    });
  };

  // Similar product
  const handleSimilarProduct = (parentProductId) => {
    setParentProductId(parentProductId);
    setLoading(true);

    getSimilarProduct(parentProductId)
      .then((data) => {
        setproductDrawer(!productDrawer);
        setsimilarProduct(
          data && data.data && data.data.products ? data.data.products : []
        );
        setLoading(false);
      })
      .catch((err) => {
        setproductDrawer(!productDrawer);
        setsimilarProduct([]);
        setLoading(false);
      });
  };

  const closeDrawer = () => {
    setproductDrawer(false);
  };

  const FilterLabelData = FilterLabels.map((filter) => {
    return convertFilterStrings(filter);
  });

  const isProductsAvailable = productList && productList.length > 0;
  // Change Box View Module
  const handleView = () => {
    setboxView(!boxView);
    setarrowView(false);
  };

  // Change Arrow View Module
  const handleViewArrow = () => {
    setarrowView(!arrowView);
    setboxView(false);
  };
  let queryIndex = slugData?.[2].toString().indexOf("?");
  let newQuery = queryIndex < 0 ? slugData?.[2] : slugData?.[2].slice(0, queryIndex);
  let currentListTitle = slugData && slugData.length > 0
    ? slugData[1] == "search" ? `${prodListCount} results for ${newQuery}` : "" : ""
  let OfferName = slugData && slugData?.[2].split('?o-id');
  return (
    <Wrapper>
      {/* Breadcumb Module */}
      <div className={`${slugData?.[1] == "search" ? "d-none" : props.productHeader && props.productHeader.title ?  "row pb-2 border-bottom bradcumb_title"  :"row pt-2 pb-2 border-bottom bradcumb_title"}`}>
        {slugData?.[1] == "offers" || slugData?.[1] == "justIn" ? (
          <Paper
            elevation={0}
            style={{ paddingBottom: "0" }}
            className={classes.paper}
          >
            <Breadcrumbs
              separator={
                <NavigateNextIcon
                  fontSize="small"
                  style={{ fontSize: "16px" }}
                />
              }
              aria-label="breadcrumb"
              style={{ ...listStyle }}
            >
              <Typography
                color="textPrimary"
                style={{
                  fontWeight: "500",
                  fontSize: "0.922vw",
                  cursor: "pointer",
                  textTransform: "capitalize",
                }}
              >
                {slugData?.[1]}
              </Typography>
              <a
                key={"bs-"}
                className="breadcrumb-slugs"
                style={{
                  textTransform: "capitalize",
                  color: "#999",
                  fontSize: "0.922vw",
                  cursor: "pointer",
                }}
                value={slugData?.[2]}
              >
                {slugData?.[1] == "justIn" 
                  ? "JustIn" 
                  : slugData?.[1] == "offers"
                    ? OfferName?.[0]
                    : slugData?.[2].split("?")[0].trim()}
              </a>
            </Breadcrumbs>
          </Paper>
        ) : slugData?.[3] !== "Brands" && slugData?.[2] !== "Categories" && (
          <Paper
            elevation={0}
            style={{ paddingBottom: "0" }}
            className={classes.paper}
          >
            <Breadcrumbs
              separator={
                <NavigateNextIcon
                  fontSize="small"
                  style={{ fontSize: "16px" }}
                />
              }
              aria-label="breadcrumb"
              style={{ ...listStyle }}
            > 
              {slugData &&
                slugData.slice(0, (slugData.findIndex(item => item === "id"))).map((item, key) =>
                  key == 0 ? (
                    ""
                  ) : key === slugData.length - 1 ? (
                    <Typography
                      color="textPrimary"
                      style={{
                        fontWeight: "500",
                        fontSize: "0.922vw",
                        cursor: "pointer",
                        textTransform: "capitalize",
                      }}
                        onClick={() => props.handlebradcumb(item, key)}
                    >
                      {item == "categoriesAtt"
                        ? "Categories"
                        : item.toString().indexOf("?") > 0
                          ? item
                            .slice(0, item.toString().indexOf("?"))
                            // .replaceAll("-", " ") 
                            .replace(/%26/g, "&")
                            .replace(/%E2%80%99/g, "'")
                            .replace("%E2%80%99", "'")
                            .replace(/26/g, "&")

                          : item.replace(/%26/g, "&").replace(/26/g, "&").replace(/%E2%80%99/g, "'").replace("%E2%80%99", "'")}
                    </Typography>
                  ) : (
                    <a
                      key={"bs-" + key}
                      style={{
                        textTransform: "capitalize",
                        color: "#999",
                        fontSize: "0.922vw",
                        // cursor: "pointer",
                      }}
                        className={`breadcrumb-slugs ${slugData?.[slugData.slice(0, (slugData.findIndex(item => item === "id"))).length - 1] === item ? '' : 'cursor-pointer'}`}
                        onClick={() => props.handlebradcumb(item, key)}
                        value={key}
                      >
                      {slugData[0] == "store" && (
                        <span>Store &nbsp;&nbsp; &gt; &nbsp;&nbsp;</span>
                      )}
                      {item == "categoriesAtt"
                        ? "Categories"
                        : item.toString().indexOf("?") > 0
                          ? item !== "search" && item
                            .slice(0, item.toString().indexOf("?"))
                            .replaceAll("-", " ")
                            .replace(/%26/g, "&")
                            .replace(/%E2%80%99/g, "'")
                            .replace("%E2%80%99", "'")
                            .replace(/26/g, "&")
                            .replace(/%20/g, " ")
                          : item !== "search" && item.replaceAll("-", " ").replace(/%26/g, "&").replace(/26/g, "&").replace(/%E2%80%99/g, "'").replace("%E2%80%99", "'").replace(/%20/g, " ")}
                    </a>
                  )
                )}
            </Breadcrumbs>
          </Paper>
        )}
      </div>

      <div className="row">
        {/* Product Filter Module */}
        <div className="mt-2  sidebarSection">
          {filterLoading ? (
            <div>
              <SingleLineLoader width={"60%"} />
              <SingleThinLineLoader
                width="100%"
                height={15}
                style={{ margin: "7px 0px", marginRight: "10px" }}
                count={5}
              />

              <br />

              <SingleLineLoader width={"60%"} />
              <SingleThinLineLoader
                width="100%"
                height={15}
                style={{ margin: "7px 0px", marginRight: "10px" }}
                count={5}
              />

              <br />

              <SingleLineLoader width={"60%"} />
              <SingleThinLineLoader
                width="100%"
                height={15}
                style={{ margin: "7px 0px", marginRight: "10px" }}
                count={5}
              />

              <br />

              <SingleLineLoader width={"60%"} />
              <SingleThinLineLoader
                width="100%"
                height={15}
                style={{ margin: "7px 0px", marginRight: "10px" }}
                count={5}
              />
            </div>
          ) : (
            <div className="Stiky_filter">
              <FilterSidebar
                filterLoading={productLoading}
                filterList={filterList}
                isStore={props.isStore}
                handleFilterSelection={handleFilterSelection}
                handleDeletFunction={props.handleDeletFunction}
                handleFilterClear={props.handleFilterClear}
                handleSeeAllFilters={handleSeeAllFilters}
                handlePriceFilter={handlePriceFilter}
                prodListCount={prodListCount}
                handleChange={handleChange}
                expanded={expanded}
                selectedURLFilters={[]}
                filterValue={filterValue}
                isMobileView={props.isMobileView}
                isLoaded={isLoaded}
                selectedFilter={selectedFilter}
                SelectionFilter={SelectionFilter}
                filterValue1={props.filterValue1}
                handleExpandCategory={props.handleExpandCategory}
                innerCategory={props.innerCategory}
                selectedCategory={props.selectedCategory}
                selectedCategoryId={props.selectedCategoryId}
                filterValueLoading={props.filterValueLoading}
                slugData={slugData}
                newData={props.newData}
                filterNameApplied={props.filterNameApplied}
                BrandData={props.BrandData}
              />
            </div>
          )}
        </div>

        {/* Product Card Module */}
        <div className="w-80 pt-4 px-3">
          {/* <div
            className={props.ScrollValue > 188 ? "fixed_filter" : "plp_filter"}
          >
            <PLPFilter
              filterList={filterList}
              handleChange={handleChange}
              filterValue={filterValue}
              handlePriceFilter={handlePriceFilter}
              prodListCount={prodListCount}
              onChange={handleFilterSelection}
              selectedURLFilters={selectedURLFilters}
              TabLabels={FilterLabelData}
              TabTitle={FilterLabelData[0]}
              slugData={slugData}
              filterSelectionData={[]}
              isProductsAvailable={isProductsAvailable}
              handleView={handleView}
              handleViewArrow={handleViewArrow}
              arrowView={arrowView}
              boxView={boxView}
              selectedFilter={selectedFilter}
            />
          </div> */}
          {!productLoading && slugData?.length === 3 && currentListTitle ?
            <div className="productListHeader">
              <h3 style={{ fontSize: "18px", fontWeight: "700" }}>
                {slugData && slugData.length > 0
                  ? slugData[1] == "search" ?
                    <>
                      {prodListCount}{" "}
                      <span style={{ fontWeight: "500" }}>results for {newQuery}</span>
                    </>

                    : ""
                  : ""
                }
              </h3>
            </div>
            : ""}
          {rendered && productLoading ? (
            <div className="mt-4 col-12">
              <ProductCardLoader boxCount={4} height={"21.725vw"} width={"100%"}/>
            </div>
          ) : (
            <div className="row pt-2">
              {productList?.length > 0 ? (
                productList.map((product, index) => (
                  <ProductGrid
                    key={index}
                    {...product}
                    product={product}
                    handleSimilarProduct={handleSimilarProduct}
                    arrowView={arrowView}
                    loading={loading}
                    showSnackbar={showSnackbar}
                    SelectedparentProductId={parentProductId}
                    isStore={props.isStore}
                  />
                ))
              ) : (
                <NoProductsFound />
              )}
            </div>
          )}
        </div>

        {/* Loader Module */}
        {/* <div className="col-12 d-flex justify-content-center mt-4">
          <div className="col-3"></div>
          {isApiCalling ? (
            <div className="col-9 text-center mb-3" style={{ height: "100px" }}>
             
              <img src={Loader} width={200} height={200} />
            </div>
          ) : (
            ""
          )}
        </div> */}
        {isProductsAvailable ? (
          <div className="col-12">
            <div className="row mt-4 align-items-center">
              <div className="col-3"></div>
              <div className="col-9">
                <div className="row">
                  <div className="col-1">
                    <span className="itemData" >
                      {prodListCount} Items{" "}
                    </span>
                  </div>
                  <div className="col-11 d-flex pagination-section  justify-content-center">

                    <Wrapper>

                      <ReactPaginate
                        previousLabel={"< Previous"}
                        nextLabel={"Next >"}
                        forcePage={props.initialPage || 0}
                        breakLabel={"..."}
                        breakClassName={"break-me"}
                        pageCount={Math.ceil(props.prodListCount / DEFAULT_PAGE_SIZE)}
                        marginPagesDisplayed={2}
                        pageRangeDisplayed={5}
                        onPageChange={handlePaginationClick}
                        containerClassName={"pagination"}
                        subContainerClassName={"pages pagination"}
                        activeClassName={"active"}
                        pageClassName={"pageNumber"}
                      />
                    </Wrapper>

                  </div>
                </div>
              </div>

            </div>
          </div>
        ) : (
          ""
        )}
      </div>

      {/* <Snackbar
        type={"success"}
        message={"Thank you for showing your interest in this product , we will send you an email as soon as this product is back in stock."}
        open={isSnakBar}
        onClose={() => setIsSnakBar(false)}
      /> */}

      {/* Similar Product Drawer */}
      <Drawer anchor="right" open={productDrawer} onClose={closeDrawer}>
        <div className="col-12 similar_container">
          <div className="row d-flex mx-0 mb-3 pb-3 align-items-center drawer_header border-bottom">
            <img
              src={CROSS_ICON}
              width="15px"
              onClick={closeDrawer}
              alt="Close-Icon"
            />
            <h5 className="m-0 ml-3">Similar Items</h5>
          </div>

          <div className="row">
            {similarProduct && similarProduct.length > 0 ? (
              similarProduct.map((product, plIndex) => (
                <ProductGrid
                  key={plIndex}
                  {...product}
                  product={product}
                  similarItem={true}
                  showSnackbar={showSnackbar}
                />
              ))
            ) : (
              <NoProductsFound similarItem={true} />
            )}
          </div>
        </div>
      </Drawer>

      <style jsx>{`
        .fixed_filter {
          position: fixed;
          // top: ${getCookie("catId") ? "8.72vw" : "6vw"};
          top: ${getCookie("catId") ? "6vw" : "6vw"};
          z-index: 1;
          background: white;
          width: 72%;
        }  
        // :global(.renderder_loader > div > div){
        //   padding-left: 0px !important;
        // }
        .itemData {
          white-space: nowrap;
          font-size: 0.922vw;
          color: black;
          //font-weight: 600;
        }
        .plp_filter {
          position: -webkit-sticky;
          position: sticky;
          // top: ${getCookie("catId") ? "135px" : "95px"};
          top: ${getCookie("catId") ? "95px" : "95px"};
          z-index: 1;
          background: ${WHITE_COLOR};
          padding-top: 5px;
          border-bottom: 1px solid ${GREY_VARIANT_4};
        }
        .pagination-section :global(.pagination) {
          margin: 0;
          align-items: center;
        }
        .Stiky_filter {
          position: sticky;
          top: ${props.isStore ? "250px" : "163px"};
          z-index: 1;
          max-height: 73vh;
          overflow-y: auto;
        }
        
        .pagination {
          display: flex;
          padding-left: 0;
          list-style: none;
          border-radius: 0.25rem;
          align-items: center;
        }
        :global(.bradcumb_title > div > nav > ol > li:nth-child(1) a) {
          cursor: inherit !important;
        }
        .bradcumb_title{
          position: sticky;
          top: ${props.isStore ? "210px" : "104px"};
          background: #ffffff;
          z-index: 8;
        }
        .pagination-section :global(.pageNumber) {
          padding: 0 7px;
          height: 28px;
          display: flex;
          justify-content: center;
          align-items: center;
          margin-right: 9px;
        }
        .productListHeader{
          
          // padding-top: 46px;
        }
        .sidebarSection{
          width:20%;
        }
        .w-80{
          width:80%;
        }
        .pagination-section :global(.previous a ) {
          height: 42px;
          border-radius: 4px;
          border: 1px solid #d4d5d9;
          text-align: center;
          margin-right: 20px !important;
          padding: 10px 22px;
        }
        .pagination-section :global(.disabled) {
          display: none;
        }
        
        .pagination-section :global(.next a) {
          height: 42px;
          border-radius: 4px;
          border: 1px solid #d4d5d9;
          text-align: center;
          margin-left: 20px;
          padding: 10px 22px;
        }
        .pagination-section :global(.previous a:hover) {
          cursor: pointer;
          text-decoration: none;
        }
        .pagination-section :global(.next a:hover) {
          cursor: pointer;
          text-decoration: none;
        }
        .pagination-section :global(a) {
          color: #000 !important;
          font-size: 0.922vw;
          //font-weight: 600;
        }

        .pagination-section :global(a:hover) {
          cursor: pointer;
          outline: none;
        }

        .pagination-section :global(.pageNumber a:focus) {
          outline: none;
        }

        .pagination-section :global(.pageNumber.active) {
          // font-weight: 500;
          color: #fff;
          letter-spacing: 0.4px;
          border-radius: 2px;
          background-color: #282c3f;
        }
        .pagination-section :global(.pageNumber.active a) {
          color: #fff !important;
        }
        .pagination-section :global(.previous, .next) {
          margin: 0px 10px;
        }
        .drawer_header {
          position: sticky;
          top: 0;
          background: ${WHITE_COLOR};
          z-index: 99;
          padding-top: 10px;
        }

        .similar_container {
          width: 550px;
        }

        .drawer_header img {
          width: 13px;
          cursor: pointer;
        }

        .drawer_header h5 {
          font-size: 19px;
          //font-weight: 700;
        }

        :global(.MuiBreadcrumbs-li p) {
          font-family: ${FONT_FAMILY};
          font-size: 12px;
        }

       
        :global(.MuiGrid-root > div) {
          margin-right: 11px;
          margin-bottom: 11px;
        }      `}</style>
    </Wrapper>
  );
}

export default connect() (ProductListCard);
