// Main React Components
import React from "react";
import { withRouter } from "next/router";
import { connect } from "react-redux";
import _JSXStyle from "styled-jsx/style";
import Head from "next/head";
// import ShowMoreText from "react-show-more-text";

// Imported Components
import SubFooter from "../components/subfooter/home-subFooter";
import Footerbottom from "../components/Footer/footer";
import Authmodals from "../containers/authmodals/index";
import { detectDevice } from "../lib/platform/detect-device";
import registerWorker from "../lib/registerWorker";
import CustomHead from "../components/html/head";
import Wrapper from "../hoc/wrapper";
import Header from "../containers/header/header";
import { getProductDetails } from "../services/products";
import ProductCardLoader from "../containers/chimer-loader/product-card-loader";
import ProductListSection from "../containers/product-list-section/product-list-section";
import ProductListSectionMobile from "../containers/product-list-section/product-list-section-mobile";
import { attachListener, removeListener } from "../lib/eventManagement";
import { SCROLL, RESIZE } from "../listeners/listener";
import {
  SingleLineLoader,
  SingleThinLineLoader,
} from "../components/loader/chimers";
import {
  API_PY_URL,
  CATEGORY,
  CAT_ID,
  FLOW_TYPE,
  LARGE_SIZE,
  OFFER_BANNER,
  STORE_BANNER,
  STORE_CATEGORY_ID,
  STORE_PROFILE,
  THEME_COLOR,
} from "../lib/config";
import CircularUnderLoad from "../components/loader/circular-loader";
import { parseStringToHtml } from "../lib/parsers/html-parser";
import { detectElementBottomTouch } from "../lib/scroll/scroll-actions";
import { getMyIP } from "../lib/platform/user-platform-data";

// Img && Color
import {
  WHITE_COLOR,
  DEFAULT_FILTER_SHOW,
  COLOR_FILTER,
  BRAND_FILTER,
  SIZE_FILTER,
  CUSTOMER_RATINGS_FILTER,
  PRICE_FILTER,
  DISCOUNT_FILTER,
} from "../lib/config";

// Fixture Components
import {
  CAT_URL,
  CATEGORY_URL,
  BRAND_URL,
  JUST_IN,
  ATTR_URL,
  STORE_URL,
  OFFERS_URL,
  SEARCH_URL,
  BEST_DEALS,
  RECENT_VIEWS,
} from "../fixtures/path/path";
import {
  BRAND_NAME_Q,
  JUSTIN_ID,
  ATTR_NAME_Q,
  STORE_Q,
  CAT_NAME_Q,
  SUB_CAT_NAME_Q,
  SUB_SUB_CAT_NAME_Q,
  FACET_NAME_Q,
  MAX_PRICE_NAME_Q,
  MIN_PRICE_NAME_Q,
  BEST_DEALS_Q,
  SEARCH_NAME_Q,
  ALL_FILTER_PARAMS,
  SORT_Q,
  SORT_DESC_Q,
  SORT_ASC_Q,
  SORT_RECENT_Q,
  OFFER_Q,
} from "../fixtures/filters/filter-params";
import Context from "../context/context";
import {
  getAttributesValue,
  getFilters,
  getFiltersValues,
} from "../services/filterApis";
import {
  getProductList,
  getProductListNew,
  getRecentViews,
} from "../services/products";
import {
  setCookie,
  getCookiees,
  getCookie,
  getLocalStorage,
} from "../lib/session";
import { getUrlSlugs } from "../lib/url/getSlugs";
import { removeQueryString } from "../lib/url/removeQuery";
import { getParameterByName } from "../lib/url/getQueryParameterValue";
import { isMobile } from "../lib/platform/device-data";
import {
  findMinNumberArray,
  findMaxNumberArray,
} from "../lib/math/findMinMaxInArray";
import NewMegaMenu  from "../containers/mega-menu/home-megaMenu";
import { ParseToken } from "../lib/parsers/token-parser";
import { initGuestData } from "../services/guest";
import Button from "../components/button/button";

// export const config = { amp: "hybrid" };
class ProductList extends React.Component {
  static async getInitialProps(ctx) {
    let tokenFromAPI;
    if (!getCookiees("token", ctx.ctx.req)) {
      const guestSignInData = await initGuestData(ctx.ctx); // get the token data from guest/signIn api

      tokenFromAPI =
        guestSignInData && guestSignInData.data && guestSignInData.data.token
          ? guestSignInData.data.token.accessToken
          : "";
    }

    let token = getCookiees("token", ctx.ctx.req) || tokenFromAPI;
    let isMobileViewServer = detectDevice(ctx.ctx); // returns booelan, true for mobile view.
    let Category = ctx.ctx.query && ctx.ctx.query.category;
    let SubCategory = ctx.ctx.query && ctx.ctx.query.subCategory;
    let SubSubCategory = ctx.ctx.query && ctx.ctx.query.subSubCategory;

    const getSeoData = await fetch(
      API_PY_URL +
        `/category/seo?fname=${Category}&sname=${
          SubCategory ? SubCategory : ""
        }&tname=${SubSubCategory ? SubSubCategory : ""}`,
      {
        method: "get",
        headers: {
          "content-type": "application/json",
          authorization: ParseToken(token),
        },
      }
    );

    const SeoObject = await getSeoData.json();

    const menuData = await fetch(
      API_PY_URL + `/mega/menu?storeCategoryId=${STORE_CATEGORY_ID}`,
      {
        method: "get",
        headers: {
          "content-type": "application/json",
          authorization: ParseToken(token),
        },
      }
    );

    const menuArr = await menuData.json();

    return {
      token,
      isMobileViewServer: Boolean(isMobileViewServer),
      SeoObject,
      menuArr,
    };
  }

  state = {
    slugData: null,
    productLoading: true,
    filterLoading: true,
    rendered: false,
    tabwidth: 1200,
    Brands: [],
    filterSelectionData: {},
    SelectionFilter: [],
    bannerData: [],
    Model: false,
    Categoryloading: true,
    isMobileView: this.props.isMobileViewServer,
    catagories: false,
    page: 1,
    windowUrl: "",
    isApiCalling: false,
    NoMoreData: false,
    allFilterData: [],
    filterStrings: [],
    showDetails: false,
    loaderAttribute: true,
  };

