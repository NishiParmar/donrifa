import React from "react";
import _JSXStyle from "styled-jsx/style";

import Wrapper from "../../../hoc/wrapper";
import {
  THEME_COLOR,
  FONT_FAMILY,
  BLACK_COLOR,
} from "../../../lib/config";

export const ProductSpecifications = (props) => {
  const { ProductData } = props;

  return (
    <Wrapper>
      {ProductData &&
      ProductData.attributes &&
      ProductData.attributes.length > 0
        ? ProductData.attributes.map((attr, attrIndex) =>
            attr.innerAttributes && attr.innerAttributes.length > 0 ? (
              <div style={{ borderBottom: "0.3px solid #e0e0e0" }}>
                <div
                  className="px-0 py-3 col-12 productAttributeSection m-0 container"
                >
                  <h5>{attr.name}</h5>
                  <div className="pt-0">
                    {attr.innerAttributes
                      ? attr.innerAttributes.map((data) => (
                          <div className="row ProductMoreDetail_Spec py-1">
                            <div className="col-3 col-md-4">
                              <p
                                className="m-0"
                                style={{
                                  textTransform: "capitalize",
                                  fontWeight: 400,
                                  fontSize: "13px",
                                }}
                              >
                                {data.name} :
                              </p>
                            </div>
                            <div className="col-6">
                              {data.name == "Weight" ||
                              data.value.split(" ")[1] !== "%" ||
                              data.value.split(" ")[0] < 1 ? (
                                <p
                                  className="m-0"
                                  style={{
                                    fontSize: "14px",
                                    fontWeight:"500"
                                  }}
                                >
                                  {data.value}
                                </p>
                              ) : (
                                <div className="progress custProgress">
                                  <div
                                    className="progress-bar progress-bar-striped progressBg"
                                    role="progressbar"
                                    aria-valuenow={data.value}
                                    aria-valuemin="0"
                                    aria-valuemax="100"
                                    style={{
                                      width: `${data.value.replace(" ", "")}`,
                                    }}
                                  >
                                    {data.value}
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>
                        ))
                      : " "}
                  </div>
                </div>
              </div>
            ) : (
              ""
            )
          )
        : ""}

      <style jsx>
        {`
          .ProductMoreDetail h6 {
            color: #7d7d7d;
            font-weight: 400;
            letter-spacing: 0.3px;
            font-size: 14px;
            line-height: 1.6;
          }
          .progressBg {
            background-color: ${THEME_COLOR} !important;
          }
          .custProgress {
            height: 1.5rem !important;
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

export default ProductSpecifications;
