import React from "react";
import _JSXStyle from "styled-jsx/style";

import CustomLink from "../../components/link/link";
import { PROD_LIST_PAGE, CAT_URL, BRAND_URL } from "../../fixtures/path/path";

// Congif
import { DUMMY_IMAGE } from "../../lib/config";

// Wrapper
import Wrapper from "../../hoc/wrapper";

// Components
import Image from "../../components/image/image";

export const CategoryCard = props => {
  const { catName, imageUrl, websiteImageUrl, slugData } = props;
  let brandName = slugData ? slugData[slugData.length - 1] : "";
  return (
    <Wrapper>
      <CustomLink
        href={`${PROD_LIST_PAGE}/${BRAND_URL}/${catName}/${brandName}`}
      >
        <div
          className="col-3 px-0 catContainer"
          style={{ background: "transparent", minWidth: "fit-content" }}
        >
          <div className="itemProductInner" style={{ margin: "1px 1px" }}>
            <Image
              src={websiteImageUrl || DUMMY_IMAGE}
              style={{
                display: "block",
                margin: "auto",
                height: "160px",
                width: "160px"
              }}
              priority
            />

            <p className="brandName">{catName}</p>
          </div>
        </div>
      </CustomLink>

      <style jsx>
        {`
          .catContainer :global(.brandName) {
            font-size: 13px;
            // font-weight: 500;
            text-align: center;
            margin: 15px 0;
            margin-bottom: 5px;
          }

          :global(.itemProductInner) {
            min-height: 215px;
          }
        `}
      </style>
    </Wrapper>
  );
};

export default CategoryCard;
