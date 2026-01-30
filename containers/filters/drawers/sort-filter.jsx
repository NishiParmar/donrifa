import React from "react";
import _JSXStyle from "styled-jsx/style";

import Context from "../../../context/context";
import Wrapper from "../../../hoc/wrapper";
import { FilterLabels } from "../../../fixtures/filters/filters";
import {
  THEME_COLOR,
  WHITE_COLOR,
  CROSS,
  BLACK_COLOR,
  GREY_VARIANT_3,
  SORT_BY,
  FONT_FAMILY3_BOLD,
} from "../../../lib/config";

import { getParameterByName } from "../../../lib/url/getQueryParameterValue";
import {
  SORT_Q,
  SORT_RECENT_Q,
  SORT_DESC_Q,
  SORT_ASC_Q,
} from "../../../fixtures/filters/filter-params";
import Radio from "@material-ui/core/Radio";
import RadioGroup from "@material-ui/core/RadioGroup";
import FormControlLabel from "@material-ui/core/FormControlLabel";
// Re-usable components
import Image from "../../../components/image/image";
import PositionedRadioButtons from "../../../components/radio-button/positioned-radio-buttons";
class SortFilterDrawer extends React.Component {
  state = {
    themeColor: "",
    SortValue: [
      { value: "popular_score", name: "Popularity" },
      { value: "price_desc", name: "Price - High to Low" },
      { value: "price_asc", name: "Price - Low to High" },
      { value: "newest_first", name: "Newest first" },
      // { value: "relevance", name: "Relevance" },
    ],
    sortSetValue: this.props.filterSelectionData && this.props.filterSelectionData.sort && this.props.filterSelectionData.sort.length > 0 ? this.props.filterSelectionData.sort[0] : "popular_score"
  };
  handleSortFilter = (name, event) => {
    this.setState({ sortSetValue: event.target.value })
    this.props.onChange("sort", event);
  }
  handleFilterChange = (value) => {
    // Filter Types List
    // 1. Relevance
    // 2. Popularity
    // 3. Price - Low to High
    // 4. Price - Hight to Low
    this.setState({
      selectedValue: value,
    });

    if (this.props.newPage) {
      this.props.onChange("sort", value);
    } else {
      this.props.handleSortFilter(value);
    }
  };

  // applyFilter = (value) => {
  //   this.props.handleSortFilter(value);
  //   this.props.onClose()
  // };

  handleDefaultFilterSelection = () => {
    // check the radio based on the selected sort filter, extract from URL.
    switch (getParameterByName(SORT_Q)) {
      case SORT_ASC_Q:
        this.FilterSelectionRef.applyRadioSelection(2);
        break;
      case SORT_DESC_Q:
        this.FilterSelectionRef.applyRadioSelection(3);
        break;
      case SORT_RECENT_Q:
        this.FilterSelectionRef.applyRadioSelection(1);
        break;
    }
  };

  componentDidMount = () => {
    // call this function to 'check' the selected filter radio button
    this.FilterSelectionRef ? this.handleDefaultFilterSelection() : "";
    this.setState({
      themeColor: THEME_COLOR,
    });
  };

  render() {
    let filterData = [];

    FilterLabels.map((filter, filterIndex) =>
      filter != SORT_BY
        ? filterData.push({
          label: filter,
          value: filterIndex,
        })
        : ""
    );

    const { onClose } = this.props;
    const { SortValue } = this.state;
    return (
      <Wrapper>
        <div className="filterContent">
          <div className="sticky-filter-header">
            <div className="col-12">
              <div className="row align-items-center">
                <div className="col px-0">
                  <h4 className="filterHeading">Sort By</h4>
                </div>
                <div className="col-2 pr-1 text-right">
                  <a onClick={onClose}>
                    <Image src={CROSS} height={16}  priority/>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="col-12 py-3 filter-selection">
            {/* <PositionedRadioButtons
              onRef={(ref) => (this.FilterSelectionRef = ref)}
              buttonGroupData={filterData}
              onRadioChange={this.handleFilterChange}
            /> */}
            {SortValue && SortValue.length > 0
              ? SortValue.map((rating, ratingIndex) => (
                <RadioGroup
                  aria-label="rating-filter"
                  name="rating-filter"
                  // value={currentPrice}
                  onChange={(event) =>
                    this.handleSortFilter("sort", event)
                  }
                >
                  <FormControlLabel
                    key={"rating-desk-price" + ratingIndex}
                    value={rating.value}
                    className="sortTitle"
                    control={
                      <Radio
                        checked={
                          rating.value == this.state.sortSetValue
                        }
                      />
                    }
                    label={rating.name}
                  />
                </RadioGroup>
              ))
              : ""}
          </div>

          {/* Footer Section */}
          {/* <div className="col-12 applyBtnContainer">
                  <div className="row align-items-center">
                    <div className="col-6">
                      <p className="clearText m-0" onClick={() => this.applyFilter("")}>Clear</p>
                    </div>
                    <div className="col-6 applyBtn">
                      <CircularProgressButton
                        type={"submit"}
                        buttonText={"Apply"}
                        onClick={() => this.applyFilter(this.state.selectedValue)}
                      />
                    </div>
                  </div>
                </div> */}
        </div>

        <style jsx>{`
          .clearText {
            color: ${this.state.themeColor}!important;
            font-size: 16px;
            // font-weight: 500;
          }
          :global(.applyBtn button) {
            width: 100%;
            height: 42px;
          }
          .applyBtnContainer {
            position: fixed;
            bottom: 0px;
            left: 0;
            right: 0;
            background: ${WHITE_COLOR};
            overflow-x: hidden;
            box-shadow: 0px 0 10px rgba(0, 0, 0, 0.2);
          }
          .filterContent {
            width: 100vw;
            height: auto;
            overflow: hidden;
          }

          .sticky-filter-header {
            margin: 0 15px;
            padding: 20px 0;
            border-bottom: 1px dashed ${GREY_VARIANT_3};
          }
          :global(.MuiRadio-colorSecondary.Mui-checked) {
            color: ${THEME_COLOR};
          }
          .applyBtnContainer {
            position: fixed;
            bottom: 0px;
            left: 0;
            right: 0;
          }

          .filterHeading {
            margin: 0;
            color: ${BLACK_COLOR};
            font-family: ${FONT_FAMILY3_BOLD};
            font-size: 25px;
          }

          .filter-selection {
            padding: 10px 15px;
          }

          :global(.MuiTypography-root) {
            margin: 0;
            //font-weight: 600 !important;
            font-family: 'clanpro-narrnews' !important;
          }
        `}</style>
      </Wrapper>
    );
  }
}

export default SortFilterDrawer;
