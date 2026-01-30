import React from "react";
import _JSXStyle from "styled-jsx/style";
import Wrapper from "../../hoc/wrapper";
import Router from "next/router";
import { No_Active_Cart, TRAY, PLACE_HOLDER2, FLOW_TYPE } from "../../lib/config";
class CartProducts extends React.Component {
  handleCart = () => {
    Router.push(`/cart`);
  };

  handleCheckout = () => {
    Router.push(`/checkout`);
  };

  render() {
    const { cartProducts } = this.props;

    return (
      <Wrapper>
        <div className="cartItems">
          {cartProducts && cartProducts.length > 0 ? (
            <Wrapper>
              <p className="mb-2" style={{ color: "gray" }}>
                Total : {cartProducts && cartProducts.length} items
              </p>

              <div className="row">
                {cartProducts &&
                  cartProducts.map((product, index) => (
                    <Wrapper>
                      <div className="col-3 pr-0 mb-3" key={"cart" + index}>
                        <img
                          src={
                            product.images && product.images.large
                              ? product.images.large
                              : TRAY
                          }
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = PLACE_HOLDER2;
                          }}
                          width="50px"
                          height="50px"
                          className="product_img"
                          alt={product.altText}
                        />
                      </div>
                      <div className="col-9 mb-3">
                        <p className="mb-0 font-weight-bold">{product.name}</p>
                        {product &&
                        product.accounting &&
                        product.accounting.finalUnitPrice ==
                          product.accounting.unitPrice ? (
                          <span className="mr-2 price">
                            {product.currencySymbol}{" "}
                            {(
                              product &&
                              product.accounting &&
                              product.accounting.finalUnitPrice
                            ).toFixed(1)}
                          </span>
                        ) : (
                          <Wrapper>
                            <span className="mr-2 price">
                              {product.currencySymbol}{" "}
                              {(
                                product &&
                                product.accounting &&
                                product.accounting.finalUnitPrice
                              ).toFixed(1)}
                            </span>
                            <del>
                              {product.currencySymbol}{" "}
                              {(
                                product &&
                                product.accounting &&
                                product.accounting.unitPrice
                              ).toFixed(1)}
                            </del>
                          </Wrapper>
                        )}

                        <p className="mb-0">
                          Qty :{" "}
                          <span style={{ color: THEME_COLOR }}>
                            {product.quantity && product.quantity.value}{" "}
                            {product.quantity && product.quantity.unit}
                          </span>
                        </p>
                      </div>
                    </Wrapper>
                  ))}
              </div>
              <div className="pb-2" style={{ position: "sticky", bottom: "0" }}>
                <div className="col checkout" onClick={this.handleCart}>
                  Go to Cart
                </div>
              </div>
            </Wrapper>
          ) : (
            <div className="no_notification">
              <img src={No_Active_Cart} className="mb-2" alt=""/>
              <p>Oops! Cart is empty</p>
            </div>
          )}
        </div>

        <style jsx>{`
          .price {
            color: #1b1a1a;
            // font-weight: 500;
          }
          .cartItems {
            width: 305px;
            min-height: auto;
            padding: 0 15px;
            margin-top: 10px;
            max-height: 400px;
          }
          .product_img {
            object-fit: contain;
          }
          .checkout {
            border: 1px solid ${THEME_COLOR};
            border-radius: 3px;
            color: #fff;
            text-align: center;
            padding: 10px 0;
            padding-bottom: 15px;
            background: ${THEME_COLOR};
          }
          .no_notification {
            display: flex;
            align-items: center;
            justify-content: center;
            height: 230px;
            flex-direction: column;
          }
          .no_notification img {
            width: 6vw;
            margin-right: 25px;
          }
          // .checkout:hover {
          //   background: ${THEME_COLOR};
          //   color: white;
          // }
          .nonVeg {
            border: 1px solid #b1102f;
            width: 12px;
            height: 12px;
            margin-top: 4px;
            position: relative;
            border-radius: 2px;
          }
          .nonVeg::before {
            content: "";
            position: absolute;
            width: 5px;
            height: 5px;
            background: #b1102f;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            z-index: 1;
          }
          .vegPure {
            border: 1px solid #60b246;
            width: 12px;
            height: 12px;
            margin-top: 4px;
            position: relative;
            border-radius: 2px;
          }
          .vegPure::before {
            content: "";
            position: absolute;
            width: 5px;
            height: 5px;
            background: #60b246;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            z-index: 1;
          }
        `}</style>
      </Wrapper>
    );
  }
}

export default CartProducts;
