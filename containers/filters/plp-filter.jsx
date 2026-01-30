// Main React components
import React, { useState, useEffect } from "react";
import _JSXStyle from "styled-jsx/style";

// Wrapper components
import Wrapper from "../../hoc/wrapper";

// assets and colors
import {
  GREY_VARIANT_4,
  THEME_COLOR,
  COLOR_FILTER,
  BRAND_FILTER,
  SIZE_FILTER,
  PRICE_FILTER,
  CATEGORY,
  Black_Box,
  Black_Arrow,
  Color_Box,
  Color_Arrow,
  PLACE_HOLDER_IMAGE,
  WHITE_COLOR,
  SEARCH,
  CDN_IMAGE,
  CROSS,
  FONT_FAMILY,
} from "../../lib/config";
import {
  BRAND_NAME_Q,
  COLOUR_NAME_Q,
  SIZE_NAME_Q,
} from "../../fixtures/filters/filter-params";

// imported components
import RangeSelector from "../../containers/filters/range-selector/range-selector";
import CustomCheckbox from "../../components/checkbox/checkbox";
import PopOverItem from "../../components/popover/popover";

const FilterPlp = (props) => {
  const [state, setState] = useState({});
  const [totalFilterObj, setTotalFilterObj] = useState({});
  const [isSort, setIsSort] = useState(false);
  const [sortState, setSortState] = useState({
    value: 1,
    isRendered: false,
  });
  const [SearchBrand, setSearchBrand] = useState("");
  const {
    filterList,
    filterValue,
    handlePriceFilter,
    prodListCount,
    onChange,
    TabLabels,
    TabTitle,
    onTabChange,
    selectedURLFilters,
    filterSelectionData,
    boxView,
    arrowView,
    selectedFilter,
  } = props;
  useEffect(() => {
    const { filterList } = props;
    const Obj = {};
    filterList?.length > 0 &&
      filterList?.map((data) => (Obj[data.name] = false));

    setState({
      ...state,
      ...Obj,
    });
    setTotalFilterObj(Obj);
  }, [props.filterList]);

  // used to open/close filters data
  const handleFilter = (filterName, bool, type) => {
    setState({
      ...state,
      ...totalFilterObj,
      [filterName]: bool,
    });

    if (bool) {
      let handleChangeFilter = props.handleChange(type, filterName);
      handleChangeFilter("", bool);
    }
  };

  const handleBrandFilter = (e) => {
    setSearchBrand(e.target.value);
  };

  // sorting content
  const handleSortContent = () => {
    return (
      <Wrapper>
        <div className="popularity_container">
          <div className="popularity_section">
            <div className="col-12 p-0">
              {TabLabels && TabLabels.length > 0
                ? TabLabels.map((label, index) => {
                  return (
                    index !== 0 && (
                      <div
                        className="row px-2 py-1"
                        onClick={() => handleSortChange(index)}
                      >
                        <div className="col-12 p-0 px-2">
                          <div
                            className={`popularity_item_container ${sortState.value == index ? "activeSort" : ""
                              }`}
                          >
                            <div className="popularity_item">
                              <a>{label}</a>
                            </div>
                          </div>
                        </div>
                      </div>
                    )
                  );
                })
                : ""}
            </div>
          </div>

          {/* <div className="tooltip_footer col-12">
            <div className="tooltip_close">
              <div className="d-flex justify-content-center mx-1">
                <a onClick={() => setIsSort(false)}>Close</a>
              </div>
            </div>
          </div> */}
          <div class="tooltip__arrow"></div>
        </div>
      </Wrapper>
    );
  };

  const getSelected = (filterName, value) => {
    let keyForFilter = "";
    let selectedPrice = {};
    switch (filterName) {
      case "BRAND":
        keyForFilter = BRAND_NAME_Q;
        break;

      case "COLOUR":
        keyForFilter = COLOUR_NAME_Q;
        break;

      case "SIZE":
        keyForFilter = SIZE_NAME_Q;
        break;

      default:
        break;
    }

    if (filterName == "PRICE") {
      selectedURLFilters?.length &&
        selectedURLFilters.map((data) => {
          if (data?.key == "minprice") {
            selectedPrice["min"] = Number(data?.value[0]);
          } else if (data?.key == "maxprice") {
            selectedPrice["max"] = Number(data?.value[0]);
          }
        });
      return selectedPrice;
    } else {
      const obj =
        selectedURLFilters?.length &&
        selectedURLFilters.find((data) => data.key == keyForFilter);

      const index =
        obj?.value?.length && obj?.value?.findIndex((val) => val == value);

      return index >= 0 ? true : false;
    }
  };

  const handleBrandFilterData = (filterData) => {
    const alphabet = [..."abcdefghijklmnopqrstuvwxyz"];
    let sortedObject = {};
    alphabet.forEach((letter) => {
      const sortedArray =
        filterData?.length > 0 &&
        filterData.filter((data) => {
          return (
            data.name[0].toLowerCase() == letter.toLowerCase() &&
            data.name.indexOf(SearchBrand) > -1
          );
        });
      sortedArray?.length > 0 ? (sortedObject[letter] = sortedArray) : "";
    });

    return sortedObject;
  };

  // filters content
  const handleFilterContent = (filterName, filterType) => {
    return (
      <Wrapper>
        {filterValue && filterValue.length > 0 ? (
          <div
            className="filter_content_container"
            style={
              filterName === SIZE_FILTER
                ? { width: "350px" }
                : filterName === COLOR_FILTER
                  ? filterValue.length < 3
                    ? { width: "400px" }
                    : { width: "560px" }
                  : filterName === BRAND_FILTER && filterValue.length > 12
                    ? { width: "650px" }
                    : { width: "500px" }
            }
          >
            <div
              className={`${filterName === BRAND_FILTER ? "" : "verticalScroll"
                } filter_content_section`}
            >
              {filterName === BRAND_FILTER && (
                <div className="col-12">
                  <div className="row justify-content-between align-items-center">
                    <p className="m-0 fontW">Popular Brands</p>
                    <div className="d-flex">
                      <div className="brand_search position-relative">
                        <img
                          src={SEARCH}
                          className="search_brandicon"
                          alt="Search-Icon"
                        />
                        <input
                          type="search"
                          placeholder="Search Brands"
                          onChange={handleBrandFilter}
                        />
                      </div>
                      <img src={CROSS} className="px-3"
                        onClick={() => handleFilter(filterName,
                          false,
                          filterType)}
                        style={{ cursor: "pointer" }}
                        alt=""
                      />
                    </div>

                  </div>
                </div>
              )}
              <div className="col-12 p-0">
                <div
                  className={`${filterName === BRAND_FILTER
                    ? "flex-column brandRenderCss"
                    : ""
                    } mx-0 row py-1`}
                >
                  {filterValue && filterValue.length > 0 ? (
                    filterName === BRAND_FILTER ? (
                      Object.keys(handleBrandFilterData(filterValue))?.length >
                      0 &&
                      Object.keys(handleBrandFilterData(filterValue)).map(
                        (alphabet) => (
                          <Wrapper>
                            <div className="col-auto pl-0 pb-2">
                              <p className="border-bottom m-0 pb-1 btagName">
                                {alphabet.toUpperCase()}
                              </p>
                            </div>
                            {handleBrandFilterData(filterValue)[alphabet].map(
                              (item, index) => (
                                <div className="filter_item_container">
                                  <div className="filter_item_title w-100">
                                    <CustomCheckbox
                                      label={item.name}
                                      key={"filter-" + index}
                                      onCBChange={onChange}
                                      parent={filterName}
                                      penCount={item.penCount}
                                      item={item}
                                      checked={getSelected(
                                        filterName,
                                        item.name
                                      )}
                                    // checked={true}
                                    />
                                  </div>
                                </div>
                              )
                            )}
                            {/* <div style={{ height: "10px" }}></div> */}
                          </Wrapper>
                        )
                      )
                    ) : (
                      filterValue.map((item, index) => {
                        return (
                          <div
                            className={
                              filterName == COLOR_FILTER
                                ? filterValue.length == 3
                                  ? "col-4 p-1"
                                  : filterValue.length < 3
                                    ? "col-6 p-1"
                                    : "col-3 p-1"
                                : filterName == BRAND_FILTER &&
                                  filterValue.length < 12
                                  ? "col-4 p-1"
                                  : filterName == BRAND_FILTER &&
                                    filterValue.length > 12
                                    ? "col-3 p-1"
                                    : "col-6 p-1"
                            }
                          >
                            <div className="filter_item_container">
                              <div className="filter_item_title w-100">
                                {filterName == COLOR_FILTER ||
                                  filterName == SIZE_FILTER ? (
                                  <div
                                    className="d-flex align-items-center colorFrame p-2"
                                    style={{
                                      border: `1px solid ${getSelected(filterName, item.name)
                                        ? THEME_COLOR
                                        : "#E0E2E5"
                                        }`,
                                    }}
                                  >
                                    <div className="d-flex">
                                      {item && item.rgb && (
                                        <div
                                          style={{
                                            backgroundColor: `${item && item.rgb
                                              }`,
                                            height: "14px",
                                            width: "14px",
                                            borderRadius: "50%",
                                            marginRight: "6px",
                                            marginTop: "3px",
                                          }}
                                        />
                                      )}
                                      <span
                                        className="colorLableCss"
                                        style={{
                                          color: ` ${getSelected(
                                            filterName,
                                            item.name
                                          ) && filterName == SIZE_FILTER
                                            ? THEME_COLOR
                                            : "#555"
                                            }`,
                                        }}
                                      >
                                        {item.name}
                                      </span>
                                    </div>
                                    <input
                                      type="checkbox"
                                      value={item.name}
                                      id={item.name}
                                      onClick={(event) =>
                                        onChange(filterName, event)
                                      }
                                      checked={getSelected(
                                        filterName,
                                        item.name
                                      )}
                                      className="checkBoxClass"
                                    />
                                  </div>
                                ) : (
                                  <CustomCheckbox
                                    label={item.name}
                                    key={"filter-" + index}
                                    onCBChange={onChange}
                                    parent={filterName}
                                    penCount={item.penCount}
                                    item={item}
                                    checked={getSelected(filterName, item.name)}
                                  // checked={true}
                                  />
                                )}
                              </div>
                            </div>
                          </div>
                        );
                      })
                    )
                  ) : (
                    <div className="d-flex align-items-center justify-content-center flex-column noDataFound">
                      <img src={CDN_IMAGE + "filters-placeholder.svg"} alt="No-Data" />
                      <p>Data Not Found !!</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
            {/* <div className="tooltip_footer col-12">
              <div className="tooltip_close">
                <div className="d-flex justify-content-center mx-1">
                  <a
                    onClick={() => handleFilter(filterName, false, filterType)}
                  >
                    Close
                  </a>
                </div>
              </div>
            </div> */}
            <div class="tooltip__arrow"></div>
          </div>
        ) : (
          <div className="d-flex align-items-center justify-content-center flex-column noDataFound">
            <img src={PLACE_HOLDER_IMAGE} alt="No-Data" />
            <p>Data Not Found !!</p>
          </div>
        )}
      </Wrapper>
    );
  };

  // handle change for sorting 1-Popularity 2-ASC 3-DESC
  const handleSortChange = (value) => {

    if (value != sortState.value) {
      setSortState({ value: value });
      setIsSort(false)
      props.onChange("sort", value);
    }
  };

  handleBrandFilterData(filterValue);

  return (
    <Wrapper>
      <div className="filters">
        <div className="col-12">
          <div className="row pb-2">
            {/* Normal Filter Left Side */}
            <div className="col-8 p-0">
              <div className="d-flex">
                {filterList && filterList.length > 0
                  ? filterList.map((filter, filterIndex) => {
                    return (
                      <Wrapper>
                        {filter.name !== CATEGORY &&
                        filter.name !== "BRAND" &&
                          filter.selectType != 6 &&
                          filter.selectType != 5 && (
                            <PopOverItem
                              open={state[filter.name]}
                              handleHover={() =>
                                handleFilter(
                                  filter.name,
                                  true,
                                  filter.selectType
                                )
                              }
                              onClose={() =>
                                handleFilter(
                                  filter.name,
                                  false,
                                  filter.selectType
                                )
                              }
                              filterItem={
                                <Wrapper>
                                  <div className="filter_item">
                                    <div
                                      className={
                                        state[filter.name]
                                          ? "active_filter mr-3"
                                          : "filter_list mr-3"
                                      }
                                    >
                                      <a className="d-flex justify-content-between w-100">
                                        <div className="mr-2">
                                          <h5
                                            style={{
                                              textTransform: "capitalize",
                                            }}
                                          >
                                            {filter.name}
                                          </h5>
                                        </div>
                                        {state[filter.name] ? (
                                          <i className="fa fa-angle-up" />
                                        ) : (
                                          <i className="fa fa-angle-down" />
                                        )}
                                      </a>
                                    </div>
                                  </div>
                                </Wrapper>
                              }
                            >
                              <div>
                                {/* Pop up content */}
                                {filter.name === PRICE_FILTER ? (
                                  <div className="filter_container">
                                    {state[filter.name] && (
                                      <div className="price_container">
                                        <div className="price_section">
                                          <div className="px-3">
                                            <RangeSelector
                                              min={filter.data[0].minPrice.toFixed(
                                                2
                                              )}
                                              max={filter.data[0].maxPrice.toFixed(
                                                2
                                              )}
                                              unitSymbol={
                                                filter.currencySymbol
                                              }
                                              onComplete={handlePriceFilter}
                                              isValueSelected={getSelected(
                                                filter.name
                                              )}
                                            />
                                          </div>
                                        </div>

                                        <div className="tooltip__arrow"></div>
                                      </div>
                                    )}
                                  </div>
                                ) : (
                                  // Other filter content
                                  <div className="filter_container">
                                    {state[filter.name] &&
                                      handleFilterContent(
                                        filter.name,
                                        filter.selectType
                                      )}
                                  </div>
                                )}
                              </div>
                            </PopOverItem>
                          )}
                      </Wrapper>
                    );
                  })
                  : ""}
              </div>
            </div>

            {/* Sort Filter Right Side */}
            <div className="col-4">
              <div className="row justify-content-end sort_filter align-items-center">
                {/* <div className="change_view">
                  <img
                    src={boxView ? CDN_IMAGE + "boxcolor.svg" : CDN_IMAGE + "boxblack.svg"}
                    width="22px"
                    onClick={props.handleView}
                    alt="Arrow-Icon"
                  />
                  <img
                    src={arrowView ? CDN_IMAGE + "arrowcolor.svg" : CDN_IMAGE + "arrowblack.svg"}
                    width="22px"
                    onClick={props.handleViewArrow}
                    className="mx-4"
                    alt="Arrow-Icon"
                  />
                </div> */}

                <PopOverItem
                  open={isSort}
                  handleHover={() => setIsSort(true)}
                  onClose={() => setIsSort(false)}
                  filterItem={
                    <Wrapper>
                      <div
                        className={
                          isSort
                            ? "active_popularity_filter ml-3"
                            : "popularity_filter_list ml-3"
                        }
                      >
                        <a className="link">
                          <div className="d-flex align-items-center justify-content-between">
                            <h5 className="mr-2">
                              {TabTitle} {TabLabels[sortState.value]}
                            </h5>
                            {isSort ? (
                              <i className="fa fa-angle-up" />
                            ) : (
                              <i className="fa fa-angle-down" />
                            )}
                          </div>
                        </a>
                      </div>
                    </Wrapper>
                  }
                >
                  {/* multiple tab filter */}
                  {isSort &&
                    <div className="filter_container">
                      {handleSortContent()}
                    </div>}
                </PopOverItem>

              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        :global(.filters) {
          padding: 5px 15px 0;
          z-index: 30;
        }

        :global(.filters h5) {
          font-size: 0.856vw;
          margin-bottom: 0px;
          text-transform: capitalize !important;
        }

        .change_view img {
          cursor: pointer;
          width :1.448vw !important;
        }

        :global(.activeSort) {
          border: 1px solid ${THEME_COLOR} !important;
          color: ${THEME_COLOR} !important;
        }
        :global(.colorFrame) {
          border: 1px solid #e0e2e5;
          border-radius: 50px;
        }
       
        :global(.checkBoxClass) {
          width: 100%;
          position: absolute;
          height: 100%;
          opacity: 0;
        }
        :global(.colorLableCss) {
          text-transform: capitalize;
        }
        :global(.link) {
          cursor: pointer;
        }

        // :global(.container) {
        //   margin: 0;
        // }

        :global(.filter_container) {
          position: relative;
        }

        :global(.product_count) {
          font-family: ${FONT_FAMILY};
        }
        :global(.btagName) {
          font-size: 0.987vw;
          font-weight: 400;
        }
        :global(.brandRenderCss) {
          max-height: 360px;
          overflow-x: scroll;
        }
        :global(.fontW) {
          font-size: 0.922vw;
          //font-weight: 600;
        }
        :global(.brandRenderCss::-webkit-scrollbar) {
          height: 7px;
        }
        :global(.brandRenderCss::-webkit-scrollbar-thumb) {
          border-radius: 50px;
          background: ${THEME_COLOR};
        }
        :global(.noDataFound) {
          width: 22vw;
          height: 30vh;
        }
        :global(.noDataFound p) {
          margin: 0;
          font-size: 15px;
          padding: 10px 0;
        }
        :global(.tooltip_footer) {
          position: absolute;
          bottom: 0;
          right: 0;
          padding: 3px 0px;
          font-size: 11px;
          // font-weight: 500;
          background: ${GREY_VARIANT_4};
        }

        :global(.tooltip_close) {
          position: relative;
        }

        :global(.tooltip_close a:hover) {
          cursor: pointer;
        }

        :global(.price_container) {
          height: auto;
          width: 320px;
          position: absolute;
          top: 0;
          left: 0;
          z-index: 3;
          background: white;
          margin-top: -10px;
          box-shadow: 0 0 5px 0 rgba(0, 0, 0, 0.4);
        }

        :global(.price_section) {
          padding: 20px 8px 20px 10px;
        }

        :global(.filter_content_container) {
          height: auto;
          position: absolute;
          top: 0;
          left: -10%;
          z-index: 3;
          margin-top: -10px;
          background: white;
          box-shadow: 0 0 5px 0 rgba(0, 0, 0, 0.4);
        }

        :global(.filter_content_section) {
          padding: 12px 12px 0px 12px;
        }
        :global(.verticalScroll) {
          padding: 5px 12px 0px 12px;
          max-height: 360px;
          overflow-y: scroll;
          overflow-x: clip;
        }
        :global(.verticalScroll::-webkit-scrollbar-thumb) {
          background: ${THEME_COLOR};
        }
        :global(.filter_item_container) {
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 4px;
          // border: 1px solid ${GREY_VARIANT_4};
          z-index: 5;
        }

        :global(.filter_item_title) {
          // font-weight: 500;
        }

        :global(.filter_item_title:hover) {
          cursor: pointer;
        }

        :global(.checkbox_container) {
          display: flex;
          align-items: center;
          justify-content: between;
        }
        :global(.search_brandicon) {
          position: absolute;
          left: 11px;
          top: 9px;
          width: 12px;
        }
        :global(.checkbox_container input) {
          width: 15px;
          height: 15px;
        }

        :global(.title) {
          font-size: 11px !important;
          display: -webkit-box;
          -webkit-line-clamp: 1;
          -webkit-box-orient: vertical;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        :global(.tooltip__arrow::after) {
          content: "";
          position: absolute;
          width: 0;
          height: 0;
          top: 0;
          left: 5%;
          box-sizing: border-box;
          border: 6px solid white;
          border-color: white white transparent transparent;
          transform-origin: 0 0;
          transform: rotate(-45deg);
          box-shadow: 1px -1px 1px 0 rgba(0, 0, 0, 0.4);
        }

        :global(.filter_item) {
          width: fit-content;
          font-size: 13px;
          cursor: pointer;
          position: relative;
        }

        :global(.filter_list) {
          display: flex;
          align-items: center;
          justify-content: between;
          padding: 5px 2px 6px 2px;
          cursor: pointer;
          // border-bottom: 1px solid ${GREY_VARIANT_4};
        }

        :global(.active_filter) {
          cursor: pointer;
          padding: 5px 2px 6px 2px;
          border-bottom: 2px solid ${THEME_COLOR};
        }

        :global(.popularity_filter_list) {
          // border-bottom: 1px solid ${GREY_VARIANT_4};
          padding: 5px 2px 6px 2px;
        }

        :global(.active_popularity_filter) {
          border-bottom: 2px solid ${THEME_COLOR};
          padding: 5px 2px 6px 2px;
        }

        :global(.popularity_container) {
          height: auto;
          width: 10.533vw;
          position: absolute;
          top: 0;
          left: 15%;
          z-index: 3;
          margin-top: -10px;
          background: white;
          box-shadow: 0 0 5px 0 rgba(0, 0, 0, 0.4);
        }

        :global(.popularity_section) {
          padding: 10px 12px;
        }

        :global(.popularity_item_container) {
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 6px 4px;
          border: 1px solid ${GREY_VARIANT_4};
          font-size : 0.79vw;
          border-radius: 33px;
        }

        :global(.brand_search input) {
          background: ${WHITE_COLOR};
          border: 1px solid #555;
          height: 30px;
          width: 100%;
          padding: 0px 10px 0px 30px;
          border-radius: 25px;
          font-size: 11px;
        }

        :global(.brand_search:focus) {
          outline: none;
        }
        :global(.popularity_item_container:hover) {
          cursor: pointer;
        }

        :global(.popularity_item) {
          // font-weight: 500;
        }
      `}</style>
    </Wrapper>
  );
};

export default FilterPlp;
