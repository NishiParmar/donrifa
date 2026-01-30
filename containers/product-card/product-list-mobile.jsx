import React from "react";
import _JSXStyle from "styled-jsx/style";
import { connect } from "react-redux";

import CustomLink from "../../components/link/link";
// import "../../public/scss/product-list.scss";
import SimpleTooltips from "../../components/tooltip/tooltip";
import AddCartButtonMobile from "../cart/buttons/add-cart-mobile";
import CartButtonsMobile from "../cart/buttons/cart-button-mobile";

import { convertToFloat } from "../../lib/math/convertToFloat";
import { inCart } from "../../lib/cart/inCart";
import Wrapper from "../../hoc/wrapper";

const ProductListMobile = (props) => {
  const { catName, addToCart, cartProducts } = props;

  const {
    productName,
    childProductId,
    parentProductId,
    images,
    brandName,
    supplier,
    finalPriceList,
    currencySymbol,
    outOfStock,
  } = props.product;

  return (
    <Wrapper>
      <div className="col-lg-12 col-md-12 itemProduct">
        <div className="itemProductInnerMobile">
          <div className="itemofferTagSec">
            {/* <p className="itemofferTag">upto 20% OFF</p> */}
          </div>
          <figure className="text-center pb-2">
            <img
              src={
                images ? images[0].image : "/images/featured/bowl.png"
              }
              className="itemProductInnerImg"
              alt={productName}
              width={140}
              height={140}
            />
          </figure>
          <p className="itemProductCategoryMobile">{brandName}</p>
          <p className="itemProductDescMobile">
            <SimpleTooltips>
              <span data-tip={productName}>{productName}</span>
            </SimpleTooltips>
          </p>
          <div className="ratingSec">
            <i className="fa fa-star" />
            <i className="fa fa-star" />
            <i className="fa fa-star" />
            <i className="fa fa-star" />
            <i className="fa fa-star" />
          </div>
          <div className="PriceMobile">
            {convertToFloat(finalPriceList.discountPrice, 2) > 0}
            <span className="mr-2">
              {currencySymbol} {convertToFloat(finalPriceList.finalPrice, 2)}
            </span>
            <br />
            <span className="basePriceMobile">
              {currencySymbol} {convertToFloat(finalPriceList.basePrice, 2)}
            </span>
          </div>
          <div className="text-center my-2 AddCardbtn">
            {inCart(childProductId, cartProducts) > -1 ? (
              <CartButtonsMobile
                childProductId={childProductId}
                // editCart={editCartFunc}
                quantity={
                  cartProducts[inCart(childProductId, cartProducts)].quantity
                    .value
                }
                product={props.product}
              />
            ) : (
              <AddCartButtonMobile
                // addToCart={addToCartFunc}
                childProductId={childProductId}
                parentProductId={parentProductId}
                supplier={supplier}
                product={props.product}
              />
            )}
          </div>
        </div>
      </div>

      <style jsx>
        {`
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

export default connect(mapStateToProps)(ProductListMobile);
