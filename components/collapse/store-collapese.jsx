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
    BRAND_FILTER,
} from "../../lib/config";
import Wrapper from "../../hoc/wrapper";
import Image from "../../components/image/image";
import CustomCheckboxBrand from "../checkbox/rating-checkbox";
import CustomCheckbox from "../checkbox/checkbox";

const ExpansionPanel = withStyles({
    root: {
        // border: "1px solid rgba(0, 0, 0, .125)",
        boxShadow: "none",
        padding: 0,
        borderBottom: "1px solid rgba(0,0,0,.1) !important",
        // boxShadow: '1px 1px 6px #00000026!important',
        // borderRadius: '20px',
        // margin: '10px 0px!important',
        padding: "5px 0px",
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
        '&:focus': {
            backgroundColor: "transparent !important",
        },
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

function CustomizedCollapse(props) {
    const [category, setcategory] = React.useState(false);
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
        newData
    } = props;

    const handleCategoryChange = (filterName) => (event, newExpanded) => {
        setcategoryName(filterName);
        setcategory(newExpanded ? filterName : false);
    };

    const redirectCategory = (category, subCategory) => {
        // Router.push(
        //     `/product-list/categoriesAtt/${category.replace(
        //         /&/g,
        //         "%26"
        //     )}/${subCategory.name.replace(/&/g, "%26")}`
        // );
        Router.push(
            `/product-list/categoriesAtt/${category.replace(
                /&/g,
                "%26"
            )}/${subCategory.name}`
        );
    };

    // To check the Checkbox
    const isChecked = (filterName, filterValue) => {
        const { selectedFilter } = props;
        let checked;
    
        selectedFilter?.length > 0
          ? selectedFilter.map((data) => {
            if (data.key == "bid") {
              if (data.key.indexOf(`bid`) > -1) {
                let filterIndex = data.value.findIndex(
                  (value) => value.toLowerCase() == filterValue
                );
    
                filterIndex > -1 ? (checked = true) : (checked = false);
              }
            } else {
              if (data.key.indexOf(`_${filterName}`) > -1) {
                let filterIndex = data.value.findIndex(
                  (value) => value.toLowerCase() == filterValue
                );
    
                filterIndex > -1 ? (checked = true) : (checked = false);
              }
            }
            // if (data.key.indexOf(`_${filterName}`) > -1) {
            //   let filterIndex = data.value.findIndex(
            //     (value) => value.toLowerCase() == filterValue
            //   );
            //   filterIndex > -1 ? (checked = true) : (checked = false);
            // }
          })
          : "";
        return checked;
    };
    return (
        <Wrapper>
            <div>
                {/* Dynemic Filter Module  */}
                <ExpansionPanel
                    square
                    expanded={expanded == filterName}
                    onChange={props.handleChange(selectType, filterName)}
                >
                    <ExpansionPanelSummary
                        aria-controls="panel1d-content"
                        id="panel1d-header"
                    >
                        {/* Filter Name Section */}
                        <Typography className="collapseHeading">
                            {filterName}
                            {expanded == filterName ? (
                                <Image
                                    src={MINUS}
                                    height="12px"
                                    alt="Minus-Icon"
                                    className="collapseIndicator"
                                    priority   
                                />
                            ) : (
                                <Image
                                    src={PLUS}
                                    height="12px"
                                    className="collapseIndicator"
                                    alt="Plus-Icon"
                                    priority   
                                />
                            )}
                        </Typography>
                    </ExpansionPanelSummary>

                    <ExpansionPanelDetails style={{ flexDirection: "column" }}>
                        <Typography className="collapseBodyText">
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
                                            <div>
                                                <ExpansionPanel
                                                    square
                                                    expanded={category == filterValue.name}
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
                                                            {category == filterValue.name ? (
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
                                                            )}
                                                        </Typography>
                                                    </ExpansionPanelSummary>

                                                    <ExpansionPanelDetails
                                                        style={{ flexDirection: "column" }}
                                                    >
                                                        <Typography className="collapseBodyText">
                                                            {filterData && filterData.length > 0
                                                                ? filterData.map((category) =>
                                                                    categoryName == category.name
                                                                        ? category.categoryData.map(
                                                                            (data, dataIndex) => (
                                                                                <p
                                                                                    key={dataIndex}
                                                                                    className="ecom_category"
                                                                                    onClick={() =>
                                                                                        redirectCategory(
                                                                                            filterValue.name,
                                                                                            data
                                                                                        )
                                                                                    }
                                                                                >
                                                                                    {data.name}
                                                                                </p>
                                                                            )
                                                                        )
                                                                        : ""
                                                                )
                                                                : ""}
                                                        </Typography>
                                                    </ExpansionPanelDetails>
                                                </ExpansionPanel>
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
                                        ) : filterName == BRAND_FILTER ? (
                                            <CustomCheckboxBrand
                                                label={filterValue._id}
                                                key={"filter-desk-" + filterValIndex}
                                                onCBChangeCat={handleFilterSelection}
                                                parent={filterName}
                                                penCount={filterValue.penCount}
                                                checked={isChecked(filterName, filterValue._id)}
                                                RatingName={filterValue.name}
                                                brand={true}
                                            />
                                        ) : filterName != PRICE_FILTER && filterName != BRAND_FILTER ? (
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
                </ExpansionPanel>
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

            .container {
            //   margin: 0px 0px 19px!important;
            }

            .cbLabel {
              font-size: 0.9vw !important;
              font-weight: 100;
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
              font-size: 13px;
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

            .collapseBodyText{
              font-size: 12px;
              // font-weight: 500;
              max-height: 173px;
              overflow: auto;
              width: 100%;
            }

            /* Track */
            .collapseBodyText::-webkit-scrollbar-track { 
              background: #E6E6E6; 
              border-radius: 10px;
            }
            
            /* Handle */
            .collapseBodyText::-webkit-scrollbar-thumb {
              background: #acacac; 
              border-radius: 10px;
            }

            /* Handle on hover */
            .collapseBodyText::-webkit-scrollbar-thumb:hover {
              background: #555555; 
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
