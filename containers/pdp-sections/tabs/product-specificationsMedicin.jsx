import React from "react";
import _JSXStyle from "styled-jsx/style";

import Wrapper from "../../../hoc/wrapper";
import {
  FONT_FAMILY,
  BLACK_COLOR,
} from "../../../lib/config";
import { parseStringToHtml } from "../../../lib/parsers/html-parser";

export const ProductSpecificationsMedicine = props => {
  const { ProductData } = props;


  return (
    <Wrapper>
      <div className="pt-3">
        {parseStringToHtml(ProductData)}
      </div>
         
      <style jsx>
        {`
          .ProductMoreDetail h6 {
            color: #7d7d7d;
            font-weight: 400;
            letter-spacing: 0.3px;
            font-size: 14px;
            line-height: 1.6;
          }

          .ProductMoreDetail > ul > li {
            color: #7d7d7d;
            //font-weight: 600;
            letter-spacing: 0.3px;
            font-size: 16px;
            line-height: 1.6;
          }

          .productAttributeSection {
            font-family: ${FONT_FAMILY};
          }

          .productAttributeSection h5 {
            color: ${BLACK_COLOR};
            letter-spacing: 0px;
            font-size: 17px;
            // font-weight: 500;
          }

          .productAttributeSection {
            // border-top: 0.3px solid #e0e0e0;
          }
        `}
      </style>
    </Wrapper>
  );
};

export default ProductSpecificationsMedicine;
