import React from "react";
import dynamic from "next/dynamic";
import _JSXStyle from "styled-jsx/style";
import { connect } from "react-redux";

import {
  LIGHT_SHADOW,
  CDN_IMAGE,
  CROSS,
  FONT_FAMILY_LIGHT,
  FONT_FAMILY_NEWS,
} from "../../lib/config";

// Components
import InputBox from "../../components/input-box/input-box";

// Fixtures
import { SEARCH_URL } from "../../fixtures/path/path";

// Events
import { CLICK, RESIZE } from "../../listeners/listener";
import { attachListener, removeListener } from "../../lib/eventManagement";
import { removeQueryString } from "../../lib/url/removeQuery";

//Redirection
import { GoToSearchPage } from "../../lib/redirection/redirection";
import { getRecentSearches as getRecentSearchAction } from "../../redux/actions/search/search";
const SearchSuggestionBox = dynamic(() => import("./search-suggestion-box"),{ ssr: false });
class SearchBox extends React.Component {
  state = {
    showSuggestions: false,
    searchData: [],
    showRecentSearches: true,
    searchQuery : "",
    clearSearchQuery: true
  };

  componentDidMount = () => {
    setTimeout(() => {
      this.handleResize();
    }, 500);
    // console.log("dbadfiebfisdfdbsb")
    attachListener(window, RESIZE, this.handleResize);
    attachListener(window, CLICK, this.handleWindowClick);
  };

  componentWillUnmount = () => {
    removeListener(window, RESIZE, this.handleResize);
    removeListener(window, CLICK, this.handleWindowClick);
  };

  componentDidUpdate = (prevProps) => {
    if (prevProps.slugData && prevProps.slugData?.[1] != this.props.slugData?.[1]) {
      this.setState({ searchQuery: "" })
    }
  }

  // custom search on recent searches data, to show the recent searches based on user types.
  setupCustomRecentSearches = (query) => {
    const { recentSearches } = this.props;
    let customRecentSearch =
      recentSearches &&
      recentSearches.data &&
      recentSearches.data.filter(
        (search) =>
          search.searchText.toLowerCase().indexOf(query.toLowerCase()) > -1
      );
    this.setState({ customRecentSearch: customRecentSearch });
  };

  // Ecom Search API Call
  handleSearch = async (event) => {
    let searchQuery = event.target.value?.[0] === " " ? event.target.value.trim() : event.target.value;

    this.setState({ searchQuery: searchQuery, queryTouched: true }, () => {
      this.setupCustomRecentSearches(searchQuery);
    });

    // wordGlobal = searchQuery;

    if (searchQuery && searchQuery.length > 0) {
      const { getSearchResult } = await import("../../services/search");
      getSearchResult(event.target.value)
        .then((data) => {
          if (data.data.data && data.data.data.data) {
            this.setState({
              searchData:
                data && data.data && data.data.data ? data.data.data : [],
              searchCategoryData:
                data && data.data ? data.data.categoryData : [],
              SearchBrandData: data && data.data ? data.data.brandData : [],
              showSuggestions: true,
              showRecentSearches: false,
            });
          }
        })
        .catch((err) => {
          this.setState({
            searchData: [],
            searchCategoryData: [],
            showSuggestions: true,
            noProductErr: true,
          });
        });
    } else {
      this.clearSearch();
    }
  };

  // Ecom Show Menu
  handleWindowClick = (e) => {
    let classList = e.target.classList; // gettting all the classes of element, where user clicked

    if (classList && classList.contains("searchSuggestionBox")) {
      // do nothing
    } else {
      // return without clearing, if clicked on search textbox
      if (
        this.state.showRecentSearches &&
        classList &&
        classList.contains("searchBoxCls")
      ) {
        return;
      }

      // else clear the overlay
      if (
        this.state.showRecentSearches &&
        classList &&
        classList.contains(
          this.props.newEcom
            ? "searchSuggestionBoxContainerEcom"
            : "searchSuggestionBoxContainer"
        )
      ) {
        this.clearSearch();
        return;
      }

      this.clearSearch();
    }
  };

  // Resize Module
  handleResize = () => {
    const searchBarCssObject = document
      .querySelector(".searchBoxCls")
      ?.getBoundingClientRect();
    this.setState({
      searchBarCssObject: searchBarCssObject,
    });
  };

  handleSearchSubmit = (event, searchVal) => {
    event.preventDefault();
    this.setState({ showSuggestions: false })
    if (this.state.searchQuery?.trim() || decodeURIComponent(searchVal?.trim())) {
      GoToSearchPage(this.state.searchQuery.replaceAll("%","").replaceAll("/","") || decodeURIComponent(searchVal?.trim()) || "");
    }
  };
  // Focus Show Recent Search Data
  handleSearchFocus = () => {

    const successCallBack = () => {
      
      const { recentSearches } = this.props;
      this.setState({ addClass: true });
      if (
        (!this.state.searchQuery &&
          recentSearches &&
          recentSearches.data &&
          recentSearches.data.length > 0) ||
        (recentSearches && recentSearches.data && recentSearches.data.length > 0)
      ) {
        this.setState({
          showSuggestions: true,
          showRecentSearches: true,
          noProductErr:
            !this.state.searchQuery ||
              (this.state.searchQuery && this.state.searchQuery.length < 1)
              ? false
              : this.state.noProductErr,
        });
      }
    }

    this.props.dispatch(getRecentSearchAction(successCallBack)); // get recent searches


  };

  handleCross = () => {
    this.setState({ searchQuery: "", clearSearchQuery: false  })
  }

  // Clear Search Module
  clearSearch = () => {
    this.setState({ showSuggestions: false });
  };