  componentDidMount = async () => {
    let myIp = await getMyIP();
    setCookie("IP", myIp); // Set User IP

    this.setState({
      header: JSON.parse(getLocalStorage("header")) || {},
      footer: JSON.parse(getLocalStorage("footer")) || {},
      windowUrl: window.location.href,
    });

    // register a service worker
    // registerWorker();

    let slugData = getUrlSlugs();
    let category;
    let subCategory;
    let subSubCategory;
    let brandsQuery;
    let offersQuery;
    let searchQuery;
    let dealsQuery;
    let searchType = "";
    let recent_views = false;
    let cat_q = null;
    let subCat_q = "";
    let subSubCat_q = "";
    let brands_q = null;
    let just_q = null;
    let store_q = null;
    let deals_q = null;
    let offer_q = "";

    slugData = slugData.map((slug) => removeQueryString(slug));

    switch (slugData[1]) {
      case CAT_URL:
        // creating the query
        slugData[2]
          ? (cat_q = `${CAT_NAME_Q}=${slugData[2].toString()}`)
          : (cat_q = null);

        slugData[3]
          ? (subCat_q = `${SUB_CAT_NAME_Q}=${slugData[3].toString()}`)
          : (subCat_q = null);

        slugData[4]
          ? (subSubCat_q = `${SUB_SUB_CAT_NAME_Q}=${slugData[4].toString()}`)
          : (subSubCat_q = null);

        slugData[4]
          ? (searchType = 2)
          : slugData[3]
          ? (searchType = 1)
          : slugData[2]
          ? (searchType = 0)
          : ""; // insert search type ( for click tracking )
        break;

      case BRAND_URL:
        // create query with brands and categories
        if (slugData[3]) {
          cat_q = `${CAT_NAME_Q}=${slugData[2].toString()}`;
          just_q = `${BRAND_NAME_Q}=${slugData[3].toString()}`;
          break;
        }

        // create query with normal brands
        slugData[2]
          ? (just_q = `${BRAND_NAME_Q}=${
              slugData[2] ? slugData[2] : slugData[3]
            }`)
          : (just_q = null);
        break;

      case "categoriesAtt":
        slugData[2]
          ? (cat_q = `${CAT_NAME_Q}=${slugData[2].toString()}`)
          : (cat_q = null);

        slugData[3]
          ? (subSubCat_q = `${window.location.search}${slugData[3].toString()}`)
          : (subSubCat_q = null);

        slugData[4]
          ? (subCat_q = `${SUB_CAT_NAME_Q}=${slugData[4].toString()}`)
          : (subCat_q = null);

        break;

      case JUST_IN:
        // create query with brands and categories
        if (slugData[3]) {
          cat_q = `${CAT_NAME_Q}=${slugData[2].toString()}`;
          brands_q = `${JUSTIN_ID}=${slugData[3].toString()}`;
          break;
        }

        // create query with normal brands
        slugData[2]
          ? (brands_q = `${JUSTIN_ID}=${
              slugData[2] ? slugData[2] : slugData[3]
            }`)
          : (brands_q = null);
        break;

      case ATTR_URL:
        // create query with brands and categories
        if (slugData[3]) {
          cat_q = `${CAT_NAME_Q}=${slugData[2].toString()}`;
          brands_q = `${ATTR_NAME_Q}=${slugData[3].toString()}`;
          break;
        }

        // create query with normal brands
        slugData[2]
          ? (brands_q = `${ATTR_NAME_Q}=${
              slugData[2] ? slugData[2] : slugData[3]
            }`)
          : (brands_q = null);
        break;

      case STORE_URL:
        // create query with normal brands
        slugData[3]
          ? (store_q = `${STORE_Q}=${slugData[3]}`)
          : (store_q = null);
        break;

      case OFFERS_URL:
        offer_q = `${OFFER_Q}=${getParameterByName(OFFER_Q) ?? ""}`;
        break;

      case SEARCH_URL:
        // extract the last slug for sending in the API query, from the URL.
        slugData[2]
          ? (brands_q = `${SEARCH_NAME_Q}=${decodeURIComponent(
              slugData[slugData.length - 1].toString()
            )}`)
          : (SEARCH_NAME_Q = null);

        break;

      case BEST_DEALS:
        // extract the last slug for sending in the API query, from the URL.
        slugData[1] ? (deals_q = `${BEST_DEALS_Q}=true`) : (deals_q = null);

        break;

      case RECENT_VIEWS:
        recent_views = true;
        break;
    }

    let filtersFromURL = this.convertFromQueryString();
    let urlFilterObject = {};

    filtersFromURL &&
      filtersFromURL.map((filter) => {
        switch (filter.key) {
          case "colour":
            urlFilterObject[[COLOR_FILTER]] = filter.value ? filter.value : "";
            break;
          case BRAND_FILTER:
            urlFilterObject[[BRAND_FILTER]] = filter.value ? filter.value : "";
            break;
          case SIZE_FILTER.toLocaleLowerCase():
            urlFilterObject[[SIZE_FILTER]] = filter.value ? filter.value : "";
            break;
          // case OFFER_Q:
          //   urlFilterObject[[OFFER_Q]] = filter.value ? filter.value : "";
          //   break;
        }
      });

    let query = [
      category,
      subCategory,
      subSubCategory,
      brandsQuery,
      offersQuery,
      searchQuery,
      dealsQuery,
    ]; // add the query parts into array

    query = await query.filter((n) => {
      return n != undefined;
    }); // remove the query part, if its undefined

    let qsArray = [
      cat_q,
      subCat_q,
      subSubCat_q,
      brands_q,
      just_q,
      store_q,
      deals_q,
    ];

    let qsArrayForFilters = [
      cat_q,
      subCat_q,
      subSubCat_q,
      brands_q,
      just_q,
      store_q,
      deals_q,
      offer_q,
    ];

    qsArray = qsArray.filter((n) => {
      return n != undefined && n && n.length > 1;
    });

    qsArrayForFilters = qsArrayForFilters.filter((n) => {
      return n != undefined && n && n.length > 1;
    });

    if (!recent_views) {
      this.getFiltersNew(this.convertToQueryStringOnLoad(qsArrayForFilters));
    }

    const windowUrl = window.location.search;

    this.setState(
      {
        slugData: slugData,
        rendered: true,
        filterLoading: false,
        currentQuery: query,
        searchType: searchType,
        queryArray: qsArray,
        windowUrl: windowUrl.replace("?", ""),
        filterSelectionData: {
          ...urlFilterObject,
          ...this.state.filterSelectionData,
        },
      },
      () => {
        if (recent_views) {
          this.getRecentViewData();
          return;
        }

        this.getProductsNew(this.convertToQueryString(qsArray, true));
      }
    ); // update the slugs data into local state based on url

    // attach event listeners
    attachListener(window, RESIZE, this.handleResize);
    this.handleResize();
    document.addEventListener("scroll", this.trackScrolling);

    // setup current window size on load
    this.setCurrentWindowSize();
  };

  // used to get recently viewed products from API
  getRecentViewData = () => {
    getRecentViews()
      .then((data) => {
        let { categoryData, penCount } = data.data.data;
        this.setState({
          productList: categoryData,
          prodListCount: penCount,
          productLoading: false,
          selectedURLFilters: isMobile()
            ? this.convertFromQueryString()
            : this.state.selectedURLFilters,
        });
      })
      .catch((err) => {});
  };

