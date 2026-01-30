import React from "react";
import Fade from "react-reveal/Fade";
import _JSXStyle from "styled-jsx/style";
import dynamic from "next/dynamic";

import {
  RECENT_SEARCH,
  THEME_COLOR,
  IN_SECTION,
  SEARCH_MOBILE,
} from "../../lib/config";

// Components
import Image from "../../components/image/image";
import CustomLink from "../../components/link/link";
const NoProduct = dynamic(import('./no-product'));

// Fixtures
import { PROD_DETAIL_PAGE, PROD_LIST_PAGE, SEARCH_URL } from "../../fixtures/path/path";
import { setCookieJS as setCookie } from "../../lib/custom-session";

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
};
const funcToMakeStringBold = (str, query) => {
  const n = str?.toUpperCase();
  const q = query?.toUpperCase();
  const x = n.indexOf(q);
  if (!q || x === -1) {
    return str; // bail early
  }
  const l = q.length;
  let text = {
    __html: `${str.substr(0, x)}<b>${str.substr(x, l)}</b>${str.substr(
      x + l
    )}`,
  };
  return <span dangerouslySetInnerHTML={text} />;
};
// Setup Recent Searches
const setupRecentSearches = (data) => {
  data.query ? setCookie("sqry", data.query) : "";
  localStorage.setItem(IN_SECTION, data.inSection);
};

