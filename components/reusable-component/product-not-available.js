import React from "react";
import Wrapper from "../../hoc/wrapper";
import _JSXStyle from "styled-jsx/style";
import { OUT_OF_STOCK, RIGHTARROW, THEME_COLOR } from "../../lib/config";
import { convertToFloat } from "../../lib/math/convertToFloat";
import StaticMobileHeader from "../../containers/header/static-mobile-header";

const ProductNotAvailable = (props) => {
  const { toggleDrawer, slotDelivery } = props;
  return (
    <Wrapper>
      <div className="product_check">
        {props.isMobile ? (
          <div style={{ height: "54px" }}>
            <StaticMobileHeader
              HeaderName={"Availability Check"}
              onClose={toggleDrawer}
              img={RIGHTARROW}
            />
          </div>
        ) : (
          <div className="row d-flex mx-3 m-0 mt-4 align-items-center">
            <i
              className="fas fa-times close_iconproduct"
              onClick={toggleDrawer}
            />{" "}
            <h5 className="m-0 ml-3">Availability Check</h5>
          </div>
        )}

        <div className="row m-0 mx-3">
          {slotDelivery && slotDelivery.length > 0
            ? slotDelivery.map((data, index) =>
                data.available == false ? (
                  <div className="col-12 p-0 mt-4">
                    <p className="not_foundproduct">
                      {data.SelectedProduct.available == false
                        ? data.SelectedProduct.message
                        : data.SelectedProduct.qTymessage}
                    </p>

                    <div className="row">
                      <div className="col-3 pr-0">
                        <img
                          className="product_img"
                          src={OUT_OF_STOCK}
                          style={{
                            backgroundImage: `url(${
                              data &&
                              data.SelectedProduct &&
                              data.SelectedProduct.images
                                ? data.SelectedProduct.images.extraLarge ||
                                  data.SelectedProduct.images.large ||
                                  data.SelectedProduct.images.medium ||
                                  data.SelectedProduct.images.small
                                : ""
                            })`,
                          }}
                          alt=""
                        />
                      </div>
                      <div className="col-9">
                        <p className="product_name">
                          {data &&
                            data.SelectedProduct &&
                            data.SelectedProduct.name}
                        </p>

                        <p className="my-1">
                          {data &&
                            data.SelectedProduct &&
                            data.SelectedProduct.attributes &&
                            data.SelectedProduct.attributes.map(
                              (attrData, attrIndex) =>
                                (attrData &&
                                  attrData.value &&
                                  attrData.value.length > 0) ||
                                attrData.value > 0 ? (
                                  <p
                                    className="cartProductAttrs"
                                    key={attrIndex}
                                  >
                                    <span>{attrData.attrname}</span> :{" "}
                                    <span>
                                      {attrData.value}{" "}
                                      {attrData.measurementUnit}
                                    </span>
                                  </p>
                                ) : (
                                  ""
                                )
                            )}
                        </p>

                        <div className="row">
                          <div className="col-auto pr-0">
                            <p className="main_price">
                              ₹{" "}
                              {convertToFloat(
                                data &&
                                  data.SelectedProduct &&
                                  data.SelectedProduct.accounting
                                  ? data.SelectedProduct.accounting.finalTotal
                                  : "0.00",
                                2
                              )}
                            </p>
                          </div>
                          <div className="col-auto pl-0">
                            <p className="scarch_price">
                              {parseFloat(
                                data &&
                                  data.SelectedProduct &&
                                  data.SelectedProduct.accounting &&
                                  data.SelectedProduct.accounting.unitPrice
                              ) >
                              parseFloat(
                                data &&
                                  data.SelectedProduct &&
                                  data.SelectedProduct.accounting &&
                                  data.SelectedProduct.accounting.finalTotal
                              ) ? (
                                <span className="discountedPrice mx-2">
                                  ₹{" "}
                                  {parseFloat(
                                    data &&
                                      data.SelectedProduct &&
                                      data.SelectedProduct.accounting &&
                                      data.SelectedProduct.accounting.unitPrice
                                  )}
                                </span>
                              ) : (
                                ""
                              )}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* btn Module */}
                    <div className="row mt-2">
                      <div className="col-3 pr-0" />
                      <div className="col-9">
                        <div className="row m-0 d-flex align-items-center">
                          <div className="col-6 pl-0">
                            <p
                              className="remove_product"
                              // onClick={props.removeProductFromCart.bind(
                              //   this,
                              //   data
                              // )}
                            >
                              Remove
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  ""
                )
              )
            : ""}
        </div>
      </div>
      <style jsx>{`
        .product_check {
          width: ${props.isMobile ? "100vw" : "430px"};
        }
        .close_iconproduct {
          font-size: 22px;
          color: ${THEME_COLOR};
          cursor: pointer;
        }
        .not_foundproduct {
          background: rgb(255, 241, 236);
          padding: 10px;
          color: ${THEME_COLOR};
          font-size: 13px;
          //font-weight: 600;
          text-transform: capitalize;
        }
        .product_img {
          width: 100%;
          height: 92% !important;
          border-radius: 20px;
          background-position: center;
          background-repeat: no-repeat;
          background-size: contain;
          position: relative;
        }
        .product_name {
          font-size: 15px;
          margin: 0;
          //font-weight: 600;
        }
        .cartProductAttrs {
          font-size: 11px;
          color: #888888;
          margin-bottom: 3px;
          margin: 0;
        }
        .main_price {
          font-size: 14px;
          //font-weight: 600;
          margin: 0;
        }
        .scarch_price {
          font-size: 13px;
          text-decoration: line-through;
          color: #888888;
          margin: 0;
        }
        .remove_product {
          margin: 0;
          font-size: 14px;
          //font-weight: 600;
          color: ${THEME_COLOR};
          cursor: pointer;
          border: 1px solid ${THEME_COLOR};
          text-align: center;
          padding: 5px 0;
        }
      `}</style>
    </Wrapper>
  );
};

export default ProductNotAvailable;
