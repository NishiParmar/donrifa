import React from "react";
import PropTypes from "prop-types";
import { makeStyles } from "@material-ui/core/styles";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import Typography from "@material-ui/core/Typography";
import Box from "@material-ui/core/Box";

import Wrapper from "../../../hoc/wrapper";
import CustomCheckbox from "../../../components/checkbox/checkbox";
import CustomLink from "../../../components/link/link";
import Image from "../../../components/image/image";
import NestedCollapseList from "../../../components/collapse/list-collapse";
import {
  GREY_VARIANT_4,
  THEME_COLOR,
  GREY_VARIANT_6,
  WHITE_COLOR,
  BLACK_COLOR,
  FONT_FAMILY,
  FONT_FAMILY_IM,
  DEFAULT_HEADER_PADDING_NUM
} from "../../../lib/config";
import { PROD_LIST_PAGE, CAT_URL } from "../../../fixtures/path/path";
function TabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <Typography
      component="div"
      role="tabpanel"
      hidden={value !== index}
      id={`vertical-tabpanel-${index}`}
      aria-labelledby={`vertical-tab-${index}`}
      {...other}
    >
      <Box pl={1}>{children}</Box>
    </Typography>
  );
}

TabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.any.isRequired,
  value: PropTypes.any.isRequired
};

function a11yProps(index) {
  return {
    id: `vertical-tab-${index}`,
    "aria-controls": `vertical-tabpanel-${index}`
  };
}

const useStyles = makeStyles(theme => ({
  root: {
    flexGrow: 1,
    backgroundColor: theme.palette.background.paper,
    display: "flex",
    height: "85vh"
  },
  tabs: {
    // borderBottom: `1px solid #f9f9f9`,
    "&:focus": {
      outline: "none"
    },
    width: "10px",
  },
  indicator: {
    left: "0px",
    width: "5px",
    backgroundColor: THEME_COLOR,
  },
  selected: {
    backgroundColor: WHITE_COLOR,
    // fontWeight: 600,
    "&:focus": {
      outline: "none"
    }
  },
  wrapper: {
    fontSize: "12px",
    // borderBottom: `3px solid #f9f9f9`,
    fontFamily: FONT_FAMILY,
    textTransform: "capitalize",
    // padding: "10px 0px"
  }
}));

let listStyle = {
  padding: "15px 10px",
  borderBottom: "1px solid #f9f9f9",
  fontFamily: FONT_FAMILY_IM,
  fontSize: "12px",
  fontWeight: 500,
  margin: 0
};

export default function CategorySelectionMobile(props) {
  const classes = useStyles();
  const [value, setValue] = React.useState(0);

  function handleChange(event, newValue) {
    setValue(newValue);
  }

  const { menuCategories } = props;

  let selectedCategory = menuCategories ? menuCategories[value] : [];

  return (
    <div
      className={classes.root}
      style={{
        background: GREY_VARIANT_6,
        padding: "20px 5px",
        paddingTop: `${DEFAULT_HEADER_PADDING_NUM - 5}px`,
        height: "auto",
        minHeight: "100vh"
      }}
    >
      <Tabs
        orientation="vertical"
        variant="scrollable"
        value={value}
        onChange={handleChange}
        aria-label="Vertical tabs example"
        className={classes.tabs}
        classes={{ indicator: classes.indicator }}
        style={{ minWidth: "105px" }}
      >
        {/* Tab Names */}
        {menuCategories &&
          menuCategories.map((category, filterIndex) => (
            <Tab
              label={
                <div className="w-100">
                  <Image src={category.imageUrl} className={"category-icons"} priority/>
                  <p className="text-truncate m-0">{category.catName}</p>
                </div>
              }
              style={{borderBottom: "1px solid #bdbdbd"}}
              classes={{ selected: classes.selected, wrapper: classes.wrapper }}
              {...a11yProps(filterIndex)}
            />
          ))}
      </Tabs>

      {/* Tab Content */}

      {menuCategories &&
        menuCategories.map((filter, filterIndex) =>
          filterIndex == value ? (
            <div className="tabContent">
              <TabPanel value={value} index={filterIndex}>
                {selectedCategory &&
                  selectedCategory.subCategory &&
                  selectedCategory.subCategory.map(
                    (filterValue, filterValIndex) =>
                      filterValue.subSubCategory && (
                        // filterValue.subSubCategory.length > 0 ? (
                        <NestedCollapseList
                          parent={filterValue.subCategoryName}
                          childList={filterValue.subSubCategory}
                          listAccessKey={"subSubCategoryName"}
                          parentClassName={"parent-list"}
                          listLink={`${PROD_LIST_PAGE}/${CAT_URL}/${selectedCategory.catName}/${filterValue.subCategoryName}/`}
                        />
                      )
                    // ) : (
                    //   <div>
                    //     <p className="categoryName">
                    //       <CustomLink
                    //         href={`${PROD_LIST_PAGE}/${CAT_URL}/${selectedCategory.catName}/${filterValue.subCategoryName}`}
                    //       >
                    //         <a
                    //           className="sub-category-links"
                    //           style={{ color: BLACK_COLOR }}
                    //         >
                    //           {filterValue.subCategoryName}
                    //         </a>
                    //       </CustomLink>
                    //     </p>
                    //   </div>
                    // )
                  )}
              </TabPanel>
            </div>
          ) : (
            ""
          )
        )}

      <Wrapper>
        <style>
          {`
          .tabContent{
            width: 100%;
            background: ${WHITE_COLOR};
            // padding: 15px 10px;
          }

          .tabContent > div > div > nav > div > div span {
            // padding: 15px 0;
            // border-bottom: 1px solid #f9f9f9;            
            font-family: "Poppins", "clanpro-medium", sans-serif !important;            
            font-size: 12px;            
            // font-weight: 500;          
            margin: 0;
          }

          .categoryName{
            padding: 15px 10px;
            border-bottom: 1px solid ${GREY_VARIANT_6};
            font-family: ${FONT_FAMILY};
            font-size: 12px;
            // font-weight: 500;
            margin: 0;
          }

          .category-icons{
            height: 38px;
            display: block;
            margin: 6px auto;
          }

          :global(.sub-category-links){
            color: ${BLACK_COLOR};
          }

          :global(.parent-list){
            padding: 10px;
          }

          :global(.parent-list span){
            border-bottom: 1px solid ${GREY_VARIANT_6};
            font-family: ${FONT_FAMILY};
            font-size: 12px;
            // font-weight: 500;
            margin: 0;
          }

        `}
        </style>
      </Wrapper>
    </div>
  );
}
