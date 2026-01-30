// Main React Components
import React from "react";
import { withRouter } from "next/router";
import { connect } from "react-redux";
import _JSXStyle from "styled-jsx/style";
import Head from "next/head";
import Context from "../../context/context";
import Router from "next/router";
import { useRouter } from "next/router";
// import ShowMoreText from "react-show-more-text";

// Imported Components
import { detectDevice } from "../../lib/platform/detect-device";
import CustomHead from "../../components/html/head";
import Wrapper from "../../hoc/wrapper";
import { parseStringToHtml } from "../../lib/parsers/html-parser";
import Header from "../../containers/header/header";
import NewMegaMenu from "../../containers/mega-menu/home-megaMenu";
import ProductListCard from "../../containers/product-list/index";
import Subfooter from "../../components/subfooter/home-subFooter";
import Footerbottom from "../../components/Footer/footer";
import CircularUnderLoad from "../../components/loader/circular-loader";
import ProductListMobileHeader from "../../containers/header/product-list-mobile-header";
import ProductMobileCard from "../../containers/product-card/product-card-mobile";
import BottomDrawer from "../../components/Drawer/bottom-drawer";
import MainDrawer from "../../components/Drawer/Drawer";
import SortFilterDrawer from "../../containers/filters/drawers/sort-filter";
import AllFilterDrawer from "../../containers/filters/drawers/all-filter";

// Img && Color
import {
  API_PY_URL,
  BRAND_FILTER,
  COLOR_FILTER,
  DICOUNT_FILTER,
  FILTER_ICON,
  FILTER_TO,
  LARGE_SIZE,
  MOBILE_SIZE,
  PRICE_FILTER,
  RATING_FILTER,
  SIZE_FILTER,
  SORT_ICON,
  THEME_COLOR,
  WHITE_COLOR,
} from "../../lib/config";

