import { CircularProgress } from "@material-ui/core";
import moment from "moment/moment";
import dynamic from "next/dynamic";
import CustomLink from "../../../components/link/link";
import { ORDER_URL } from "../../../fixtures/path/path";
import Wrapper from "../../../hoc/wrapper";
import { BLACK_COLOR, DEFAULT_CURRENCY_SYMBOL, FONT_FAMILY, FONT_FAMILY2, FONT_FAMILY3_BOLD, FONT_FAMILY3_REGULAR, FONT_FAMILY_IM, FONT_FAMILY_NEWS, GREEN_COLOR, GREY_VARIANT_2, GREY_VARIANT_3, GREY_VARIANT_4, GREY_VARIANT_5, THEME_COLOR, TICEKT, WHITE_COLOR } from "../../../lib/config";
import { formatOrderDatePickup, formatOrderDateUnix } from "../../../lib/date-operation/date-operation";
import { convertToFloat } from "../../../lib/math/convertToFloat";
import Router from "next/router";
import { setCookie } from "../../../lib/session";

const CircularUnderLoad = dynamic(() => import("../../../components/loader/circular-loader"));

class OrderDetailsEntries extends Component {
  // Get Order Type
  getschudleType = (SelectedOrder, orderDetails) => {
    let SelectedSeller = SelectedOrder && SelectedOrder.sellers && SelectedOrder.sellers[0] ? SelectedOrder.sellers[0] : "";

    let SelectedStoreSeller = SelectedOrder && SelectedOrder.storeOrders && SelectedOrder.storeOrders[0] ? SelectedOrder.storeOrders[0] : "";

    switch (SelectedSeller.bookingType) {
      case 1:
        return <p className="m-0 order_type">Get : {SelectedSeller.bookingTypeText} Delivery</p>;

      case 2:
        return <p className="m-0 order_type">Pickup Scheduled for - {formatOrderDatePickup(SelectedSeller && SelectedSeller.requestedForDelivery && SelectedSeller.requestedForDelivery.requestedTime)}</p>;

      case 3:
        return (
          <p className="m-0 order_type">
            Scheduled for - {this.renderDate(SelectedStoreSeller && SelectedStoreSeller.deliverySlotDetails && SelectedStoreSeller.deliverySlotDetails.startDateTime * 1000)}{" "}
            {moment(SelectedStoreSeller && SelectedStoreSeller.status && SelectedStoreSeller.status.updatedOnTimeStamp * 1000).format("MMM")}{" "}
            {`${moment(SelectedStoreSeller && SelectedStoreSeller.deliverySlotDetails && SelectedStoreSeller.deliverySlotDetails.startDateTime * 1000 - 19800000).format("h")}:${moment(
              SelectedStoreSeller && SelectedStoreSeller.deliverySlotDetails && SelectedStoreSeller.deliverySlotDetails.startDateTime * 1000 - 19800000
            ).format("mm")} ${moment(SelectedStoreSeller && SelectedStoreSeller.deliverySlotDetails && SelectedStoreSeller.deliverySlotDetails.startDateTime * 1000 - 19800000).format("A")}`}{" "}
            -{" "}
            {`${moment(SelectedStoreSeller && SelectedStoreSeller.deliverySlotDetails && SelectedStoreSeller.deliverySlotDetails.endDateTime * 1000 - 19800000).format("h")}:${moment(
              SelectedStoreSeller && SelectedStoreSeller.deliverySlotDetails && SelectedStoreSeller.deliverySlotDetails.endDateTime * 1000 - 19800000
            ).format("mm")} ${moment(SelectedStoreSeller && SelectedStoreSeller.deliverySlotDetails && SelectedStoreSeller.deliverySlotDetails.endDateTime * 1000 - 19800000).format("A")}`}
          </p>
        );
    }
  };

  // Convert timestamp into date Forrmat
  newDateFormat = (timestamp) => {
    let newDat = moment.unix(timestamp);
    return newDat.format("DD MMM yyyy");
  };

