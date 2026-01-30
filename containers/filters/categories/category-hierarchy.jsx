import React from "react";
import _JSXStyle from "styled-jsx/style";
import { CategoriesData } from "../../../fixtures/filters/categories";
import {
  PROD_LIST_PAGE,
  CAT_URL,
  BRAND_URL,
  OFFERS_URL,
  BEST_DEALS,
  SEARCH_URL,
  PROD_LIST_PAGE_CANNABIS,
} from "../../../fixtures/path/path";
import {
  CAT_NAME_Q,
  SUB_CAT_NAME_Q,
  SUB_SUB_CAT_NAME_Q,
  OFFER_Q,
  BRAND_NAME_Q,
  FACET_NAME_Q,
  ALL_FILTER_PARAMS,
  BEST_DEALS_Q,
  SEARCH_NAME_Q,
} from "../../../fixtures/filters/filter-params";
import Wrapper from "../../../hoc/wrapper";
import { getUrlSlugs } from "../../../lib/url/getSlugs";
import { removeQueryString } from "../../../lib/url/removeQuery";
import { getParameterByName } from "../../../lib/url/getQueryParameterValue";
import { getSubFilters } from "../../../services/filterApis";
import { getFilters } from "../../../services/filterApis";
import {
  Chevron_Down,
  Chevron_PLP_RIght,
  FLOW_TYPE,
} from "../../../lib/config";
import CustomLink from "../../../components/link/link";
import SubSubCategories from "./sub-sub-categories";
import { getCookie } from "../../../lib/session";

class CategoriesHierarchy extends React.Component {
  state = {
    currentData: null,
  };

  convertToQueryStringOnLoad = (selectedFilterArray) => {
    let finalQueryString = selectedFilterArray.join("&"); // merge query string array into normal string
    // return the latest selections, in form of query string to send in API.
    return finalQueryString.replace(/&&/g, "&");
  };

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

  componentDidMount = async () => {
    const { filterValue, level } = this.props;

    let category = { match_phrase_prefix: { "catName.en": filterValue } };

    let filterCriteria = {
      level: level,
    };

    let query = [category]; // add the query parts into array
    query = query.filter((n) => {
      return n != undefined;
    }); // remove the query part, if its undefined

    let slugData = getUrlSlugs();

    let cat_q = null;
    let subCat_q = null;
    let subSubCat_q = null;
    let search_q = null;
    let deals_q = null;
    let offer_q = "";

    let isOfferPage = false;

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

        break;

      case OFFERS_URL:
        isOfferPage = true; // set true, if the PLP is opended thorugh any offer banner.
        offer_q = `${OFFER_Q}=${getParameterByName(OFFER_Q)}`;
        break;

      case SEARCH_URL:
        // extract the last slug for sending in the API query, from the URL.
        slugData[2]
          ? (search_q = `${SEARCH_NAME_Q}=${decodeURIComponent(
              slugData[slugData.length - 1].toString()
            )}`)
          : (SEARCH_NAME_Q = null);

        break;

      case BEST_DEALS:
        // extract the last slug for sending in the API query, from the URL.
        slugData[1] ? (deals_q = `${BEST_DEALS_Q}=true`) : (deals_q = null);
        cat_q = filterValue
          ? `${CAT_NAME_Q}=${filterValue.toString()}`
          : (cat_q = null);

        break;
    }

    let filtersFromURL = this.convertFromQueryString();

    filtersFromURL &&
      filtersFromURL.map((filter) => {
        switch (filter.key) {
          case OFFER_Q:
            offer_q = `${OFFER_Q}=${getParameterByName(OFFER_Q)}`;
            break;
        }
      });

    let qsArrayForFilters = [deals_q, offer_q, search_q];

    if (isOfferPage) {
      qsArrayForFilters.push(cat_q);
    } else {
      qsArrayForFilters.push(cat_q);
    }

    qsArrayForFilters = qsArrayForFilters.filter((n) => {
      return n != undefined && n && n.length > 1;
    });

    let filterResponseData = [];

    let queryStr = this.convertToQueryStringOnLoad(qsArrayForFilters);

