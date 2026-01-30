import React from "react";
import _JSXStyle from "styled-jsx/style";
import Router from "next/router";
import Head from "next/head";

// Content Components
import Context from "../../../context/context";
import Wrapper from "../../../hoc/wrapper";

// Material-UI Components
import { withStyles } from "@material-ui/core/styles";

// Redux Components
import { connect } from "react-redux";

// Imported Components
import Image from "../../../components/image/image";
import { convertToFloat } from "../../../lib/math/convertToFloat";
import { getUserType } from "../../../lib/user-actions/getUserType";
import {
  DISTRIBUTOR_TYPE,
  DEFAULT_CURRENCY,
  GREY_VARIANT_3,
  WHITE_COLOR,
  THEME_COLOR,
  GREY_VARIANT_5,
  Chevron_Left,
  DEFAULT_CURRENCY_SYMBOL,
} from "../../../lib/config";
import {
  NEW,
  ACCEPTED,
  CANCELLED,
  PACKED,
  READY_FOR_PICKUP,
  IN_DISPATCH,
  COMPLETED,
} from "../../../fixtures/orders/order-status-codes";
import MainDrawer from "../../../components/Drawer/Drawer";
import OrderProduct from "./order-product";

// Services Components
import { getDistributorData } from "../../../lib/order/store-orders";

// Moment Js Components
import moment from "moment";

const styles = () => ({});

class OrderSplitData extends React.Component {
  state = {
    ProductOrder: false,
  };

  // Open Drawer
  handleProductOrderOpen = (Order, Index) => {
    this.setState({
      ProductOrder: true,
      SelectedProduct: Order,
      SelectedProductIndex: Index,
    });
  };

  // Close Drawer
  handleProductOrderClose = () => {
    this.setState({ ProductOrder: false });
  };