  // used to get products from API
  getProductsNew = (queryString, isFilterApplied) => {
    getProductListNew(queryString, isFilterApplied, this.state.page)
      .then((data) => {
        let respData = data.data.data;
        this.setState({
          productHeader: respData.footer,
          productList: respData.products,
          prodListCount: respData.penCount,
          bannerData: respData.offerBanner,
          productLoading: false,
          selectedURLFilters: isMobile()
            ? this.convertFromQueryString()
            : this.state.selectedURLFilters,
        });
      })
      .catch((err) => {
        this.setState({
          productList: null,
          productLoading: false,
          noApiProducts: true,
          selectedURLFilters: isMobile()
            ? this.convertFromQueryString()
            : this.state.selectedURLFilters,
        });
      });
  };

  // used to get side filters from API on Page Load
  getFiltersNew = (queryString) => {
    getFilters(queryString)
      .then((data) => {
        let respData = data.data.data;
        this.setState(
          {
            filterList: respData.filters,
            currencyInFilter: respData.currency,
          },
          () => {
            if (isMobile()) {
              this.getMobileFilter(
                respData &&
                  respData.filters &&
                  respData.filters[0] &&
                  respData.filters[0].selType,
                respData.filters &&
                  respData.filters[0] &&
                  respData.filters[0].name
              );
            }

            let tempData = [...respData.filters];
            let filterStrings = [];
            tempData &&
              tempData.map((filter, filterIndex) => {
                filterStrings.push(filter.name);

                if (filter.data && filter.data.length > DEFAULT_FILTER_SHOW) {
                  filter["showItems"] = DEFAULT_FILTER_SHOW;
                }
              });

            this.setState({
              filterListCopy: tempData,
              selectedURLFilters: this.convertFromQueryString(filterStrings),
              filterStrings: filterStrings,
            });
          }
        );
      })
      .catch((err) => {
        this.setState({ productLoading: false });
      });
  };

  // Get Mobile View Filter on Load of Drawer for Get First Value
  getMobileFilter = (selType, name) => {
    const windowUrl = window.location.search.replace("?", "");

    getFiltersValues(windowUrl, selType)
      .then((data) => {
        this.setState({
          filterValue:
            data && data.data && data.data.data ? data.data.data : [],
          allFilterData: {
            ...this.state.allFilterData,
            [name]: data && data.data && data.data.data ? data.data.data : [],
          },
        });
      })
      .catch((err) => {
        this.setState({
          filterValue: [],
        });
      });
  };

  handleFilterSearch = (event) => {
    let filterName = event.target.name;
    let searchString = event.target.value;

    let filterList = [...this.state.filterList];

    let dummyFilter = Object.assign({}, this.state.filterListCopy);

    let dummyFilterArray = [];

    Object.keys(dummyFilter).map((filter, filterIndex) => {
      dummyFilterArray.push(dummyFilter[filter]);
    });

    filterList &&
      filterList.map((filter, filterIndex) => {
        let searchedFiltersData = filter.data;

        if (filter.name == filterName) {
          searchedFiltersData =
            dummyFilterArray[filterIndex].data &&
            dummyFilterArray[filterIndex].data.filter(
              (filterValue, filterValueIndex) =>
                filterValue.toLowerCase().indexOf(searchString.toLowerCase()) >
                -1
            );

          if (searchedFiltersData && searchedFiltersData.length > 0) {
            dummyFilterArray[filterIndex]["data"] = searchedFiltersData;
          }
        }
      });

    this.setState({ dummyFilterArray: dummyFilterArray }, () => {});
  };

  // Pagination API Call
  handlePagination = (currentPage) => {
    let queryString = this.convertToQueryString(this.state.queryArray, false);
    getProductListNew(queryString, false, currentPage)
      .then((data) => {
        let respData = data.data.data;
        this.setState({
          productList: respData.products,
          prodListCount: respData.penCount,
          productLoading: false,
          lastPage: currentPage,
        });
      })
      .catch((err) => {
        this.setState({ productLoading: false });
      });
  };

  // Price Filter
  handlePriceFilter = (name, selectionData) => {
    // Creating Array to show Selected Value in UI as Chip
    let obj = {
      type: "PRICE",
      event: "",
    };

    let filterSelectionData = this.state.filterSelectionData;
    let SelectionFilter = this.state.SelectionFilter;

    filterSelectionData[[PRICE_FILTER]] = [
      selectionData.min,
      selectionData.max,
    ];

    this.setState(
      {
        filterSelectionData: filterSelectionData,
        SelectionFilter: filterSelectionData,
      },
      () => {
        this.applyFilter();
      }
    );
  };

  handleSortFilter = (value) => {
    // Filter Types List
    // 1. Relevance
    // 2. Popularity
    // 3. Price - Low to High
    // 4. Price - Hight to Low

    let sortQuery = [];
    let sortQueryArray = this.state.sortQueryArray
      ? [...this.state.sortQueryArray]
      : [];
    let sq = null;

    switch (Number(value) || value) {
      case 1:
        sq = `${SORT_Q}=${SORT_RECENT_Q}`;
        break;
      case 2:
        sortQuery = [{ "units.floatValue": { order: "asc" } }];
        sq = `${SORT_Q}=${SORT_ASC_Q}`;
        break;
      case 3:
        sortQuery = [{ "units.floatValue": { order: "desc" } }];
        sq = `${SORT_Q}=${SORT_DESC_Q}`;
        break;
    }

    sortQueryArray = [sq];
    sortQueryArray = sortQueryArray.filter((n) => {
      return n != undefined && n && n.length > 0;
    });

    this.setState(
      { sortQuery: sortQuery, sortQueryArray: sortQueryArray, page: 1 },
      () => {
        this.applyFilter();
      }
    );
  };

