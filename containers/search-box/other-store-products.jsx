import React, { Component } from "react";
import _JSXStyle from "styled-jsx/style";
import dynamic from "next/dynamic";
const CartButtons = dynamic(import('../cart/buttons/cart-button'));
const AddCartButton = dynamic(import('../cart/buttons/add-cart'));
import { STAR, RED_COLOR, THEME_COLOR, FONT_FAMILY } from "../../lib/config";
import Router from "next/router";
import { getCookie, setCookie } from "../../lib/session";
import { connect } from "react-redux";
import { inCart } from "../../lib/cart/inCart";
import Wrapper from "../../hoc/wrapper";

class OtherStoreProducts extends Component {
  state = {
    cart: [],
    selectedProduct: {},
    openDialog: false,
    showPlus: false,
  };

  handleItem = (data) => {
    setCookie("storeid", data.storeId);
    let uri = `${data.address}`;
    let url = uri.replace(/[, /]+/g, "-").trim();
    Router.push(
      `/stores/${getCookie("service")}/${getCookie("storeName")}/${url}`
    );
  };

  handleAdd = (event, items) => {
    event.stopPropagation();
    event.preventDefault();
  };

  addToCartFunc = (event, product) => {
    addToCart(event, product);
  };

  render() {
    const { data, cartProducts } = this.props;

    return (
      <>
        <p className="my-2 font-weight-bold">
          Other Supermarkets have this product.
        </p>
        <div className="border mb-4">
          <div className="custom-bg-light p-2">
            <div className="row">
              <div className="col-auto pr-0">
                <img
                  src={
                    data &&
                    data.storeData &&
                    data.storeData.logoImages &&
                    data.storeData.logoImages.logoImageweb
                  }
                  width="60px"
                  height="60px"
                  alt=""
                />
              </div>
              <div className="col">
                <h6 className="subTitle  mb-1">
                  {data && data.storeData && data.storeData.storeName}
                </h6>
                <span className="rareDesc recPriceCust d-block mb-2">
                  {data.storeData.address}
                </span>
                <div className="row mb-2">
                  <div className="col-auto">
                    <div>
                      <span className="">
                        <img className="starImg" src={STAR} alt="" />
                        {data.storeData.avgRating.toFixed(1)}
                      </span>
                    </div>
                  </div>
                  <div className="col-auto px-0">
                    <span>.</span>
                  </div>
                  <div className="col-auto">
                    <span className="font11">
                      {data.storeData.distanceKm} km
                    </span>
                  </div>
                  <div className="col-auto px-0">
                    <span>.</span>
                  </div>
                  <div className="col-auto">
                    <span className="font11">
                      Delivery Time: {data.storeData.averageDeliveryTime}
                    </span>
                  </div>
                  <div className="col">
                    {data && data.storeData && data.storeData.storeTag && (
                      <span
                        className="rareDesc d-block"
                        style={{ color: "red" }}
                      >
                        {data.storeData.storeTag}
                      </span>
                    )}
                  </div>
                </div>
              </div>
              <div className="col-auto">
                <p
                  className="menu font-weight-bold"
                  onClick={() => this.handleItem(data.storeData)}
                >
                  VIEW STORE
                </p>
              </div>
            </div>
          </div>

          {data &&
            data.products &&
            data.products.map((items, index) => {
              return (
                <div key={items.parentProductId} className="p-2">
                  <div className="row">
                    <div className="col-auto">
                      {items.containsMeat ? (
                        <div className="nonVeg"></div>
                      ) : (
                        <div className="vegPure"></div>
                      )}
                    </div>
                    <div className="col pl-0">
                      <h6 className="subTitle mb-1">{items.productName}</h6>
                      <div className="row mx-0">
                        {items.finalPriceList.finalPrice ==
                        items.finalPriceList.basePrice ? (
                          <p className="mb-0 fnt14">
                            {items.currencySymbol +
                              " " +
                              items.finalPriceList.basePrice}
                          </p>
                        ) : (
                          <>
                            <p className="mb-0 fnt14">
                              {items.currencySymbol +
                                " " +
                                items.finalPriceList.basePrice}
                            </p>
                            <del className="mb-0 fnt14 ml-3">
                              {items.currencySymbol +
                                " " +
                                items.finalPriceList.finalPrice}
                            </del>
                          </>
                        )}
                      </div>
                    </div>

                    {/* Without Addons Module */}
                    {data &&
                    data.storeData &&
                    data.storeData.storeTag == "Temporarily Closed" ? (
                      ""
                    ) : (
                      <div
                        className="col-auto"
                        onClick={() => this.handleAdd(event, items)}
                      >
                        {items && items.outOfStock ? (
                          <Wrapper>
                            <p className="outOfStock" style={{ margin: 0 }}>
                              out of stock
                            </p>{" "}
                          </Wrapper>
                        ) : inCart(items.childProductId, cartProducts) > -1 ? (
                          <CartButtons
                            childProductId={items.childProductId}
                            quantity={
                              cartProducts[
                                inCart(items.childProductId, cartProducts)
                              ].quantity
                            }
                            product={items}
                          />
                        ) : !items.variantCount ? (
                          <AddCartButton
                            addToCart={this.addToCartFunc}
                            childProductId={items.childProductId}
                            parentProductId={items.parentProductId}
                            // supplier={supplier}
                            product={items}
                          />
                        ) : (
                          // <ChooseOptions />
                          ""
                        )}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
        </div>

        <style jsx>
          {`
            .custom-bg-light {
              background: #f1f4f9 !important;
            }
            .recPriceCust {
              display: -webkit-box;
              -webkit-line-clamp: 1;
              -webkit-box-orient: vertical;
              overflow: hidden;
            }
            .vegPure {
              border: 1px solid #60b246;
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
            .customiziableSta {
              color: #bcbfd1;
              margin-bottom: 5px;
              font-size: 10px;
              text-align: center;
              letter-spacing: 0.3px;
              cursor: pointer;
            }
            .nonVeg {
              border: 1px solid #b1102f;
              width: 12px;
              height: 12px;
              margin-top: 4px;
              position: relative;
              border-radius: 2px;
            }
            .customiziableSta {
              color: #bcbfd1;
              margin-bottom: 5px;
              font-size: 10px;
              text-align: center;
              letter-spacing: 0.3px;
            }
            .addBtn {
              background-color: #ffff;
              border-radius: 4px !important;
              color: ${THEME_COLOR};
              padding: 4px 0px !important;
              border: 1px solid ${THEME_COLOR} !important;
              font-size: 10px !important;
              //font-weight: 600;
              width: 50px;
              display: flex;
              align-items: center;
              justify-content: space-around;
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
            .rareDesc {
              color: #9faab7;
              font-size: 10px;
            }
            .starImg {
              width: 7px;
              height: 7px;
              vertical-align: middle;
              margin-right: 4px;
              opacity: 0.8;
            }
            .font11 {
              font-size: 11px;
            }
            .subTitle {
              color: #242a4b;
              font-size: 12px;
              text-transform: capitalize;
              //font-weight: 600;
              font-family: ${FONT_FAMILY};
            }
            .menu:hover {
              color: #fccb01;
              cursor: pointer;
              font-size: 12px;
            }
            .outOfStock {
              font-size: 12px;
              text-align: right;
              color: ${RED_COLOR};
            }
          `}
        </style>
      </>
    );
  }
}

const mapStateToProp = (state) => {
  return {
    userProfileData: state.userProfileData,
    myCart: state.myCart,
    cartProducts: state.cartProducts,
  };
};
export default connect(mapStateToProp)(OtherStoreProducts);
