import React from "react";
import _JSXStyle from "styled-jsx/style";
import Head from "next/head";

// Content Components
import Context from "../../../../context/context";
import Wrapper from "../../../../hoc/wrapper";

// Material-UI Components
import { withStyles } from "@material-ui/core/styles";

// Redux Components
import { connect } from "react-redux";
import {
  getStoreLevelPriceCurrency,
  getStoreLevelFinalPrice,
  getProductImage,
  getAttributes,
  getDistributorData,
} from "../../../../lib/order/store-orders";
import {
  GREY_VARIANT_3,
  DEFAULT_STORE_ICON,
  DISTRIBUTOR_TYPE,
  THEME_COLOR,
} from "../../../../lib/config";
import { convertToFloat } from "../../../../lib/math/convertToFloat";
import { getUserType } from "../../../../lib/user-actions/getUserType";
import {
  NEW,
  ACCEPTED,
  CANCELLED,
  PACKED,
  READY_FOR_PICKUP,
  IN_DISPATCH,
  COMPLETED,
} from "../../../../fixtures/orders/order-status-codes";
import { SingleThinLineLoader } from "../../../../components/loader/chimers";
import {
  getOrderOPackageData,
  getPackageOrderDetails,
  getOrderDetailsNoPackageId,
  getOrderSplitDetails,
} from "../../../../services/order";
import OrdersShippdAlong from "./order-shippdalong";
import CustomLink from "../../../../components/link/link";
import { Document, Page } from "react-pdf";
import OrdersPricing from "./order-pricing";

// Moment Components
import moment from "moment";

const styles = () => ({});

class OrdersSplit extends React.Component {
  state = {
    IsOpen: false,
    isLoaded: false,
    OrderData: [],
    UpdatedTime: "",
    numPages: null,
    pageNumber: 1,
  };

  // Calling API Acccroding to the Product Click
  handleOrder = (data) => {
    this.props.handleMainOrder(data);
  };

  onDocumentLoad({ numPages }) {
    this.setState({ numPages });
  }

