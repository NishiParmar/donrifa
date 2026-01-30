import React, { Component } from "react";
import { checkoutPage_star_rating } from "../../lib/config";
import _JSXStyle from "styled-jsx/style";

class CheckoutCardDetail extends Component {
  state = {
    starArray: [1, 2, 3, 4, 5],
  };

  render() {
    const { starArray } = this.state;
    const { innerItem, innerIndex } = this.props;

    return (
      <>
        <div
          className="individual-product-class pt-2"
          style={innerIndex === 0 ? {} : { marginLeft: "2vw" }}
        >
          <div
            className="d-flex justify-content-between align-items-center"
            style={{ fontSize: "0.7vw" }}
          >
            {innerItem.finalPriceList.discountPercentage === 0 ? (
              <div></div>
            ) : (
              <div className="checkout-discount-class">
                Up to {innerItem.finalPriceList.discountPercentage}% OFF
              </div>
            )}
            <div className="checkout-minus-button mr-2 d-flex justify-content-center align-items-center">
              <div className="minus-line"></div>
            </div>
          </div>
          <div className="checkout-card-image">
            <div className="d-flex justify-content-center">
              <img
                src={innerItem.images[0].small}
                style={{ width: "4vw" }}
                alt=""
              />
            </div>
          </div>
          <div style={{ padding: "0vw 0.6vw" }}>
            <div className="checkout-manufacturar">
              {innerItem.manufactureName || "default"}
            </div>
            <div className="checkout-product-name">{innerItem.productName}</div>
            <div
              className="checkout-manufacturar d-flex justify-content-center align-items-center"
              id="requirement"
              style={{ marginTop: "0.3vw" }}
            >
              Rx Required
            </div>
            <div className="d-flex" style={{ marginTop: "0.3vw" }}>
              {starArray.map((itemInner, index) => (
                <img
                  src={checkoutPage_star_rating}
                  style={{ width: "0.7vw", display: "block" }}
                  alt=""
                />
              ))}
            </div>
            <div className="checkout-manufacturar line-through">
              {innerItem.finalPriceList.basePrice}
            </div>
            <div
              className="checkout-product-name"
              style={{ marginBottom: "0.3vw" }}
            >
              {innerItem.currencySymbol}
              {innerItem.finalPriceList.finalPrice}
            </div>
          </div>
        </div>
        <style jsx>
          {`
            .line-through {
              text-decoration: line-through;
              margin-top: 0.3vw;
            }
            #requirement {
              background-color: green;
              color: #2c8f92;
              width: 4.5vw;
              height: 1.2vw;
            }
            .checkout-product-name {
              font-size: 0.8vw;
              // font-weight: 500;
            }
            .checkout-manufacturar {
              font-size: 0.7vw;
              color: #818181;
            }
            .individual-product-class {
              width: 13vw;
              height: 17.5vw;
              background-color: white;
              box-shadow: 0px 0px 2px 1px #00000026;
              margin-top: 1vw;
            }
            .checkout-discount-class {
              color: white;
              background-color: #3a6d3a;
              padding: 0.1vw 0.3vw;
              position: relative;
              left: -0.4vw;
            }
            .checkout-minus-button {
              border: 1px solid black;
              width: 1vw;
              height: 1vw;
              border-radius: 50%;
            }
            .minus-line {
              width: 0.6vw;
              height: 0.1vw;
              background-color: red;
            }
            .checkout-card-image {
              height: 7vw;
              display: flex;
              align-items: center;
              justify-content: center;
            }
          `}
        </style>
      </>
    );
  }
}

export default CheckoutCardDetail;