  render() {
    const {
      showSuggestions,
      searchData,
      searchCategoryData,
      searchQuery,
      queryTouched,
      showRecentSearches,
      noProductErr,
      // recentSearches,
      customRecentSearch,
      searchBarCssObject,
      SearchBrandData,
      clearSearchQuery
    } = this.state;
    const { locale, slugData, recentSearches } = this.props;
    const slugLastTitle =
    slugData && slugData[1] && slugData[1] == SEARCH_URL
      ? slugData && slugData[3] && slugData[3] == "Brands"
        ? slugData[2] 
        : slugData[2] == "Categories"
        ? slugData[3] 
        : slugData[slugData.length - 1]
      : "";

    let searchVal = searchQuery || queryTouched ? searchQuery : slugLastTitle;

    searchVal = !queryTouched ? removeQueryString(searchVal) : searchVal;

    return (
      <>
        <form
          className="form-inline my-2 my-lg-0 searchBox justify-content-center"
          onSubmit={(e) => this.handleSearchSubmit(e, searchVal)}
        >
          <div className="position-relative" style={{ width: '80%' }}>
            <InputBox
              className="form-control searchBoxCls"
              placeholder={locale?.SearchPlaceholder}
              onChange={this.handleSearch}
              value={
                this.state.searchQuery || clearSearchQuery ? decodeURIComponent(searchVal) : ""
              }
              onFocus={this.handleSearchFocus}
            />
            {this.state.searchQuery || (clearSearchQuery && decodeURIComponent(searchVal)) ?
              <div className="Cross_image clearEmail">
                <img src={CROSS}
                  width="10px"
                  style={{
                    filter:
                      "invert(58%) sepia(47%) saturate(1%) hue-rotate(357deg) brightness(93%) contrast(101%)",
                  }}
                  onClick={this.handleCross}
                  alt=""
                />
              </div>
              : ""}
            <img
              src={CDN_IMAGE + "search_icon.svg"}
              className="search_icon"
              alt=""
            />
          </div>
          {/* Search Suggestion Box */}
          {showSuggestions && (
            <SearchSuggestionBox
              searchData={searchData}
              searchCategoryData={searchCategoryData}
              searchQuery={searchQuery}
              showRecentSearches={showRecentSearches}
              noProductErr={noProductErr}
              locale={locale}
              recentSearchesAPI={recentSearches}
              customRecentSearch={customRecentSearch}
              recentSearches={recentSearches}
              newEcom={this.props.newEcom}
              SearchBrandData={SearchBrandData}
            />
          )}
        </form>

        <style jsx>
          {`
            :global(.searchBox .searchSuggestionBox) {
              left: ${searchBarCssObject &&
            searchBarCssObject.left + "px"};
              width: ${searchBarCssObject &&
            searchBarCssObject.width + "px"};
            }
            .search_input {
              appearance: none;
              -webkit-box-flex: 1;
              flex-grow: 1;
              border: none;
              color: rgb(36, 37, 38);
              height: 100%;
              width: 100%;
              max-width: calc(100% - 55px);
              padding: 0px;
              font-size: 16px;
              border-top-right-radius: 27px;
              border-bottom-right-radius: 27px;
              margin-left: 11px !important;
            }
            .Cross_image{
              position: absolute;
              right: 14px;
              top: 9px;
              cursor: pointer;
            }
            .inside_logo {
              margin-left: 15px;
            }
            .actual_searchBar {
              width: 100%;
              height: 39px;
              display: flex;
              -webkit-box-align: center;
              align-items: center;
              -webkit-box-pack: start;
              justify-content: flex-start;
              padding: 0px;
              font-size: 13px;
              // border-radius: 27px;
              background-color: rgb(255, 255, 255);
              border: 1px solid rgb(202, 206, 212);
            }

            .searchBox {
              width: 100%;
              position: relative;
              display:block;
              // margin-left: 49px;
            }
            .search_icon{
              width: 14px;
              position: absolute;
              left: 15px;
              top: 10px;
            }
            .searchBox :global(input) {
              width: 100% !important;
              background: #F5F5F5;
              color: grey!important;
              border: none;
              box-shadow: none;
              // box-shadow: 1px 1px 6px 1px ${LIGHT_SHADOW};
              font-size: 12px;
              height: 33px;
              border-radius: 0;
              font-weight: 100;
              border-radius: 24px;
              padding-left: 40px;
              padding-top: 8px;
            }

            :global(.searchBoxCls::placeholder) {
              color: #979ca1!important;
              font-family: ${FONT_FAMILY_NEWS};
              font-size: 11px;
            }

            .searchBox input:focus {
              box-shadow: 1px 1px 6px 1px ${LIGHT_SHADOW};
            }

           

            .searchBox :global(.searchSuggestionBox hr) {
              border: 0.4px solid #f3f3f3;
              width: 100%;
              margin-top: 0;
              margin-bottom: 15px;
            }

            .searchBox :global(.searchSuggestionBox .searchRow) {
              padding: 12px 10px;
              // border-bottom: 1px dashed #eaeaea;
            }
            .searchBox :global(.searchSuggestionBox .recentItem) {
              width: 100% !important;
            }

            .searchBox :global(.searchSuggestionBox .searchRow:hover) {
              box-shadow: 0px 2px 7px 0px rgba(0, 0, 0, 0.3);
              transition: 0.4s;
              cursor: pointer;
            }
            `}
        </style>
      </>
    );
  }
}

const mapStateToProp = (state) => {
  return {
    locale: state.locale,
    recentSearches: state.recentSearches,
  };
};

export default connect(mapStateToProp)(SearchBox);
