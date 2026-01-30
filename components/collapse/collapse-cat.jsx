import React from "react";
import { withStyles } from "@material-ui/core/styles";
import MuiExpansionPanel from "@material-ui/core/ExpansionPanel";
import MuiExpansionPanelSummary from "@material-ui/core/ExpansionPanelSummary";
import MuiExpansionPanelDetails from "@material-ui/core/ExpansionPanelDetails";
import Typography from "@material-ui/core/Typography";
import { connect } from "react-redux";
import Router from "next/router";
import {
  GREY_VARIANT_2,
  DARK_GREY,
  GREY_VARIANT_4,
  PLUS,
  MINUS,
  COLOR_FILTER,
  CUSTOMER_RATINGS_FILTER,
  DISCOUNT_FILTER,
  PRICE_FILTER,
  CATEGORY,
  Chevron_PLP_RIght,
  THEME_COLOR,
  BLACK_COLOR,
} from "../../lib/config";
import Wrapper from "../../hoc/wrapper";
import Image from "../../components/image/image";
import CustomCheckbox from "../checkbox/checkbox";
import { CAT_URL, PROD_LIST_PAGE } from "../../fixtures/path/path";

const ExpansionPanel = withStyles({
  root: {
    // border: "1px solid rgba(0, 0, 0, .125)",
    boxShadow: "none",
    padding: 0,
    borderBottom: "1px solid rgba(0,0,0,.1) !important",
    // boxShadow: '1px 1px 6px #00000026!important',
    // borderRadius: '20px',
    // margin: '5px 0px',
    // padding: "10px 12px",
    backgroundColor: "transparent",
    "&:not(:last-child)": {
      borderBottom: 0,
    },
    "&:before": {
      display: "none",
    },
    "&$expanded": {
      margin: "auto",
    },
  },
  expanded: {},
})(MuiExpansionPanel);

const ExpansionPanelCategory = withStyles({
  root: {
    // border: "1px solid rgba(0, 0, 0, .125)",
    boxShadow: "none",
    padding: 0,
    padding: "5px 0",
    backgroundColor: "transparent",
    "&:not(:last-child)": {
      borderBottom: 0,
    },
    "&:before": {
      display: "none",
    },
    "&$expanded": {
      margin: "auto",
    },
  },
  expanded: {},
})(MuiExpansionPanel);

const ExpansionPanelSummary = withStyles({
  root: {
    backgroundColor: "transparent",
    // borderBottom: "1px solid rgba(0, 0, 0, .125)",
    marginBottom: -1,
    minHeight: 20,
    padding: 0,
    "&$expanded": {
      minHeight: 20,
    },
  },
  content: {
    "&$expanded": {
      margin: "6px 0",
    },
  },
  expanded: {},
})(MuiExpansionPanelSummary);

const ExpansionPanelDetails = withStyles((theme) => ({
  root: {
    padding: "10px 0",
    background: "transparent",
    margin: "1px 0px",
    flexDirection: "column",
  },
}))(MuiExpansionPanelDetails);

const ExpansionCatMainPanelDetails = withStyles((theme) => ({
  root: {
    padding: "10px 0",
    background: "transparent",
    margin: "1px 0px",
    flexDirection: "column",
  },
}))(MuiExpansionPanelDetails);

