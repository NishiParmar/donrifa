import React from "react";
import _JSXStyle from "styled-jsx/style";

// Content Components
import Context from "../../context/context";
import Wrapper from "../../hoc/wrapper";

import {
  APP_NAME,
  GREY_VARIANT_2,
  GREY_VARIANT_3,
  GREEN_COLOR,
  DEFAULT_CURRENCY,
  GREY_VARIANT_5,
  GREY_VARIANT_9,
  THEME_COLOR,
  DEFAULT_CURRENCY_SYMBOL,
} from "../../lib/config";

import { convertToFloat } from "../../lib/math/convertToFloat";
import CustomLink from "../../components/link/link";
import InfoTooltip from "../../components/tooltip/info-tooltip";
import Image from "../../components/image/image";

import {
  getStoreLevelPriceCurrency,
  getStoreLevelFinalPrice,
  getProductImage,

} from "../../lib/order/store-orders";

// Material-UI Components
import { withStyles } from "@material-ui/core/styles";

// Images && Color
import { connect } from "react-redux";

const styles = (theme) => ({
  root: {
    display: "flex",
    flexWrap: "wrap",
  },
  formControl: {
    margin: 0,
    minWidth: 140,
  },
  selectEmpty: {
    marginTop: 0,
    border: "1px solid",
    textAlign: "center",
    height: "40px",
    borderRadius: "4px",
  },
});

class ItemDetails extends React.Component {
  state = {
    Product: "",
    labelWidth: 0,
    dropdown: false,
  };

  componentDidMount() {
    this.setState({ dropdown: true });
  }

  handleChange = (event) => {
    this.setState({ [event.target.name]: event.target.value });
  };

