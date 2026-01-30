import React from "react";
import _JSXStyle from "styled-jsx/style";

import {
  DARK_GREY,
  GREEN_COLOR,
  DISTRIBUTOR_TYPE,
  RETAILER_TYPE,
  meat_truck,
  BLACK_COLOR,
  THEME_COLOR,
} from "../../lib/config";

import { convertToFloat } from "../../lib/math/convertToFloat";
import { isDiscountedProduct } from "../../lib/product/product";
import { getUserType } from "../../lib/user-actions/getUserType";
import { isUserLoggedIn } from "../../lib/user-actions/isUserLoggedIn";
import Wrapper from "../../hoc/wrapper";

// Redux Compoents
import { connect } from "react-redux";

class PriceData extends React.Component {
  handleClick = (id) => {
    this.setState({ activeLink: id });
  };

  render() {
    const { ProductData, currencySymbol, userProfileData, locale } = this.props;
    return (
      <Wrapper>
        {/* Product Price Module - Switch UI based on the user type -> retailer or distributor */}
        <div className="ProductPrice">
          <p className="subField">
            <span className="mainPrice">
              {currencySymbol}{" "}
              {convertToFloat(
                ProductData && ProductData.finalPriceList
                  ? ProductData.finalPriceList.finalPrice
                  : 0.0,
                2
              )}{" "}
            </span>
          </p>
          {true ||
            getUserType(userProfileData) == RETAILER_TYPE ||
            !isUserLoggedIn() ? (
            <div className="py-2 row pl-3">
              <div className="col d-flex ">
                {isDiscountedProduct(ProductData, "PDP") ? (
                  <p>
                    <span className="mrpPrice">
                      {currencySymbol}{" "}
                      {convertToFloat(
                        ProductData && ProductData.finalPriceList
                          ? ProductData.finalPriceList.basePrice
                          : 0.0,
                        2
                      )}{" "}
                    </span>
                  </p>
                ) : (
                  ""
                )}
                {ProductData && ProductData.finalPriceList && ProductData.finalPriceList.discountPercentage > 0 && isDiscountedProduct(ProductData, "PDP") ? (
                  <p className="d-flex align-items-center">
                    <span className="discountPrice pl-3">
                      {/* {currencySymbol}{" "}
                      {convertToFloat(
                        ProductData && ProductData.finalPriceList
                          ? ProductData.finalPriceList.discountPrice
                          : 0.0,
                        2
                      )} */}
                      ({ProductData && ProductData.finalPriceList && ProductData.finalPriceList.discountPercentage} % OFF)
                    </span>
                  </p>
                ) : (
                  ProductData && ProductData.finalPriceList && ProductData.finalPriceList.discountPrice > 0 ?
                    <p className="d-flex align-items-center">
                      <span className="discountPrice pl-3">
                      (FLAT {currencySymbol}{" "}
                        {ProductData && ProductData.finalPriceList && ProductData.finalPriceList.discountPrice} OFF)
                      </span>
                    </p>
                    : ""
                )}
              </div>

              {ProductData && !ProductData.outOfStock && (
                <div className="col-auto">
                  <div className="row mx-0 align-items-center">
                    <div className="col-auto">
                      {ProductData && ProductData.nextSlotTime ? (
                        <img src={meat_truck} alt=""/>
                      ) : (
                        ""
                      )}
                    </div>
                    <div className="col pl-0">
                      <p className="m-0 priceField">
                        {ProductData && ProductData.nextSlotTime}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="py-2 d-inline-flex ProductPrice">
              {wholePriceList && wholePriceList.length > 0
                ? wholePriceList.map((priceData, priceIndex) => (
                  <div className="py-2 row">
                    <div className="col-12">
                      {convertToFloat(priceData.discountPrice, 2) > 0.0 ? (
                        <p>
                          {locale.Mrp} :
                          <span className="mrpPrice">
                            {" "}
                            {currencySymbol}{" "}
                            {convertToFloat(priceData.basePrice, 2)}{" "}
                          </span>
                        </p>
                      ) : (
                        ""
                      )}

                      <p>
                        {locale.price} :
                        <span className="mainPrice">
                          {" "}
                          {currencySymbol}{" "}
                          {convertToFloat(priceData.finalPrice, 2)}{" "}
                        </span>
                      </p>

                      {convertToFloat(priceData.discountPrice, 2) > 0.0 ? (
                        <p>
                          {locale.uSave} :
                          <span className="discountPrice">
                            {" "}
                            {currencySymbol}{" "}
                            {convertToFloat(priceData.discountPrice, 2)}
                          </span>
                        </p>
                      ) : (
                        ""
                      )}

                      {getUserType(userProfileData) == DISTRIBUTOR_TYPE ? (
                        <p
                          style={{
                            fontSize: "13px",
                            color: "#707070",
                            margin: "2px 0",
                          }}
                        >
                          {locale.minimumOrder}:{" "}
                          <span
                            style={{
                              color: "#ba3f20",
                              fontSize: "14px",
                              fontWeight: 300,
                            }}
                          >
                            {ProductData && ProductData.mouData.mou}
                          </span>
                        </p>
                      ) : (
                        ""
                      )}
                    </div>
                  </div>
                ))
                : ""}
            </div>
          )}

          {/* Price Selectable Module */}
          {/* <div className="d-inline-flex">
            {
              links.map(link => (
              <div key={link.id}>
                <ul className="Prouct_Prices">
                  <li
                    onClick={() => this.handleClick(link.id)}
                    className={
                      link.className +
                      (link.id === activeLink ? " active_price" : "")
                    }
                  >
                    <p className="m-0 Product_pieces">{link.Pieces}</p>
                    <p className="m-0 Product_MainPrice">{link.Price}</p>
                    <p className="m-0 Product_OldPrice">{link.OldPrice}</p>
                  </li>
                </ul>
              </div>
            ))}
          </div> */}
        </div>

        <style jsx>
          {`
            .mainPrice {
              color: ${BLACK_COLOR} !important;
              font-size: 1.448vw !important;
              //font-weight: 700 !important;
              text-decoration: none !important;
            }

            .mouSection {
              color: rgb(186, 63, 32);
              font-size: 14px;
              font-weight: 300;
            }

            .ProductPrice > div > div > p:nth-child(1) {
              font-size: 1.448vw;
              margin: 0;
              color: ${DARK_GREY};
            }

            .ProductPrice > div > div > p:nth-child(1) span {
              font-size: 1.148vw;
              margin: 0;
              text-decoration: line-through;
              color: ${DARK_GREY};
            }

            :global(.priceField) {
              font-size: 1.448vw !important;
              text-decoration: none !important;
              font-weight: 400;
            }
            .ProductPrice{
              display: flex;
              align-items: baseline;
              margin-top: 12px;
            }
            .ProductPrice > div > div > p:nth-child(2) {
              color: ${THEME_COLOR};
              font-size: 14px;
              margin: 0;
              font-weight:600;
            }

            .ProductPrice > div > div > p:nth-child(3) {
              color: ${DARK_GREY};
              font-size: 12px;
              margin: 0;
            }

            .ProductPrice > div > div > p:nth-child(3) span {
              font-size: 12px;
              color: ${GREEN_COLOR};
              font-weight: 400;
            }

            .subField {
              display: flex;
              align-items: center;
              margin:0;
            }

            .Prouct_Prices {
              padding-left: 0px;
              margin-right: 1rem;
              cursor: pointer;
            }
            .mrpPrice{

            }
            .Prouct_Prices > li {
              list-style: none;
              display: inline-block;
              padding: 10px;
              cursor: pointer;
            }

            .Product_pieces {
              font-size: 12px;
              color: #a6a3a9;
              // font-weight: 500;
            }

            .Product_MainPrice {
              font-size: 18px;
              // font-weight: 500;
              text-decoration: none;
            }

            .perPriceUnit {
              text-decoration: none !important;
              margin-left: 3px !important;
              color: rgb(186, 63, 32) !important;
              text-transform: capitalize;
            }

            .Product_OldPrice {
              font-size: 12px;
              color: #a6a3a9;
              text-decoration: line-through;
              // font-weight: 500;
            }

            .active_price {
              background: #f4f0ff;
              padding: 10px;
            }

            .active_price > .Product_MainPrice {
              color: rgb(186, 63, 32);
            }
          `}
        </style>
      </Wrapper>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    locale: state.locale,
    userProfileData: state.userProfileData,
  };
};

export default connect(mapStateToProps, null)(PriceData);
