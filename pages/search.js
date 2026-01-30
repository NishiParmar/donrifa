import React from "react";
import { connect } from "react-redux";
import _JSXStyle from "styled-jsx/style";
import Context from "../context/context";
import _ from "lodash";
import Router from "next/router";
import CircularProgress from "@material-ui/core/CircularProgress";
import { withStyles } from "@material-ui/core/styles";

// Img && Color
import {
  THEME_COLOR,
  GREY_VARIANT_6,
  SEARCH,
  WHITE_COLOR,
  FONT_FAMILY_IM,
  PRIMARY_BLUE,
  GREY_VARIANT_3,
  BLACK_COLOR,
  NO_SEARCH_ICON,
  GREY_VARIANT_8,
  DEFAULT_HEADER_PADDING_NUM,
  RIGHT_UP_ARROW,
  RECENT_SEARCH,
  RIGHTARROW,
  SEARCH_MOBILE,
  CROSS,
} from "../lib/config";

// Imported Components
import { CAT_LIST_PAGE, PROD_DETAIL_PAGE } from "../fixtures/path/path";
import Image from "../components/image/image";
import InputBox from "../components/input-box/input-box";
import CustomLink from "../components/link/link";
import Wrapper from "../hoc/wrapper";
import NoProductsFound from "../containers/empty-screens/no-products";
import { getMenuCategories } from "../redux/actions/categories/categories";
import { getRecentSearches } from "../redux/actions/search/search";
import { getCookiees } from "../lib/session";
import { SetControlFocus } from "../lib/input-control-data/set-control-focus";
import { GoBackURL } from "../lib/redirection/redirection";
import { ParseProductName } from "../lib/parsers/product-name-parser";
import TextField from "@material-ui/core/TextField";

// Fixtures
import { PROD_LIST_PAGE, SEARCH_URL } from "../fixtures/path/path";

// Services Components
import { getSearchResult } from "../services/search";
import { detectDevice } from "../lib/platform/detect-device";

let wordGlobal = "";

const testWord = (wholeString, id) => {
  let word = wordGlobal;
  let control = document.getElementById(id);
  let innerHTML = wholeString;
  let index = innerHTML.toLowerCase().indexOf(word.toLowerCase());

  if (index >= 0 && control) {
    innerHTML =
      innerHTML.substring(0, index) +
      "<span class='highlight'>" +
      innerHTML.substring(index, index + word.length) +
      "</span>" +
      innerHTML.substring(index + word.length);

    control.innerHTML = innerHTML;
  } else {
    return wholeString;
  }
  return wholeString;
  //   return innerHTML;
};


const TextFields = withStyles({
  root: {
    "& label.Mui-focused": {
      color: "#cccccc",
      borderRadius: "33px",
    },
    "& .MuiInput-underline:after": {
      borderBottomColor: "#cccccc",
      borderRadius: "33px",
    },
    "& .MuiOutlinedInput-root": {
      "& .MuiInputBase-input": {
        padding: "15px",
      },
      "& fieldset": {
        borderColor: "#cccccc",
        border: "1px solid",
        borderRadius: "33px",
      },
      "&:hover fieldset": {
        borderColor: "#cccccc",
        borderRadius: "33px",
      },
      "&.Mui-focused fieldset": {
        borderColor: "#cccccc",
        borderRadius: "33px",
        border: "1px solid",
      },
    },
  },
})(TextField);
class SearchPage extends React.Component {
  static async getInitialProps(ctx) {
    let isMobileViewServer = detectDevice(ctx.ctx); //returns booelan, true for mobile view.

    return {
      isMobileViewServer: Boolean(isMobileViewServer),
    };
  }

  constructor(props) {
    super(props);
    this.state = {
      searchData: [],
      autoFocus: false,
      searchQuery: "",
      showRecentSearches: true,
      isMobile: this.props.isMobileViewServer,
      isLoading: false,
    };

    this.handleSearchText = _.debounce(this.handleSearch, 500);
  }

  clearSearch = () =>
    this.setState({
      searchData: [],
      noProductErr: false,
      showRecentSearches: true,
    });

  componentDidMount = () => {
    this.props.dispatch(getRecentSearches()); // get recent searches
  };

  handleOnBlur = () => {
    this.setState({
      isFocus: false,
      noProductErr:
        !this.state.searchQuery ||
          (this.state.searchQuery && this.state.searchQuery.length < 1)
          ? false
          : this.state.noProductErr,
    });
  };

