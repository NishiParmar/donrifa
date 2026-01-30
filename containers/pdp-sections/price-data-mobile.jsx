import React from "react";
import _JSXStyle from "styled-jsx/style";
import { FONT_FAMILY, GREEN_COLOR, GREY_VARIANT_3 } from "../../lib/config";
import Wrapper from "../../hoc/wrapper";
import { convertToFloat } from "../../lib/math/convertToFloat";
import { isDiscountedProduct } from "../../lib/product/product";

function PriceDataMobile(props) {
  const { ProductData } = props;
  return (
    <Wrapper>
      <div>
        <span className="main_price">
          {ProductData && ProductData.currencySymbol || ProductData.currency}
          {ProductData && ProductData.finalPriceList
            ? convertToFloat(
              ProductData && ProductData.finalPriceList.finalPrice,
              2
            )
            : ""}
        </span>

        {isDiscountedProduct(ProductData, "PDP") ? (
          <span className="mx-2 old_price">
            {ProductData && ProductData.currencySymbol || ProductData.currency}
            {ProductData && ProductData.finalPriceList
              ? convertToFloat(
                ProductData && ProductData.finalPriceList.basePrice,
                2
              )
              : ""}
          </span>
        ) : (
          ""
        )}

        {/* {ProductData && ProductData.offer && ProductData.offer.discountType && (
          <span className="discount_price">
            ({ProductData &&
            ProductData.offer &&
            ProductData.offer.discountType === 1
              ? `${`Upto ${ProductData.offer.discountValue} % Off`}`
              : ""})
          </span>
        )} */}
        {ProductData.finalPriceList?.discountPercentage > 0 && (
          <span className="discountPrice">
            (
            {convertToFloat(
              ProductData.finalPriceList?.discountPercentage,
              2
            )}
            % OFF)
          </span>
        )}
        {!ProductData.finalPriceList?.discountPercentage > 0 && ProductData?.finalPriceList?.discountPrice > 0 &&
          <span className="discountPrice">
            Flat {ProductData.currencySymbol || ProductData.currency}{" "}
            (
            {convertToFloat(
              ProductData?.finalPriceList?.discountPrice,
              2
            )}{" "}
            OFF)
          </span>}
      </div>

      <style jsx>
        {`
          .discountPrice{
            color: ${GREEN_COLOR};
            padding: 0!important;
          }

          .main_price {
            font-size: 16px;
            font-family: ${FONT_FAMILY};
          }

          .old_price {
            color: ${GREY_VARIANT_3};
            text-decoration: line-through;
            font-size: 14px;
          }

          .discount_price {
            color: #527d47;
            font-size: 13px;
          }
        `}
      </style>
    </Wrapper>
  );
}

export default PriceDataMobile;
