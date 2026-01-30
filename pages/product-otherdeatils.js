import React from "react";
import _JSXStyle from "styled-jsx/style";

// Content Components
import Context from "../context/context";
import Wrapper from "../hoc/wrapper";
import StaticMobileHeader from "../containers/header/static-mobile-header";
import { WHITE_COLOR, DARK_GREY, BLACK_COLOR } from "../lib/config";
import Image from "../components/image/image";

function ProductOtherDetails(props) {
  const { ProductData, locale } = props;
  return (
    <Wrapper>
      <Context.Provider value={{ locale: props.locale }}>
        <div className="MProduct_MoreDetails">
          {/* Product Deatils Header */}
          <StaticMobileHeader
            HeaderName={locale?.Specifications}
            onClose={props.onClose}
          />

          {/* Product Module */}
          <div
            className="col-12 py-3 mb-2 MProduct_DetailColor"
            style={{ marginTop: "60px" }}
          >
            <div className="row align-items-center">
              <div className="col-3 text-center">
                <Image
                  src={
                    ProductData.images[0].thumbnail ||
                    ProductData.images[0].small ||
                    ProductData.images[0].mobile
                  }
                  alt="product image"
                  style={{
                    width: "auto",
                    height: "auto",
                    maxWidth: "100%",
                    maxHeight: "100%",
                  }}
                  priority
                />
              </div>
              <div className="col-9 MProduct_Price">
                <p className="m-0">{ProductData.productName}</p>
                <div className="my-2">
                  <span>
                    {ProductData.currency}{" "}
                    {ProductData.finalPriceList
                      ? ProductData.finalPriceList.finalPrice
                      : ""}
                  </span>
                  {ProductData.finalPriceList.finalPrice <
                    ProductData.finalPriceList.basePrice && (
                      <span className="ml-2">
                        {ProductData.currency}{" "}
                        {ProductData.finalPriceList
                          ? ProductData.finalPriceList.basePrice
                          : ""}
                      </span>
                    )}
                </div>
              </div>
            </div>
          </div>

          {/* Product Specifications */}
          {ProductData &&
            ProductData.attributes &&
            ProductData.attributes.length > 0
            ? ProductData.attributes.map((attribute, attributeIndex) =>
              attribute.innerAttributes &&
                attribute.innerAttributes.length > 0 ? (
                <div
                  className="col-12 py-2 mb-2"
                  key={"attr-" + attributeIndex}
                  style={{ background: WHITE_COLOR }}
                >
                  <h6 className="MProduct_Title">{attribute.name} : </h6>

                  {attribute.innerAttributes.map(
                    (innerAttribute, innerAttrindex) => (
                      <div
                        className="row py-2"
                        key={"inner-attr-" + innerAttrindex}
                      >
                        <div className="col-6">
                          <p className="m-0 att_name">
                            {innerAttribute.name} :
                          </p>
                        </div>
                        <div className="pl-0 col-6">
                          <p className="m-0 att_value">
                            {innerAttribute.value}
                          </p>
                        </div>
                      </div>
                    )
                  )}
                </div>
              ) : (
                ""
              )
            )
            : " "}
        </div>
      </Context.Provider>

      <style jsx>{`
        .Product_detailheader {
          position: sticky;
          top: 0;
          z-index: 9999;
        }

        .att_name {
          color: rgb(123, 123, 123);
          font-size: 13px;
        }

        .att_value {
          color: ${BLACK_COLOR};
          font-weight: 400;
          font-size: 14px;
        }

        .MProduct_MoreDetails {
          width: 100vw;
          background: #f8f8f8;
        }

        .MProduct_DetailColor {
          background: ${WHITE_COLOR};
        }

        .Product_title {
          font-size: 20px;
          //font-weight: 600;
        }

        .MProduct_Price p {
          font-size: 16px;
          // font-weight: 500;
        }

        .MProduct_Price span:nth-child(1) {
          font-size: 16px;
          // font-weight: 500;
        }

        .MProduct_Price span:nth-child(2) {
          color: ${DARK_GREY};
          text-decoration: line-through;
          font-size: 14px;
        }

        .MProduct_Price span:nth-child(3) {
          color: #527d47;
          font-size: 14px;
        }
      `}</style>
    </Wrapper>
  );
}

export default ProductOtherDetails;