// Services Components
import { initGuestData } from "../../services/guest";
import {
  getCookie,
  getCookiees,
  getLocalStorage,
  setCookie,
  setLocalStorage,
} from "../../lib/session";
import { getProductListSlugs, getProductSlugs, getUrlSlugs, getWindowSlug } from "../../lib/url/getSlugs";
import { getMegaMenu } from "../../services/menu";
import { ParseToken } from "../../lib/parsers/token-parser";
import {
  CATEGORY,
  BRANDS,
  OFFERS,
  SEARCH,
  CAT_NAME_Q,
  SUB_CAT_NAME_Q,
  SUB_SUB_CAT_NAME_Q,
  FACET_NAME_Q,
  MIN_PRICE_NAME_Q,
  MAX_PRICE_NAME_Q,
  BRAND_NAME_Q,
  OFFER_Q,
  SEARCH_NAME_Q,
  JUSTIN,
  JUSTIN_ID,
  STORE_ID,
  CATATTR,
} from "../../fixtures/filters/filter-params";
import { getProductData, getProductDataNew, getProductFilter } from "../../services/product-list";
import { RESIZE, SCROLL } from "../../listeners/listener";
import { detectElementBottomTouch } from "../../lib/scroll/scroll-actions";
import { attachListener, removeListener } from "../../lib/eventManagement";
import {
  getAttributesValue,
  getFiltersValues,
  getInnerCategory,
} from "../../services/filterApis";
import {
  findMaxNumberArray,
  findMinNumberArray,
} from "../../lib/math/findMinMaxInArray";
import { isMobile } from "../../lib/platform/device-data";
import ProductCardLoader from "../../containers/chimer-loader/product-card-loader";
import { BRAND_URL, CAT_URL, PROD_LIST_PAGE, STORE_URL } from "../../fixtures/path/path";
import NoProductsFound from "../../containers/empty-screens/no-products";
import { SET_MEGA_MENU_DATA } from "../../redux/actions/actionTypes";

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
    let shareId = await ctx.ctx.req?.url
    let token = getCookiees("token", ctx.ctx.req) || tokenFromAPI;
    let isMobileViewServer = detectDevice(ctx.ctx); // returns booelan, true for mobile view.
    let Category = ctx.ctx.query && ctx.ctx.query.category;
    let SubCategory = ctx.ctx.query && ctx.ctx.query.subCategory;
    let SubSubCategory = ctx.ctx.query && ctx.ctx.query.subSubCategory;
    if (ctx.ctx.query.slug?.length && ctx.ctx.query.slug[0] === 'categories') {
      Category = ctx.ctx.query.slug[1] && encodeURIComponent(ctx.ctx.query.slug[1].replace(/-/g, ' '));
      SubCategory = ctx.ctx.query.slug[2] && encodeURIComponent(ctx.ctx.query.slug[2].replace(/-/g, ' '));
      SubSubCategory = ctx.ctx.query.slug[3] && encodeURIComponent(ctx.ctx.query.slug[3].replace(/-/g, ' '));
    }
    let SeoObject = {};
    if (Category) {
      const getSeoData = await fetch(
        API_PY_URL +
        `/category/seo?fname=${Category}&sname=${SubCategory ? SubCategory : ""
        }&tname=${SubSubCategory ? SubSubCategory : ""}&timestamp=${Date.now()}`,
        {
          method: "get",
          headers: {
            "content-type": "application/json",
            authorization: ParseToken(token),
          },
        }
      );

      SeoObject = await getSeoData.json();
    }

    return {
      token,
      isMobileViewServer: Boolean(isMobileViewServer),
      SeoObject,
      shareId,
      queryString: ctx.ctx.query
    };
  }
  // constructor(props) {
  // super(props);
  // this.handleReload()
  // this.myRef = React.createRef();
  // }
  handleReload = () => {
    if (getCookie("backButton") == "render") {
      setCookie("backButton", "")
      window.location.reload()
    }
  }
  state = {
    slugData: null,
    tabwidth: this.props.isMobileViewServer ? 570 : 1200,
    isMobileView: this.props.isMobileViewServer,
    menu: [],
    page: 1,
    productLoading: true,
    rendered: true,
    NoMoreData: false,
    isApiCalling: false,
    filterLoading: true,
    isLoaded: false,

    panel: "",
    filterSelectionData: {},
    SelectionFilter: [],
    filterName: "",
    allFilterData: [],
    filterNameApplied: "",
    selectedFilter: [],
    selectedURLFilters: [],
    sortFilter: false,
    lastActiveTab: 0,
    AllFilter: false,
    windowPath: [],
    innerCategory: [],
    selectedCategory: "",
    productList: [],
    BrandData: []
  };



  componentDidMount = () => {
    this.setState({ extends: false })
    this.handleReload()
    let windowPath = getWindowSlug();

    this.setState({
      header: JSON.parse(getLocalStorage("header")) || {},
      footer: JSON.parse(getLocalStorage("footer")) || {},
      selectedFilter: JSON.parse(getLocalStorage("query"))
        ? JSON.parse(getLocalStorage("query"))
        : [],
      selectedURLFilters: JSON.parse(getLocalStorage("query"))
        ? JSON.parse(getLocalStorage("query"))
        : [],
      windowPath: windowPath,
    });

    let slugData = getProductSlugs();
    if (slugData[1] == BRAND_URL) {
      this.setState({
        BrandData: [],
      });
    } else {
      this.setState({
        BrandData: JSON.parse(getLocalStorage("Brandquery")) || [],
      });
    }

    this.handleMegaMenu(); // Get Mega Menu Details New API Call

    // attach event listeners
    attachListener(window, RESIZE, this.handleResize);
    document.addEventListener(SCROLL, this.trackScrolling);

    // setup current window size on load
    this.setCurrentWindowSize();

    // 1 -> OCCASION and Value
    // 2 -> Make Array : [
    //    { key: "facet_OCCASION"
    //     value: ['casual']
    //   }
    // ]
    // this.handleCatChange();

    // let slugData = getProductListSlugs();

    this.setState({ slugData: slugData });
    this.handlePlpProducts(slugData);
  };

  componentDidUpdate(prevProps) {
    if (JSON.stringify(prevProps.queryString) !== JSON.stringify(this.props.queryString) || (prevProps.storeName !== this.props.storeName)) {
      let windowPath = getWindowSlug();

      this.setState({
        header: JSON.parse(getLocalStorage("header")) || {},
        footer: JSON.parse(getLocalStorage("footer")) || {},
        selectedFilter: JSON.parse(getLocalStorage("query"))
          ? JSON.parse(getLocalStorage("query"))
          : [],
        selectedURLFilters: JSON.parse(getLocalStorage("query"))
          ? JSON.parse(getLocalStorage("query"))
          : [],
        windowPath: windowPath,
        filterLoading: true
      });

      let slugData = getProductListSlugs();
      this.setState({ slugData: slugData });
      this.handlePlpProducts(slugData)
    }
  }

  handlePlpProducts = (slugData) => {
    if (slugData?.length == 3) {

      let query = "";
      let paramQuery = "";

      let queryIndex = slugData?.[2].toString().indexOf("?");
      let newQuery = slugData?.[2].slice(0, queryIndex);
      if (queryIndex > 0) {
        paramQuery = `${STORE_ID}=${newQuery.replace("?", "")}&`;

        this.handleFilter(paramQuery);

        this.setState(
          {
            selectedFilter: JSON.parse(getLocalStorage("query")),
          },
          () => {
            for (let i = 0; i < this.state.selectedFilter?.length; i++) {
              paramQuery += `${this.state.selectedFilter[i].key
                }=${this.state.selectedFilter[i].value.join(",")}`;

              if (i < this.state.selectedFilter?.length - 1) {
                paramQuery += "&";
              }
            }

            this.handleProducts(paramQuery, 1, this.state.page);
            this.handleCatChange(paramQuery);
          }
        );
      } else {
        query = `${STORE_ID}=${slugData?.[2].replace("?", "")}`;

        this.handleProducts(query, 1, this.state.page);
        this.handleFilter(query);
        this.handleCatChange(query);
      }
    }
  }
  // Read More Module
  executeOnClick = (isExpanded) => {
    // if (isExpanded) {
    //   this.setState({
    //     showDetails: true,
    //   });
    // }
  };

  // Get Product List API Call
  handleFilter = (payload) => {
    getProductFilter(payload)
      .then((data) => {
        let respData = data?.data?.data;

        this.setState(
          {
            filterList: respData.filters,
            currencyInFilter: respData.currency,
            filterLoading: false,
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
          }
        );
      })
      .catch((err) => {
        this.setState({
          filterList: [],
          currencyInFilter: "",
          filterLoading: false,
        });
      });
  };

  // Get Product List API Call
  handleProducts = (payload, searchType, page) => {
    this.setState({ productLoading: true });
    window.scrollTo(0, 0)
    getProductData(payload, searchType, page)
      .then((data) => {
        let respData = data?.data?.data;
        this.setState({
          productHeader: respData.footer,
          productList: respData.products,
          prodListCount: respData.penCount,
          bannerData: respData.offerBanner,
          productLoading: false,
        });
      })
      .catch((err) => {
        this.setState({
          productHeader: {},
          productList: [],
          prodListCount: 0,
          bannerData: [],
          productLoading: false,
        });
      });
  };
  handleProductsSearch = (payload, searchType, page) => {
    this.setState({ productLoading: true });
    window.scrollTo(0, 0)
    getProductDataNew(payload, searchType, page)
      .then((data) => {
        let respData = data?.data?.data;
        this.setState({
          productHeader: respData.footer,
          productList: respData.products,
          prodListCount: respData.penCount,
          bannerData: respData.offerBanner,
          productLoading: false,
        });
      })
      .catch((err) => {
        this.setState({
          productHeader: {},
          productList: [],
          prodListCount: 0,
          bannerData: [],
          productLoading: false,
        });
      });
  };
  // Get Mobile View Filter on Load of Drawer for Get First Value
  getMobileFilter = (selType, name) => {
    let query = this.handlePageUrl();

    getFiltersValues(query, selType)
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

  // Get Mega Menu Details New API Call
  handleMegaMenu = () => {
    if (this.props.megaMenu && this.props.megaMenu.length > 0) {
      this.setState({
        menu: this.props.megaMenu,
      });
    } else {
      getMegaMenu()
        .then((data) => {
          this.props.dispatch({ type: SET_MEGA_MENU_DATA, data: data?.data?.data });
          this.setState({
            menu: data && data.data && data.data.data ? data.data.data : [],
          });
        })
        .catch((err) => {
          this.setState({
            menu: [],
          });
        });
    }
  };

  // update the window size in state
  handleResize = () => {
    this.setState({
      tabwidth: window.outerWidth,
    });
  };

  setCurrentWindowSize = () => {
    this.setState({ tabwidth: window.outerWidth });
  };

  componentWillUnmount = () => {
    removeListener(window, RESIZE, this.handleResize);
    document.removeEventListener(SCROLL, this.trackScrolling);
    setLocalStorage("query", JSON.stringify([]));
    setLocalStorage("Brandquery", JSON.stringify([]));
  };

  // Detect Bottom Touch
  isBottom(el) {
    return el.getBoundingClientRect().bottom <= window.innerHeight;
  }

  // Scroll API Call
  trackScrolling = async () => {
    let mainPage = document.querySelector(".basePadding");
    // this.setState({ ScrollValue: window.scrollY });
    if (this.props.isMobileViewServer) {
      this.props.trackScrollingforSc()
    }
    // if (
    //   window.innerHeight + window.pageYOffset >=
    //   document.body.offsetHeight / 2
    // ) {
    //   return new Promise(async (res, rej) => {
    //     try {
    //       if (this.state.NoMoreData) {
    //       } else {
    //         this.state.isApiCalling ? "" : await this.getScrollProducts();
    //       }
    //       res();
    //     } catch (e) {
    //       rej();
    //     }
    //   });
    // }

    if (isMobile()) {
      // const wrappedElement = document.getElementById("mobilePadding");
      if (
        window.innerHeight + window.pageYOffset >=
        document.body.offsetHeight / 2
      ) {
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
  handleProductsScroll = (payload, searchType, page) => {
    getProductData(payload, searchType, page)
      .then((data) => {
        let respData = data?.data?.data;
        this.setState({
          productList: [...this.state.productList, ...respData.products],
          prodListCount: respData.penCount,
          bannerData: respData.offerBanner,
          isApiCalling: false,
          NoMoreData: false,
        });
      })
      .catch((err) => {
        this.setState({
          isApiCalling: false,
          NoMoreData: true,
        });
      });
  };
  handleProductsScrollNew = (payload, searchType, page) => {
    getProductDataNew(payload, searchType, page)
      .then((data) => {
        let respData = data?.data?.data;
        this.setState({
          productList: [...this.state.productList, ...respData.products],
          prodListCount: respData.penCount,
          bannerData: respData.offerBanner,
          isApiCalling: false,
          NoMoreData: false,
        });
      })
      .catch((err) => {
        this.setState({
          isApiCalling: false,
          NoMoreData: true,
        });
      });
  };
  // Get new Products On Scroll
  getScrollProducts = () => {
    const { productList, slugData, searchType } = this.state;
    let result;

    if (this.state.prodListCount && this.state.prodListCount >= 20) {
      let page = this.state.page;
      page++;
      this.setState({
        page: page,
        isApiCalling: true,
      });

      return new Promise(async (res, rej) => {
        try {
          if (this.state.ScrollData) {
            this.handleProductsScroll(this.state.ScrollData, 1, page);
          }
          else if (slugData?.length == 3) {
            let query = "";
            let paramQuery = "";

            let queryIndex = slugData?.[2].toString().indexOf("?");
            let newQuery = slugData?.[2].slice(0, queryIndex);

            if (queryIndex > 0) {
              paramQuery = `${STORE_ID}=${newQuery.replace("?", "")}&`;

              this.setState(
                {
                  selectedFilter: JSON.parse(getLocalStorage("query")),
                },
                () => {
                  for (
                    let i = 0;
                    i < this.state.selectedFilter.length;
                    i++
                  ) {
                    paramQuery += `${this.state.selectedFilter[i].key
                      }=${this.state.selectedFilter[i].value.join(",")}`;

                    if (i < this.state.selectedFilter.length - 1) {
                      paramQuery += "&";
                    }
                  }

                  this.handleProductsScroll(paramQuery, 1, page);
                }
              );
            } else {
              query = `${STORE_ID}=${slugData?.[2].replace("?", "")}`;

              this.handleProductsScroll(query, 1, page);
            }
          }


          // let respData = result?.data?.data;
          // this.setState({
          //   productList: [...productList, ...respData.products],
          //   prodListCount: respData.penCount,
          //   bannerData: respData.offerBanner,
          //   isApiCalling: false,
          //   NoMoreData: false,
          // });
          res();
        } catch (e) {
          // this.setState({
          //   isApiCalling: false,
          //   NoMoreData: true,
          // });
          rej();
        }
      });
    } else {
    }
  };

  handlePagination = (pages) => {
    const { productList, slugData, searchType } = this.state;
    let result;

    if (this.state.prodListCount && this.state.prodListCount >= 20) {
      // let page = this.state.page;
      // page++;
      this.setState({
        // page: page,
        isApiCalling: true,
      });

      return new Promise(async (res, rej) => {
        try {
          if (this.state.ScrollData) {
            this.handleProducts(this.state.ScrollData, 1, pages);
          } else {
            if (slugData?.length == 3) {
              if (slugData?.length == 3 && slugData[0] == "store") {
                let query = `s_id=${slugData?.[2].replace("?", "")}`;
                result = await getProductData(query, searchType, pages);
              } else {
                let query = `${CAT_NAME_Q}=${slugData?.[2].replace("?", "")}`;
                result = await getProductData(query, searchType, pages);
              }
            } else if (slugData?.length == 4) {
              let query = `${CAT_NAME_Q}=${slugData?.[2]}&${SUB_CAT_NAME_Q}=${slugData?.[3].replace("?", "")}`;
              result = await getProductData(query, searchType, pages);
            } else if (slugData?.length == 5) {
              let query = `${CAT_NAME_Q}=${slugData?.[2]}&${SUB_CAT_NAME_Q}=${slugData?.[3]}&${SUB_SUB_CAT_NAME_Q}=${slugData?.[4].replace("?", "")}`;
              result = await getProductData(query, searchType, pages);
            }
          }

          let respData = result?.data?.data;
          this.setState({
            productList: [...respData.products],
            prodListCount: respData.penCount,
            bannerData: respData.offerBanner,
            isApiCalling: false,
            // productLoading: false,
            NoMoreData: false,
          });
          res();
        } catch (e) {
          this.setState({
            isApiCalling: false,
            NoMoreData: true,
            // productLoading: false,
          });
          rej();
        }
      });
    } else {
    }
  };
  handleDeletFunction = (key, value) => {
    let filterSelectionData = this.state.filterSelectionData;
    let SelectionFilter = this.state.SelectionFilter;
    let StoreValue;

    if (key == "bid") {
      StoreValue = "BRAND"
      let objectEvent = {
        target: {
          value: value
        }
      }
      this.handleFilterSelection("BRAND", objectEvent)
    } else if (key == "ratingFilter") {
      let objectEvent = {
        target: {
          value: value
        }
      }
      this.handleFilterSelection(key, objectEvent)
    }
    else if (key == "discountFilter") {
      let objectEvent = {
        target: {
          value: value
        }
      }
      this.handleFilterSelection(key, objectEvent, true)
    } else if (key == "sort") {
      let objectEvent = {
        target: {
          value: value
        }
      }
      this.handleFilterSelection(key, objectEvent, true)
    } else if (key == "size") {
      let objectEvent = {
        target: {
          value: value
        }
      }
      this.handleFilterSelection("SIZE", objectEvent)
    } else if (key == "colour") {
      let objectEvent = {
        target: {
          value: value
        }
      }
      this.handleFilterSelection("COLOUR", objectEvent)
    }
    else {
      let objectEvent = {
        target: {
          value: value
        }
      }
      this.handleFilterSelection(key.replace("facet_", ""), objectEvent)
    }

  }

  handleFilterClear = () => {
    this.setState({
      selectedFilter: [],
      selectedURLFilters: [],
      filterNameApplied: "",
      filterSelectionData: {},
      BrandData: []
    }, this.userFilter)
  }

  // Get Filter data from Child & API Call
  handleFilterSelection = (type, event, id) => {
    window.scrollTo(0, 0);
    let filterSelectionData = this.state.filterSelectionData;
    let BrandData = this.state.BrandData;
    let SelectionFilter = this.state.SelectionFilter;

    let existIndex =
      event.target && filterSelectionData[type]
        ? filterSelectionData[type].findIndex(
          (item) => item === event.target.value.replace(/&/g, "%26")
        )
        : -1;

    // Creating Array to show Selected Value in UI as Chip
    if (isMobile()) {
    } else {
      let obj = {
        type: type,
        event: event.target.value,
      };

      existIndex < 0
        ? SelectionFilter.push(obj)
        : SelectionFilter.splice(existIndex, 1);
    }
    if (type == PRICE_FILTER) {
      filterSelectionData[[PRICE_FILTER]] = [event.min, event.max];
    } else if (type == "sort") {
      if (id) {
        filterSelectionData["sort"] = [];
      } else {
        filterSelectionData["sort"] = [event.target.value];
      }
    } else if (type == DICOUNT_FILTER) {
      if (id) {
        filterSelectionData[DICOUNT_FILTER] = [];
      } else {
        filterSelectionData[DICOUNT_FILTER] = [event.target.value];
      }
    }
    else if (type == "BRAND") {

      if (filterSelectionData[type]) {
        if (existIndex < 0) {
          filterSelectionData[type].push(
            event.target.value.replace(/&/g, "%26")
          );
          BrandData.push(id.replace(/&/g, "%26"))
        } else {
          if (isMobile()) {
            this.state.selectedFilter?.length > 0
              ?
              this.setState({
                selectedFilter: [],
                filterSelectionData: [],
              })

              : filterSelectionData[type].splice(existIndex, 1);
            BrandData.splice(existIndex, 1)
          } else {
            filterSelectionData[type].splice(existIndex, 1);
            BrandData.splice(existIndex, 1)
          }
        }
      } else {
        if (event.target && event.target.checked) {
          filterSelectionData[type] = [event.target.value.replace(/&/g, "%26")];
          BrandData.push(id.replace(/&/g, "%26"))
        } else {
          this.setState({
            selectedFilter: [],
          });


        }
      }

    }
    else {
      if (filterSelectionData[type]) {
        if (existIndex < 0) {
          filterSelectionData[type].push(
            event.target.value.replace(/&/g, "%26")
          );
        } else {
          if (isMobile()) {
            this.state.selectedFilter?.length > 0
              ?
              this.setState({
                selectedFilter: [],
                filterSelectionData: [],
              })

              : filterSelectionData[type].splice(existIndex, 1);
          } else {
            filterSelectionData[type].splice(existIndex, 1);
          }
        }
      } else {
        if (event.target && event.target.checked) {
          filterSelectionData[type] = [event.target.value.replace(/&/g, "%26")];
        } else {
          this.setState({
            selectedFilter: [],
          });
        }
      }
    }

    // prevent the execution control if its mobile device,
    // we dont want to call the api in mobile filter selection.
    // rather we need to call api on 'apply' button
    if (type != "sort" && isMobile()) {
      this.setState({ SelectionFilter: SelectionFilter })
      return;
    }
    if (type == "sort" && isMobile()) {
      this.handleSortFilter()
    }
    this.setState(
      {
        filterSelectionData: filterSelectionData,
        SelectionFilter: [],
        BrandData: BrandData
      },
      () => {
        this.userFilter();

      }
    );
  };

  // Apply Filter API Call to get new Product
  userFilter = () => {
    let attributeTitleArray = [];
    let attributeValueArray = [];
    let attr_query_array = [];
    this.state.filterSelectionData &&
      Object.keys(this.state.filterSelectionData).map((filterName) => {
        switch (filterName) {
          case "sort":
            let isSortIndex = attr_query_array.findIndex(
              (item) => item.key == filterName
            );

            if (isSortIndex > -1) {
              attr_query_array[isSortIndex].value =
                this.state.filterSelectionData[filterName];
            } else {
              if (
                this.state.filterSelectionData[filterName] &&
                this.state.filterSelectionData[filterName].length > 0
              ) {
                attr_query_array.push({
                  key: "sort",
                  value: [
                    this.state.filterSelectionData[filterName],
                  ],
                });
              }
            }
            return;

          case BRAND_FILTER:
            let isBrandIndex = attr_query_array.findIndex(
              (item) => item.key == filterName
            );

            if (isBrandIndex > -1) {
              attr_query_array[isBrandIndex].value =
                this.state.filterSelectionData[filterName];
            } else {
              if (
                this.state.filterSelectionData[filterName] &&
                this.state.filterSelectionData[filterName].length > 0
              ) {
                attr_query_array.push({
                  key: "bid",
                  value: this.state.filterSelectionData[filterName],
                });
              }
            }
            return;

          case PRICE_FILTER:
            let isPriceIndex = attr_query_array.findIndex(
              (item) => item.key == filterName
            );

            if (isPriceIndex > -1) {
              attr_query_array[isPriceIndex].value =
                this.state.filterSelectionData[filterName];
            } else {
              if (
                this.state.filterSelectionData[filterName] &&
                this.state.filterSelectionData[filterName].length > 0
              ) {
                attr_query_array.push({
                  key: MIN_PRICE_NAME_Q,
                  value: [
                    findMinNumberArray(
                      this.state.filterSelectionData[filterName]
                    ),
                  ],
                });

                attr_query_array.push({
                  key: MAX_PRICE_NAME_Q,
                  value: [
                    findMaxNumberArray(
                      this.state.filterSelectionData[filterName]
                    ),
                  ],
                });
              }
            }

            return;

          case COLOR_FILTER:
            let isColorIndex = attr_query_array.findIndex(
              (item) => item.key == filterName
            );

            if (isColorIndex > -1) {
              attr_query_array[isColorIndex].value =
                this.state.filterSelectionData[filterName];
            } else {
              if (
                this.state.filterSelectionData[filterName] &&
                this.state.filterSelectionData[filterName].length > 0
              ) {
                attr_query_array.push({
                  key: "colour",
                  value: this.state.filterSelectionData[filterName],
                });
              }
            }
            return;

          case SIZE_FILTER:
            let isSizeIndex = attr_query_array.findIndex(
              (item) => item.key == filterName
            );

            if (isSizeIndex > -1) {
              attr_query_array[isSizeIndex].value =
                this.state.filterSelectionData[filterName];
            } else {
              if (
                this.state.filterSelectionData[filterName] &&
                this.state.filterSelectionData[filterName].length > 0
              ) {
                attr_query_array.push({
                  key: "size",
                  value: this.state.filterSelectionData[filterName],
                });
              }
            }
            return;

          case "discountFilter":
            let isDisIndex = attr_query_array.findIndex(
              (item) => item.key == filterName
            );

            if (isDisIndex > -1) {
              attr_query_array[isDisIndex].value =
                this.state.filterSelectionData[filterName];
            } else {
              if (
                this.state.filterSelectionData[filterName] &&
                this.state.filterSelectionData[filterName].length > 0
              ) {
                attr_query_array.push({
                  key: "discountFilter",
                  value: this.state.filterSelectionData[filterName],
                });
              }
            }
            return;

          case "ratingFilter":

            let isRatingIndex = attr_query_array.findIndex(
              (item) => item.key == filterName
            );

            if (isRatingIndex > -1) {
              attr_query_array[isRatingIndex].value =
                this.state.filterSelectionData[filterName];
            } else {
              if (
                this.state.filterSelectionData[filterName] &&
                this.state.filterSelectionData[filterName].length > 0
              ) {
                attr_query_array.push({
                  key: "ratingFilter",
                  value: this.state.filterSelectionData[filterName],
                });
              }
            }
            return;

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

    setLocalStorage("query", JSON.stringify(attr_query_array));
    console.log("attr_query_array", attr_query_array)
    this.handleAppendQuery(attr_query_array);
    this.setState({
      selectedURLFilters: attr_query_array,
      selectedFilter: attr_query_array
    });
  };

  // Apeend the Query to URL
  handleAppendQuery = (array) => {
    if (isMobile()) {
      this.setState({
        selectedFilter: array,
      });
    }

    const { slugData } = this.state;

    let paramQuery = "";
    let apiQuery = "";

    if (slugData?.length == 3) {
      let newQuery = getWindowSlug();
      paramQuery = `${STORE_ID}=${newQuery?.[2]}&`;
    }

    for (let i = 0; i < array.length; i++) {
      paramQuery += `${array[i].key}=${array[i].value.join(",")}`;
      apiQuery += `${array[i].key}=${array[i].value.join(",")}`;

      if (i < array.length - 1) {
        paramQuery += "&";
        apiQuery += "&";
      }
    }
    let NewslugData = getWindowSlug()
    console.log("paramQuery", paramQuery, window.location.pathname)
    this.setState({ slugData: NewslugData, ScrollData: paramQuery })
    // append latest query string to URL part
    window.history.replaceState(
      window.history.state,
      "",
      `${`?${apiQuery}`.replace(/ /g, "-").replace(/&&/g, "&")}`
    );
    if (slugData?.[1] == SEARCH && slugData?.length == 4) {
      this.handleProductsSearch(paramQuery, slugData?.[1] == SEARCH ? 4 : 1, 1);
    } else {
      this.handleProducts(paramQuery, slugData?.[1] == SEARCH ? 4 : 1, 1);
    }

  };

  // Show All Filter Module
  handleSeeAllFilters = (event) => {
  };

  // Price Filter
  handlePriceFilter = (name, selectionData) => {
    let filterSelectionData = this.state.filterSelectionData;
    let SelectionFilter = this.state.SelectionFilter;

    filterSelectionData[[PRICE_FILTER]] = [
      selectionData.min,
      selectionData.max,
    ];

    this.setState(
      {
        filterSelectionData: filterSelectionData,
        SelectionFilter: SelectionFilter,
      },
      () => {
        this.userFilter();
      }
    );
  };

  handleCatChange = (query) => {
    let panel = 2;
    getFiltersValues(query, panel)
      .then((data) => {
        this.setState({
          newValue: data && data.data && data.data.data ? data.data.data : [],
        });
      })
      .catch((err) => {
        this.setState({
          filterValue1: [],
          // expanded: newExpanded ? filterName : false,
          panel: panel,
        });
      });
  };

  // Explansion Web Click Module
  handleChange = (panel, filterName) => (event, newExpanded) => {
    const { slugData } = this.state;

    let query;
    const filterDataAvailable = Object.keys(this.state.allFilterData).findIndex(
      (name) => name == filterName
    );
    if (panel == 6) {
      if (filterDataAvailable > -1) {
        let tempfilterNameApplied = [...this.state.filterNameApplied]
        let index = tempfilterNameApplied.findIndex((items) => items == filterName)
        if (index < 0) {
          tempfilterNameApplied.push(filterName)
        } else {
          tempfilterNameApplied.splice(index, 1)
        }
        this.setState({
          filterValue: this.state.allFilterData?.[filterName],
          expanded: newExpanded ? filterName : false,
          panel: panel,
          filterNameApplied: tempfilterNameApplied
        });
      } else {
        let query = this.handlePageUrl();
        newExpanded == true
          ? getAttributesValue(query, panel, filterName.replace("&", "%26"))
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
                filterNameApplied: [...this.state.filterNameApplied, filterName],
                panel: panel,
              });
            })
            .catch((err) => {
              this.setState({
                filterValue: [],
                expanded: newExpanded ? filterName : false,
                panel: panel,
                [filterName]: [],
                filterNameApplied: [...this.state.filterNameApplied, filterName],
              });
            })
          :
          console.log("filterDataAvailable11111111111")
        let tempfilterNameApplied = [...this.state.filterNameApplied]
        let index = tempfilterNameApplied.findIndex((items) => items == filterName)
        if (index < 0) {
          tempfilterNameApplied.push(filterName)
        } else {
          tempfilterNameApplied.splice(index, 1)
        }
        this.setState({
          expanded: newExpanded ? filterName : false,
          panel: panel,
          filterNameApplied: tempfilterNameApplied
        });
      }
    } else {
      if (filterDataAvailable > -1) {
        let tempfilterNameApplied = [...this.state.filterNameApplied]
        let index = tempfilterNameApplied.findIndex((items) => items == filterName)
        if (index < 0) {
          tempfilterNameApplied.push(filterName)
        } else {
          tempfilterNameApplied.splice(index, 1)
        }
        this.setState({
          filterValue: this.state.allFilterData?.[filterName],
          expanded: newExpanded ? filterName : false,
          panel: panel,
          filterNameApplied: tempfilterNameApplied,

        });
      } else {
        let queryIndex = slugData?.[2].toString().indexOf("?");
        let newQuery = slugData?.[2].slice(0, queryIndex);

        query = `${STORE_ID}=${queryIndex > 0 ? newQuery : slugData?.[2]}`;

        newExpanded == true
          ? getFiltersValues(query, panel, filterName)
            .then((data) => {
              this.setState({
                filterValue:
                  data && data.data && data.data.data ? data.data.data : [],
                allFilterData: {
                  ...this.state.allFilterData,
                  [filterName]:
                    data && data.data && data.data.data
                      ? data.data.data
                      : [],
                },
                expanded: newExpanded ? filterName : false,
                panel: panel,
              });
            })
            .catch((err) => {
              this.setState({
                filterValue: [],
                expanded: newExpanded ? filterName : false,
                panel: panel,
              });
            })
          : this.setState({
            expanded: newExpanded ? filterName : false,
            panel: panel,
          });
      }
    }
  };

  // Mobile View Vertiocal Tabs Filter Module
  handleMobileTabs = (filterIndex, filter) => {
    const { slugData } = this.state;
    let query;
    const filterDataAvailable = Object.keys(this.state.allFilterData).findIndex(
      (name) => name == filter
    );

    if (filterIndex == 6) {
      if (filterDataAvailable > -1) {
        this.setState({
          filterValue: this.state.allFilterData?.[filter],
        });
      } else {
        let query = this.handlePageUrl();

        getAttributesValue(query, filterIndex, filter)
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
        if (slugData?.[1] == BRANDS) {
          let queryIndex = slugData?.[2].toString().indexOf("?");
          let newQuery = slugData?.[2].slice(0, queryIndex);

          query = `${BRAND_NAME_Q}=${queryIndex > 0 ? newQuery : slugData?.[2].replace("?", "")}`;
          getFiltersValues(query, filterIndex, filter)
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
        } else if (slugData?.[1] == SEARCH) {
          let queryIndex = slugData?.[2].toString().indexOf("?");
          let newQuery = slugData?.[2].slice(0, queryIndex);

          query = `${SEARCH_NAME_Q}=${queryIndex > 0 ? newQuery : slugData?.[2]
            }`;

          getFiltersValues(query, filterIndex, filter)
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
        } else if (slugData?.[1] == JUSTIN) {
          let queryIndex = slugData?.[2].toString().indexOf("?");
          let newQuery = slugData?.[2].slice(0, queryIndex);

          query = `${JUSTIN_ID}=${queryIndex > 0 ? newQuery : slugData?.[2]}`;

          getFiltersValues(query, filterIndex, filter)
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
        } else if (slugData?.[1] == OFFERS) {
          let queryIndex = slugData?.[3].toString().indexOf("?");
          let newQuery = slugData?.[3].slice(0, queryIndex);

          query = `${OFFER_Q}=${queryIndex > 0 ? newQuery : slugData?.[3]}`;

          getFiltersValues(query, filterIndex, filter)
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
        } else if (slugData?.[1] == STORE_URL) {
          let queryIndex = slugData?.[3].toString().indexOf("?");
          let newQuery = slugData?.[3].slice(0, queryIndex);
          query = `${STORE_ID}=${queryIndex > 0 ? newQuery : slugData?.[4]}`;

          getFiltersValues(query, filterIndex, filter)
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
        } else {
          let query = this.handlePageUrl();

          getFiltersValues(query, filterIndex)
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
    }
  };

  // Update the Page URL
  handlePageUrl = () => {
    const { slugData } = this.state;
    let query;

    if (slugData?.[1] == OFFERS) {
      if (slugData?.length == 4) {
        let newQuery = getWindowSlug();
        query = `${OFFER_Q}=${newQuery?.[3]}`;
      }
    } else if (slugData?.[1] == OFFERS) {
      if (slugData?.length == 4) {
        let newQuery = getWindowSlug();
        query = `${STORE_ID}=${newQuery?.[3]}`;
      }
    } else if (slugData?.[1] == BRANDS) {
      if (slugData?.length == 3) {
        let newQuery = getWindowSlug();
        query = `${BRAND_NAME_Q}=${newQuery?.[2]}`;
      }
    } else if (slugData?.[1] == SEARCH) {
      if (slugData?.length == 5) {
        let newQuery = getWindowSlug();
        console.log('newQuery', newQuery)
        if (slugData?.[3] == "Brands") {
          query = `${"bid"}=${newQuery?.[4]}`;
        } else if (slugData?.[3] == "Categories") {
          query = `${"mainCategoryId"}=${newQuery?.[4]}`;
        }
      }
      else if (slugData?.length == 3) {
        let newQuery = getWindowSlug();
        query = `${SEARCH_NAME_Q}=${newQuery?.[2]}`;
      }
    } else if (slugData?.[1] == JUSTIN) {
      if (slugData?.length == 3) {
        let newQuery = getWindowSlug();
        query = `${JUSTIN_ID}=${newQuery?.[2]}`;
      }
    } else {
      if (slugData?.length == 3) {
        let newQuery = getWindowSlug();
        query = `${STORE_ID}=${newQuery?.[2]}`;
      } else if (slugData?.length == 4) {
        let newQuery = getWindowSlug();
        query = `${CAT_NAME_Q}=${slugData?.[2]}&${SUB_CAT_NAME_Q}=${newQuery?.[3]}`;
      } else if (slugData?.length == 5) {
        let newQuery = getWindowSlug();
        query = `${CAT_NAME_Q}=${slugData?.[2]}&${SUB_CAT_NAME_Q}=${slugData?.[3]}&${SUB_SUB_CAT_NAME_Q}=${newQuery?.[4]}`;
      }
    }

    return query;
  };

  // Open / Close Sort Filter
  handleSortFilter = () => {
    this.setState({ sortFilter: !this.state.sortFilter });
  };

  // Open / Close All Filter
  handleMobileFilter = () => {
    this.setState({ AllFilter: !this.state.AllFilter });
  };

  // Set last Tab Active Index
  setaLastActiveTab = (tabNumber) => {
    this.setState({
      lastActiveTab: tabNumber,
    });
  };

  // BradCumb Module
  handlebradcumb = (data, key) => {
    const { slugData } = this.state;

    switch (slugData?.[1]) {
      case CATEGORY:
        if (key == 2) {
          window.location.href = `${PROD_LIST_PAGE}/${CAT_URL}/${slugData?.[2]
            .replace("é", "e")
            .replace(/ /g, "-")
            .replace(/&/g, "%26")
            }`;
        } else if (key == 3) {
          window.location.href = `${PROD_LIST_PAGE}/${CAT_URL}/${slugData?.[2]
            .replace("é", "e")
            .replace(/ /g, "-")
            .replace(/&/g, "%26")
            }/${slugData?.[3]
              .replace("é", "e")
              .replace(/ /g, "-")
              .replace(/&/g, "%26")
            }`;
        } else if (key == 4) {
          window.location.href = `${PROD_LIST_PAGE}/${CAT_URL}/${slugData?.[2]
            .replace("é", "e")
            .replace(/ /g, "-")
            .replace(/&/g, "%26")
            }/${slugData?.[3]
              .replace("é", "e")
              .replace(/ /g, "-")
              .replace(/&/g, "%26")
            }/${slugData?.[4]
              .replace("é", "e")
              .replace(/ /g, "-")
              .replace(/&/g, "%26")
            }`;
        }
        return;

      case BRANDS:
        window.location.href = `${PROD_LIST_PAGE}/${BRAND_NAME_Q}/${slugData?.[2]
          .replace(/&/g, "%26")
          .replace("?", "")
          .replace(/%/g, "-percentage")}`;
        return;

      case STORE_URL:
        window.location.href = `${PROD_LIST_PAGE}/${STORE_ID}/${slugData?.[3]
          .replace(/&/g, "%26")
          .replace("?", "")
          .replace(/%/g, "-percentage")}`;
        return;

      case OFFERS:
        window.location.href = `${PROD_LIST_PAGE}/${OFFER_Q}/${slugData?.[3]
          .replace(/&/g, "%26")
          .replace("?", "")
          .replace(/%/g, "-percentage")}`;
        return;

      case SEARCH:
        window.location.href = `${PROD_LIST_PAGE}/${SEARCH_NAME_Q}/${slugData?.[2]
          .replace(/&/g, "%26")
          .replace("?", "")
          .replace(/%/g, "-percentage")}`;
        return;

      case JUSTIN:
        window.location.href = `${PROD_LIST_PAGE}/${JUSTIN_ID}/${slugData?.[2]
          .replace(/&/g, "%26")
          .replace("?", "")
          .replace(/%/g, "-percentage")}`;
        return;

      case CATATTR:
        window.location.href = `${PROD_LIST_PAGE}/${CAT_URL}/${slugData?.[2]
          .replace(/&/g, "%26")
          .replace("?", "")
          .replace(/%/g, "-percentage")}/${slugData?.[3].replace("?", "")}`;
        return;
    }
  };

  // Show More Category Module Expand
  handleExpandCategory = (mainCategory, subCategory) => {
    getInnerCategory(subCategory?.id)
      .then((data) => {
        this.setState({
          innerCategory: data?.data?.data,
          selectedCategory: subCategory?.name,
          selectedCategoryId: subCategory.id
        });
      })
      .catch((err) => {
        this.setState({
          innerCategory: [],
          selectedCategory: "",
          selectedCategoryId: ""
        });
      });
  };

  render() {
    const { SeoObject, locale } = this.props;
    const {
      header,
      tabwidth,
      menu,
      rendered,
      productList,
      productLoading,
      prodListCount,
      slugData,
      footer,
      isApiCalling,
      selectedFilter,
      windowPath,
    } = this.state;

    let queryIndex = slugData?.[2].toString().indexOf("?");
    let newQuery = queryIndex < 0 ? slugData?.[2] : slugData?.[2].slice(0, queryIndex);
    let currentListTitle = slugData && slugData.length > 0
      ? slugData[1] == "search" ? `${prodListCount} results for ${newQuery}` : "" : ""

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


        {tabwidth < MOBILE_SIZE ? (
          <Context.Provider value={{ locale: this.props.locale }}>
            <Wrapper>
              {/* Header Module */}
              <div className="stick_header">


                {/* Filter Module */}
                <div className="sticky-mobile-header">
                  <div className="row mx-0 filterContainer">
                    <div className="col text-center">
                      <p className="filterName">
                        <a onClick={this.handleSortFilter}>
                          <img src={SORT_ICON} className="filterIcons" alt=""/>
                          {locale.sort}
                        </a>
                      </p>
                    </div>
                    <div className="col text-center">
                      <p className="filterName">
                        <a onClick={this.handleMobileFilter}>
                          {/* <img src={FILTER_ICON} className="filterIcons" /> */}
                          <img src={FILTER_TO} className="filterIcons" alt=""/>
                          {locale.filter}
                          {/* ( {this.state.selectedFilter?.length
                            ? this.state.selectedFilter
                            : 0}
                          ) */}
                        </a>
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Brand and Category Header Module */}
              {rendered && productLoading ? (
                <div className="col-12 mobile_loading p-0">
                  <ProductCardLoader
                    boxCount={this.state.tabwidth > 786 ? 1 : 1}
                    width={this.state.tabwidth > 786 ? "100%" : "100%"}
                  />
                </div>
              ) : (
                <Wrapper>
                  {this.state.productHeader &&
                    this.state.productHeader.description ? (
                    <div className="col-12 pt-2 pb-2">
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
                            width={this.state.tabwidth > 786 ? 750 : 350}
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

                  {/* Product Card Module */}
                  <div className="mobileView col-12" id="mobilePadding">
                    <div className="row pt-1 product-list-mobile">
                      {productList && productList.length > 0 ? (
                        productList.map((product, pListIndex) => (
                          <ProductMobileCard
                            isMobileView={this.props.isMobileView}
                            key={"plist-" + pListIndex}
                            className={
                              this.state.tabwidth > 786
                                ? "col-12 itemProduct"
                                : "col-12 itemProduct"
                            }
                            {...product}
                            productLoading={productLoading}
                            product={product}
                            isApiCalling={isApiCalling}
                            isStore={this.props.isStore}
                          />
                        ))
                      ) : (
                        <NoProductsFound />
                      )}
                    </div>
                  </div>
                </Wrapper>
              )}
            </Wrapper>
          </Context.Provider>
        ) : (
          <Context.Provider
            value={{ locale: this.props.locale, rendered: rendered }}
          >




            {/* Brand and Category Header Module */}


            {/* Product List Module */}
            <div className="basePadding" id="MainPLPid">
              <ProductListCard
                productList={productList}
                handlebradcumb={this.handlebradcumb}
                productLoading={productLoading}
                isStore={this.props.isStore}
                rendered={rendered}
                prodListCount={prodListCount}
                slugData={slugData}
                isApiCalling={isApiCalling}
                filterList={this.state.filterList}
                filterLoading={this.state.filterLoading}
                currencyInFilter={this.state.currencyInFilter}
                handleFilterSelection={this.handleFilterSelection}
                handleDeletFunction={this.handleDeletFunction}
                handleFilterClear={this.handleFilterClear}
                handleSeeAllFilters={this.handleSeeAllFilters}
                handlePriceFilter={this.handlePriceFilter}
                handleChange={this.handleChange}
                expanded={this.state.expanded}
                isMobileView={this.state.isMobileView}
                filterValue={this.state.filterValue}
                isLoaded={this.state.isLoaded}
                // ScrollValue={this.state.ScrollValue}
                selectedFilter={selectedFilter}
                selectedURLFilters={this.state.selectedURLFilters}
                SelectionFilter={this.state.SelectionFilter}
                handlePagination={this.handlePagination}
                filterValue1={this.state.newValue}
                handleExpandCategory={this.handleExpandCategory}
                newData={this.state.allFilterData}
                filterNameApplied={this.state.filterNameApplied}
                innerCategory={this.state.innerCategory}
                selectedCategory={this.state.selectedCategory}
                selectedCategoryId={this.state.selectedCategoryId}
                BrandData={this.state.BrandData}

              />
            </div>

            {/* SubFooter Module */}

          </Context.Provider>
        )}

        {/* Sort Filter Drawer */}
        <BottomDrawer
          open={this.state.sortFilter}
          onClose={this.handleSortFilter}
        >
          <SortFilterDrawer
            onClose={this.handleSortFilter}
            onChange={this.handleFilterSelection}
            newPage={true}
            filterSelectionData={this.state.filterSelectionData}
          />
        </BottomDrawer>

        {/* All Filter Drawer */}
        <MainDrawer
          open={this.state.AllFilter}
          onClose={this.handleMobileFilter}
        >
          <AllFilterDrawer
            onClose={this.handleMobileFilter}
            filterList={this.state.filterList}
            productList={productList}
            handleFilterSelection={this.handleFilterSelection}
            applyMobileFilters={this.userFilter}
            selectedURLFilters={[]}
            handleMobileTabs={this.handleMobileTabs}
            filterValue={this.state.filterValue}
            handlePriceFilter={this.handlePriceFilter}
            lastActiveTab={this.state.lastActiveTab}
            setaLastActiveTab={this.setaLastActiveTab}
            selectedFilter={selectedFilter}
            newPage={true}
            filterValue1={this.state.newValue}
            slugData={slugData}
            handleExpandCategory={this.handleExpandCategory}
            innerCategory={this.state.innerCategory}
            selectedCategory={this.state.selectedCategory}
            selectedCategoryId={this.state.selectedCategoryId}
          />
        </MainDrawer>

        <style jsx>{`
          .mobileView .slick-arrow {
            display: none !important;
          }

          .ecom_text {
            font-size: 0.856vw;
            padding-bottom: 5px;
          }

          .sticky-mobile-header {
            // position: sticky;
            top: 0;
            z-index: 99;
            background: ${WHITE_COLOR};
            overflow-x: hidden;
            margin-bottom: 1px;
          }

          :global(.content-css br) {
            display: none;
          }

          :global(.content-css span) {
            padding: 0px 1px;
          }

          :global(.content-css span:first-child) {
            padding: 0px !important;
          }

          .title {
            margin: 0;
            font-size: 16px;
            //font-weight: 700;
          }

          :global(.mobile_loading > div > div){
            padding : 0px !important;
          }
          :global(.mobile_view > div){
            padding : 0px !important;
          }
          :global(.mobile_loadingAnother > div){
            margin-bottom: 0px !important;
          }
          :global(.mobile_loadingAnother){
            margin-right: 10px;
            margin-left: 10px;
            margin-top: 0;
            margin-bottom: 15px;
          }
          .filterContainer {
            box-shadow: 1px 1px 5px 1px rgba(0, 0, 0, 0.3);
            padding: 15px 0px;
          }

          .filterContainer :global(.filterIcons) {
            height: 14px;
            margin: 0 8px;
          }
          .productListHeader{
            padding-left: 31px;
            padding-top: 10px;
          }
          .stick_header {
            position: sticky;
            top: 50px;
            z-index: 100;
            background: white;
          }
          :global(.shop_icon) {
            width: 90px;
            height: auto;
            padding-left: 10px;
          }

          .filterName {
            margin: 0;
            font-size: 18px;
          }

          .productHeader_desc {
            padding-top: ${getCookie("catId") ? "8.427vw" : "8.427vw"};
          }

          .category_name {
            font-size: 1.317vw;
            //font-weight: 600;
          }
        `}</style>
      </Wrapper>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    megaMenu: state.megaMenu,
    selectedLang: state.selectedLang,
    locale: state.locale,
    userProfileData: state.userProfileData,
    cartProducts: state.cartProducts,
    myCart: state.myCart,
  };
};

export default connect(mapStateToProps)(withRouter(ProductList));