  // custom search on recent searches data, to show the recent searches based on user types.
  setupCustomRecentSearches = (query) => {
    const { recentSearches } = this.props;
    let customRecentSearch =
      recentSearches &&
      recentSearches.data &&
      recentSearches.data.filter(
        (search) => search.searchText.toLowerCase().indexOf(query) > -1
      );
    this.setState({ customRecentSearch: customRecentSearch });
  };

  // OnChange Module
  handleInputChange = (event) => {
    let searchQuery = event.target.value;
    this.setState({ searchQuery: searchQuery, queryTouched: true }, () => {
      this.setupCustomRecentSearches(searchQuery);
    });

    this.handleSearchText(searchQuery);
  };
  handleCross = () => {
    this.setState({ searchQuery: "" })
  }
  // Type API Call with Debounce
  handleSearch = (searchQuery) => {
    if (searchQuery && searchQuery.length > 1) {
      getSearchResult(searchQuery)
        .then((data) => {
          if (data.data.data && data.data.data.data) {
            this.setState({
              searchData:
                data && data.data && data.data.data ? data.data.data : [],
              searchCategoryData:
                data && data.data ? data.data.categoryData : [],
                searchBrandData:
                data && data.data ? data.data.brandData : [],
              noProductErr: false,
              showRecentSearches: true,
              searchQuery: searchQuery,
            });
          }
        })
        .catch((err) => {
          this.setState({
            searchData: [],
            searchCategoryData: [],
            searchBrandData :[],
            noProductErr: true,
            showRecentSearches: false,
            searchQuery: searchQuery,
          });
        });
    } else {
      this.clearSearch();
    }
  };

  // Enter and Mobile Key Enter Module
  handleEnter = (event) => {
    let searchQuery = event.target.value;

    if (event.key == "Enter") {
      Router.push(`${PROD_LIST_PAGE}/${SEARCH_URL}/${searchQuery}`);
    }
    // if(this.state.isMobile){
      this.handleBack();
    // }
  };

  // returns recent searches ui from API
  getRecentSearchesUI = (recentSearches) => {
    const { customRecentSearch, searchQuery } = this.state;

    let finalRecentSearch =
      customRecentSearch && customRecentSearch.length > 0
        ? customRecentSearch
        : (!searchQuery && recentSearches) ||
          (searchQuery &&
            searchQuery.length < 1 &&
            recentSearches &&
            recentSearches.data)
          ? recentSearches.data
          : [];

    return finalRecentSearch && finalRecentSearch.length > 0 ? (
      <div>
        <p className="search-result-caption">Recent Searches </p>
        <div className="result-wrapper">
          {finalRecentSearch.map((item, searchIndex) => (
            <Wrapper>
              <CustomLink
                href={`${PROD_LIST_PAGE}/${SEARCH_URL}/${ParseProductName(item.searchText || searchQuery)}`}
              >
                <div className="suggestion-wrapper d-flex align-items-center" onClick={this.handleBack}>
                  <div className="col-1">
                    <Image
                      src={RECENT_SEARCH}
                      width="18px"
                      style={{
                        filter:
                          "invert(58%) sepia(47%) saturate(1%) hue-rotate(357deg) brightness(93%) contrast(101%)",
                      }}
                      priority
                    />
                  </div>

                  <div className="col pl-1">
                    <p className={"searchItems"}>{item.searchText}</p>
                    <p className={"searchItems"} style={{ margin: 0 }}>
                      <a className="inSearchCategory">
                        {item.searchIn && item.searchIn.length > 0
                          ? `in ${item.searchIn}`
                          : ""}
                      </a>
                    </p>
                  </div>

                  <div className="col-2 pl-1 text-center">
                    <Image src={RIGHT_UP_ARROW} width="18px" priority/>
                  </div>
                </div>
              </CustomLink>
            </Wrapper>
          ))}
        </div>
      </div>
    ) : (
      // <NoProductsFound
      //   messageStyle={{ textAlign: "center", width: "90%" }}
      //   imageStyle={{ height: "140px" }}
      //   placeHolderImage={NO_SEARCH_ICON}
      // />
      ""
    );
  };

