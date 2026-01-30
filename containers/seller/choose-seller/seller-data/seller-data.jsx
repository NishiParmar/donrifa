import React, { Component } from "react";
import _JSXStyle from "styled-jsx/style";

import Wrapper from "../../../../hoc/wrapper";
// star-rating component
// import StarRating from "../../components/Rating/StarRating";

import ButtonComp from "../../../../components/button/button";
import {
  GREY_VARIANT_5,
  THEME_COLOR,
  WHITE_COLOR
} from "../../../../lib/config";

class SellerInfo extends Component {
  render() {
    return (
      <Wrapper>
        <div>
          <table className="SellerInfoTable">
            <thead>
              <tr className="align-items-center">
                <th id="priceCol">Price + Delivery</th>
                <th id="sellerInfoCol">Seller Information</th>
                <th id="shippingCol">Shipping Details</th>
                <th id="buyingCol">Buying Options</th>
              </tr>
            </thead>
            <tbody>
              <tr className="tableRow align-items-center">
                <td>
                  <div className="text-left">
                    <h6 id="P_Price">$824.00</h6>
                    <ul className="deliveryInfo">
                      <li>30 days Return Policy</li>
                      <li>Cash On Delivery Avaiable</li>
                    </ul>
                  </div>
                </td>
                <td>
                  <div className="text-left">
                    <h6 id="sellerName">Rhoncus</h6>
                    <p className="m-0 rating d-flex align-items-center">
                      {/* Rating Module */}
                      {/* <StarRating /> */}
                      <span>294 total ratings</span>
                    </p>
                    <p className="ratingDesc">
                      99% positive over past 12 months
                    </p>
                  </div>
                </td>
                <td className="align-baseline">
                  <ul className="shippingDetails text-left">
                    <li>Arrives between October 23-25</li>
                    <li>
                      Want guaranteed delivery by Friday 25 October? Choose
                      Standard Delivery at checkout.
                    </li>
                    <li>Shipping rates and return policy</li>
                  </ul>
                </td>
                <td>
                  <div className="AddCartBtn">
                    <ButtonComp>ADD TO CART</ButtonComp>
                  </div>
                </td>
              </tr>
              <tr className="tableRow align-items-center">
                <td>
                  <div className="text-left">
                    <h6 id="P_Price">$824.00</h6>
                    <ul className="deliveryInfo">
                      <li>30 days Return Policy</li>
                      <li>Cash On Delivery Avaiable</li>
                    </ul>
                  </div>
                </td>
                <td>
                  <div className="text-left">
                    <h6 id="sellerName">Rhoncus</h6>
                    <p className="m-0 rating d-flex align-items-center">
                      {/* Rating Module */}
                      {/* <StarRating /> */}
                      <span>294 total ratings</span>
                    </p>
                    <p className="ratingDesc">
                      99% positive over past 12 months
                    </p>
                  </div>
                </td>
                <td className="align-baseline">
                  <ul className="shippingDetails text-left">
                    <li>Arrives between October 23-25</li>
                  </ul>
                </td>
                <td>
                  <div className="AddCartBtn">
                    <ButtonComp>ADD TO CART</ButtonComp>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <style jsx>
          {`
            .SellerInfoTable {
              border-left: 1px solid ${GREY_VARIANT_5};
            }
            #priceCol {
              width: 280px;
            }
            #sellerInfoCol {
              width: 300px;
            }
            #shippingCol {
              width: 400px;
            }
            #buyingCol {
              width: 250px;
            }
            .SellerInfoTable tr th {
              padding: 8px 30px;
              text-align: left;
              // font-weight: 500;
              font-size: 15px;
            }
            .SellerInfoTable tr td {
              padding: 10px 30px;
              justify-content: center;
            }
            #P_Price {
              font-size: 19px;
              //font-weight: 600;
            }
            .deliveryInfo {
              padding: 0 0 0 20px;
            }
            .deliveryInfo li {
              font-size: 12px;
            }
            #sellerName {
              font-size: 18px;
              color: ${THEME_COLOR};
              margin: 0 0 5px 0;
              //font-weight: 600;
            }
            .rating span {
              font-size: 12px;
            }
            .ratingDesc {
              font-size: 12px;
            }
            .shippingDetails {
              padding: 0 0 0 20px;
            }
            .shippingDetails li {
              font-size: 12px;
            }
            .tableRow {
              border-top: 1px solid ${GREY_VARIANT_5};
            }
            :global(.AddCartBtn button) {
              text-transform: capitalize;
              background: ${THEME_COLOR};
              color: ${WHITE_COLOR};
              width: 140px;
              font-size: 12px;
            }
            :global(.AddCartBtn button:hover) {
              background: ${THEME_COLOR};
            }
            :global(.AddCartBtn button:focus, .AddCartBtn button:active) {
              outline: none;
              box-shadow: none;
            }
          `}
        </style>
      </Wrapper>
    );
  }
}

export default SellerInfo;
