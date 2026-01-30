import React from "react";
import _JSXStyle from "styled-jsx/style";

// Imported Components
import Wrapper from "../../../hoc/wrapper";
import { convertToCapital } from "../../../lib/text-operation/convert-string";
import {
  THEME_COLOR,
  WHITE_COLOR,
  FONT_FAMILY,
  BLACK_COLOR,
  GREY_VARIANT_3,
  RED_COLOR,
  OFFER_BANNER_COLOR,
  GREY_VARIANT_1,
} from "../../../lib/config";
import CustomSlider from "../../../components/slider/slider";
import { isPharmacy } from "../../../lib/flow-manager/flow-detection";
import { convertToFloat } from "../../../lib/math/convertToFloat";
import { getDiscount } from "../../../lib/product/product";
import CustomLink from "../../../components/link/link";

export const ProductsubstituteData = (props) => {
  const { substituteData } = props;

  // slider settings for product list
  const productListSettings = {
    dots: false,
    infinite: false,
    arrows: true,
    speed: 500,
    slidesToShow: 5,
    slidesToScroll: 1,
    // initialSlide: 2,

    responsive: [
      {
        breakpoint: 1540,
        settings: {
          slidesToShow: 5,
          slidesToScroll: 1,
          infinite: false,
          // initialSlide: 2
        },
      },
    ],
    responsive: [
      {
        breakpoint: 1000,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 1,
          infinite: false,
          // initialSlide: 2
        },
      },
    ],
    responsive: [
      {
        breakpoint: 500,
        settings: {
          slidesToShow: 2.2,
          slidesToScroll: 2,
          infinite: false,
          // initialSlide: 2
        },
      },
    ],
  };

  return (
    <Wrapper>
      <div className="mt-4">
        <CustomSlider settings={productListSettings}>
          {substituteData &&
            substituteData.map((item, index) => (
              <CustomLink
                href={`/product/${item.productName.replace(/\//g, "-")}?pid=${
                  item.childProductId
                }&cpid=${item.parentProductId}`}
                as={
                  `/product/${item.productName.replace(/\//g, "-")}?pid=${
                    item.childProductId
                  }`
                    .replace(/%20/g, "")
                    .replace(/,/g, "")
                    .replace(/ /g, "-") + `&cpid=${item.parentProductId}`
                }
              >
                <a target="_self" className="linkAnchor" key={index}>
                  <div className="Alterbrand_Card">
                    {/* <div className="itemofferTagSec">
                    {getDiscount(item.finalPriceList, item.currencySymbol) ? (
                      <p className="itemofferTag">
                        {getDiscount(
                          item.finalPriceList,
                          item.currencySymbol
                        )}{" "}
                      </p>
                    ) : (
                      ""
                    )}
                  </div> */}
                    <figure className="text-center brand_img">
                      <img
                        src={
                          item.images
                            ? item.images.extraLarge ||
                              item.images.large ||
                              item.images.medium ||
                              item.images.small
                            : "/images/featured/bowl.png"
                        }
                        className="itemProductInnerImg"
                        alt={item.images && item.images.altText}
                        width={140}
                        height={140}
                      />
                    </figure>

                    <div className="row my-2 align-items-center ">
                      <div className="col-12 text-center">
                        <div className="text-center">
                          {item.outOfStock ? (
                            <Wrapper>
                              {" "}
                              <p className="outOfStock" style={{ margin: 0 }}>
                                * Out of Stock
                              </p>{" "}
                            </Wrapper>
                          ) : (
                            ""
                          )}
                        </div>
                      </div>
                    </div>

                    <p className="mt-4 itemProductCategory">
                      {item.manufactureName}
                    </p>
                    <p
                      className="itemProductDesc alternet_brand"
                      title={item.productName}
                    >
                      <span>{item.productName}</span>
                    </p>

                    {isPharmacy() ? (
                      item.prescriptionRequired ? (
                        <span className="precption">
                          {item.prescriptionRequired ? "Rx Required" : ""}
                        </span>
                      ) : (
                        ""
                      )
                    ) : (
                      ""
                    )}

                    {/* <div className="price-section"> */}
                    <p className="product-price">
                      {convertToFloat(item.finalPriceList.discountPrice, 2) >
                      0 ? (
                        <span className="product-price-before d-block">
                          {item.currencySymbol}{" "}
                          {convertToFloat(item.finalPriceList.basePrice, 2)}
                        </span>
                      ) : (
                        ""
                      )}

                      <span className="product-price">
                        {item.currencySymbol}{" "}
                        {convertToFloat(item.finalPriceList.finalPrice, 2)}
                      </span>

                      <br />
                    </p>
                  </div>
                </a>
              </CustomLink>
            ))}
        </CustomSlider>
      </div>

      <style jsx>
        {`
          .product-overlay {
            display: none;
          }

          .Alterbrand_Card {
            transform: scale(1);
            min-height: 300px;
            cursor: pointer;
            border-width: 1px;
            border-style: solid;
            border-color: rgba(191, 188, 188, 0.1);
            border-image: initial;
            background: rgb(255, 255, 255);
            padding: 10px;
            margin: 0px 5px;
            border-radius: 3px;
            transition: all 0.2s ease 0s;
          }

          .brand_img img {
            display: initial;
          }

          :global(.slick-prev) {
            left: -30px !important;
          }

          :gloabl(.slick-next) {
            right: -30px !important;
          }

          .itemProduct:hover .product-overlay {
            display: block;
            position: absolute;
            bottom: -1px;
            width: 100%;
            left: 0;
            height: 95px;
            background: #f5f5f5;
            transition: all 0.5s ease-out;
          }

          .linkAnchor {
            color: inherit;
          }

          .precption {
            color: ${THEME_COLOR};
            font-size: 13px;
            margin: 0;
            text-transform: capitalize;
            background: #98fb98;
            padding: 0 15px;
          }

          .mouSection {
            font-size: 12px;
            text-transform: capitalize;
            margin: 0;
            margin-bottom: 3px;
          }

          .mouSection :global(.mouData) {
            // font-weight: 500;
          }

          .mouSection :global(.moqString) {
            font-size: 11px;
          }

          :global(.ratingSec) {
            margin: 5px 0 !important;
          }

          :global(.alternet_brand) {
            margin-top: 0 !important;
          }

          :global(.ratingSec > div > div) {
            padding: 0 !important;
          }

          :global(.ratingSec > div > div > svg) {
            width: 20px !important;
            height: 20px !important;
          }

          .packagingContainer {
            position: absolute;
            /* display: inline-block; */
            float: right;
            right: calc(50% - 25px);
            top: -2px;
            text-transform: capitalize;
          }

          .infoIcon {
            // color: ${THEME_COLOR};
            font-size: 12px;
          }

          .linkAnchor:hover {
            text-decoration: none;
          }

          .itemofferTagSec {
            height: 32px;
            margin-bottom: 0;
          }
          .itemofferTag {
            margin-left: -10px;
            font-size: 10px;
            // font-weight: 500;
            display: inline-block;
            text-transform: uppercase;
            color: ${WHITE_COLOR};
            padding: 3px 10px;
            background: ${OFFER_BANNER_COLOR};
            // border-bottom-right-radius: 10px;
            // border-top-left-radius: 10px;
            margin-bottom: 0px;
            opacity: 0.7;
            // float: right;
          }
          .cartRowSection {
            height: 25px;
          }
          .addBtnSec .btnContainer img {
            height: 26px;
            padding: 7px;
            margin: auto;
          }

          .qty {
            font-size: 18px;
            //font-weight: 600;
          }

          .product-price {
            margin: 3px 0px;
            // font-weight: 500;
            font-size: 15px;
          }
          .product-price-before {
            // margin: 3px 0px;
            font-size: 12px;
            font-weight: 100;
            text-decoration: line-through;
            color: ${GREY_VARIANT_1};
            margin-bottom: 2px !important;
            // margin-left: 18px;
          }

          .pricePerUnit {
            font-size: 13px;
            // font-weight: 500;
            margin-left: 2px;
          }

          .outOfStock {
            font-size: 12px;
            text-align: right;
            color: ${RED_COLOR};
          }

          :global(.itemProductInner.mobile) {
            margin: 5px;
            min-height: 310px;
            // box-shadow: 1px 1px 6px 1px #24242414;
          }
        `}
      </style>
    </Wrapper>
  );
};

export default ProductsubstituteData;