  handleRoute = (item) => {
    let productName;
      productName = item.name.replace(/[, /]+/g, "-").trim();
      Router.push(`/raffelse-details//${productName}?pid=${item.campaignId}&cpid=${item.campaignId}`);
  };

  showSellerInfo = (supplier) => {
    setCookie("storeId", supplier.storeId);
    Router.push(`/store/${supplier.supplierName}/${supplier.storeId}`);
  };

  render() {
    const { orderDetails, selectedOrder, Loading,locale } = this.props;
    const { billingAddress } = orderDetails || {};
    let currency = orderDetails && orderDetails?.accounting ? orderDetails?.accounting?.currencySymbol : DEFAULT_CURRENCY_SYMBOL;
    return (
      <Wrapper>
        {!Loading ? (
          <Wrapper>
            <div className="col-12 position-relative specificOrder">
              <div className="row detilsordercontainer align-items-center">
                <div className="col-6" style={{paddingLeft:"39px"}}>
                  <div className="orderid">
                    <span className="m-0 orderNum">
                      {locale.ORDERNO} : <span>{orderDetails && orderDetails?.products?.[0]?.productOrderId}</span>
                    </span>
                    <p className="mt-1 m-0 orderTime">
                      {locale.OrderedOn} {formatOrderDateUnix(selectedOrder?.createdTimeStamp)} <span className="roundSeperator"></span> {selectedOrder && selectedOrder?.products ? selectedOrder.products.length : 0} {locale.PRODUCTS}
                    </p>
                  </div>

                  {selectedOrder && selectedOrder.storeType != 8 ? this.getschudleType(selectedOrder, orderDetails) : ""}
                </div>
                <div className="col-6 text-right pr-4">
                  <CustomLink href={ORDER_URL}>
                    <button className="close_button ml-3">{locale.CLOSE_BTN}</button>
                  </CustomLink>
                </div>
              </div>

              {/* Address Module */}
              {billingAddress && (
                <div className="py-3 row  m-0 EntriesDetails">
                  <div className="col-8">
                    <div className="col-6 deliver_address pl-2 pb-2">
                      <h5>{locale.BillingAddress}</h5>
                      <span>
                        {billingAddress?.name ? (
                          billingAddress?.name
                        ) : (
                          <>
                            {billingAddress?.firstName} {billingAddress?.lastName}
                          </>
                        )}
                      </span>
                      {","}{" "}
                      <span>
                        {locale.Phone}: {billingAddress?.mobileNumberCode} {billingAddress?.mobileNumber}
                      </span>
                      <p className="address-data">
                        {billingAddress?.flatNumber} {billingAddress?.addLine1} {billingAddress?.addLine2 && billingAddress?.addLine2.length > 0 ? billingAddress?.addLine2 + "" : ""} {billingAddress?.locality}, {billingAddress?.city},{" "}
                        {billingAddress?.state}, {billingAddress?.pincode}, {billingAddress?.country}.
                      </p>
                      {billingAddress?.landmark && billingAddress?.landmark.length > 0 ? <p className="m-0 mobile_address text-truncate">{locale.Landmark} : {billingAddress?.landmark}</p> : ""}
                     
                    </div>
                    <h4 className="productsHeading pt-3 pl-2 new_border">{locale?.PRODUCTS}</h4>
                    <div className="pb-2 row justify-content-center Cart_Continer">
                      <div className="col-12">
                        <div className="row">
                          {/* Product Details Module */}
                          {orderDetails && orderDetails.products.length > 0 ? (
                            orderDetails.products.map((product, productIndex) => (
                              <div className="col-12" style={{ width: "55vw" }} key={productIndex}>
                                <div className="col-12 cart_box d-flex px-2">
                                  <div className="col-8">
                                    <div className="py-3 row align-items-center productRow">
                                      <div className="col-auto p-0 text-center">
                                        <div className="entries">{locale.ENTRIES}</div>
                                        <img
                                          src={product.images ? product.images.small || product.images.thumbnail || product.images.image : PRODUCT_CART}
                                          onError={(e) => {
                                            e.target.onerror = null;
                                            e.target.src = PLACE_HOLDER2;
                                          }}
                                          className={"cartProductImage"}
                                          onClick={() => this.handleRoute(product, orderDetails)}
                                          style={{
                                            height: "164px",
                                            width: "156px",
                                            objectFit: "contain",
                                          }}
                                          alt=""
                                        />
                                      </div>
                                      <div className="col cartpro_header">
                                        <div className="m-0 row align-items-center">
                                          <div className="p-0 col-9 text-left">
                                            <h4 className="m-0" onClick={() => this.handleRoute(product, orderDetails)}>
                                              {product.name}
                                            </h4>
                                          </div>

                                          <div className="pt-1 pl-0 col-9 text-left productid">
                                            <span>{locale.ProductId} :</span>
                                            <span>{product?.productId}</span>
                                          </div>
                                        </div>

                                        <div className="cartpro_seller pt-2">
                                          <span>{locale.productsold} :</span>{" "}
                                          <span
                                            style={{
                                              textTransform: "capitalize",
                                            }}
                                          onClick={() => this.showSellerInfo(orderDetails)}>
                                            {orderDetails.storeName}
                                          </span>
                                        </div>
                                        <div className="ticekt">
                                          <span>{locale.Tickets} : </span>
                                          <span>{product?.ticketDetails?.numberOfTicket}</span>
                                        </div>
                                        <div className="product_price">
                                          <span>
                                            {" "}
                                            {currency} 
                                            {new Intl.NumberFormat().format(product?.ticketDetails?.price)}
                                            {/* {product?.ticketDetails?.price} */}
                                          </span>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <div className="col-4 py-3 Ticekt d-flex align-items-center">
                                    <div className="ticketSection ml-auto position-relative">
                                      <img src={TICEKT} className="ticket_img" alt=""/>
                                      <div className="numberOfTicket">
                                        {product?.ticketDetails?.numberOfTicket} {locale?.Tickets}
                                      </div>
                                      <div className="drawDate">
                                        {locale?.DrawOn} {this.newDateFormat(product?.drawDateTimeStemp)}
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            ))
                          ) : (
                            <div className="order_loader">
                              <CircularProgress />
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="pl-3 col-4 new-border">
                    <h4 className="productsHeading px-0">{locale?.PAYMENTINFORMATION}</h4>
                    <div className="">
                      {/* Product Cart Pricing Module */}
                      <div className="col-12 cart_box px-0">
                        <div className="pt-3">
                          <div className="row cart_pricing">
                            <div className="col-6 text-left">
                              <p className="m-0">{locale?.Sub_total}</p>
                            </div>
                            <div className="col-6 text-right">
                              <p className="m-0">
                                {currency} {convertToFloat(orderDetails.accounting && orderDetails.accounting.finalUnitPrice, 2)}
                              </p>
                            </div>
                          </div>

                          {orderDetails && orderDetails.orderType == 1 ? " " : ""}
                        </div>
                        {orderDetails.accounting && orderDetails.accounting.promoDiscount > 0 ? (
                          <div className="row cart_pricing">
                            <div className="col-6 text-left">
                              <p className="m-0">Promo Discount</p>
                            </div>
                            <div className="col-6 text-right">
                              <p className="m-0">
                                {currency} {convertToFloat(orderDetails.accounting && orderDetails.accounting.promoDiscount, 2)}
                              </p>
                            </div>
                          </div>
                        ) : (
                          ""
                        )}
                        {orderDetails && orderDetails.accounting && orderDetails.accounting.tax && orderDetails.accounting.tax.length > 0 ? <div className="row cart_pricing"></div> : ""}

                        {orderDetails && orderDetails
                          ? orderDetails.accounting && orderDetails.accounting.tax && orderDetails.accounting.tax.length > 0
                            ? orderDetails.accounting.tax.map((producttax) => (
                                <Wrapper>
                                  <div className="row cart_pricing">
                                    <div className="col-6 text-left">
                                      <p className="m-0">{producttax && producttax.taxName}</p>
                                    </div>
                                    <div className="col-6 text-right">
                                      <p className="m-0">
                                        {currency} {convertToFloat(producttax && producttax.totalValue, 2)}
                                      </p>
                                    </div>
                                  </div>
                                </Wrapper>
                              ))
                            : ""
                          : ""}

                        <div className="p-0 mb-2 col-12 cart_Total">
                          <div className="py-2 row">
                            <div className="col-6 text-left">
                              <p className="m-0">Total After tax</p>
                            </div>
                            <div className="col-6 text-right">
                              <p className="m-0">
                                {currency} {convertToFloat(orderDetails.accounting && orderDetails.accounting.finalTotal, 2)}
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* Your Saving Module */}
                        {orderDetails && orderDetails ? (
                          orderDetails.accounting && orderDetails.accounting.offerDiscount && orderDetails.accounting.offerDiscount > 0 ? (
                            <div className="row cart_pricing total_saving">
                              <div className="col-6 text-left">
                                <p className="m-0 youSavedCaption youSavedAmount">{locale.YouSaved}</p>
                              </div>
                              <div className="col-6 text-right">
                                <p className="m-0 youSavedAmount">
                                  {currency} {convertToFloat(orderDetails.accounting.offerDiscount, 2)}
                                </p>
                              </div>
                            </div>
                          ) : (
                            ""
                          )
                        ) : (
                          ""
                        )}
                      </div>
                    </div>

                    <div className="row  border-top pt-2">
                        <div className="col-6  grandTotal text-left px-3">
                          <p className="m-0">{locale.GRANDTOTAL}</p>
                        </div>
                        <div className="col-6 grandTotal text-right">
                          <p className="m-0">
                          {currency} {convertToFloat(orderDetails.accounting && orderDetails.accounting.finalTotal, 2)}
                          </p>
                        </div>
                    </div>

                    <div className="row pt-4">
                        <div className="col-6  paymentdetails text-left px-3">
                          <p className="m-0">{locale?.PAYMENTDETAILS}</p>
                        </div>
                    </div>

                    <div className="">
                      {/* Product Cart Pricing Module */}
                      <div className="col-12 cart_box px-0">
                        <div className="py-3 d-flex justify-content-between">
                          {orderDetails.deliveryType == 2 ? (
                            <>
                              {orderDetails.paymentType == 1 && orderDetails.payByWallet ? (
                                <p className="mb-1">{`${locale.PaidByOnline} ${orderDetails.transactionTypeText ? `( ${orderDetails.transactionTypeText} ) ` : ``} + ${locale.wallet}`}</p>
                              ) : orderDetails.paymentType == 1 ? (
                                <p className="mb-1">{`${locale.PaidByOnline} ${orderDetails.transactionTypeText ? `( ${orderDetails.transactionTypeText} )` : ``}`}</p>
                              ) : orderDetails.paymentType == 2 && orderDetails.payByWallet ? (
                                <p className="mb-1">{`${locale.PaidByCash} + ${locale.wallet}`}</p>
                              ) : orderDetails.paymentType == 2 ? (
                                <p className="mb-1">{`${locale.PaidByCash} `}</p>
                              ) : (
                                locale.wallet
                              )}
                              <p>
                                {currency} {convertToFloat(orderDetails.accounting && orderDetails.accounting.finalTotal, 2)}
                              </p>
                            </>
                          ) : (
                            <>
                              {orderDetails && orderDetails.accounting && orderDetails.accounting.payBy && orderDetails.accounting.payBy.card && orderDetails.accounting.payBy.card > 0 ? (
                                <div className="row m-0 w-100 cart_pricing">
                                  <div className="col-6 text-left pl-0">
                                    <p className="m-0" style={{ fontSize: "14px", fontWeight: "600" }}>
                                      {" "}
                                      {orderDetails.paymentTypeText == `${locale.Online}` + `${locale.wallet}` ? `${locale.Online}` : orderDetails.paymentTypeText} ({orderDetails.transactionTypeText})
                                    </p>
                                  </div>
                                  <div className="col-6 text-right pr-0">
                                    <p className="m-0">
                                      {currency} {convertToFloat(orderDetails.accounting.payBy.card, 2)}
                                    </p>
                                  </div>
                                </div>
                              ) : (
                                ""
                              )}

                              {orderDetails && orderDetails.accounting && orderDetails.accounting.payBy && orderDetails.accounting.payBy.cash && orderDetails.accounting.payBy.cash > 0 ? (
                                <div className="row m-0 w-100 cart_pricing">
                                  <div className="col-6 text-left pl-0">
                                    <p className="m-0">{orderDetails?.orderStatus && orderDetails?.orderStatus[5]?.time ? `${locale.PaidbyCash}` : `${locale.TobePaidbyCash}`}</p>
                                  </div>
                                  <div className="col-6 text-right pr-0">
                                    <p className="m-0">
                                      {currency} {orderDetails.accounting.payBy.cash ? convertToFloat(orderDetails.accounting.payBy.cash, 2) : 0.0}
                                    </p>
                                  </div>
                                </div>
                              ) : (
                                ""
                              )}

                              {orderDetails && orderDetails.accounting && orderDetails.accounting.payBy && orderDetails.accounting.payBy.rewardWallet && orderDetails.accounting.payBy.rewardWallet > 0 ? (
                                <div className="row cart_pricing">
                                  <div className="col-6 text-left">
                                    <p className="m-0">{locale.PaidByRewardPoint}</p>
                                  </div>
                                  <div className="col-6 text-right">
                                    <p className="m-0">
                                      {currency} {orderDetails.accounting.payBy.rewardWallet ? convertToFloat(orderDetails.accounting.payBy.rewardWallet, 2) : 0.0}
                                    </p>
                                  </div>
                                </div>
                              ) : (
                                ""
                              )}

                              {orderDetails && orderDetails.accounting && orderDetails.accounting.payBy && orderDetails.accounting.payBy.wallet && orderDetails.accounting.payBy.wallet > 0 ? (
                                <div className="row cart_pricing">
                                  <div className="col-6 text-left">
                                    <p className="m-0">{locale.PaidByWallet}</p>
                                  </div>
                                  <div className="col-6 text-right">
                                    <p className="m-0">
                                      {currency} {orderDetails.accounting.payBy.wallet ? convertToFloat(orderDetails.accounting.payBy.wallet, 2) : 0.0}
                                    </p>
                                  </div>
                                </div>
                              ) : (
                                ""
                              )}
                            </>
                          )}
                        </div>

                        {/* Final Total Module */}
                        {/* <div className="p-0 mb-2 col-12 cart_Total">
                          <div className="py-2 row">
                            <div className="col-6 text-left">
                              <p className="m-0">{locale.Total}</p>
                            </div>
                            <div className="col-6 text-right">
                              <p className="m-0">
                                {currency} {convertToFloat(orderDetails.accounting && orderDetails.accounting.finalTotal, 2)}
                              </p>
                            </div>
                          </div>
                        </div> */}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </Wrapper>
        ) : (
          <Wrapper>
            <div className="Loader d-flex pt-4 justify-content-center">
              <CircularUnderLoad loaderStyle={{ color: THEME_COLOR }} thickness={3} />
            </div>
          </Wrapper>
        )}

        <style jsx>{`
          .prow:hover {
            cursor: pointer;
          }
          .EntriesDetails {
            background:${WHITE_COLOR};
          }

          .product_price {
            color: #000000;
            font-size:16px !important;
            font-family: ${FONT_FAMILY2};
          }

          .numberOfTicket {
            position: absolute;
            top: 0;
            font-family:${FONT_FAMILY3_BOLD};
            font-size: 29px;
            width: 164px;
            padding: 5px 29px;
            font-weight: bolder;
            height: 86px;
            overflow: hidden;
          }
          .new-border {
            border-left:1px solid #edeefb;
          }

          .drawDate {
            position: absolute;
            bottom: 15px;
            width: 100%;
            text-align: center;
            color: #fff;
          }

          .ticket_img {
            width: 100%;
          }

          .ticketSection {
            width: 250px;
            height: auto;
          }
          .ticekt {
            color: #9699b6;
            font-family:${FONT_FAMILY_NEWS};
          }
          .productid {
            color: #a1a4be;
            font-family:${FONT_FAMILY_NEWS};
          }
          .entries {
            background: #c00ad82b;
            text-align: center;
            color: #c00ad8;
            font-size:15px;
            padding: 5px;
            font-family: ${FONT_FAMILY2};
            border-radius: 2px;
          }
          .grandtotal {
            border-top: 1px solid #c9cbdd;
          }
          .grandTotal  p{
            font-family: ${FONT_FAMILY};

          }
          .paymentdetails p {
            font-family: ${FONT_FAMILY2};
            font-size:16px;
          }
          .order_loader {
            height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
          }
          .border {
            border: 0.5px solid #f0f0f1 !important;
          }
          .orderTime {
            font-size: 0.79vw !important;
            color: #9699B6;
          }
          .specificOrder .productsHeading {
            font-size: 18px;
            font-family:${FONT_FAMILY2};
            text-transform: uppercase;
            padding-left:10px;
          }

          .cart_box p {
            font-size: 12px !important;
          }
          .roundSeperator {
            height: 8px;
            width: 8px;
            background: ${GREY_VARIANT_5};
            display: inline-block;
            border-radius: 50%;
            margin: 0px 5px;
          }

          .youSavedAmount {
            color: green !important;
          }
          .deliver_address h5 {
            font-size: 18px;
            margin-bottom: 15px;
            text-transform: uppercase;
            font-family: ${FONT_FAMILY2};
          }
          .deliver_address span {
            font-size: 16px;
            margin-bottom: 10px;
            font-family: ${FONT_FAMILY2};
          }
          .deliver_address p {
            font-size: 13px;
            margin: 0;
            color:#333333;
            font-family: ${FONT_FAMILY_NEWS};
          }
          .address-data {
            margin: 10px 0 !important;
          }

          .close_button {
            background: white;
            font-family:${FONT_FAMILY3_REGULAR};
            padding: 10px 44px;
            border: 1px solid ${THEME_COLOR};
            border-radius: 4px;
            font-size: 16px;
            color: #464646;
          }
          :global(.order_type) {
            font-size: 13px;
            color: black;
            margin-top: 5px !important;
          }
          .detilsordercontainer {
            cursor: pointer;
            background: #f7f8ff;
            padding: 20px 0px;
          }
          .orderid .orderNum {
            font-family: ${FONT_FAMILY3_REGULAR};
            font-size: 18px;
          }

          .orderid .orderNum span {
            font-size: 16px;
            color: ${BLACK_COLOR};
            font-family: ${FONT_FAMILY2};
          }

          .orderid p:nth-child(2) {
            color: #9699B6;
            font-size: 13px;
            font-family:${FONT_FAMILY_IM};
          }
          .productRow:hover {
            cursor: pointer;
          }
          .cartpro_header h4 {
            font-size: 14px;
            font-family:${FONT_FAMILY_NEWS};
          }

          .cartpro_header p {
            font-size: 12px;
            color: #979797;
          }
          .cartpro_seller span:nth-child(1) {
            font-size: 10px;
            color: #979797;
            font-family:${FONT_FAMILY_NEWS};
          }

          .cartpro_seller span:nth-child(2) {
            font-size: 12px;
            color: ${THEME_COLOR};
            font-family:${FONT_FAMILY_IM};
          }
          .cartProductImage {
            width: 80px;
            height: 80px;
          }
          .cart_box {
            background: #fff;
          }

          .cart_pricing p {
            color: #2B2B2B;
            font-size: 13px;
            font-family:${FONT_FAMILY_NEWS};
            margin-bottom: 5px !important;
          }
          .cart_Total {
            border-top: 1.5px solid rgb(247, 247, 247);
            padding: 5px 0px 5px 0px;
          }

          .cart_Total p {
            font-size: 14px;
            //font-weight: 600;
          }
          .new_border {
            border-top:1px solid #edeefb;
          }
        `}</style>
      </Wrapper>
    );
  }
}

export default OrderDetailsEntries;