  // Fucntion Call When User Select Any Filter
  handleFilterSelection = (type, event) => {
    let filterSelectionData = this.state.filterSelectionData;
    let SelectionFilter = this.state.SelectionFilter;
    // check if the selected filter already exist, get the index
    let existIndex =
      event.target && filterSelectionData[type]
        ? filterSelectionData[type].findIndex(
            (item) => item === event.target.value.replace(/&/g, "%26")
          )
        : -1;

    // Creating Array to show Selected Value in UI as Chip
    let obj = {
      type: type,
      event: event?.target?.value,
    };

    existIndex < 0
      ? SelectionFilter.push(obj)
      : SelectionFilter.splice(existIndex, 1);

    // creating the key of selected filters and maintain the array for that key based on the set of checkbox selected
    // for example, {Brands: ["Puma, "Nike"]}

    if (type == PRICE_FILTER) {
      filterSelectionData[[PRICE_FILTER]] = [event.min, event.max];
    } else if (type == "discountFilter") {
      filterSelectionData["discountFilter"] = [event.target.value];
    } else if (type == "ratingFilter") {
      filterSelectionData["ratingFilter"] = [event.target.value];
    } else {
      filterSelectionData[type]
        ? existIndex < 0
          ? filterSelectionData[type].push(
              event.target.value.replace(/&/g, "%26")
            )
          : filterSelectionData[type].splice(existIndex, 1)
        : event.target && event.target.checked
        ? (filterSelectionData[type] = [
            event.target.value.replace(/&/g, "%26"),
          ])
        : "";
    }

    this.setState(
      {
        filterSelectionData: filterSelectionData,
        SelectionFilter: SelectionFilter,
        page: 1,
      },
      () => {
       
        // prevent the execution control if its mobile device,
        // we dont want to call the api in mobile filter selection.
        // rather we need to call api on 'apply' button
        if (isMobile()) {
          return;
        }

        // If Category Come then don't need to call filter
        if (type == CATEGORY) {
        } else {
          this.applyFilter();
        }
      }
    );
  };
  handleCategoriesFilter = (type, event, parentCat) => {

    let filterSelectionData = this.state.filterSelectionData;
    let SelectionFilter = this.state.SelectionFilter;
    let catparent = this.state.catparent;
    // check if the selected filter already exist, get the index
    let existIndex =
      event.target && filterSelectionData[type]
        ? filterSelectionData[type].findIndex(
            (item) => item === event.target.value.replace(/&/g, "%26")
          )
        : -1;

    // Creating Array to show Selected Value in UI as Chip
    let obj = {
      type: type,
      event: event.target.value,
      pCat: parentCat,
    };

    existIndex < 0
      ? SelectionFilter.push(obj)
      : SelectionFilter.splice(existIndex, 1);

    filterSelectionData[type] = [event.target.value];
    catparent = [parentCat];

    this.setState(
      {
        filterSelectionData: filterSelectionData,
        SelectionFilter: SelectionFilter,
        catparent: catparent,
        page: 1,
        savingValue: event.target.value,
      },
      () => {
        
        // prevent the execution control if its mobile device,
        // we dont want to call the api in mobile filter selection.
        // rather we need to call api on 'apply' button
        if (isMobile()) {
          return;
        }
      }
    );
  };

  // Apply Filter
  applyFilter = () => {
    let appliedFilterQuery = [];
    let brandQuery = this.state.brandQuery;
    let sizeQuery = this.state.sizeQuery;
    let colorsQuery = this.state.colorsQuery;
    let ratingQuery = this.state.ratingQuery;
    let discountQuery = this.state.discountQuery;
    let priceQuery = this.state.priceQuery;
    let offersQuery = this.state.offersQuery;
    let CatQuery = this.state.CatQuery;
    let SubCatQuery = this.state.SubCatQuery;
    let bq = "";
    let dq = "";
    let rq = "";
    let sq = "";
    let cq = "";
    let pq = "";
    let Catq = "";
    let Scatq = "";
    let attrq = "";

    let attributeTitleArray = [];
    let attributeValueArray = [];
    let attr_query_array = [];
    this.state.filterSelectionData &&
      Object.keys(this.state.filterSelectionData).map((filterName) => {
        switch (filterName) {
          case CATEGORY:
            CatQuery =
              this.state.filterSelectionData[filterName] &&
              this.state.filterSelectionData[filterName].length > 0
                ? (Catq += `${CAT_NAME_Q}=${this.state.catparent}`)
                : (Catq = null);
            SubCatQuery =
              this.state.filterSelectionData[filterName] &&
              this.state.filterSelectionData[filterName].length > 0
                ? (Scatq += `${SUB_CAT_NAME_Q}=${this.state.filterSelectionData[
                    filterName
                  ].join(",")}`)
                : (Scatq = null);
            break;
          case BRAND_FILTER:
            brandQuery =
              this.state.filterSelectionData[filterName] &&
              this.state.filterSelectionData[filterName].length > 0
                ? (bq += `${BRAND_NAME_Q}=${this.state.filterSelectionData[
                    filterName
                  ].join(",")}`)
                : (bq = null);
            break;

          case "discountFilter":
            this.state.filterSelectionData[filterName] &&
            this.state.filterSelectionData[filterName].length > 0
              ? (dq += `${"discountFilter"}=${this.state.filterSelectionData[
                  filterName
                ].join(",")}`)
              : (dq = null);
            break;

          case SIZE_FILTER:
            sizeQuery =
              this.state.filterSelectionData[filterName] &&
              this.state.filterSelectionData[filterName].length > 0
                ? (sq += `size=${this.state.filterSelectionData[
                    filterName
                  ].join(",")}`)
                : (sq = null);
            break;

          case COLOR_FILTER:
            colorsQuery =
              this.state.filterSelectionData[filterName] &&
              this.state.filterSelectionData[filterName].length > 0
                ? (cq += `colour=${this.state.filterSelectionData[
                    filterName
                  ].join(",")}`)
                : (cq = null);
            break;

          case CUSTOMER_RATINGS_FILTER:
            ratingQuery =
              this.state.filterSelectionData[filterName] &&
              this.state.filterSelectionData[filterName].length > 0
                ? {
                    range: {
                      avgRating: {
                        gte: findMinNumberArray(
                          this.state.filterSelectionData[filterName]
                        ),
                        lte: findMaxNumberArray(
                          this.state.filterSelectionData[filterName]
                        ),
                      },
                    },
                  }
                : undefined;

            // remove "lte" from query, if only one rating is selected
            ratingQuery
              ? this.state.filterSelectionData[filterName].length === 1
                ? delete ratingQuery["range"]["avgRating"]["lte"]
                : ""
              : "";

            break;

          case DISCOUNT_FILTER:
            discountQuery =
              this.state.filterSelectionData[filterName] &&
              this.state.filterSelectionData[filterName].length > 0
                ? {
                    range: {
                      "offer.discountValue": {
                        gte: findMinNumberArray(
                          this.state.filterSelectionData[filterName]
                        ),
                        lte: findMaxNumberArray(
                          this.state.filterSelectionData[filterName]
                        ),
                      },
                    },
                  }
                : undefined;

            // remove "lte" from query, if only one rating is selected
            discountQuery
              ? this.state.filterSelectionData[filterName].length === 1
                ? delete discountQuery["range"]["offer.discountValue"]["lte"]
                : ""
              : "";

            break;

          case PRICE_FILTER:
            priceQuery =
              this.state.filterSelectionData[filterName] &&
              this.state.filterSelectionData[filterName].length > 0
                ? (pq = `${MIN_PRICE_NAME_Q}=${findMinNumberArray(
                    this.state.filterSelectionData[filterName]
                  )}&${MAX_PRICE_NAME_Q}=${findMaxNumberArray(
                    this.state.filterSelectionData[filterName]
                  )}`)
                : (pq = null);
            break;

          case OFFER_Q:
            offersQuery = `${OFFER_Q}=${getParameterByName(OFFER_Q)}`;
            break;

          case "ratingFilter":
            this.state.filterSelectionData[filterName] &&
            this.state.filterSelectionData[filterName].length > 0
              ? (rq += `${"ratingFilter"}=${this.state.filterSelectionData[
                  filterName
                ].join(",")}`)
              : (rq = null);
            break;

          default:
            attributeTitleArray.push(filterName);
            attributeValueArray.push(
              this.state.filterSelectionData[filterName]?.join(",")
            );

            let isAttrAvailableIndex = attr_query_array.findIndex(
              (item) => item.key == filterName
            );

            if (isAttrAvailableIndex > -1) {
              attr_query_array[isAttrAvailableIndex].value =
                this.state.filterSelectionData[filterName];
            } else {
              if (
                this.state.filterSelectionData[filterName] &&
                this.state.filterSelectionData[filterName].length > 0
              ) {
                attr_query_array.push({
                  key: FACET_NAME_Q + filterName,
                  value: this.state.filterSelectionData[filterName],
                });
              }
            }

            break;
        }
      });

    attr_query_array.length > 0
      ? attr_query_array.map((attr) => {
          attrq += attr.key + "=" + attr.value.join(",") + "&";
        })
      : "";

    let qsArray = [bq, dq, sq, cq, pq, attrq, offersQuery, rq, Catq, Scatq];

    this.state.queryArray
      ? (qsArray = [...qsArray, ...this.state.queryArray])
      : "";
    this.state.sortQueryArray
      ? (qsArray = [...qsArray, ...this.state.sortQueryArray])
      : "";
    qsArray = qsArray.filter((n) => {
      return n != undefined && n && n.length > 1;
    });

    let query = [
      brandQuery,
      sizeQuery,
      colorsQuery,
      ratingQuery,
      discountQuery,
      priceQuery,
      CatQuery,
      SubCatQuery,
    ];
    appliedFilterQuery = query.filter((n) => {
      return n != undefined;
    }); // remove the query part, if its undefined

    let newTemp = [];

    let attributeTitleQuery = {
      match_phrase_prefix: {
        "string_facet.facet-name": attributeTitleArray.join(","),
      },
    };

    let attributeValueQuery = {
      match_phrase_prefix: {
        "string_facet.facet-value": attributeValueArray.join(","),
      },
    };

    attributeTitleArray && attributeTitleArray.length > 0
      ? newTemp.push(attributeTitleQuery)
      : "";
    attributeValueArray && attributeValueArray.length > 0
      ? newTemp.push(attributeValueQuery)
      : "";

    this.setState(
      {
        appliedFilterQuery: [...appliedFilterQuery],
        brandQuery: brandQuery,
        sizeQuery: sizeQuery,
        attributeQuery: [],
        colorsQuery: colorsQuery,
        ratingQuery: ratingQuery,
        discountQuery: discountQuery,
        priceQuery: priceQuery,
        offersQuery: offersQuery,
        CatQuery: CatQuery,
      },
      () => {
        this.getProductsNew(this.convertToQueryString(qsArray, false), true);
      }
    );
  };