  render() {
    const {
      IsOpen,
      isLoaded,
      OrderSplit,
      locale,
      selectedOrderForTrack,
      OrderData,
      orderTrackingData,
    } = this.props;
    const { UpdatedTime } = this.state;


    const getProductStatusDate = (product) => {
      return product.status
        ? moment
            .unix(product.status.updatedOnTimeStamp)
            .format("D MMM YYYY, h:mm a")
        : 99;
    };

    let STATUS_PACK_1 = [NEW, ACCEPTED, PACKED, READY_FOR_PICKUP, IN_DISPATCH];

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

              {/* Product Module */}
              {IsOpen ? (
                <OrdersShippdAlong
                  isLoaded={isLoaded}
                  orderTrackingData={orderTrackingData}
                  selectedOrderForTrack={selectedOrderForTrack}
                  OrderData={OrderData}
                />
              ) : (
                <Wrapper>
                  {OrderSplit && OrderSplit.products ? (
                    OrderSplit.products.map((data, index) => (
                      <div key={index} className="mt-3 p-0 col-12 product_part">
                        <div className="product_box">
                          {data.status && data.status.status == CANCELLED ? (
                            <div className="row align-items-center header_bg">
                              <div className="col-1 pt-1">
                                <i className="fas fa-ban product_cancel" />
                              </div>
                              <div className="col-7 product_header">
                                <h6 className="m-0">
                                  {data.status ? data.status.statusText : ""}
                                </h6>
                              </div>
                            </div>
                          ) : (
                            <div className="row align-items-center header_bg">
                              <div className="col-1 pt-1">
                                <i className="fas fa-box-open" />
                              </div>
                              <div className="col-7 product_header">
                                <h6 className="m-0">{locale?.BOX} {index + 1}</h6>
                                <p className="m-0">{locale?.PID} : {data.packageId}</p>
                              </div>

                              {/* New || Accepted || In Dispatch || Ready PickUp Order Module */}
                              {data.status &&
                              data.status.status &&
                              STATUS_PACK_1.includes(data.status.status) ? (
                                <div className="col-4 text-right">
                                  <a
                                    className="Track"
                                    onClick={this.handleOrder.bind(this, data)}
                                  >
                                    <span>{locale?.Track}</span>
                                  </a>
                                </div>
                              ) : (
                                ""
                              )}

                              {/* Complete Order Module */}
                              {data.status &&
                              data.status.status == COMPLETED ? (
                                <div className="col-4 text-right">
                                  <a
                                    className="Invoice"
                                    style={{ color: "#393D7F" }}
                                    // href={data.invoiceLink}
                                    // target="_blank"
                                    onClick={this.handleOrder.bind(this, data)}
                                  >
                                    <i className="fas fa-info-circle mr-2" />
                                    <span>{locale?.Details}</span>
                                  </a>
                                </div>
                              ) : (
                                ""
                              )}
                            </div>
                          )}

                          <div
                            className="m-0 my-3 row"
                            onClick={this.handleOrder.bind(this, data)}
                          >
                            <div className="p-0 text-center col-2">
                              <img
                                src={
                                  data.images
                                    ? data.images.medium ||
                                      data.images.large ||
                                      data.images.extraLarge
                                    : ""
                                }
                                alt={data.images ? data.images.altText : ""}
                                width="55px"
                                height="85px"
                                style={{ margin: "auto", objectFit: "contain" }}
                              ></img>
                            </div>
                            <div className="pl-0 col-7">
                              <div>
                                <h6 className="p_title">{data.name}</h6>
                                <div className="attributes">
                                  {/* Product id Module */}
                                  <p className="m-0 pro_id">
                                    {locale?.ProductId} : {data.productId}
                                  </p>

                                  {/* Attributes Module */}
                                  {getAttributes(data)}

                                  {/* Quantity Module */}
                                  <p className="m-0 variants">
                                    {locale?.Quantity}:{" "}
                                    {data.quantity ? (
                                      <span>
                                        {data.quantity.value}{" "}
                                        {data.quantity.unit}
                                      </span>
                                    ) : (
                                      0
                                    )}
                                  </p>

                                  {/* Cartonn // Quantitlty Module */}
                                  {getUserType() == DISTRIBUTOR_TYPE
                                    ? getDistributorData(
                                        data.quantity,
                                        data.accounting,
                                        data.packaging
                                      )
                                    : ""}
                                </div>
                              </div>
                            </div>
                            <div className="pl-0 col text-right">
                              <div id="P_Price">
                                <p className="m-0 final_price">
                                  {data.accounting
                                    ? data.accounting.currencyCode
                                    : ""}
                                  {data.accounting
                                    ? convertToFloat(
                                        data.accounting.finalTotal,
                                        2
                                      )
                                    : 0.0}
                                </p>

                                {data.accounting &&
                                data.accounting.subTotal > data.accounting &&
                                data.accounting.unitPrice ? (
                                  <span id="oldPrice">
                                    {data.accounting &&
                                      data.accounting.currencyCode}
                                    {data.accounting
                                      ? convertToFloat(
                                          data.accounting &&
                                            data.accounting.unitPrice,
                                          2
                                        )
                                      : 0.0}
                                  </span>
                                ) : (
                                  " "
                                )}
                              </div>
                            </div>
                          </div>

                          {/* Cancle Order Reason Module */}
                          {data.status && data.status.status == CANCELLED ? (
                            <div className="col-12 mb-3">
                              <div className="Cancel_reason">
                                <h6 className="m-0">
                                  {locale?.StoreCancletaion} :{" "}
                                  {data && data.quantity
                                    ? data.quantity.value
                                    : ""}{" "}
                                  {locale?.Quntity}
                                </h6>
                                <p className="m-0">{locale?.Reason} : {data.reason}</p>
                              </div>
                            </div>
                          ) : (
                            ""
                          )}

                          {/* Order Status Module */}
                          {data.status && data.status.status == CANCELLED ? (
                            ""
                          ) : (
                            <div className="col-12 shipping_data">
                              <div className="row">
                                <div className="col-1">
                                  {data.status &&
                                  data.status.status &&
                                  STATUS_PACK_1.includes(data.status.status) ? (
                                    <div className="circlecmn"></div>
                                  ) : (
                                    ""
                                  )}

                                  {/* Completed Order */}
                                  {data.status &&
                                  data.status.status == COMPLETED ? (
                                    <div className="circlecmncomplete"></div>
                                  ) : (
                                    ""
                                  )}
                                </div>
                                <div className="pl-0 col-11">
                                  {/* Accepted || Ready for Dispatch || In Process Order */}
                                  {data.status &&
                                  data.status.status &&
                                  STATUS_PACK_1.includes(data.status.status) ? (
                                    <div>
                                      <h6 className="m-0 productCurrentStatus">
                                        {data.status
                                          ? data.status.statusText
                                          : ""}
                                      </h6>
                                      <p className="m-0 order_shipid">
                                        {getProductStatusDate(data)}
                                      </p>
                                    </div>
                                  ) : (
                                    ""
                                  )}

                                  {/* Completed Order */}
                                  {data.status &&
                                  data.status.status == COMPLETED ? (
                                    <div>
                                      <h6 className="m-0 productCurrentStatussuccess">
                                        {data.status
                                          ? data.status.statusText
                                          : ""}
                                      </h6>
                                      <p className="m-0 order_shipid">
                                        {getProductStatusDate(data)}
                                      </p>
                                    </div>
                                  ) : (
                                    ""
                                  )}
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    ))
                  ) : (
                    <Wrapper>
                      <SingleThinLineLoader width="100%" />
                      <SingleThinLineLoader width="90%" />
                      <SingleThinLineLoader width="80%" />
                      <SingleThinLineLoader width="70%" />
                      <SingleThinLineLoader width="50%" />
                      <SingleThinLineLoader width="60%" />
                    </Wrapper>
                  )}
                </Wrapper>
              )}

              <style jsx>{`
                .variants {
                  font-size: 11px !important;
                  text-transform: capitalize;
                }

                .product_part {
                  cursor: pointer;
                }

                .pidText {
                  font-size: 11px !important;
                }

                .order_details {
                  text-decoration: none;
                  color: #000;
                }

                .Cancel_reason {
                  background: #ffbfc7;
                  border: 1px solid red;
                  padding: 10px 15px;
                  font-size: 13px;
                }

                .deliver_address h5 {
                  font-size: 14px;
                  //font-weight: 600;
                  margin-bottom: 15px;
                  margin-bottom: 5px;
                }

                .deliver_address h6 {
                  font-size: 13px;
                  margin-bottom: 10px;
                  // font-weight: 500;
                  text-transform: capitalize;
                  margin-bottom: 5px;
                }

                .address_header {
                  font-size: 15px;
                  padding: 0 0 15px 0;
                  //font-weight: 700;
                }

                .deliver_address p {
                  font-size: 12px;
                  margin: 0;
                }

                .Invoice {
                  border: 1px solid ${THEME_COLOR};
                  color: ${THEME_COLOR};
                  padding: 2px 10px;
                  cursor: pointer;
                  font-size: 13px;
                  text-transform: uppercase;
                  text-decoration: none;
                }

                .product_cancel {
                  color: red;
                }

                .Track {
                  border: 1px solid ${THEME_COLOR} !important;
                  color: ${THEME_COLOR} !important;
                  padding: 2px 10px;
                  cursor: pointer;
                  font-size: 13px;
                  text-transform: uppercase;
                  text-decoration: none;
                }

                .productCurrentStatus {
                  font-size: 13px;
                  text-transform: uppercase;
                  // font-weight: 500;
                  text-align: left;
                  color: purple;
                }

                .circlecmn {
                  border: 1px solid purple;
                  width: 10px;
                  height: 10px;
                  background: purple;
                  border-radius: 30px;
                  margin-top: 3px;
                }

                .circlecmncomplete {
                  border: 1px solid green;
                  width: 10px;
                  height: 10px;
                  background: green;
                  border-radius: 30px;
                  margin-top: 3px;
                }

                .circlecmncancel {
                  border: 1px solid red;
                  width: 10px;
                  height: 10px;
                  background: red;
                  border-radius: 30px;
                  margin-top: 3px;
                }

                .productCurrentStatuscancle {
                  font-size: 13px;
                  text-transform: uppercase;
                  // font-weight: 500;
                  text-align: left;
                  color: red;
                }

                .productCurrentStatussuccess {
                  font-size: 13px;
                  text-transform: uppercase;
                  // font-weight: 500;
                  text-align: left;
                  color: green;
                }

                .product_box {
                  border: 1px solid #c0c0c0;
                }

                .product_box > .header_bg {
                  margin: 0;
                  background: #f8f8f8;
                  padding: 10px 0;
                  border-bottom: 1px dotted #000;
                }

                .shipping_data {
                  padding: 10px 15px;
                  // border-top: 1px dotted #000;
                }

                .order_shipid {
                  font-size: 11px;
                  color: #444;
                }

                .final_price {
                  font-size: 14px;
                  // font-weight: 500;
                }

                #oldPrice {
                  font-weight: 400;
                  font-size: 12px;
                  color: rgb(153, 153, 153);
                  text-decoration: line-through;
                }

                .product_header h6 {
                  font-size: 15px;
                }

                .product_header p {
                  font-size: 13px;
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
  };
};

export default connect(mapStateToProps)(withStyles(styles)(OrdersSplit));