// Ecom Module
const SearchSuggestionBox = (props) => {
  const {
    noProductErr,
    locale,
    customRecentSearch,
    searchQuery,
    recentSearches,
  } = props;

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
  return (
    <>
      <Fade>
        <div className="searchSuggestionBoxContainerEcom">
          <div className="searchSuggestionBox border-top">
            {/* Show Recent Searches Module on Focus, but when user try to search at that time , removing the recent Search*/}
            {searchQuery
              ? ""
              : finalRecentSearch && finalRecentSearch.length > 0
                ? finalRecentSearch.slice(0, 5).map((item, searchIndex) => (
                  <CustomLink
                    href={`${PROD_LIST_PAGE}/${SEARCH_URL}/${item.searchText.replace(/&/g, "-").replace(/ /g, "-") ||
                      searchQuery.replace(/&/g, "%26").replace(/ /g, "-")
                      }`}
                  >
                    <div
                      className="row w-100 align-items-center searchRow m-0 recentItem"
                    // onClick={() => setupRecentSearches(item)}
                    >
                      <div className="col-auto">
                        <Image
                          src={RECENT_SEARCH}
                          height="18px"
                          style={{
                            marginRight: "10px",
                            display: "block",
                            margin: "auto",
                          }}
                          priority
                        />
                      </div>
                      <div className="col">
                        <p
                          key={"search-item-key" + searchIndex}
                          id={"sugg-" + searchIndex}
                          className="searchItems"
                          style={{ margin: 0 }}
                        >
                          {testWord(item.searchText, "sugg-" + searchIndex)}
                          {/* {funcToMakeStringBold(item.searchText, searchQuery)} */}
                        </p>

                        <p style={{ margin: 0 }}>
                          {item.searchIn && item.searchIn.length > 0
                            ? `in ${item.searchIn}`
                            : ""}
                        </p>
                      </div>
                    </div>
                  </CustomLink>
                ))
                : ""}

            {/* Print Line */}
            {searchQuery.trim(" ") && <>
            {recentSearches && recentSearches.length > 0 ? <hr /> : ""}
            {props.SearchBrandData &&
              props.SearchBrandData.data &&
              props.SearchBrandData.data.length > 0 ? (
              <div className="col-12 text-left">
                <h2 className="ecom_search">
                  {props.SearchBrandData && props.SearchBrandData.text}
                </h2>
              </div>
            ) : (
              ""
            )}

            {/* Show Categories and brand Result from the API */}
            {props.SearchBrandData &&
              props.SearchBrandData.data &&
              props.SearchBrandData.data.length > 0
              ? props.SearchBrandData.data.slice(0, 5).map((category, categoryIndex) => (
                <CustomLink
                  href={`${PROD_LIST_PAGE}/${SEARCH_URL}/${category.name.replace(/ /g, "-")}/${props.SearchBrandData && props.SearchBrandData.text}/${category._id}`}
                >
                  <div
                    className="row w-100 align-items-center searchRow m-0"
                    onClick={() => setupRecentSearches(category.name)}
                  >
                    <div className="col-auto pl-2">
                      <Image
                        src={SEARCH_MOBILE}
                        height="18px"
                        style={{
                          marginRight: "10px",
                          display: "block",
                          margin: "auto",
                        }}
                        priority
                      />
                    </div>
                    <div className="col pl-0">
                      <p
                        key={"search-item-key" + categoryIndex}
                        // id={"sugg-" + categoryIndex}
                        className="searchItems"
                        style={{ margin: 0 }}
                      >
                        {testWord(category.name, "sugg-" + categoryIndex)}
                        {/* {funcToMakeStringBold(item.searchText, searchQuery)} */}

                      </p>
                    </div>
                  </div>
                </CustomLink>
              ))
              : noProductErr
                ? ""
                : ""}
            {/* Show Categories and brand Result from the API */}
            {props.searchCategoryData &&
              props.searchCategoryData.data &&
              props.searchCategoryData.data.length > 0 ? (
              <div className="col-12 text-left pt-2">
                <h2 className="ecom_search">
                  {props.searchCategoryData && props.searchCategoryData.text}
                </h2>
              </div>
            ) : (
              ""
            )}

            {/* Show Categories and brand Result from the API */}
            {props.searchCategoryData &&
              props.searchCategoryData.data &&
              props.searchCategoryData.data.length > 0
              ? props.searchCategoryData.data.slice(0, 5).map((category, categoryIndex) => (
                <CustomLink
                  href={`${PROD_LIST_PAGE}/${SEARCH_URL}/${(props.searchCategoryData && props.searchCategoryData.text).replace(/ /g, "-")}/${category.name.replace(/ /g, "-")}/${category._id}`}
                >
                  <div
                    className="row w-100 align-items-center searchRow m-0"
                    onClick={() => setupRecentSearches(category.name)}
                  >
                    <div className="col-auto pl-2">
                      <Image
                        src={SEARCH_MOBILE}
                        height="18px"
                        style={{
                          marginRight: "10px",
                          display: "block",
                          margin: "auto",
                        }}
                        priority
                      />
                    </div>
                    <div className="col pl-0">
                      <p
                        key={"search-item-key" + categoryIndex}
                        // id={"sugg-" + categoryIndex}
                        className="searchItems"
                        style={{ margin: 0 }}
                      >
                        {testWord(category.name, "sugg-" + categoryIndex)}
                        {/* {funcToMakeStringBold(item.searchText, searchQuery)} */}
                      </p>
                    </div>
                  </div>
                </CustomLink>
              ))
              : noProductErr
                ? ""
                : ""}

            {/* Show Search Result from the API */}
            {props.searchData &&
              props.searchData.data &&
              props.searchData.data.length > 0 ? (
              <div className="col-12 text-left pt-3 pb-2 border-bottom">
                <h2 className="ecom_search">
                  {props.searchData && props.searchData.text}
                </h2>
              </div>
            ) : (
              ""
            )}
            {/* Show Search Result from the API */}
            {props.searchData &&
              props.searchData.data &&
              props.searchData.data.length > 0 ? (
              props.searchData.data.map((item, searchIndex) => (
                // <CustomLink
                //   href={`${PROD_LIST_PAGE}/${SEARCH_URL}/${item.productName.replace("/", "").replace(/&/g, "%26").replace(/ /g, "-") ||
                //     searchQuery.replace("/", "").replace(/&/g, "%26").replace(/ /g, "-")
                //     }`}
                // >
                  <CustomLink
                    href={`${PROD_DETAIL_PAGE}/${item.productName.replace("/", "").replace(/&/g, "").replace(/ /g, "-") ||
                      searchQuery.replace("/", "").replace(/&/g, "").replace(/ /g, "-")
                      }?pid=${item?.productId}&cpid=${item?.parentProductId}`}
                  >
                  <div
                    className="row w-100 align-items-center searchRow m-0"
                    onClick={() => setupRecentSearches(item)}
                  >
                    <div className="col-auto pl-2">
                      <Image
                        src={SEARCH_MOBILE}
                        height="18px"
                        style={{
                          marginRight: "10px",
                          display: "block",
                          margin: "auto",
                        }}
                        priority
                      />
                    </div>
                    <div className="col pl-0">
                      <p
                        key={"search-item-key" + searchIndex}
                        id={searchIndex}
                        // id={"sugg-" + searchIndex}
                        className="searchItems"
                        style={{ margin: 0 }}
                      >
                        {testWord(item.productName, "sugg-" + searchIndex)}
                      </p>
                    </div>
                  </div>
                </CustomLink>
              ))
            ) : noProductErr ? (
              <>
              {
                // finalRecentSearch?.length <= 0 && 
                props?.SearchBrandData?.data?.length <= 0 &&
                props?.searchCategoryData?.length <= 0 &&
                props.searchData?.length <= 0 ? (
                  <>
                    <NoProduct searchQuery={searchQuery} />
                  </>
                ) : ""
              }
              </>
            ) : (
              noProductErr && <p className="noDataFound">No Products Found!</p>
            )}
            </>}
          </div>
        </div>
      </Fade>
      <style jsx>
        {`
          .inSearchCategory {
            color: ${THEME_COLOR} !important;
            // font-weight: 500;
            font-size: 10px;
            line-height: 1px;
          }

          .ecom_search {
            font-size: 15px;
            //font-weight: 600;
          }
        `}
      </style>
    </>
  );
};

export default SearchSuggestionBox;