  handleSeeAllFilters = (event) => {
    let tempFilters = this.state.filterListCopy;
    tempFilters &&
      tempFilters.map((filter, filterIndex) => {
        if (event && filter.name === event.target.name) {
          filter["showItems"]
            ? (filter["showItems"] = filter["showItems"] + DEFAULT_FILTER_SHOW)
            : "";
        } else if (!event) {
          filter["showItems"] = DEFAULT_FILTER_SHOW;
        }
      });

    this.setState({ filterListCopy: tempFilters });
  };

  convertToQueryString = (selectedFilterArray, isOnLoad) => {
    // get the current query string into array form
    let urlQueryString = window.location.search
      ? window.location.search.split("&")
      : [];

    let finalQueryStringArray =
      isOnLoad && urlQueryString.length > 0
        ? urlQueryString.map((item) =>
            item.indexOf("%26") > -1
              ? item
              : decodeURIComponent(item.replace("?", "").replace(/&/g, "%26"))
          )
        : selectedFilterArray.map((item) =>
            item.indexOf("%26") > -1
              ? item
              : decodeURIComponent(
                  // item.replace("?", "").replace(/&/g, "%26")
                  item
                    .replace(/[^a-zA-Z 0-9=_,&-./]+/g, "")
                    .replace(/&/g, "%26")
                )
          );

    let finalQueryString = finalQueryStringArray.join("&"); // merge query string array into normal string

    // the following line resolves conflict between & of data and & of query params, if & found in data, encode it and send to the API.
    let encodedElements =
      finalQueryStringArray &&
      finalQueryStringArray.map((item) =>
        item.indexOf("&") > -1 &&
        item.indexOf("minprice") < 0 &&
        item.indexOf("facet") < 0
          ? encodeURIComponent(item).replace("%3D", "=")
          : item
      );

    // append latest query string to URL part
    window.history.replaceState(
      window.history.state,
      "",
      `${window.location.pathname + "?" + finalQueryString.replace(/&&/g, "&")}`
      // decodeURIComponent(finalQueryString).replace(/&&/g, "&")
    );
    setTimeout(() => {
      this.setState({
        selectedURLFilters: this.convertFromQueryString(
          this.state.filterStrings
        ),
      });
    }, 200);

    // return the latest selections, in form of query string to send in API.
    return encodedElements
      ? encodedElements.join("&").replace(/&&/g, "&")
      : decodeURIComponent(finalQueryString).replace(/&&/g, "&");
    // return decodeURIComponent(finalQueryString).replace(/&&/g, "&");
  };

  convertToQueryStringOnLoad = (selectedFilterArray) => {
    let finalQueryString = selectedFilterArray.join("&"); // merge query string array into normal string

    // return the latest selections, in form of query string to send in API.
    return finalQueryString.replace(/&&/g, "&");
  };

  // function will read the parameters from URL and form 1 array for filters.
  convertFromQueryString = (filterStrings) => {
    let urlQueryString = window.location.search;
    let parsedArrayFromQueryString = [];

    ALL_FILTER_PARAMS.map((param) => {
      if (urlQueryString.indexOf(param) > -1) {
        if (
          param == FACET_NAME_Q &&
          urlQueryString.indexOf(FACET_NAME_Q) > -1
        ) {
          filterStrings &&
            filterStrings.map((filter) =>
              getParameterByName(FACET_NAME_Q + filter)
                ? parsedArrayFromQueryString.push({
                    key: param,
                    value: getParameterByName(FACET_NAME_Q + filter).split(","),
                  })
                : ""
            );
        } else {
          parsedArrayFromQueryString.push({
            key: param,
            value: getParameterByName(param)
              ? getParameterByName(param).split(",")
              : [],
          });
        }
      }
    });

    return parsedArrayFromQueryString;
  };

  setCurrentWindowSize = () => {
    this.setState({ tabwidth: window.outerWidth });
  };

  // remove resources in this life cycle
  componentWillUnmount = () => {
    removeListener(window, RESIZE, this.handleResize);
    document.removeEventListener("scroll", this.trackScrolling);
  };

