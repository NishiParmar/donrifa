import React, { useState, useEffect } from "react";
import _JSXStyle from "styled-jsx/style";
import { connect } from "react-redux";
import Rating from "react-rating";

import {
  GREY_VARIANT_1,
  RED_COLOR,
  WHITE_COLOR,
  THEME_COLOR,
  OFFER_BG_COLOR,
  DEFAULT_RATING,
  DEFAULT_MIN_DISCOUNT,
  FLAT,
  DEFAULT_REVIEW_SUPPORT,
  PILL,
  OFFER_BANNER_COLOR,
} from "../../lib/config";
import { convertToFloat } from "../../lib/math/convertToFloat";
import { inCart } from "../../lib/cart/inCart";
import { getDiscount } from "../../lib/product/product";
import { isUserLoggedIn } from "../../lib/user-actions/isUserLoggedIn";
import ChooseOptions from "../../containers/cart/buttons/choose-options";
import CustomLink from "../../components/link/link";
import SimpleTooltips from "../../components/tooltip/tooltip";
import InfoTooltip from "../../components/tooltip/info-tooltip";
import AddCartButton from "../cart/buttons/add-cart";
import CartButtons from "../cart/buttons/cart-button";
import Wrapper from "../../hoc/wrapper";
// import "../../public/scss/product-list.scss";

const addToCartFunc = (event, product) => {
  addToCart(event, product);
};

const editCartFunc = (event, product) => {
};

const preventBubbleEvent = (event) => {

  // event ? event.preventDefault() : "";
  // event ? event.stopPropagation() : "";
};

