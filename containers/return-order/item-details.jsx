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
  FONT_FAMILY2,
} from "../../lib/config";

import { convertToFloat } from "../../lib/math/convertToFloat";
import CustomLink from "../../components/link/link";
import InfoTooltip from "../../components/tooltip/info-tooltip";
import Image from "../../components/image/image";

import {
  getStoreLevelPriceCurrency,
  getStoreLevelFinalPrice,
  getProductImage,
  getAttributes,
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
                      {product.currencySymbol || DEFAULT_CURRENCY}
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
                  <div className="col text-right pl-0">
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

                    <p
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
                    </p>
                  </div>
                </div>
              </div>
            ))}
        </Wrapper>
      ))
      : "";
  };

  render() {
    const { locale, selectedItemToCancel, masterOrderDetail } = this.props;

    let currency = selectedItemToCancel
      ? selectedItemToCancel.currencySymbol
      : DEFAULT_CURRENCY;

    return (
      <Wrapper>
        <div className="col-12 cart_box pt-3">
          {masterOrderDetail ? (
            this.getMasterOrderItemsUI(masterOrderDetail)
          ) : (
            <Wrapper>

              <div className="header_container__">
                <h5>{locale.itemDetails}</h5>
              </div>
              <div className="py-3">
                <div className="row cart_pricing align-items-center px-2">
                  <div className="col-9 text-left" style={{ height: "110px" }}>
                    <p className="m-0 pname">
                      {selectedItemToCancel ? selectedItemToCancel.name : ""}
                    </p>

                    <p className="attributes">
                      <span>
                        {selectedItemToCancel ? selectedItemToCancel.color : ""}
                      </span>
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
                  <div className="col text-right pl-0">
                    <Image
                      src={
                        selectedItemToCancel && selectedItemToCancel.images
                          ? selectedItemToCancel.images.small ||
                          selectedItemToCancel.images.image
                          : ""
                      }
                      style={{
                        width: "auto",
                        height: "auto",
                        maxHeight: "55px",
                        maxWidth: "100%",
                        margin: "auto",
                        display: "block",
                      }}
                      priority
                    />

                    <p style={{ textAlign: "center", margin: "15px 0" }}>
                      <a className="qty-disp">
                        {selectedItemToCancel && selectedItemToCancel.quantity
                          ? selectedItemToCancel.quantity.value +
                          " " +
                          selectedItemToCancel.quantity.unit
                          : ""}
                      </a>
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
              box-shadow: 0px 1px 6px rgba(0, 0, 0, 0.1);
            }

            :global(.pname) {
              font-size: 13px;              
              padding-right: 10px;
              // font-weight: 500;
            }
            .header_container__{
             
              background: rgb(247, 248, 255);
              padding: 10px;
              border-radius: 6px;
           }
           .header_container__ h5{
              margin:0px;
              font-size:18px;
              font-family: ${FONT_FAMILY2};
           }
            :global(.qty-disp) {
              font-size: 10px;
              text-align: center;
              text-transform: capitalize;
              border: 1px solid #e2e2e2;
              padding: 1px 10px;
              border-radius: 2px;
            }

            :global(.cartPrice p) {
              border-bottom: 1.5px solid ${GREY_VARIANT_2};
              font-size: 12px;
              font-weight: 00;
              height: 50px;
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
