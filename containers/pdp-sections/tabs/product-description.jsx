import React from "react";
import _JSXStyle from "styled-jsx/style";
import { parseStringToHtml } from "../../../lib/parsers/html-parser";
import Wrapper from "../../../hoc/wrapper";
import {
  FONT_FAMILY,
  BLACK_COLOR,
  FONT_FAMILY_LIGHT,
} from "../../../lib/config";

// Redux Compoents
import { connect } from "react-redux";

export const ProductDescription = (props) => {
  const { ProductData, locale } = props;

  return (
    <Wrapper>
      <div className="px-0 py-3 col-12 ProductMoreDetail">
        {ProductData &&
        ProductData.detailDesc &&
        ProductData.detailDesc.length > 1 ? (
          <h6 className="m-0">{parseStringToHtml(ProductData.detailDesc)}</h6>
        ) : (
          <h6 className="m-0">{locale.NoData}</h6>
        )}
      </div>

      <style jsx>
        {`
          .ProductMoreDetail h6 {
            color: ${BLACK_COLOR};
            font-weight: 400;
            letter-spacing: 0.3px;
            font-size: 0.922vw;
            line-height: 1.6;
            font-family: ${FONT_FAMILY_LIGHT};
          }

          .ProductMoreDetail > ul > li {
            color: #7d7d7d;
            //font-weight: 600;
            letter-spacing: 0.3px;
            font-size: 16px;
            line-height: 1.6;
          }
        `}
      </style>
    </Wrapper>
  );
};

const mapStateToProps = (state) => {
  return {
    locale: state.locale,
  };
};

export default connect(mapStateToProps, null)(ProductDescription);