    getFilters(queryStr, null, level).then((data) => {
      filterResponseData =
        data.data && data.data.data.filters ? data.data.data.filters : [];

      this.setState({
        currentData: filterResponseData,
        queryString: this.convertToQueryStringOnLoad(qsArrayForFilters),
      });
    });
  };

  render() {
    let { currentData, queryString } = this.state;
    const { filterValue, slugData } = this.props;

    let activeCategoryIndex =
      currentData && currentData[0] && currentData[0].data
        ? currentData[0].data.findIndex((category) =>
            slugData.includes(category)
          )
        : -1;

    let activeCategoryName =
      activeCategoryIndex > -1
        ? currentData[0].data[activeCategoryIndex]
        : null;

    let newArray =
      currentData && currentData[0] && currentData[0].data
        ? currentData[0].data
        : [];

    if (activeCategoryIndex > -1) {
      newArray.splice(activeCategoryIndex, 1);
      newArray.unshift(activeCategoryName);
    }

    let isBrandsSlugAvailable = slugData ? slugData.includes(BRAND_URL) : false;

    return (
      <Wrapper>
        {isBrandsSlugAvailable &&
          slugData &&
          slugData.length <= 4 &&
          currentData &&
          currentData[0] &&
          currentData[0].data &&
          currentData[0].data.map((item, categoryIndex) => (
            <CustomLink
              href={
                getCookie(FLOW_TYPE) == 1
                  ? `${PROD_LIST_PAGE_CANNABIS}/${CAT_URL}/${filterValue}/${item}`
                  : `${PROD_LIST_PAGE}/${CAT_URL}/${filterValue}/${item}`
              }
            >
              <a
                className={`categories ${
                  activeCategoryName == item ? " active_cat " : " inactive_cat "
                }`}
                key={"filter-sub-category-" + categoryIndex}
              >
                {item}
              </a>
            </CustomLink>
          ))}

        {currentData &&
          currentData[0] &&
          currentData[0].data &&
          currentData[0].data.map((item, categoryIndex) =>
            item != activeCategoryName ? (
              <CustomLink
                href={
                  getCookie(FLOW_TYPE) == 1
                    ? `${PROD_LIST_PAGE_CANNABIS}/${CAT_URL}/${filterValue}/${item.replace(
                        /&/g,
                        "%26"
                      )}?${queryString}&${CAT_NAME_Q}=${filterValue}&${SUB_CAT_NAME_Q}=${item.replace(
                        /&/g,
                        "%26"
                      )}`
                    : `${PROD_LIST_PAGE}/${CAT_URL}/${filterValue}/${item.replace(
                        /&/g,
                        "%26"
                      )}?${queryString}&${CAT_NAME_Q}=${filterValue}&${SUB_CAT_NAME_Q}=${item.replace(
                        /&/g,
                        "%26"
                      )}`
                }
              >
                <a
                  className={`categories ${
                    activeCategoryName == item ? "active_cat" : "inactive_cat"
                  }`}
                  key={"filter-sub-category-" + categoryIndex}
                >
                  {item}
                </a>
              </CustomLink>
            ) : (
              ""
            )
          )}

        {!isBrandsSlugAvailable &&
        slugData &&
        slugData.length > 3 &&
        activeCategoryName ? (
          <CustomLink
            href={
              getCookie(FLOW_TYPE) == 1
                ? `${PROD_LIST_PAGE_CANNABIS}/${CAT_URL}/${filterValue}/${activeCategoryName}`
                : `${PROD_LIST_PAGE}/${CAT_URL}/${filterValue}/${activeCategoryName}`
            }
          >
            <a className={`categories active_cat `}>{activeCategoryName}</a>
          </CustomLink>
        ) : (
          ""
        )}

        {/* Another Level API Call */}
        {this.state.currentData && this.state.currentData.length > 0 ? (
          <SubSubCategories
            level={2}
            filterValue={activeCategoryName}
            slugData={slugData}
            parent={filterValue}
          />
        ) : (
          ""
        )}

        <style jsx>{`
          .filterNameHeading {
            // font-weight: 500;
            font-size: 13px;
            margin-top: 14px;
            margin-bottom: 14px;
          }
          .categories {
            display: block;
            font-size: 13px;
            // font-weight: 500;
            margin: 8px 0px;
            // margin-left: 22px;
            color: #696868;
            margin: 8px 0px 8px 12px;
          }

          .categories:hover {
            text-decoration: none !important;
          }

          .categories.active_cat {
            //font-weight: 600;
            color: #000000bd;
          }

          .categories.active_cat::before {
            content: "\f078";
            font-family: fontawesome;
            margin-right: 10px;
            font-size: 10px;
          }

          .categories.inactive_cat::before {
            background-image: url("${Chevron_PLP_RIght}");
            background-size: 10px 20px;
            display: inline-block;
            width: 18px;
            height: 15px;
            content: "";
            background-repeat: no-repeat;
          }

          .categories:hover {
            cursor: pointer;
          }
        `}</style>
      </Wrapper>
    );
  }
}

export default CategoriesHierarchy;