  // Read More Module
  executeOnClick = (isExpanded) => {
    // if (isExpanded) {
    //   this.setState({
    //     showDetails: true,
    //   });
    // }
  };

  // Close Read More Module
  closeViewMore = () => {
    this.setState({
      showDetails: false,
    });
  };

  // Scroll API Call
  trackScrolling = async () => {
    let mainPage = document.querySelector(".basePadding");
    this.setState({ ScrollValue: window.scrollY });
    if (detectElementBottomTouch(mainPage, 400)) {
      return new Promise(async (res, rej) => {
        try {
          if (this.state.NoMoreData) {
          } else {
            this.state.isApiCalling ? "" : await this.getScrollProducts();
          }
          res();
        } catch (e) {
          rej();
        }
      });
    }

    if (isMobile()) {
      const wrappedElement = document.getElementById("mobilePadding");

      if (this.isBottom(wrappedElement)) {
        return new Promise(async (res, rej) => {
          try {
            if (this.state.NoMoreData) {
            } else {
              this.state.isApiCalling ? "" : await this.getScrollProducts();
            }
            res();
          } catch (e) {
            rej();
          }
        });
      }
    }
  };

  // Detect Bottom Touch
  isBottom(el) {
    return el?.getBoundingClientRect().bottom <= window.innerHeight;
  }

  // Get new Products On Scroll
  getScrollProducts = () => {
    const { productList } = this.state;

    if (this.state.prodListCount && this.state.prodListCount >= 20) {
      let page = this.state.page;
      page++;
      this.setState({
        page: page,
        isApiCalling: true,
      });
      const windowUrl = window.location.search.replace("?", "");

      return new Promise(async (res, rej) => {
        try {
          let result = await getProductListNew(
            windowUrl,
            false,
            this.state.page
          );

          let respData = result.data.data;
          this.setState({
            productList: [...productList, ...respData.products],
            prodListCount: respData.penCount,
            bannerData: respData.offerBanner,
            isApiCalling: false,
            NoMoreData: false,
          });
          res();
        } catch {
          this.setState({
            isApiCalling: false,
            NoMoreData: true,
          });
          rej();
        }
      });
    } else {
    }
  };

  // update the window size in state
  handleResize = () => {
    this.setState({
      tabwidth: window.outerWidth,
      isMobileView: window.outerWidth < LARGE_SIZE ? true : false,
    });
  };

  addToCart = () => {
    this.setState({ isAdded: true });
  };

  handleCatagories = () => {
    this.setState({
      catagories: !this.state.catagories,
      shoppingList: false,
      Categoryloading: false,
    });
  };

  //function to open shopping list
  handleShoppingList = () => {
    if (this.props.userProfileData) {
      isSuperMarket()
        ? this.setState({ shoppingList: true, catagories: true })
        : this.setState({
            shoppingList: !this.state.shoppingList,
            catagories: !this.state.catagories,
          });
    } else {
      this.handleAuthOpen();
    }
  };

  // Function to open a login Model
  handleAuthOpen = () => {
    this.AuthRef.openAuthmodal();
  };

  // Explansion Web Click Module
  handleChange = (panel, filterName) => (event, newExpanded) => {
    const windowUrl = window.location.search.replace("?", "");
    const filterDataAvailable = Object.keys(this.state.allFilterData).findIndex(
      (name) => name == filterName
    );

    // if filterDataAvailable > -1 then current selected filter data is available so that API is not calling for those filter
    if (panel == 6) {
      if (filterDataAvailable > -1) {
        this.setState({
          filterValue: this.state.allFilterData?.[filterName],
          expanded: newExpanded ? filterName : false,
        });
      } else {
        newExpanded == true
          ? getAttributesValue(windowUrl, panel, filterName)
              .then((data) => {
                this.setState({
                  filterValue:
                    data && data.data && data.data.data ? data.data.data : [],
                  allFilterData: {
                    ...this.state.allFilterData,
                    [filterName]:
                      data && data.data && data.data.data ? data.data.data : [],
                  },
                  expanded: newExpanded ? filterName : false,
                  loaderAttribute: false,
                });
              })
              .catch((err) => {
                this.setState({
                  filterValue: [],
                  expanded: newExpanded ? filterName : false,
                  loaderAttribute: false,
                });
              })
          : this.setState({
              expanded: newExpanded ? filterName : false,
            });
      }
    } else {
      if (filterDataAvailable > -1) {
        this.setState({
          filterValue: this.state.allFilterData?.[filterName],
          expanded: newExpanded ? filterName : false,
        });
      } else {
        newExpanded == true
          ? getFiltersValues(windowUrl, panel)
              .then((data) => {
                this.setState({
                  filterValue:
                    data && data.data && data.data.data ? data.data.data : [],
                  allFilterData: {
                    ...this.state.allFilterData,
                    [filterName]:
                      data && data.data && data.data.data ? data.data.data : [],
                  },
                  expanded: newExpanded ? filterName : false,
                  loaderAttribute: false,
                });
              })
              .catch((err) => {
                this.setState({
                  filterValue: [],
                  expanded: newExpanded ? filterName : false,
                  loaderAttribute: false,
                });
              })
          : this.setState({
              expanded: newExpanded ? filterName : false,
            });
      }
    }
  };

