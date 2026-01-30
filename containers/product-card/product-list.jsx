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
  OFFER_BANNER_COLOR,
  PLACE_HOLDER,
  PLACE_HOLDER2,
  FLOW_TYPE,
  FONT_FAMILY,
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
import StarRatings from "react-star-ratings";
import MainDrawer from "../../components/Drawer/Drawer";

// Flow Checking Components
import Authmodals from "../authmodals";
import { getCookie } from "../../lib/session";
import NotifyModel from "../pdp-sections/mobile/notify-model";
import Model from "../../components/model/model";

const addToCartFunc = (event, product) => {
  addToCart(event, product);
};

const editCartFunc = (event, product) => {
  // editCart(event, product);
};

const preventBubbleEvent = (event) => {
};

const ProductList = (props) => {
  const {
    catName,
    addToCart,
    myCart,
    cartProducts,
    locale,
    isMobile,
    isRetailMall,
    isPharmacy,
    isCannbisFlow,
    storeData,
  } = props;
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
    variantCount,
  } = props.product;

  let { mou, mouUnit, minimumPurchaseUnit } = mouData || {};
  let showPrice = true || isUserLoggedIn();
  let isVariantsAvailable = sizes && sizes.length > 0;

  const [info, handleInfo] = useState(0);
  const [auth, authLogin] = useState(false);
  const [notifyModel, setModel] = useState(false);
  const handleModel = () => {
    setModel(!notifyModel);
  };
  const drawerHandler = () => {
    authLogin(!auth);
  };

  useEffect(() => handleInfo(1));

  return (
    <Wrapper>
      <div
        className={`col-lg-12 col-md-12 itemProduct  ${
          props.isMobile ? "pl-0 pr-0" : "p-0"
        }`}
      >
        <div
          className={`itemProductInner ${isMobile ? "product_box mobile" : ""}`}
        >
          <div className="itemofferTagSec">
            {getDiscount(finalPriceList, currencySymbol, discountType) ? (
              <p className="itemofferTag">
                {getDiscount(finalPriceList, currencySymbol, discountType)}{" "}
              </p>
            ) : (
              ""
            )}
          </div>

          <figure
            className={`text-center position-relative ${
              props.isMobile ? "main_img mb-1" : ""
            } `}
          >
            <CustomLink
              href={`/product/${
                productName && productName.replace(/\//g, "-")
              }?pid=${childProductId}&cpid=${parentProductId}`}
              as={
                `/product/${
                  productName && productName.replace(/\//g, "-")
                }?pid=${childProductId}`
                  .replace(/%20/g, "")
                  .replace(/,/g, "")
                  .replace(/ /g, "-") + `&cpid=${parentProductId}`
              }
            >
              <a
                target={isMobile ? "_self" : "_self"}
                onClick={() => preventBubbleEvent()}
                className="linkAnchor"
              >
                <img
                  src={
                    images && images.length > 0
                      ? (images && images[0] && images[0].small) ||
                        (images && images[0] && images[0].image)
                      : PLACE_HOLDER
                  }
                  className="product_image"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = PLACE_HOLDER2;
                  }}
                  alt={productName}
                  width={props.isMobile ? "100%" : "140"}
                  height={
                    props.isMobile ? "100%" : isRetailMall ? "195" : "140"
                  }
                  style={{ maxHeight: "100%" }}
                />
                {outOfStock && (
                  <p className="text-center stockCheck">Out of Stock</p>
                )}
              </a>
            </CustomLink>
            {/* star module */}

            {getCookie(FLOW_TYPE) == 3 ? (
              ""
            ) : (
              <div className="d-flex align-items-center style_rating justify-content-center mt-2">
                <p className="rating_module">
                  {" "}
                  {convertToFloat(TotalStarRating, 1)}
                </p>
                <i
                  className="fa fa-star pl-1"
                  aria-hidden="true"
                  style={{ color: "rgb(255, 205, 47)" }}
                ></i>
              </div>
            )}
          </figure>

          {/* Price Module */}
          {showPrice ? (
            <p className="product-price pt-2">
              <span className="product-price">
                {currencySymbol}{" "}
                {convertToFloat(finalPriceList && finalPriceList.finalPrice, 2)}
              </span>

              {convertToFloat(
                finalPriceList && finalPriceList.discountPrice,
                2
              ) > 0 ? (
                <span className="product-price-before">
                  {currencySymbol}{" "}
                  {convertToFloat(
                    finalPriceList && finalPriceList.basePrice,
                    2
                  )}
                </span>
              ) : (
                ""
              )}

              {mou && minimumPurchaseUnit && minimumPurchaseUnit.length > 0 ? (
                <span className="pricePerUnit">/{minimumPurchaseUnit}</span>
              ) : (
                ""
              )}
            </p>
          ) : (
            ""
          )}

          <p className="itemProductDesc" title={productName}>
            <span className="productTitle">{productName}</span>
          </p>

          {brandName && (
            <div className="brandName pt-1">
              <p
                className={`itemProductCategory brandStyle ${
                  props.isMobile ? "text-truncate" : ""
                }`}
              >
                {brandName}
              </p>
            </div>
          )}

          {isPharmacy ? (
            prescriptionRequired ? (
              <span className="precption">
                {prescriptionRequired ? "Rx Required" : ""}
              </span>
            ) : (
              ""
            )
          ) : (
            ""
          )}

          {mou ? (
            <p className="mouSection" style={{ position: "relative" }}>
              <span className="mouData">{mou}</span>{" "}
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

          {getCookie(FLOW_TYPE) == 1 &&
          isCannbisFlow() &&
          props.product &&
          props.product.extraAttributeDetails &&
          props.product.extraAttributeDetails.length > 0 ? (
            <div className="thc_module">
              {props.product && props.product.extraAttributeDetails
                ? props.product.extraAttributeDetails.map(
                    (varient, varientIndex) => (
                      <div className="type_module" key={varientIndex}>
                        <b>
                          {varient.attrname} : {varient.value}{" "}
                        </b>
                      </div>
                    )
                  )
                : ""}
            </div>
          ) : (
            ""
          )}
        </div>
      </div>

      {/* Login User Model */}
      <MainDrawer open={auth} onClose={drawerHandler}>
        <Authmodals
          IsMobile={isMobile}
          MobileView={isMobile}
          MobileClose={drawerHandler}
        />
      </MainDrawer>

      {/* Notify Model */}
      <Model open={notifyModel} onClose={handleModel}>
        <NotifyModel
          userProfileData={props.userProfileData}
          closeModel={handleModel}
          ProductData={props.product}
        />
      </Model>

      <style jsx>
        {`
          .itemProductInnerMarket {
            // border: 1px solid #bfbcbc1a;
            background: $white;
            padding: 6px 14px;
            margin: 15px 5px;
            margin-bottom: 15px;
            border-radius: 5px;
            transition: 0.2s;
            transform: scale(1);
            min-height: 300px;
            cursor: pointer;
            border-radius: 13px;
          }

          .itemProductInnerMarket:hover {
            box-shadow: rgba(0, 0, 0, 0.25) 0px 5px 14px;
            border-radius: 13px;
          }

          .itemProductInnerMarket > figure > a img {
            object-fit: contain;
            transition: 0.2s;
            border-radius: 4px;
            margin: auto;
          }

          .main_img {
            height: 140px;
          }
          .thc_module {
            color: rgb(150, 158, 165);
          }
          .type_module {
            color: rgb(150, 158, 165);
            text-transform: uppercase;
            font-size: 11px;
            font-family: ${FONT_FAMILY};
            line-height: 150%;
          }
          .rating_module {
            font-size: 12px;
            // font-weight: 500;
            margin: 0px;
          }
          .style_rating {
            position: absolute;
            left: -5px;
            bottom: 0px;
            z-index: 9;
            color: rgb(0, 0, 0);
            // font-weight: 500;
            border: 1px solid rgb(255, 205, 0);
            width: 36px;
            background: rgba(255, 205, 0, 0.3);
            border-radius: 3px;
            font-size: 10px;
          }

          .addBtn {
            background-color: #ffff;
            border-radius: 4px !important;
            color: ${THEME_COLOR};
            padding: 4px 0px !important;
            border: 1px solid ${THEME_COLOR} !important;
            font-size: 12px !important;
            //font-weight: 600;
            display: flex;
            align-items: center;
            justify-content: space-around;
          }

          .brandName {
            min-height: 18px;
          }

          .product-overlay {
            display: none;
          }

          .productTitle {
            font-size: 13px;
            text-transform: capitalize;
            margin-bottom: 0px;
            // font-weight: 500;
            width: 100%;
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            overflow: hidden;
            text-overflow: ellipsis;
            color: rgb(0, 0, 0) !important;
          }

          .product_image {
            display: initial;
            object-fit: contain;
            ${isMobile && outOfStock ? "opacity: 0.2" : ""}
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

          .brandStyle {
            color: rgb(36, 37, 38);
            font-size: 12px;
            line-height: 14px;
            padding-bottom: 5px;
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

          :global(.ratingSec > div > div) {
            padding: 0 !important;
          }

          :global(.ratingSec > div > div > svg) {
            width: 16px !important;
            height: 16px !important;
            margin-right: 2px;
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
            height: 30px;
            margin-bottom: 0;
          }

          .itemofferTag {
            margin-left: -0;
            font-size: 10px;
            // font-weight: 500;
            display: inline-block;
            text-transform: uppercase;
            color: ${WHITE_COLOR};
            padding: 3px 10px;
            background: ${OFFER_BANNER_COLOR};
            margin-bottom: 0px;
            opacity: 0.7;
            position: absolute;
            left: 0;
          }

          .product_offer_tag {
            background-color: rgb(243, 88, 58);
            color: rgb(255, 255, 255);
            font-size: 11px;
            line-height: 13px;
            // font-weight: 500;
            padding: 5px 10px;
            border-radius: 15px;
            width: fit-content;
            margin-bottom: 10px;
          }

          .cartRowSection {
            height: 25px;
          }
          @media only screen and (max-width: 600px) {
            .stockCheck {
              position: absolute;
              top: 14vh;
              background: #fff;
              color: red;
              padding: 2px;
              width: 91%;
            }
          }

          @media only screen and (min-width: 600px) and (max-width: 1200px) {
            .stockCheck {
              position: absolute;
              top: 24vh;
              background: #fff;
              color: red;
              padding: 2px;
              width: 91%;
            }
          }

          @media only screen and (min-width: 600px) and (orientation: landscape) {
            .stockCheck {
              position: absolute;
              top: 31vh;
              background: #fff;
              color: red;
              padding: 2px;
              width: 91%;
            }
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
          .outofStock {
            background-color: rgba(0, 0, 0, 0.1);
          }

          .product-price {
            margin-bottom: 10px;            
            // font-weight: 500;
            font-size: 14px;
            color: ${THEME_COLOR};
          }

          .product-price-before {
            font-size: 12px;
            font-weight: 100;
            text-decoration: line-through;
            color: ${GREY_VARIANT_1};
            padding-left: 10px;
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
            min-height: auto !important;
            padding-bottom: 10px !important;
          }

          :global(.product_box) {
            box-shadow: rgb(0 0 0 / 6%) 1px 3px 6px 1px;
            padding: 0 10px;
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
    userProfileData: state.userProfileData,
  };
};

export default connect(mapStateToProps)(ProductList);