  // returns URL based on the key, weather it should go to PDP or PLP
  getRedirectionUrl = (data, searchQuery) => {
    const { isProduct, productName, childProductId, productId, catName } =
      data || {};
    if (isProduct) {
      return `/product/${productName.replace(
        /\//g,
        "-"
      )}?pid=${childProductId}&cpid=${productId}`;
    }

    return `${PROD_LIST_PAGE}/${SEARCH_URL}/${ParseProductName(
      productName || searchQuery
    )}`;
  };

  // Suggestion API Call Result UI Render
  getSuggestionsUI = (searchData, searchCategoryData, noProductErr, searchBrandData) => {
    return (
      <div className="result-wrapper">
        {/* Show Categories and brand Result from the API */}

        {searchBrandData &&
          searchBrandData.data &&
          searchBrandData.data.length > 0 ? (
          <div className="col-12 text-left">
            <h2 className="ecom_mobsearch">
              {searchBrandData && searchBrandData.text}
            </h2>
          </div>
        ) : (
          ""
        )}

        {/* Show Categories and brand Result from the API */}
        {searchBrandData &&
          searchBrandData.data &&
          searchBrandData.data.length > 0
          ? searchBrandData.data.map((category, categoryIndex) => (
            <Wrapper>
              <CustomLink
                href={`${PROD_LIST_PAGE}/${SEARCH_URL}/${category.name.replace(/ /g, "-")}/${(searchBrandData && searchBrandData.text).replace(/ /g, "-")}/${category._id}`}
              >
                <span onClick={this.handleBack} className="d-block">
                  <div className="suggestion-wrapper d-flex">
                    <div className="col-1">
                      <img
                        src={SEARCH_MOBILE}
                        width="18px"
                        height="18px"
                        alt = "search icon"
                        style={{
                          marginRight: "10px",
                          display: "block",
                          margin: "auto",
                        }}
                      />
                    </div>

                    <div className="col pl-1">
                      <p className={"searchItems"}>{category.name}</p>
                    </div>
                  </div>
                </span>
              </CustomLink>
            </Wrapper>
          ))
          : ""}

        {searchCategoryData &&
          searchCategoryData.data &&
          searchCategoryData.data.length > 0 ? (
          <div className="col-12 text-left">
            <h2 className="ecom_mobsearch">
              {searchCategoryData && searchCategoryData.text}
            </h2>
          </div>
        ) : (
          ""
        )}

        {/* Show Categories and brand Result from the API */}
        {searchCategoryData &&
          searchCategoryData.data &&
          searchCategoryData.data.length > 0
          ? searchCategoryData.data.map((category, categoryIndex) => (
            <Wrapper>
              <CustomLink
                href={`${PROD_LIST_PAGE}/${SEARCH_URL}/${(searchCategoryData && searchCategoryData.text).replace(/ /g, "-")}/${category.name.replace(/ /g, "-")}/${category._id}`}
              >
                <span className="d-block" onClick={this.handleBack}>
                  <div className="suggestion-wrapper d-flex">
                    <div className="col-1">
                      <img
                        src={SEARCH_MOBILE}
                        width="18px"
                        height="18px"
                        alt = "search icon"
                        style={{
                          marginRight: "10px",
                          display: "block",
                          margin: "auto",
                        }}
                      />
                    </div>

                    <div className="col pl-1">
                      <p className={"searchItems"}>{category.name}</p>
                    </div>
                  </div>
                </span>
              </CustomLink>
            </Wrapper>
          ))
          : ""}

        {/* Show Search Result from the API */}
        {searchData && searchData.data && searchData.data.length > 0 ? (
          <div className="col-12 text-left pt-2 border-top">
            <h2 className="ecom_mobsearch">{searchData && searchData.text}</h2>
          </div>
        ) : (
          ""
        )}

        {/* Show Search Result from the API */}
        {searchData && searchData.data && searchData.data.length > 0
          ? searchData.data.map((item, searchIndex) => (
            <Wrapper>
              {/* <CustomLink
                href={`${PROD_LIST_PAGE}/${SEARCH_URL}/${ParseProductName(item.productName || searchQuery)}`}
              > */}
              <CustomLink
                href={`${PROD_DETAIL_PAGE}/${item?.productName.replace("/", "").replace(/&/g, "").replace(/ /g, "-") ||
                    searchQuery.replace("/", "").replace(/&/g, "").replace(/ /g, "-")
                    }?pid=${item?.productId}&cpid=${item?.parentProductId}`}
                >
                <span onClick={this.handleBack} className="d-block">
                  <div className="suggestion-wrapper d-flex">
                    <div className="col-1">
                      <img
                        src={SEARCH_MOBILE}
                        width="18px"
                        height="18px"
                        alt = "search icon"
                        style={{
                          marginRight: "10px",
                          display: "block",
                          margin: "auto",
                        }}
                      />
                    </div>

                    <div className="col pl-1">
                      <p className={"searchItems"}>
                        {testWord(item.productName, "sugg-" + searchIndex)}
                      </p>
                    </div>
                  </div>
                </span>
              </CustomLink>
            </Wrapper>
          ))
          : ""}

        {noProductErr ? (
          <NoProductsFound
            messageStyle={{ textAlign: "center", width: "90%" }}
            imageStyle={{ height: "140px" }}
            placeHolderImage={NO_SEARCH_ICON}
          />
        ) : (
          ""
        )}
      </div>
    );
  };