  render() {
    const { classes, OrderSplit, locale } = this.props;
    const { SelectedProduct } = this.state;

    const currency = OrderSplit
      ? (OrderSplit.accounting && OrderSplit.accounting.currencySymbol) ||
      DEFAULT_CURRENCY_SYMBOL
      : DEFAULT_CURRENCY;

    let STATUS_PACK_1 = [NEW, ACCEPTED, PACKED, READY_FOR_PICKUP, IN_DISPATCH];

    const getProductStatusDate = (product) => {
      return product.status
        ? moment
            .unix(product.status.updatedOnTimeStamp)
            .format("D MMM YYYY, h:mm a")
        : 99;
    };

    const { deliveryAddress, orderAccounting, billingAddress } =
      OrderSplit || {};

    return (
      <Context.Consumer>
        {(context) => {
          return (
            <Wrapper>
              <Head>
                <link
                  rel="stylesheet"
                  href="https://use.fontawesome.com/releases/v5.8.1/css/all.css"
                />
              </Head>

              <div className="split_container">
                {OrderSplit && OrderSplit.products
                  ? OrderSplit.products.map((mainorder, index) => (
                      <div className="box_card">
                        {mainorder.status &&
                        mainorder.status.status == CANCELLED ? (
                          ""
                        ) : mainorder.status &&
                          mainorder.status.status > ACCEPTED ? (
                          <div className="mx-0 py-2 row align-items-center border_dotted">
                            <div className="col-1">
                              <i className="fas fa-box-open box_icon"></i>
                            </div>
                            <div className="col-10">
                              <h6 className="m-0 box_title">Box {index + 1}</h6>
                              <p className="m-0 packge_id">
                                {mainorder.packageId
                                  ? `PID : ${mainorder.packageId}`
                                  : ""}
                              </p>
                            </div>
                          </div>
                        ) : (
                          ""
                        )}

                        {/* Order Status Module */}
                        <div
                          className="col-12 border_dotted"
                          onClick={() =>
                            this.handleProductOrderOpen(mainorder, index)
                          }
                        >
                          <div className="mx-0 py-3 row align-items-center">
                            <div className="p-0 col-10 order_tracking">
                              {mainorder.status &&
                              mainorder.status.status &&
                              STATUS_PACK_1.includes(
                                mainorder.status.status
                              ) ? (
                                <div>
                                  <h6 className="m-0 productCurrentStatus">
                                    {mainorder.status
                                      ? mainorder.status.statusText
                                      : ""}
                                  </h6>
                                  <p className="m-0 order_shipid">
                                    {getProductStatusDate(mainorder)}
                                  </p>
                                </div>
                              ) : (
                                ""
                              )}

                              {/* Cancel Order  */}
                              {mainorder.status &&
                              mainorder.status.status == CANCELLED ? (
                                <div>
                                  <h6 className="m-0 productCurrentStatuscancle">
                                    <i className="fas fa-ban product_cancel mr-2" />
                                    {mainorder.status
                                      ? mainorder.status.statusText
                                      : ""}
                                  </h6>
                                </div>
                              ) : (
                                ""
                              )}

                              {/* Completed Order */}
                              {mainorder.status &&
                              mainorder.status.status == COMPLETED ? (
                                <div>
                                  <h6 className="m-0 productCurrentStatussuccess">
                                    {mainorder.status
                                      ? mainorder.status.statusText
                                      : ""}
                                  </h6>
                                  <p className="m-0 order_shipid">
                                    {getProductStatusDate(mainorder)}
                                  </p>
                                </div>
                              ) : (
                                ""
                              )}
                            </div>

                            {mainorder.status &&
                            mainorder.status.status == CANCELLED ? (
                              ""
                            ) : (
                              <div className="pr-0 col-2 text-right">
                                <img src={Chevron_Left} width="7px" alt=""/>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Product Data Module */}
                        <div className="py-3 col-12 border-bottom">
                          <div className="m-0 row">
                            <div className="p-0 text-center col-2">
                              <Image
                                src={
                                  mainorder && mainorder.images
                                    ? mainorder.images.medium ||
                                      mainorder.images.large ||
                                      mainorder.images.extraLarge ||
                                      mainorder.images.small
                                    : ""
                                }
                                style={{
                                  width: "auto",
                                  height: "80px",
                                  maxWidth: "100%",
                                  maxHeight: "100%",
                                  objectFit: "contain",
                                }}
                                alt={
                                  mainorder &&
                                  mainorder.images &&
                                  mainorder.images.altText
                                }
                                priority
                              />
                            </div>
                            <div className="pr-0 col">
                              <p className="m-0 innerpro_name">
                                {mainorder && mainorder.name}
                              </p>

                              {/* Size && Color Module */}
                              {mainorder.attributes &&
                                mainorder.attributes.map(
                                  (attrData, attrIndex) =>
                                    attrData.value &&
                                    (attrData.value.length > 0 ||
                                      attrData.value > 0) ? (
                                      <p className="cartProductAttrs">
                                        <span className="font-weight-bold">
                                          {attrData.attrname}
                                        </span>
                                        : <span>{attrData.value}</span>{" "}
                                      </p>
                                    ) : (
                                      ""
                                    )
                                )}

                              <p className="m-0 variants">
                                Quantity :{" "}
                                {mainorder.quantity ? (
                                  <span>
                                    {mainorder.quantity.value}{" "}
                                    {mainorder.quantity.unit}
                                  </span>
                                ) : (
                                  0
                                )}
                              </p>

                              {/* Cartonn // Quantitlty Module */}
                              {getUserType() == DISTRIBUTOR_TYPE
                                ? getDistributorData(
                                    mainorder.quantity,
                                    mainorder.accounting,
                                    mainorder.packaging
                                  )
                                : ""}
                            </div>
                          </div>

                          {/* Cancle Order Reason Module */}
                          {mainorder.status &&
                          mainorder.status.status == CANCELLED ? (
                            <div className="cancle_order">
                              <h6 className="m-0">
                                Store Cancelled :{" "}
                                {mainorder && mainorder.quantity
                                  ? mainorder.quantity.value
                                  : ""}{" "}
                                Quantitlty
                              </h6>
                              <p className="m-0">Reason : {mainorder.reason}</p>
                            </div>
                          ) : (
                            ""
                          )}
                        </div>
                      </div>
                    ))
                  : ""}

                {/* Address Module  */}
                {deliveryAddress ? (
                  <Wrapper>
                    <div className="py-3">
                      <div className="col-12">
                        <p className="address_title">Delivery Address</p>
                        <p className="m-0 user_name">{deliveryAddress.name}</p>
                        <p className="m-0 user_address">
                          {deliveryAddress.addLine1}
                          {deliveryAddress.locality},{deliveryAddress.city}.
                        </p>
                        <p className="m-0 user_address border_line">
                          Phone: {deliveryAddress.mobileNumberCode}{" "}
                          {deliveryAddress.mobileNumber}
                        </p>
                      </div>
                    </div>

                    <div className="py-2">
                      <div className="pb-3 border-bottom col-12">
                        <p className="address_title">Billing Address</p>
                        <p className="m-0 user_name">{deliveryAddress.name}</p>
                        <p className="m-0 user_address">
                          {billingAddress.addLine1 &&
                          billingAddress.addLine1.length > 0
                            ? billingAddress.addLine1 + ""
                            : ""}

                          {billingAddress.addLine2 &&
                          billingAddress.addLine2.length > 0
                            ? billingAddress.addLine2 + ""
                            : ""}

                          {billingAddress.locality &&
                          billingAddress.locality.length > 0
                            ? billingAddress.locality + ", "
                            : ""}
                        </p>
                        <p className="m-0 user_address">
                          Phone: {deliveryAddress.mobileNumberCode}{" "}
                          {deliveryAddress.mobileNumber}
                        </p>
                      </div>
                    </div>
                  </Wrapper>
                ) : (
                  ""
                )}

                {/* Pricing Module */}
                <div className="pb-2 price_module">
                  <p className="mx-3 border_dotted address_title my-2 pb-2">
                    Price Details
                  </p>
                  <div className="">
                    <div className="col-12 cart_box">
                      <div>
                        <div className="py-1 row cart_pricing">
                          <div className="col-6 text-left">
                            <p className="m-0 main_subtotal">
                              Total Before tax
                            </p>
                          </div>
                          <div className="col-6 text-right">
                            <p className="m-0">
                              {currency}{" "}
                              {convertToFloat(
                                OrderSplit && OrderSplit.accounting
                                  ? OrderSplit.accounting.finalUnitPrice
                                  : "",
                                2
                              )}
                            </p>
                          </div>
                        </div>

                        {/* Shipping Fees  Module */}
                        {/* <div className="py-1 row cart_pricing">
                          <div className="col-6 text-left">
                            <p className="m-0">Delivery Fees</p>
                          </div>
                          <div className="col-6 text-right">
                            <p className="m-0">
                              {currency}
                              {convertToFloat(
                                OrderSplit && OrderSplit.accounting
                                  ? OrderSplit.accounting.deliveryFee
                                  : "",
                                2
                              )}
                            </p>
                          </div>
                        </div> */}

                        {/* Tax Module */}
                        {OrderSplit && OrderSplit ? (
                          OrderSplit.accounting &&
                          OrderSplit.accounting &&
                          OrderSplit.accounting.tax.length > 0 ? (
                            <div className="py-1 row cart_pricing">
                              <div className="col-6 text-left">
                                <p className="m-0 main_subtotal">Taxes :</p>
                              </div>
                              <div className="col-6 text-right"></div>
                            </div>
                          ) : (
                            ""
                          )
                        ) : (
                          ""
                        )}

                        {OrderSplit && OrderSplit
                          ? OrderSplit.accounting && OrderSplit.accounting
                            ? OrderSplit.accounting.tax.map((producttax) => (
                                <Wrapper>
                                  <div className="py-1 row cart_pricing">
                                    <div className="col-6 text-left">
                                      <p className="m-0 main_subtotal">
                                        {producttax && producttax.taxName}{" "}
                                      </p>
                                    </div>
                                    <div className="col-6 text-right">
                                      <p className="m-0">
                                        {currency}{" "}
                                        {convertToFloat(
                                          producttax && producttax.totalValue,
                                          2
                                        )}
                                      </p>
                                    </div>
                                  </div>
                                </Wrapper>
                              ))
                            : ""
                          : ""}
                      </div>

                      {/* Order Total Module */}
                      <div className="p-0 mb-2 mx-3 cart_Total">
                        <div className="py-2 border_both row">
                          <div className="col-6 p-0 text-left">
                            <p className="m-0">Total After tax</p>
                          </div>
                          <div className="col-6 p-0 text-right">
                            <p className="m-0">
                              {currency}{" "}
                              {convertToFloat(
                                OrderSplit && OrderSplit.accounting
                                  ? OrderSplit.accounting.finalTotal
                                  : "",
                                2
                              )}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Saving Module */}
                      {convertToFloat(
                        OrderSplit && OrderSplit.accounting
                          ? OrderSplit.accounting.offerDiscount
                          : "",
                        2
                      ) > 0.0 ? (
                        <div className="py-1 row cart_pricing total_saving">
                          <div className="col-6 text-left">
                            <p className="m-0 youSavedCaption youSavedAmount">
                              You Savings
                            </p>
                          </div>
                          <div className="col-6 text-right">
                            <p className="m-0 youSavedAmount">
                              {currency}{" "}
                              {convertToFloat(
                                OrderSplit &&
                                  OrderSplit.accounting &&
                                  OrderSplit.accounting.offerDiscount,
                                2
                              )}
                            </p>
                          </div>
                        </div>
                      ) : (
                        ""
                      )}
                    </div>
                  </div>
                </div>

                {/* Payment Details Module */}
                <p className="mx-3 border_dotted address_title pb-1">
                  Payment Breakdown
                </p>

                <div className="mx-3">
                  <div className="p-0 col-12 cart_box">
                    {/* Card Apply Module */}
                    {OrderSplit &&
                    OrderSplit.accounting &&
                    OrderSplit.accounting.payBy &&
                    OrderSplit.accounting.payBy.card > 0 ? (
                      <div className="col-12 px-0 pt-1">
                        <div className="row mx-0">
                          <div className="col-6 text-left px-0">
                            <p className="m-0 selected-order-billing">
                              Pay with Card :
                            </p>
                          </div>
                          <div className="col-6 text-right px-0">
                            <p className="m-0 selected-order-billing">
                              {OrderSplit &&
                                OrderSplit.accounting &&
                                OrderSplit.accounting.currencyCode}{" "}
                              {OrderSplit &&
                                OrderSplit.accounting &&
                                OrderSplit.accounting.payBy &&
                                OrderSplit.accounting.payBy.card}
                            </p>
                          </div>
                        </div>
                      </div>
                    ) : (
                      ""
                    )}

                    {/* COD Apply Module */}
                    {OrderSplit &&
                    OrderSplit.accounting &&
                    OrderSplit.accounting.payBy &&
                    OrderSplit.accounting.payBy.cash > 0 ? (
                      <div className="col-12 px-0 pt-1">
                        <div className="row mx-0">
                          <div className="col-6 text-left px-0">
                            <p className="m-0 selected-order-billing">
                              Cash on Delivery :
                            </p>
                          </div>
                          <div className="col-6 text-right px-0">
                            <p className="m-0 selected-order-billing">
                              {OrderSplit &&
                                OrderSplit.accounting &&
                                OrderSplit.accounting.currencyCode}{" "}
                              {OrderSplit &&
                                OrderSplit.accounting &&
                                OrderSplit.accounting.payBy &&
                                OrderSplit.accounting.payBy.cash}
                            </p>
                          </div>
                        </div>
                      </div>
                    ) : (
                      ""
                    )}

                    {/* Wallet Apply Module */}
                    {OrderSplit &&
                    OrderSplit.accounting &&
                    OrderSplit.accounting.payBy &&
                    OrderSplit.accounting.payBy.wallet > 0 ? (
                      <div className="col-12 px-0 pt-1">
                        <div className="row mx-0">
                          <div className="col-6 text-left px-0">
                            <p className="m-0 selected-order-billing">
                              Wallet :
                            </p>
                          </div>
                          <div className="col-6 text-right px-0">
                            <p className="m-0 selected-order-billing">
                              {OrderSplit &&
                                OrderSplit.accounting &&
                                OrderSplit.accounting.currencyCode}{" "}
                              {OrderSplit &&
                                OrderSplit.accounting &&
                                OrderSplit.accounting.payBy &&
                                OrderSplit.accounting.payBy.wallet}
                            </p>
                          </div>
                        </div>
                      </div>
                    ) : (
                      ""
                    )}

                    {/* Reward Apply Module */}
                    {OrderSplit &&
                    OrderSplit.accounting &&
                    OrderSplit.accounting.payBy &&
                    OrderSplit.accounting.payBy.rewardWallet > 0 ? (
                      <div className="col-12 px-0 pt-1">
                        <div className="row mx-0">
                          <div className="col-6 text-left px-0">
                            <p className="m-0 selected-order-billing">
                              Reward Points
                            </p>
                          </div>
                          <div className="col-6 text-right px-0">
                            <p className="m-0 selected-order-billing">
                              {OrderSplit &&
                                OrderSplit.accounting &&
                                OrderSplit.accounting.currencyCode}{" "}
                              {OrderSplit &&
                                OrderSplit.accounting &&
                                OrderSplit.accounting.payBy &&
                                OrderSplit.accounting.payBy.rewardWallet}
                            </p>
                          </div>
                        </div>
                      </div>
                    ) : (
                      ""
                    )}

                    <div className="p-0 pb-3 pt-2 border-top col-12 cart_Total">
                      <div className="py-2 row">
                        <div className="col-6 text-left">
                          <p className="m-0 address_title">Total</p>
                        </div>
                        <div className="col-6 text-right">
                          <p className="m-0 address_title">
                            {currency}{" "}
                            {convertToFloat(
                              OrderSplit &&
                                OrderSplit.accounting &&
                                OrderSplit.accounting.finalTotal,
                              2
                            )}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* particular Product Order Module */}
              <MainDrawer
                open={this.state.ProductOrder}
                onClose={this.handleProductOrderClose}
              >
                <OrderProduct
                  SelectedProduct={SelectedProduct}
                  onClose={this.handleProductOrderClose}
                  OrderSplit={OrderSplit}
                  splitProduct={true}
                  SelectedProductIndex={this.state.SelectedProductIndex}
                />
              </MainDrawer>

              <style jsx>{`
                .border_dotted {
                  border-bottom: 1px dotted #000;
                }

                .product_cancel {
                  color: red !important;
                }

                .split_container {
                  padding-top: 60px;
                }

                .box_icon {
                  font-size: 17px;
                  color: red;
                }

                .cancle_order {
                  background: #ffbfc7;
                  border: 1px solid red;
                  padding: 10px 15px;
                  font-size: 13px;
                  margin-top: 25px;
                  margin-bottom: 15px;
                }

                .box_title {
                  font-size: 17px;
                }

                .innerpro_name {
                  font-size: 14px;
                  // font-weight: 500;
                }

                .address_title {
                  // font-weight: 500;
                }

                .order_tracking h6 {
                  font-size: 14px;
                }

                .order_tracking p {
                  font-size: 13px;
                }

                .roundSeperator {
                  height: 8px;
                  width: 8px;
                  background: ${GREY_VARIANT_5};
                  display: inline-block;
                  border-radius: 50%;
                  margin: 0px 5px;
                }

                .productCurrentStatus {
                  font-size: 13px;
                  text-transform: uppercase;
                  // font-weight: 500;
                  text-align: left;
                  color: purple;
                }

                .productCurrentStatuscancle {
                  font-size: 13px;
                  text-transform: uppercase;
                  //font-weight: 600;
                  text-align: left;
                  color: #000;
                }

                .productCurrentStatussuccess {
                  font-size: 13px;
                  text-transform: uppercase;
                  // font-weight: 500;
                  text-align: left;
                  color: green;
                }

                .variants,
                .packge_id {
                  color: #000;
                  font-size: 12px;
                }

                .address_title {
                  // font-weight: 500;
                  font-size: 15px;
                  color: #000000;
                }

                .user_name {
                  font-size: 14px;
                  // font-weight: 500;
                }

                .user_address {
                  font-size: 13px;
                }

                .orderaction {
                  color: ${THEME_COLOR} !important;
                  font-size: 16px;
                }

                .innerpro_size {
                  font-size: 11px;
                  color: #707070;
                }

                .innerpro_name {
                  font-size: 14px;
                }

                .address_title {
                  // font-weight: 500;
                }

                .roundSeperator {
                  height: 8px;
                  width: 8px;
                  background: ${GREY_VARIANT_5};
                  display: inline-block;
                  border-radius: 50%;
                  margin: 0px 5px;
                }

                .discount_price {
                  font-size: 13px;
                  color: green;
                }

                .cancel_order {
                  margin-bottom: 30px;
                  border-top: 0.5px solid #f0f0f1 !important;
                  padding-top: 10px;
                }

                .cancel_order:focus {
                  outline: none;
                }

                .cart_pricing {
                  font-size: 13px;
                  margin-bottom: 0;
                }

                .border {
                  border: 0.5px solid #f0f0f1 !important;
                }

                .store_name {
                  font-size: 14px;
                  color: rgb(0, 0, 0);
                  font-weight: normal;
                  text-transform: capitalize;
                }

                .reorder {
                  font-size: 12px;
                  padding: 5px 0;
                  border: none;
                }

                .order_item {
                  color: green;
                }

                .sticky-filter-header {
                  position: fixed;
                  z-index: 999;
                  background: #fff;
                  width: 100vw;
                  top: 0;
                }

                :global(.reorder button) {
                  border: none;
                  background: none;
                }

                :global(.reorder button:focus) {
                  outline: none;
                }

                .store_id {
                  font-size: 11px;
                  color: rgb(112, 112, 112);
                }

                .youSavedAmount {
                  color: green;
                }

                .user_name {
                  font-size: 14px;
                  // font-weight: 500;
                }

                .user_address {
                  font-size: 13px;
                }

                .border_line {
                  border-bottom: 1px dotted rgb(222, 226, 230);
                  padding-bottom: 10px !important;
                }

                .border_dotted {
                  border-bottom: 1px dotted rgb(222, 226, 230);
                }

                .border_top {
                  border-top: 1px dotted rgb(222, 226, 230);
                }

                .border_both {
                  border-bottom: 1px dotted rgb(222, 226, 230);
                  border-top: 1px dotted rgb(222, 226, 230);
                }

                .product_price .discountedPrice {
                  color: ${GREY_VARIANT_3};
                  text-decoration: line-through;
                  font-size: 13px;
                  // font-weight: 500;
                  color: #999 !important;
                }

                .along_header {
                  font-size: 14px;
                  padding: 10px 0 10px 15px;
                }

                .product_price .finalPrice {
                  font-size: 14px;
                  // font-weight: 500;
                }

                .mainstore_total {
                  font-size: 15px;
                }

                .mainstore_total span {
                  //font-weight: 600;
                }

                .prow:hover {
                  cursor: pointer;
                }

                .productdetails p:nth-child(1) {
                  font-size: 14px;
                  font-weight: normal;
                  margin-bottom: 5px !important;
                }

                .productdetails p:nth-child(2) {
                  font-size: 11px;
                  color: #7a7a7a;
                  font-weight: inherit;
                }

                .productdetails p:nth-child(3) {
                  font-size: 11px;
                  color: #7a7a7a;
                  font-weight: inherit;
                }

                .productdetails p:nth-child(4) {
                  font-size: 12px;
                  color: #000000;
                  font-weight: inherit;
                }

                .prodName {
                  font-size: 13px !important;
                  font-weight: 500 !important;
                }

                .variants {
                  font-size: 11px !important;
                  text-transform: capitalize;
                }

                .pidText {
                  font-size: 11px !important;
                }

                .productdetailprice p:nth-child(1) {
                  // font-weight: 500;
                  font-size: 16px;
                }

                .productdetailprice p:nth-child(2) {
                  // font-weight: 500;
                  font-size: 12px;
                  text-decoration: line-through;
                  color: #999;
                }

                .orderAction {
                  font-size: 12px;
                  padding: 5px 10px;
                  border: 1px solid #e8e8e8;
                  border-radius: 3px;
                }

                .orderAction.orderCancelBtn {
                  color: ${GREY_VARIANT_3};
                }

                .cartProductAttrs {
                  margin: 0;
                  font-size: 12px !important;
                  text-transform: capitalize;
                  color: #000;
                }

                .order_dec {
                  color: rgb(151, 151, 151);
                  font-size: 13px;
                }

                .price_module {
                  background: ${WHITE_COLOR};
                  // background: #f8f8f8;
                }
              `}</style>
            </Wrapper>
          );
        }}
      </Context.Consumer>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    selectedLang: state.selectedLang,
    locale: state.locale,
    cartProducts: state.cartProducts,
    myCart: state.myCart,
  };
};

export default connect(mapStateToProps)(withStyles(styles)(OrderSplitData));
