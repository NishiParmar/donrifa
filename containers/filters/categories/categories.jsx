import React from "react";
import _JSXStyle from "styled-jsx/style";

import { CategoriesData } from "../../../fixtures/filters/categories";
import Wrapper from "../../../hoc/wrapper";

const Categories = props => {
  let { categoryData } = props;
  categoryData = categoryData ? categoryData[0] : [];
  return (
    <Wrapper>
      <h5 className="filterNameHeading">All Categories</h5>
      {categoryData &&
        categoryData.data &&
        categoryData.data.map((item, categoryIndex) => (
          <a
            className="categories"
            key={"filter-main-category-" + categoryIndex}
          >
            {item}
          </a>
        ))}

      <style jsx>{`
        .filterNameHeading {
          // font-weight: 500;
          font-size: 13px;
          margin-top: 14px;
          margin-bottom: 14px;
        }
        .categories {
          display: block;
          font-size: 12px;
          // font-weight: 500;
          margin: 8px 0px;
          margin-left: 22px;
        }

        .categories:hover {
          cursor: pointer;
        }
      `}</style>
    </Wrapper>
  );
};

export default Categories;