  // Go Back Module
  handleBack = () => {
    this.state.isMobile ? this.handleLoader() : "";
    let { isCalledAsComponent, onClose } = this.props;
    isCalledAsComponent ? onClose() : GoBackURL();
  };

  // Show / Hide Loader Module
  handleLoader = () => {
    this.setState({
      isLoading: !this.state.isLoading,
    });
  };

  // Form Submit Module
  handleSubmit = () => {
    const { searchQuery } = this.state;
    Router.push(`${PROD_LIST_PAGE}/${SEARCH_URL}/${searchQuery}`);
    // this.state.isMobile ? this.handleBack(): ""
  };

  keyPress = (e) => {
    if (e.keyCode == 13) {
      Router.push(`${PROD_LIST_PAGE}/${SEARCH_URL}/${(e.target.value).replace(/ /g, "-").replace(/&/g, "%26")}`);
      // if(this.state.isMobile){
        this.handleBack();
      // }
    }
  }

  render() {
    const {
      locale,
      cartProducts,
      menuCategories,
      recentSearches,
      isCalledAsComponent,
      onClose,
    } = this.props;
    const {
      searchData,
      searchCategoryData,
      noProductErr,
      searchQuery,
      isFocus,
      showRecentSearches,
      isMobile,
      isLoading,
      searchBrandData
    } = this.state;

    return (
      <Context.Provider value={{ locale: locale }}>
        {isLoading ? (
          <div
            className="position-absolute col-12 d-flex justify-content-center align-items-center"
            style={{ height: "100vh" }}
          >
            <CircularProgress />
          </div>
        ) : (
          ""
        )}

        <div className="col-12">
          <div
            className="row pt-2 align-items-center py-3 search-page-header"
            style={{ boxShadow: "0px 0px 5px 0px rgba(0,0,0,0.3)" }}
          >
            {isMobile && (
              <div className="col-auto pr-0">
                <img src={RIGHTARROW} onClick={this.handleBack} width="20px" alt=""/>
              </div>
            )}

            <div className={`col position-relative ${isMobile ? "" : "pr-1"}`}>
              <div className={`input-group-prepend called-comp-append `}>
                <Image
                  src={SEARCH}
                  width="18px"
                  style={{
                    filter:
                      "invert(58%) sepia(47%) saturate(1%) hue-rotate(357deg) brightness(93%) contrast(101%)",
                  }}
                  priority
                />
              </div>

              <TextFields
                placeholder={locale?.searchProdPlaceHolder}
                className="search_box"
                onKeyDown={this.keyPress}
                onChange={this.handleInputChange}
                autoFocus={true}
                onSubmit={this.handleBack}
                value={this.state.searchQuery}
              // onBlur={this.handleOnBlur}
              />
              {this.state.searchQuery ?
                <div className="Cross_image">
                  <img src={CROSS}
                    width="15px"
                    style={{
                      filter:
                        "invert(58%) sepia(47%) saturate(1%) hue-rotate(357deg) brightness(93%) contrast(101%)",
                    }}
                    onClick={this.handleCross}
                    alt=""
                  />
                </div>
                : ""}
            </div>

            {!isMobile && (
              <div
                className="col-2 px-0 text-center"
                style={{ minWidth: "70px" }}
              >
                <a
                  style={{ fontFamily: FONT_FAMILY_IM, fontSize: "13px" }}
                  onClick={this.handleBack}
                >
                  {locale?.close}
                </a>
              </div>
            )}
          </div>
        </div>

        <div className="content-wrapper">
          {!noProductErr &&
            !isCalledAsComponent &&
            (!searchData || (searchData && searchData.length < 1)) &&
            !isFocus ? (
            <div className="col-12" style={{ padding: "20px 15px" }}>
              <div>
                <p style={{ fontSize: "12px", textTransform: "uppercase" }}>
                  {locale?.ShopByCategories}
                </p>
                {menuCategories &&
                  menuCategories.map((cat, itemIndex) => (
                    <CustomLink
                      href={`${CAT_LIST_PAGE}/${cat.catName}?cid=${cat.id}`}
                      as={`${CAT_LIST_PAGE}/${cat.catName}?cid=${cat.id}`}
                    >
                      <div className="row align-items-center py-3 category-rows" onClick={this.handleBack}>
                        <div className="col-3">
                          <img src={cat.imageUrl} className={"cat_img"} alt=""/>
                        </div>

                        <div className="col-9">
                          <p
                            style={{
                              margin: "0",
                              fontWeight: 500,
                              fontSize: "16px",
                            }}
                          >
                            {cat.catName}
                          </p>
                        </div>
                      </div>
                    </CustomLink>
                  ))}
              </div>
            </div>
          ) : (
            <div className="col-12 mt-1 search-result px-0">
              {/* Recent Searches Section */}
              {searchQuery ? "" : this.getRecentSearchesUI(recentSearches)}

              {/* Search Suggestion Section */}
              {this.getSuggestionsUI(
                searchData,
                searchCategoryData,
                noProductErr,
                searchBrandData
              )}
            </div>
          )}
        </div>

        <style>{`
          .search-page-header{
              position: fixed;
              width: 100%;
              z-index: 999;
              background: ${WHITE_COLOR};
          }

          .MuiFormControl-root {
            width: 100%;
          }

          .MuiInputBase-input {
            margin: 0;
            border: none;
            background: #f5f5f5;
            padding: 5px 37px !important;
            padding-left: 45px !important;
            border-radius: 4px;
            height: 35px !important;
            font-size: 16px;
            color: #000000;
          }

          .MuiInput-underline:before , .MuiInput-underline:after {
            border-bottom: none !important;
          }

          .content-wrapper{
              padding-top: ${DEFAULT_HEADER_PADDING_NUM + 12}px;
              height: 100vh;
              background: ${WHITE_COLOR};
          }

          .cat_img{
              height: 40px;
              width: auto;
              max-width: 100%;
              margin: auto;
              display: block;
          }

            .category-rows{
                border-bottom: 1px solid ${GREY_VARIANT_8};
            }
          
            .ecom_mobsearch {
              font-size: 16px;
              padding: 5px 0;
            }


        
            .input-group-prepend.called-comp-append{
              position: absolute;
              z-index: 99;
              top: 14px;
              left: 25px;
            }
            .Cross_image{
              position: absolute;
    right: 20px;
    top: 13px;
            }
            .search-result-caption{
              margin: 0;
              background: ${WHITE_COLOR};
              padding: 12px 20px;
              color: ${THEME_COLOR};
              font-size: 15px;
              // font-weight: 500;
            }
          
            .search-result{
              // height: calc(100vh - 142px);
              background: ${GREY_VARIANT_6};
              overflow-y: auto;
            }

            .searchItems{
              // font-weight: 500;
              background: ${WHITE_COLOR};
              padding: 0px 20px;
              margin: 0;
              font-size: 13px;
              color: ${BLACK_COLOR};
            }

            .inSearchCategory {
              color: ${THEME_COLOR} !important;
              // font-weight: 500;
              font-size: 12px;
              background: ${WHITE_COLOR};
              // min-height: 16px;
            }

            .suggestion-wrapper{
              margin: 1px 0;
              padding: 15px 0;
              background: ${WHITE_COLOR};
            }                                  
          `}</style>
      </Context.Provider>
    );
  }
}

const mapStateToProp = (state) => {
  return {
    locale: state.locale,
    cartProducts: state.cartProducts,
    menuCategories: state.menuCategories,
    recentSearches: state.recentSearches,
  };
};

export default connect(mapStateToProp)(SearchPage);