function CustomizedCollapse(props) {
  const [category, setcategory] = React.useState(true);
  const [Subcategory, setSubcategory] = React.useState(false);

  const [categoryName, setcategoryName] = React.useState("");
  const {
    filterName,
    filterData,
    handleFilterSelection,
    showItems,
    handleSeeAllFilters,
    currencySymbol,
    locale,
    expanded,
    selType,
    selectType,
    filter,
  } = props;
  const handleCategoryChange = (filterName) => (event, newExpanded) => {
    setcategoryName(filterName);
    setcategory(newExpanded ? filterName : false);
  };

  const redirectCategory = (category, subCategory) => {
    // Router.push(
    //   `/product-list/categoriesAtt/${category.replace(
    //     /&/g,
    //     "%26"
    //   )}/${subCategory.name.replace(/&/g, "%26")}`
    // );
    Router.push(
      `/product-list/categoriesAtt/${category}/${subCategory.name}`
    );
  };

  // To check the Checkbox
  const isChecked = (filterName, filterValue) => {
    const { selectedFilter } = props;

    let checked;

    selectedFilter?.length > 0
      ? selectedFilter.map((data) => {
        if (data.key.indexOf(`_${filterName}`) > -1) {
          let filterIndex = data.value.findIndex(
            (value) => value.toLowerCase() == filterValue
          );

          filterIndex > -1 ? (checked = true) : (checked = false);
        }
      })
      : "";

    return checked;
  };
  const handleCategorySec = (filterValue, data) => {
    setSubcategory(!Subcategory)
    props.handleExpandCategory(
      filterValue,
      data
    )
  }

  // Category
  const handleCategory = (mainCategory, selectedCategory, innerCategory, mainCategoryId, selectedCategoryId) => {

    Router.push(`${PROD_LIST_PAGE}/${CAT_URL}/${mainCategory
      .replace(/ /g, "-")
      // .replace(/&/g, "%26")
      // .replace("é", "e")
      // .replace("&", "")
    }/${selectedCategory
      .replace(/ /g, "-")  
      // .replace(/&/g, "%26")
        // .replace("é", "e")
        // .replace("&", "")
      }/${innerCategory?.name
        .replace(/ /g, "-")  
        // .replace(/&/g, "%26")
          // .replace("é", "e")
          // .replace("&", "")
        }/id/${mainCategoryId
          .replace(/ /g, "-")  
          // .replace(/&/g, "%26")
            // .replace("é", "e")
            // .replace("&", "")
          }/${selectedCategoryId
            .replace(/ /g, "-")  
            // .replace(/&/g, "%26")
              // .replace("é", "e")
              // .replace("&", "")
            }/${innerCategory?.id
              .replace(/ /g, "-")  
              // .replace(/&/g, "%26")
                // .replace("é", "e")
                // .replace("&", "")
              }`)
    // window.location.href = `${PROD_LIST_PAGE}/${CAT_URL}/${mainCategory
    //   .replace(/&/g, "%26")
    //   .replace("é", "e")
    //   .replace("&", "")}/${selectedCategory
    //     .replace(/&/g, "%26")
    //     .replace("é", "e")
    //     .replace("&", "")}/${innerCategory?.name
    //       .replace(/&/g, "%26")
    //       .replace("é", "e")
    //       .replace("&", "")}`;
  };

  const handleMainCategory = (mainCategory, innerCategory, selectedCategory, mainCategoryId, selectedCategoryId) => {
    Router.push(`${PROD_LIST_PAGE}/${CAT_URL
    }/${mainCategory?.name
      .replace(/ \/ /g, "-")
      .replace(/ /g, "-")
      // .replace(/&/g, "%26")
      // .replace("é", "e")
      // .replace("&", "")
    }/${innerCategory?.name
      .replace(/ \/ /g, "-")
      .replace(/ /g, "-")  
      // .replace(/&/g, "%26")
        // .replace("é", "e")
        // .replace("&", "")
      }/id/${mainCategory?.id
        .replace(/ \/ /g, "-")
        .replace(/ /g, "-")  
        // .replace(/&/g, "%26")
          // .replace("é", "e")
          // .replace("&", "")
        }/${innerCategory?.id
          .replace(/ \/ /g, "-")
          .replace(/ /g, "-")  
          // .replace(/&/g, "%26")
            // .replace("é", "e")
            // .replace("&", "")
          }`);
  };

  //   fname : women
  // sname : Bags & Accessories
  // tname : Suits & Sets

  return (
    <Wrapper>
      <div>
      {false && filterName == "CATEGORY" ? "" :
      // {props.slugData[1] == "search" && filterName == "CATEGORY" ? "" :

        <ExpansionPanel
          square
          expanded={true}
          onChange={props.handleChange(selectType, filterName)}
        >
          <ExpansionPanelSummary
            aria-controls="panel1d-content"
            id="panel1d-header"
          >
            {/* Filter Name Section */}
            <Typography className="collapseHeading pt-2">
              {false && filterName == "CATEGORY" ? "" : filterName}
            </Typography>
          </ExpansionPanelSummary>
          {false && filterName == "CATEGORY" ? "" :
            <ExpansionPanelDetails
              style={{ flexDirection: "column", paddingTop: "0px" }}
            >
              <Typography className={`${filterName == "CATEGORY" ? `CategoryMainSection` : `collapseBodyText`}`}>
              {/* <Typography className={`${props.slugData[1] != "search" && filterName == "CATEGORY" ? `CategoryMainSection` : `collapseBodyText`}`}> */}
                {/* Generate Filter Selections Based on the Data */}
                {filterData &&
                  filterData.map((filterValue, filterValIndex) =>
                    showItems && filterValIndex < showItems ? (
                      filterName == COLOR_FILTER ? (
                        <div className="d-flex align-items-center">
                          <CustomCheckbox
                            label={filterValue.name}
                            key={"filter-desk-" + filterValIndex}
                            onCBChange={handleFilterSelection}
                            parent={filterName}
                            penCount={filterValue.penCount}
                            checked={isChecked(filterName, filterValue.name)}
                          />
                        </div>
                      ) : filterName == CUSTOMER_RATINGS_FILTER ? (
                        <CustomCheckbox
                          label={filterValue.name}
                          key={"filter-desk-" + filterValIndex}
                          onCBChange={handleFilterSelection}
                          parent={filterName}
                          penCount={filterValue.penCount}
                          checked={isChecked(filterName, filterValue.name)}
                        />
                      ) : filterName == DISCOUNT_FILTER ? (
                        <CustomCheckbox
                          label={filterValue.name}
                          key={"filter-desk-" + filterValIndex}
                          onCBChange={handleFilterSelection}
                          parent={filterName}
                          customValue={filterValue.value}
                          penCount={filterValue.penCount}
                          checked={isChecked(filterName, filterValue.name)}
                        />
                      ) : (
                        <CustomCheckbox
                          label={filterValue.name}
                          key={"filter-desk-" + filterValIndex}
                          onCBChange={handleFilterSelection}
                          parent={filterName}
                          penCount={filterValue.penCount}
                          checked={isChecked(filterName, filterValue.name)}
                        />
                      )
                    ) : !showItems ? (
                      filterName == COLOR_FILTER ? (
                        <div className="d-flex align-items-center">
                          {/* <span
                          className="onScreenColor"
                          style={{
                            background: filterValue.rgb,
                          }}
                        /> */}
                          <CustomCheckbox
                            label={filterValue.name}
                            key={"filter-desk-" + filterValIndex}
                            onCBChange={handleFilterSelection}
                            parent={filterName}
                            penCount={filterValue.penCount}
                            checked={isChecked(filterName, filterValue.name)}
                          />
                        </div>
                      ) : filterName == "CATEGORY" ? (
                        // ) : props.slugData[1] != "search" && filterName == "CATEGORY" ? (
                        <div className="">
                          {filterData && filterData.length > 0 ? (
                              <ExpansionPanelCategory
                                square
                                expanded={true || category == filterValue.name}
                                // expanded={category == filterValue.name}
                                onChange={handleCategoryChange(filterValue.name)}
                              >
                                <ExpansionPanelSummary
                                  aria-controls="panel1d-content"
                                  id="panel1d-header"
                                >

                                  <Typography className="collapseHeading">
                                    <p className="main_category">
                                      {filterValue.name}
                                    </p>
                                    {/* {category == filterValue.name ? (
                                        <img
                                            src={MINUS}
                                            height="12px"
                                            alt="Minus-Icon"
                                            className="collapseIndicator"
                                        />
                                    ) : (
                                        <img
                                            src={PLUS}
                                            height="12px"
                                            alt="Plus-Icon"
                                            className="collapseIndicator"
                                        />
                                    )} */}
                                </Typography>
                            </ExpansionPanelSummary>
                                  
                            <ExpansionPanelDetails
                                style={{ flexDirection: "column" }}
                            >
                                <Typography className="collapseBodyText subCatcollapseBodyText">
                                    {filterData && filterData.length > 0
                                      ? filterData.map((category) =>
                                      filterValue.name == category.name
                                          ? category?.categoryData?.map(
                                            (data, dataIndex) => (
                                              <p
                                                key={dataIndex}
                                                className={
                                                  data.childCount > 0
                                                    ? "ecom_category"
                                                    : "ecom_nocategory"
                                                }
                                                onClick={
                                                  () => handleCategorySec(filterValue.name, data)
                                                  // redirectCategory(
                                                  //   filterValue.name,
                                                  //   data
                                                  // )
                                                }
                                              >

                                                {data.childCount > 0 ? (
                                                  <>
                                                    {data.name}
                                                  </>
                                                ) : (
                                                  <>
                                                  {/* handle sub Category redirection  */}
                                                    <p 
                                                      className="subcategory_name m-0 ecom_nocategory" 
                                                      onClick={() => handleMainCategory(
                                                        filterValue,
                                                        data
                                                      )}
                                                    >
                                                      <p />
                                                        {data.name}
                                                      </p>
                                                  </>
                                                )}

                                                {Subcategory && props.selectedCategory ==
                                                  data.name
                                                  ? props.innerCategory &&
                                                    props.innerCategory
                                                      .length > 0
                                                    ? props.innerCategory.map(
                                                      (innerCategory) => (
                                                        <p
                                                          className="ecom_subcategory"
                                                          onClick={() =>
                                                            handleCategory(
                                                              filterValue.name,
                                                              props.selectedCategory,
                                                              innerCategory,
                                                              filterValue.id,
                                                              props.selectedCategoryId

                                                            )
                                                          }
                                                        >
                                                          <p className="subcategory_name">
                                                            <p />
                                                            {
                                                              innerCategory.name
                                                            }
                                                          </p>
                                                        </p>
                                                      )
                                                    )
                                                    : ""
                                                  : ""}
                                              </p>
                                            )
                                          )
                                          : ""
                                      )
                                      : ""}
                                  </Typography>
                                </ExpansionPanelDetails>
                              </ExpansionPanelCategory>
                          ) : (
                            ""
                          )}
                        </div>
                      ) : filterName == CUSTOMER_RATINGS_FILTER ? (
                        <CustomCheckbox
                          label={filterValue.name}
                          key={"filter-desk-" + filterValIndex}
                          onCBChange={handleFilterSelection}
                          parent={filterName}
                          customValue={filterValue.value}
                          penCount={filterValue.penCount}
                          checked={isChecked(filterName, filterValue.name)}
                        />
                      ) : filterName == DISCOUNT_FILTER ? (
                        <CustomCheckbox
                          label={filterValue.name}
                          key={"filter-desk-" + filterValIndex}
                          onCBChange={handleFilterSelection}
                          parent={filterName}
                          customValue={filterValue.value}
                          penCount={filterValue.penCount}
                          checked={isChecked(filterName, filterValue.name)}
                        />
                      ) : filterName != PRICE_FILTER ? (
                        <CustomCheckbox
                          label={filterValue.name}
                          key={"filter-desk-" + filterValIndex}
                          onCBChange={handleFilterSelection}
                          parent={filterName}
                          penCount={filterValue.penCount}
                          checked={isChecked(filterName, filterValue.name)}
                        />
                      ) : (
                        ""
                      )
                    ) : (
                      ""
                    )
                  )}
              </Typography>

              {showItems < filterData && filterData.length ? (
                <a
                  className="seeAllLink"
                  name={filterName}
                  onClick={handleSeeAllFilters}
                >
                  {locale.Seeall}
                </a>
              ) : showItems && showItems >= filterData && filterData.length ? (
                <a
                  className="seeAllLink"
                  name={false}
                  onClick={() => handleSeeAllFilters(null)}
                >
                  {locale.Seeless}
                </a>
              ) : (
                ""
              )}
            </ExpansionPanelDetails>
          }
        </ExpansionPanel>}
      </div>

      <style>
        {`
            .collapseHeading{
              // font-weight: 500;
              font-family: inherit;
              font-size: 0.856vw !important;
              width: 100%;
              display: flex;
              align-items: center;
            }

            .main_category {
              // font-weight: 500;
              font-size: 0.856vw;
              text-transform: capitalize;
              margin: 0;
            }
          
            .main_category::before {
              content: "\f078";
              font-family: fontawesome;
              margin-right: 10px;
              font-size: 10px;
            }

            .MuiFormControlLabel-root {
              margin-right: 0;
              margin-bottom: 0;
            }

            .PrivateSwitchBase-root-43 {
              padding: 8px;
            }
       
            .MuiRadio-colorSecondary.Mui-checked {
              color: ${THEME_COLOR};
            }

            .MuiTypography-body1 {
              font-size: 14px;
            }

            .ecom_category::before {
              background-image: url("${Chevron_PLP_RIght}");
              background-size: 10px 20px;
              display: inline-block;
              width: 18px;
              height: 15px;
              content: "";
              background-repeat: no-repeat;
            }

            .ecom_category {
              margin-bottom: 10px;
              margin-left: 5px;
              cursor: pointer;
              font-size: 0.856vw;
            }

            .ecom_nocategory {
              margin-bottom: 10px;
              margin-left: 5px;
              cursor: pointer;
              font-size: 0.856vw;
            }

            .ecom_subcategory {
              margin-bottom: 10px;
              margin-left: 20px;
              cursor: pointer;
              font-size: 0.856vw;
            }

            .subcategory_name {
              display: flex;
              align-items: center;
              margin: 0;
              margin-top: 10px;
            }

            .subcategory_name p {
              background-color: ${BLACK_COLOR};
              border: 1px solid ${BLACK_COLOR};
              height: 6px;
              border-radius: 50%;
              width: 6px;
              margin-right: 15px;
              position: relative;
              top: 7px;
            }

            .collapseBodyText{
              font-size: 12px;
              // font-weight: 500;
            }

            .subCatcollapseBodyText{
              max-height: 155px;
              overflow-y: auto;
            }

            .CategoryMainSection{
              overflow: hidden;
            }

            .collapseIndicator{
              position: absolute;
              right: 0;
              height : 0.79vw !important;
            }
            
            .seeAllLink{
              font-size: 12px;
              text-decoration: underline !important;
              margin-top: 8px;
              cursor:pointer;
            }

            .onScreenColor {
              height: 20px;
              width: 22px;
              border-radius: 50%;
              margin-right: 10px;
              border: 2px solid ${GREY_VARIANT_4}
            }
                  
        `}
      </style>
    </Wrapper>
  );
}

const mapStateToProps = (state) => {
  return {
    locale: state.locale,
    myCart: state.myCart,
    cartProducts: state.cartProducts,
  };
};

export default connect(mapStateToProps)(CustomizedCollapse);