  // Product UI
  getMasterOrderItemsUI = (order) => {
    return order && order.length > 0
      ? order.map((orderData, orderDataIndex) => (
        <Wrapper>
          {orderData.products &&
            orderData.products.map((product, productIndex) => (
              <div className="py-2 border-bottom">
                <div className="row cart_pricing align-items-center">
                  <div className="col-3  pl-0">
                    <Image
                      src={
                        product && product.images
                          ? product.images.small || product.images.image
                          : ""
                      }
                      style={{
                        width: "auto",
                        height: "auto",
                        maxHeight: "40px",
                        maxWidth: "100%",
                        margin: "auto",
                        display: "block",
                      }}
                      priority
                    />

                    {/* <p
                      style={{
                        textAlign: "center",
                        margin: "15px 0",
                        marginTop: "5px",
                      }}
                    >
                      <a className="qty-disp">
                        {product && product.quantity
                          ? product.quantity.value +
                          " " +
                          product.quantity.unit
                          : ""}
                      </a>
                    </p> */}
                  </div>
                  <div className="col-9 text-left">
                    <p className="m-0 pname">{product ? product.name : ""}</p>

                    <p className="attributes">
                      <span>{product ? product.color : ""}</span>
                    </p>

                    {/* Attributes Module */}
                    <div className="pt-1">
                      {product.attributes &&
                        product.attributes.map((attrData, attrIndex) =>
                          attrData.value &&
                            (attrData.value.length > 0 ||
                              attrData.value > 0) ? (
                            <p className="cartProductAttrs">
                              <span className="attriName">
                                {attrData.attrname}
                              </span>{" "}
                              : <span>{attrData.value}</span>{" "}
                              {attrData.measurementUnit && (
                                <span>{attrData.measurementUnit}</span>
                              )}{" "}
                              {attrIndex < product.attributes.length - 2 ? (
                                <span className="roundSeperator"></span>
                              ) : (
                                ""
                              )}{" "}
                            </p>
                          ) : (
                            // )
                            ""
                          )
                        )}
                    </div>

                    <p className="product_price">
                      {product.currencyCode || DEFAULT_CURRENCY}
                      {product && product.accounting
                        ? convertToFloat(
                          product && product.accounting
                            ? product.accounting.finalTotal
                            : "",
                          2
                        )
                        : 0.0}
                    </p>
                  </div>

                </div>
              </div>
            ))}
        </Wrapper>
      ))
      : "";
  };
  // Order Product Attributes
  getAttributes = (product) => {
    return (
      <div className="">
        {product?.attributes ?
          product?.attributes.map((attrData, attrIndex) =>
            attrData.value &&
              (attrData.value.length > 0 || attrData.value > 0) ? (
              <Wrapper>
                <span className="cartProductAttrs pt-0">
                  <span>{attrData.attrname}</span>:{" "}
                  <span title={attrData.value}>
                    {attrData.attrname == "Size" || attrData.attrname == "Color"
                      ? ""
                      : product && product.currencyCode}{" "}
                    {attrData.value} {attrData.measurementUnitName}
                  </span>{" "}
                </span>{" "}
              </Wrapper>
            ) : (
              ""
            )
          ) : ""}
      </div>
    );
  };
  render() {
    const { locale, selectedItemToCancel, masterOrderDetail, OrderData, storeName } = this.props;
    let currency = selectedItemToCancel
      ? selectedItemToCancel.currencySymbol
      : DEFAULT_CURRENCY_SYMBOL;
    return (
      <Wrapper>
        <div className="col-12 cart_box pb-4">
          {masterOrderDetail ? (
            this.getMasterOrderItemsUI(masterOrderDetail)
          ) : (
            <Wrapper>
              <div className="cartPrice">
                <p className="m-0">{locale.itemDetails}</p>
              </div>

              <div className="py-2">
                <div className="row cart_pricing align-items-center">
                  <div className="col text-right pr-0">
                    <Image
                      src={
                        selectedItemToCancel && selectedItemToCancel.images
                          ? selectedItemToCancel.images.small ||
                          selectedItemToCancel.images.image
                          : ""
                      }
                      style={{
                        width: "100%",
                        height: "110px",
                        objectFit: "contain",
                        display: "block",
                      }}
                      priority
                    />

                    {/* <p style={{ textAlign: "center", margin: "15px 0" }}>
                      <a className="qty-disp">
                        {selectedItemToCancel && selectedItemToCancel.quantity
                          ? selectedItemToCancel.quantity.value +
                          " " +
                          selectedItemToCancel.quantity.unit
                          : ""}
                      </a>
                    </p> */}
                  </div>
                  <div className="col-9 text-left" style={{ height: "110px" }}>
                    <p className="m-0 pname">
                      {selectedItemToCancel ? selectedItemToCancel.name : ""}
                    </p>

                    {selectedItemToCancel
                      ? this.getAttributes(selectedItemToCancel) : ""}
                    <div className="cartpro_seller pt-2">
                      <span>{locale.productsold} :</span>{" "}
                      <span
                        style={{
                          textTransform: "capitalize",
                        }}
                      >
                        {storeName || OrderData?.name}
                      </span>
                    </div>
                    <p
                      className="m-0 variants"
                      style={{
                        fontSize: "12px",
                      }}
                    >
                      {locale.Quantity}:{" "}
                      {selectedItemToCancel?.quantity ? (
                        <span>
                          {selectedItemToCancel.quantity &&
                            selectedItemToCancel.quantity
                              .value}{" "}
                          {selectedItemToCancel.quantity &&
                            selectedItemToCancel.quantity.unit}
                        </span>
                      ) : (
                        0
                      )}
                    </p>
                    <p className="product_price">
                      {currency}
                      {selectedItemToCancel && selectedItemToCancel.accounting
                        ? convertToFloat(
                          selectedItemToCancel.accounting.finalTotal,
                          2
                        )
                        : 0.0}
                    </p>
                  </div>

                </div>
              </div>
            </Wrapper>
          )}
        </div>

        <style jsx>
          {`
            .cart_box {
              background: #fff;
              border-radius: 10px;
            }

            :global(.pname) {
              font-size: 13px;              
              padding-right: 10px;
              // font-weight: 500;
            }

            :global(.qty-disp) {
              font-size: 10px;
              text-align: center;
              text-transform: capitalize;
              border: 1px solid #e2e2e2;
              padding: 1px 10px;
              border-radius: 2px;
            }
            .variants {
              font-size: 11px !important;
              color: #B6B8CE;
            }
            :global(.cartPrice p) {
              border-bottom: 1.5px solid ${GREY_VARIANT_2};
              font-size: 15px;
              //font-weight: 600;
              height: 50px;
              display: flex;
              align-items: center;
            }
            .cartpro_seller span:nth-child(1) {
              font-size: 10px;
              color: #979797;
              // text-transform: uppercase;
              // font-weight: 500;
            }
  
            .cartpro_seller span:nth-child(2) {
              font-size: 12px;
              color: ${THEME_COLOR};
            }
            .Product_Price{
              display: flex;
      align-items: center;
            }
            :global(.product_price) {
              font-size: 12px;
              // font-weight: 500;
              margin-top: 5px;
            }

            :global(.attributes) {
              margin: 0;
              font-size: 10px;
              text-transform: capitalize;
              color: ${GREY_VARIANT_3};
            }

            :global(.cartProductAttrs) {
              margin: 0;
              font-size: 12px;
              text-transform: capitalize;
            }

            :global(.roundSeperator) {
              height: 4px;
              width: 4px;
              background: ${GREY_VARIANT_5};
              display: inline-block;
              border-radius: 50%;
              margin: 2px;
            }

            :global(.attriName) {
              // font-weight: 500;
              color: ${GREY_VARIANT_9};
              font-size: 12px;
            }
          `}
        </style>
      </Wrapper>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    selectedLang: state.selectedLang,
    locale: state.locale,
    // myCart: state.myCart
  };
};

export default connect(mapStateToProps)(withStyles(styles)(ItemDetails));