const MoreProduct = (props) => {
  const { catName, addToCart, myCart, cartProducts, locale, isMobile } = props;

  const {
    productName,
    childProductId,
    parentProductId,
    unitId,
    images,
    brandName,
    supplier,
    finalPriceList,
    currencySymbol,
    outOfStock,
    TotalStarRating,
    availableQuantity,
    sizes,
    discountType,
    mouData,
    prescriptionRequired,
    manufactureName,
  } = props.product;

  let { mou, mouUnit, minimumPurchaseUnit } = mouData || {};
  let showPrice = true || isUserLoggedIn();
  let isVariantsAvailable = sizes && sizes.length > 0;

  const [info, handleInfo] = useState(0);

  useEffect(() => handleInfo(1));

  return (
    <Wrapper>
      <div className="col-lg-12 col-md-12 itemProduct">
        <CustomLink
          href={`/product/${productName
            .replace(/\//g, "-")
            .replace(
              /#/g,
              "%23"
            )}?pid=${childProductId}&cpid=${parentProductId}`}
          as={
            `/product/${productName.replace(/\//g, "-")}?pid=${childProductId}`
              .replace(/%20/g, "")
              .replace(/#/g, "%23")
              .replace(/,/g, "")
              .replace(/ /g, "-") + `&cpid=${parentProductId}`
          }
        >
          <a
            target={isMobile ? "_self" : "_self"}
            onClick={() => preventBubbleEvent()}
            className="linkAnchor"
          >
            <div className={`itemProductInner ${isMobile ? "mobile" : ""}`}>
              {/* <div className="itemofferTagSec">
                {getDiscount(finalPriceList, currencySymbol, discountType) ? (
                  <p className="itemofferTag">
                  
                    {getDiscount(
                      finalPriceList,
                      currencySymbol,
                      discountType
                    )}{" "}
                  
                  </p>
                ) : (
                  ""
                )}
              </div> */}
              {/* <figure className="text-center">
                <img
                  src={
                    images
                      ? images[0].small || images[0].image
                      : "/images/featured/bowl.png"
                  }
                  className="itemProductInnerImg"
                  alt={productName}
                  width={140}
                  height={140}
                />
              </figure> */}

              {/* <div className={"product-overlay"}> */}

              {/* </div> */}
              <div className="d-flex justify-content-between">
                <p className="itemProductDesc1" title={productName}>
                  <span>{productName}</span>
                </p>
                <p className={isMobile ? "m-0" : ""}>
                  <span className="product-price">
                    {currencySymbol}{" "}
                    {convertToFloat(finalPriceList.finalPrice, 2)}
                  </span>
                  {mou &&
                  minimumPurchaseUnit &&
                  minimumPurchaseUnit.length > 0 ? (
                    <span className="pricePerUnit">/{minimumPurchaseUnit}</span>
                  ) : (
                    ""
                  )}
                </p>
              </div>

              <p className="itemProductCategory">
                {props.product.supplier.storeName}
              </p>

              {props.product && props.product.mouDataUnit.length > 0 ? (
                <div
                  className="d-flex align-items-center"
                  style={{ marginBottom: "6px" }}
                >
                  <img src={PILL} alt="pill" width="30px" />
                  <p className="mouDataUnit">{props.product.mouDataUnit}</p>
                </div>
              ) : (
                ""
              )}

              {isMobile ? (
                prescriptionRequired ? (
                  <span className="precption_mobile">
                    {prescriptionRequired ? "Rx Required" : ""}
                  </span>
                ) : (
                  ""
                )
              ) : prescriptionRequired ? (
                <span className="precption">
                  {prescriptionRequired ? "Rx Required" : ""}
                </span>
              ) : (
                ""
              )}

              {mou ? (
                <p className="mouSection" style={{ position: "relative" }}>
                  <span className="mouData">
                    {mou}
                    {/* {mouUnit} */}
                  </span>{" "}
                  <span className="moqString">{locale.moq}</span>{" "}
                  {mouUnit && mouUnit.length > 0 && info ? (
                    <span className="packagingContainer">
                      <InfoTooltip
                        tooltipContent={
                          <span style={{ textTransform: "capitalize" }}>
                            {locale.packaging} - {mouUnit}
                          </span>
                        }
                      >
                        <i
                          className="fa fa-info-circle infoIcon"
                          aria-hidden="true"
                        ></i>
                      </InfoTooltip>
                    </span>
                  ) : (
                    ""
                  )}
                </p>
              ) : (
                ""
              )}

              {DEFAULT_REVIEW_SUPPORT ? (
                TotalStarRating &&
                convertToFloat(TotalStarRating, 1) >= DEFAULT_RATING ? (
                  <div className="ratingSec">
                    <Rating
                      emptySymbol="fa fa-star-o fa-2x"
                      className="rating-module-section"
                      fullSymbol="fa fa-star fa-2x"
                      initialRating={convertToFloat(TotalStarRating, 1)}
                      readonly={true}
                    />
                  </div>
                ) : (
                  ""
                )
              ) : (
                ""
              )}

              {/* <div className="price-section"> */}
              {showPrice ? (
                <Wrapper>
                  {/* <p className="product-price">          
                  {convertToFloat(finalPriceList.discountPrice, 2) > 0 ? (
                    <span className="product-price-before">
                      {currencySymbol}{" "}
                      {convertToFloat(finalPriceList.basePrice, 2)}
                    </span>
                  ) : (
                    ""
                  )}
               
                </p> */}

                  {isMobile ? (
                    outOfStock ? (
                      <button className="mobile_notify_me">Notify me</button>
                    ) : (
                      ""
                    )
                  ) : (
                    ""
                  )}
                </Wrapper>
              ) : (
                ""
              )}
              <div className="row my-2 align-items-center ">
                <div className="col-12 text-center">
                  <div className="text-center">
                    {isVariantsAvailable && !outOfStock ? (
                      <ChooseOptions />
                    ) : (
                      ""
                    )}
                  </div>

                  {outOfStock ? (
                    <Wrapper>
                      {" "}
                      <p className="outOfStock" style={{ margin: 0 }}>
                        *{locale.outOfStock}
                      </p>{" "}
                    </Wrapper>
                  ) : inCart(childProductId, cartProducts) > -1 ? (
                    <CartButtons
                      childProductId={childProductId}
                      editCart={editCartFunc}
                      quantity={
                        cartProducts[inCart(childProductId, cartProducts)]
                          .quantity
                      }
                      product={props.product}
                    />
                  ) : !isVariantsAvailable ? (
                    <div className="addButton">
                      <AddCartButton
                        addToCart={addToCartFunc}
                        childProductId={childProductId}
                        parentProductId={parentProductId}
                        supplier={supplier}
                        product={props.product}
                        isCheck="moreProduct"
                      />
                    </div>
                  ) : (
                    // <ChooseOptions />
                    ""
                  )}
                </div>
              </div>
              {/* </div> */}
            </div>
          </a>
        </CustomLink>
      </div>

      <style jsx>
        {`
          .product-overlay {
            display: none;
          }

          .mobile_notify_me {
            border: 1px solid #fe9424;
            color: #fe9424;
            background: #fff;
            width: 100%;
            margin-top: 5px;
            height: 33px;
            font-size: 14px;
          }

          .precption_mobile {
            color: #2c8f92;
            font-size: 12px;
            padding: 6px;
            background: #d9f6f6;
          }

          .precption {
            color: ${THEME_COLOR};
            font-size: 13px;
            margin: 0;
            text-transform: capitalize;
            background: #98fb98;
            padding: 0 15px;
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
          .itemProductDesc1 {
            width: 69% !important;
            color: black;
            font-size: 16px;
            //font-weight: 600;
            margin: 0px;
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
          .mouDataUnit {
            color: #445f9b;
            margin: 0;
          }
          :global(.itemProductInner.mobile) {
            margin: 5px;
            min-height: 150px;
            border-bottom: 1px solid #888888;
            // box-shadow: 1px 1px 6px 1px #24242414;
          }
        `}
      </style>
    </Wrapper>
  );
};

const mapStateToProps = (state) => {
  return {
    locale: state.locale,
    myCart: state.myCart,
    cartProducts: state.cartProducts,
  };
};

export default connect(mapStateToProps)(MoreProduct);