  // Mobile View Vertiocal Tabs Filter Module
  handleMobileTabs = (filterIndex, filter) => {
    const windowUrl = window.location.search.replace("?", "");
    const filterDataAvailable = Object.keys(this.state.allFilterData).findIndex(
      (name) => name == filter
    );

    if (filterIndex == 6) {
      if (filterDataAvailable > -1) {
        this.setState({
          filterValue: this.state.allFilterData?.[filter],
        });
      } else {
        getAttributesValue(windowUrl, filterIndex, filter)
          .then((data) => {
            this.setState({
              filterValue:
                data && data.data && data.data.data ? data.data.data : [],
              allFilterData: {
                ...this.state.allFilterData,
                [filter]:
                  data && data.data && data.data.data ? data.data.data : [],
              },
            });
          })
          .catch((err) => {
            this.setState({
              filterValue: [],
            });
          });
      }
    } else {
      if (filterDataAvailable > -1) {
        this.setState({
          filterValue: this.state.allFilterData?.[filter],
        });
      } else {
        getFiltersValues(windowUrl, filterIndex)
          .then((data) => {
            this.setState({
              filterValue:
                data && data.data && data.data.data ? data.data.data : [],
              allFilterData: {
                ...this.state.allFilterData,
                [filter]:
                  data && data.data && data.data.data ? data.data.data : [],
              },
            });
          })
          .catch((err) => {
            this.setState({
              filterValue: [],
            });
          });
      }
    }
  };
  render() {
    const {
      tabwidth,
      categoryListData,
      productList,
      slugData,
      productLoading,
      rendered,
      filterLoading,
      prodListCount,
      filterList,
      filterListCopy,
      dummyFilterArray,
      isAdded,
      banners,
      noApiProducts,
      selectedURLFilters,
      bannerData,
      catagories,
      shoppingList,
      filterValue,
      footer,
      header,
    } = this.state;

    const { SeoObject } = this.props;

    const slugLastTitle = slugData
      ? slugData[slugData.length - 1].replace(/%26/g, "&")
      : "";

    const slugStoreTitle = slugData
      ? slugData[slugData.length - 3].replace(/%26/g, "&")
      : "";

    const StoreName = slugData
      ? slugData[slugData.length - 2].replace(/%26/g, "&")
      : "";

    return (
      <Wrapper>
        <Head>
          <link
            rel="stylesheet"
            type="text/css"
            charSet="UTF-8"
            href="https://cdnjs.cloudflare.com/ajax/libs/slick-carousel/1.6.0/slick.min.css"
          />

          <link
            rel="stylesheet"
            type="text/css"
            href="https://cdnjs.cloudflare.com/ajax/libs/slick-carousel/1.6.0/slick-theme.min.css"
          />
        </Head>

        {/* SEO TAGS and HTML Heads */}
        <CustomHead
          ogTitle={
            SeoObject && SeoObject.data && SeoObject.data.title
              ? SeoObject.data.title
              : ""
          }
          title={
            SeoObject && SeoObject.data && SeoObject.data.title
              ? SeoObject.data.title
              : ""
          }
          ogImage={
            SeoObject && SeoObject.data && SeoObject.data.mobileImage
              ? SeoObject.data.mobileImage
              : ""
          }
          description={parseStringToHtml(
            SeoObject && SeoObject.data && SeoObject.data.description
              ? SeoObject.data.description
              : ""
          )}
        />

        {!this.state.isMobileView ? (
          <Wrapper>
            {/* Creating and Providing Context to All the child components in the tree */}
            <Context.Provider
              value={{ locale: this.props.locale, rendered: rendered }}
            >
              {/* Header Section */}
              <Header
                slugData={slugData}
                handleShoppingList={this.handleShoppingList}
                ecomProduct={true}
                newEcom={true}
                ecomheader={header}
                tabwidth={this.state.tabwidth}
                menu={this.props.menuArr?.data}
              />

              {/* Mega Menu Module */}
              {this.state.tabwidth < LARGE_SIZE ? (
                ""
              ) : (
                <NewMegaMenu menu={this.props.menuArr?.data} newEcom={true} />
              )}

              {/* Brand and Category Header Module */}
              {this.state.productHeader?.title && slugData[1] == "brands" ? (
                <div className="col-12 px-0">
                  {/* <div className="productHeader_desc">
                    <div className="banner_module">
                      <img
                        src={STORE_BANNER}
                        width="100%"
                        height={"300px"}
                      />
                    </div>
                    <div className="d-flex px-5">
                      <div className="col-auto pl-2 pr-0">
                        <div className="brandProfile imgBorder ">
                          <img
                            src={STORE_PROFILE}
                            width="100%"
                            height={"130px"}
                            className="imgBorder"
                          />
                        </div>
                      </div>
                      <div className="col py-2 d-flex flex-column justify-content-end">
                          <h5 style={{ fontWeight: "600", textTransform: 'uppercase' }}>
                            {this.state.productHeader &&
                              this.state.productHeader.title}
                          </h5>
                          <div>
                            <label className="brandDescription m-0">
                              {parseStringToHtml(
                                this.state.productHeader &&
                                  this.state.productHeader.description
                              )}
                            </label>
                            <label className="showMore">
                              Show More
                            </label>
                          </div>
                      </div>
                      <div className="col-auto py-2 d-flex align-items-end">
                        <Button
                          variant="contained"
                          className="Follow_Btn cursor custom__btn w-100"
                          // onClick={props.onClick}
                          type="button"
                        >
                          FOLLOW
                        </Button>
                      </div>
                    </div>
                    <div className="d-flex px-4 py-3">
                      <div className="col-4">
                        <img
                          src={OFFER_BANNER}
                          width="100%"
                          height={"100%"}
                          className="imgBorder"
                        />
                      </div>
                      <div className="col-4">
                        <img
                            src={OFFER_BANNER}
                            width="100%"
                            height={"100%"}
                            className="imgBorder"
                          />
                      </div>
                      <div className="col-4">
                        <img
                          src={OFFER_BANNER}
                          width="100%"
                          height={"100%"}
                          className="imgBorder"
                        />
                      </div>
                    </div>
                  </div> */}

                  <div className="row justify-content-center pt-4">
                    <div className="col-12 d-flex justify-content-center productHeader_desc">
                      <div className="col-11 ecom_text">
                        <h5 style={{ fontWeight: "600" }}>
                          {this.state.productHeader &&
                            this.state.productHeader.title}
                        </h5>
                        <div>
                        {parseStringToHtml(
                          this.state.productHeader &&
                            this.state.productHeader.description
                        )}
                        </div>

                      </div>
                    </div>
                  </div>
                </div>
              ) : this.state.productHeader && this.state.productHeader.title ? (
                <div className="pt-4">
                  <div className="col-11 pl-5 ecom_text productHeader_desc">
                    <h5 style={{ fontWeight: "600" }}>
                      {this.state.productHeader &&
                        this.state.productHeader.title}
                    </h5>
                    <div>
                    <span className="brandDescription">
                      {parseStringToHtml(
                        this.state.productHeader &&
                          this.state.productHeader.description
                      )}
                    </span>
                  </div>
                </div>
                </div>
              ) : (
                <div className="productHeader_desc" />
              )}
              {this.state.productLoading ? (
                <div className="col-12" style={{ paddingTop: "100px" }}>
                  <div className="row">
                    <div className="col-3 pt-3">
                      <div className="filter_shimmer">
                        <SingleLineLoader width={"60%"} />
                        <SingleThinLineLoader
                          width="90%"
                          height={15}
                          style={{ margin: "7px 0px", marginRight: "10px" }}
                          count={5}
                        />

                        <br />

                        <SingleLineLoader width={"60%"} />
                        <SingleThinLineLoader
                          width="90%"
                          height={15}
                          style={{ margin: "7px 0px", marginRight: "10px" }}
                          count={5}
                        />

                        <br />

                        <SingleLineLoader width={"60%"} />
                        <SingleThinLineLoader
                          width="90%"
                          height={15}
                          style={{ margin: "7px 0px", marginRight: "10px" }}
                          count={5}
                        />

                        <br />

                        <SingleLineLoader width={"60%"} />
                        <SingleThinLineLoader
                          width="90%"
                          height={15}
                          style={{ margin: "7px 0px", marginRight: "10px" }}
                          count={5}
                        />
                      </div>
                    </div>
                    <div className="col-9 shimmerrrrr">
                      <ProductCardLoader boxCount={5} />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="basePadding" id="MainPLPid">
                  <ProductListSection
                    tabwidth={tabwidth}
                    productList={productList}
                    slugData={slugData}
                    productLoading={productLoading}
                    filterLoading={filterLoading}
                    rendered={rendered}
                    prodListCount={prodListCount}
                    handlePagination={this.handlePagination}
                    onTabChange={this.handleSortFilter}
                    filterList={filterListCopy}
                    handleFilterSelection={this.handleFilterSelection}
                    handleClear={this.handleClear}
                    handleFilterSearch={this.handleFilterSearch}
                    handleSeeAllFilters={this.handleSeeAllFilters}
                    handlePriceFilter={this.handlePriceFilter}
                    noApiProducts={noApiProducts}
                    selectedURLFilters={selectedURLFilters}
                    bannerData={bannerData}
                    handleCatagories={this.handleCatagories}
                    slugStoreTitle={slugStoreTitle}
                    StoreName={StoreName}
                    handleChange={this.handleChange}
                    expanded={this.state.expanded}
                    filterValue={filterValue}
                    isApiCalling={this.state.isApiCalling}
                    filterSelectionData={this.state.filterSelectionData}
                    isMobileView={this.state.isMobileView}
                    SelectionFilter={this.state.SelectionFilter}
                    ScrollValue={this.state.ScrollValue}
                    loaderAttribute={this.state.loaderAttribute}
                  />
                </div>
              )}
              {/* SubFooter Module */}
              <div className="pt-5">
                <SubFooter footer={footer} show={true} />
              </div>

              {/* Footer Module */}
              <Footerbottom />

              <Authmodals onRef={(ref) => (this.AuthRef = ref)} />
            </Context.Provider>
          </Wrapper>
        ) : (
          <Wrapper>
            {/* Creating and Providing Context to All the child components in the tree */}
            <Context.Provider value={{ locale: this.props.locale }}>
              {productLoading ? (
                <div
                  className="row justify-content-center align-items-center"
                  style={{ height: "100vh" }}
                >
                  <CircularUnderLoad
                    loaderStyle={{ color: THEME_COLOR }}
                    thickness={3}
                  />
                </div>
              ) : (
                <Wrapper>
                  {/* Brand and Category Header Module */}
                  {this.state.productHeader &&
                  this.state.productHeader.description ? (
                    <div className="col-12 pt-4 pb-2 ecom_spacing">
                      <div className="row justify-content-center">
                        <div className="col-12 ecom_text">
                          <h5>
                            {this.state.productHeader &&
                              this.state.productHeader.title}
                          </h5>

                          {/* <ShowMoreText
                            lines={3}
                            more="Show more"
                            less="Show less"
                            className="content-css"
                            anchorClass="my-anchor-css-class"
                            onClick={this.executeOnClick}
                            expanded={false}
                            width={350}
                            truncatedEndingComponent={"... "}
                          > */}
                            {parseStringToHtml(
                              this.state.productHeader &&
                                this.state.productHeader.description
                            )}
                          {/* </ShowMoreText> */}
                        </div>
                      </div>
                    </div>
                  ) : (
                    ""
                  )}

                  <div className="mobileView" id="mobilePadding">
                    <ProductListSectionMobile
                      isMobileView={this.state.isMobileView}
                      productList={productList}
                      handleSortFilter={this.handleSortFilter}
                      slugData={slugLastTitle}
                      slugTitle={slugData}
                      filterList={filterList}
                      handleFilterSelection={this.handleFilterSelection}
                      productLoading={productLoading}
                      handleMobileTabs={this.handleMobileTabs}
                      applyMobileFilters={this.applyFilter}
                      filterSelectionData={this.state.filterSelectionData}
                      selectedURLFilters={selectedURLFilters}
                      filterValue={filterValue}
                      handlePriceFilter={this.handlePriceFilter}
                      isApiCalling={this.state.isApiCalling}
                      handleCategoriesFilter={this.handleCategoriesFilter}
                      EcomHeader={
                        this.state.productHeader &&
                        this.state.productHeader.description
                          ? true
                          : false
                      }
                      savingValue={this.state.savingValue}
                    />
                  </div>
                </Wrapper>
              )}

              {/* Show More Details Module */}
              {/* <BottomDrawer
                open={this.state.showDetails}
                onClose={this.closeViewMore}
              >
                asldlasj
              </BottomDrawer> */}
            </Context.Provider>
          </Wrapper>
        )}

        <style jsx>
          {`
            .ecom_text {
              font-size: 13px;
              padding-bottom: 5px;
            }
            

            .brandProfile{
              border: 3px solid #fff;
              margin-top: -68px;
            }

            .imgBorder{
              border-radius: 14px;
            }

            .basePadding {
              background: ${WHITE_COLOR};
              padding: 5px 25px 20px !important;
              height: ${this.state.productLoading ? "100vh" : ""};
            }

            :global(.my-anchor-css-class) {
              color: ${THEME_COLOR} !important;
            }

            :global(.Follow_Btn) {
              background: #ffffff;
              color: #f77a5c;
              border: 2px solid #f77a5c;
              width: ${isMobile ? "100px" : "150px"}  !important;
              padding: 5px 15px;
              border-radius: 30px;
            }
            
            .brandDescription{
              display: -webkit-box;
              -webkit-line-clamp: 2 !important;
              -webkit-box-orient: vertical;
              overflow: hidden;
              text-overflow: ellipsis;
              width: 75% !important;
            }

            :global(.brandDescription p) {
              margin: 0;
            }

            .showMore{
              color: ${THEME_COLOR} !important;
              //font-weight: 900;
            }

            .productHeader_desc {
              // padding-top: ${getCookie("catId") ? "128px" : "55px"};
              padding-top: ${getCookie("catId") ? "55px" : "55px"};
            }

            .ecom_spacing {
              margin-top: 90px;
            }

            .appLogo-mobile {
              width: 45px;
            }

            .slick-arrow {
              display: block;
              background: $white;
              height: 70px;
              width: 35px;
              z-index: 9;
              border-radius: $border_radius;
            }

            .margin_ecom {
              margin-top: 100px;
            }

            .slick-prev {
              left: 5px;
            }

            .slick-next {
              right: 5px;
            }

            span.highlight {
              color: $dark_black;
              //font-weight: 600;
            }

            .mobileView .slick-arrow {
              display: none !important;
            }

            .menuLinks :global(.menu) {
              background: ${WHITE_COLOR};
              padding-bottom: 3px;
            }
            :global(.shimmerrrrr .MuiBox-root) {
              margin: 10px;
            }
            :global(.MuiGrid-container) {
              overflow: hidden;
            }
          `}
        </style>
      </Wrapper>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    selectedLang: state.selectedLang,
    locale: state.locale,
    userProfileData: state.userProfileData,
    cartProducts: state.cartProducts,
    myCart: state.myCart,
  };
};

export default connect(mapStateToProps)(withRouter(ProductList));
