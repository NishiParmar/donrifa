import React from "react";
import _JSXStyle from "styled-jsx/style";
import Rating from "react-rating";
import StarRatings from "react-star-ratings";

// Content Components
import Context from "../../../../context/context";
import Wrapper from "../../../../hoc/wrapper";

// Material-UI Components
import { withStyles } from "@material-ui/core/styles";

// Redux Components
import { connect } from "react-redux";

// imported Components
import OrdersTracking from "../order-data/order-tracking";
import OrdersPricing from "../order-data/order-pricing";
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
  PLACE_HOLDER2,
  BLACK_CROSS,
  FONT_FAMILY,
  FONT_FAMILY2,
  FONT_FAMILY_IM,
  FONT_FAMILY_NEWS,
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
import CustomLink from "../../../../components/link/link";
import { POST_REVIEW } from "../../../../fixtures/path/path";
import {
  getOrderOPackageData,
  getPackageOrderDetails,
  getOrderDetailsNoPackageId,
  getOrderSplitDetails,
} from "../../../../services/order";

const styles = () => ({});

class OrdersShippdAlong extends React.Component {
  state = { OrderData: [] };

  componentDidMount() {
    const { selectedOrderForTrack } = this.props;
    selectedOrderForTrack.returnPackageId 
    ? this.handlePackageDetails(selectedOrderForTrack.returnPackageId, selectedOrderForTrack.productOrderId) : selectedOrderForTrack.packageId 
    ? this.handlePackageDetails(selectedOrderForTrack.packageId, selectedOrderForTrack.productOrderId) : this.handleOrderDetails();
    // selectedOrderForTrack && selectedOrderForTrack.packageId
    //   ? this.handlePackageDetails()
    //   : this.handleOrderDetails();
  }

  // If Package Id is not there then this Function will Call
  handleOrderDetails = () => {
    const { selectedOrderForTrack } = this.props;

    getOrderSplitDetails(selectedOrderForTrack.productOrderId)
      .then((data) => {
        const { orderStatus } = data.data.data;
        this.setState({
          OrderData: data && data.data && data.data.data ? data.data.data : [],
          isLoaded: true,
          orderTrackingData: orderStatus,
        });
      })
      .catch((err) => {
        this.setState({ OrderData: [] });
      });
  };

  // If Package Id is there then this Function will Call
  handlePackageDetails = (packageId, productOrderId) => {
    // const { selectedOrderForTrack } = this.props;

    getPackageOrderDetails(
      packageId,
      productOrderId
    )
      .then((data) => {
        const { deliveryStatus } = data.data.data;
        this.setState({
          OrderData: data && data.data && data.data.data ? data.data.data : [],
          orderTrackingData: deliveryStatus,
          isLoaded: true,
        });
      })
      .catch((err) => {
        this.setState({ OrderData: [] });
      });
  };

  //  Attributes Module
  getAttributes = (product) => {
    return (
      <div className="pr-2 d-flex align-items-center" >
        {product.attributes &&
          product.attributes.map((attrData, attrIndex) =>
            attrData.value &&
              (attrData.value.length > 0 || attrData.value > 0) ? (
              <Wrapper>
                <span className="cartProductAttrs">
                  <span className="cartProductAttDetails">
                    <span>{attrData.attrname}</span>:{" "}
                    <span title={attrData.value}>{attrData.value}</span>
                  </span>
                  <span className="dotClass">●</span>
                </span>{" "}
              </Wrapper>
            ) : (
              ""
            )
          )}
      </div>
    );
  };

  render() {
    const { selectedOrderForTrack, locale } = this.props;
    const { OrderData, isLoaded, orderTrackingData } = this.state;

    let STATUS_PACK_1 = [NEW, ACCEPTED, PACKED, READY_FOR_PICKUP, IN_DISPATCH];

    return (
            <Wrapper>
              {/* Main Product Module */}
              {OrderData && OrderData.products ? (
                OrderData.products.map((data, index) => (
                
                  <CustomLink
                    href={`/product/${data.name.replace(/\//g, "-")}?pid=${data.productId
                      }&cpid=${data.centralProductId}`}
                    as={
                      `/product/${data.name.replace(/\//g, "-")}?pid=${data.productId
                        }`
                        .replace(/%20/g, "")
                        .replace(/,/g, "")
                        .replace(/ /g, "-") + `&cpid=${data.centralProductId}`
                    }
                   
                  >
                    <a target="_blank" className="order_details">
                      <div key={index} className="mt-3 p-0 col-12 product_part">
                        <div className="mx-0 my-3 row">
                          <div className="p-0 text-center col-3">
                            <div className="entries">{!data?.campaignId?.length > 0 && `${locale.PRODUCTS}`}</div>
                            <img
                              src={
                                data.images
                                  ? data.images.medium ||
                                  data.images.large ||
                                  data.images.extraLarge
                                  : ""
                              }
                              onError={(e) => {
                                e.target.onerror = null;
                                e.target.src = PLACE_HOLDER2;
                              }}
                              alt={data.images ? data.images.altText : ""}
                              height="100px"
                              width="100%"
                              style={{ margin: "auto", objectFit: "contain", borderRadius:"8px" }}
                            ></img>
                          </div>

                          <div className={data.status && data.status.status == COMPLETED  ? "px-2 col-6 " : " col-6"}>
                            <div>
                              <h6 className="p_title">{data.name}</h6>
                              <p className="m-0 storename">{locale.productsold} : <span>{data.storeName}</span></p>
                              
                              <div className="attributes">
                                {/* Product id Module */}
                                {/* <p className="m-0 pro_id pt-3">
                                  Product ID : {data.productId}
                                </p> */}

                                {/* Attributes Module */}
                                {this.getAttributes(data)}

                                {/* Quantity Module */}
                                <p className="m-0 variants">
                                  {locale.Quantity}:{" "}
                                  {data.quantity ? (
                                    <span>
                                      {data.quantity.value}{" "}
                                      {data.quantity.unit}{" "}
                                      {"( 1 "}
                                      <span>
                                        <img src={BLACK_CROSS} style={{width: "5px",}}alt="cross" />
                                      </span>{" "}
                                        {data.accounting &&
                                          data.accounting.currencyCode
                                        }{" "}
                                        {data.singleUnitPrice
                                          && convertToFloat(
                                            data.singleUnitPrice &&
                                            data.singleUnitPrice.finalUnitPrice
                                          )
                                        }{" )"}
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

                          <div className="p-0 col-3 d-flex flex-column justify-content-between text-right">
                            {/* Complete Order Module */}
                            {data.status && data.status.status == COMPLETED ? (
                              <span className="col p-0 text-right">
                                <a
                                  className="Invoice"
                                  style={{ color: "#393D7F !important", borderRadius: '33px' }}
                                  href={data.invoiceLink}
                                  target="_blank"
                                >
                                  <i className="fa fa-info-circle mr-2" />
                                  <span>{locale.Invoice}</span>
                                </a>
                                
                              </span>
                            ) : (
                              ""
                            )}
                           
                           <div id="product_price">
                              <p className="m-0 final_price">
                                <span>
                                  {data.accounting &&
                                    data.accounting.currencyCode}
                                </span>
                                <span className="pl-1">
                                  {data.accounting
                                    ? convertToFloat(
                                      data.accounting &&
                                      data.accounting.finalUnitPrice,
                                      2
                                    )
                                    : 0.0}
                                </span>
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

                              {/* Order Status Module */}
                              {/* <div className="order_status">
                                Order 
                                {data.status &&
                                  data.status.status &&
                                  STATUS_PACK_1.includes(data.status.status) ? (
                                  <p className="m-0 productCurrentStatus">
                                    {data.status ? data.status.statusText : ""}
                                  </p>
                                ) : (
                                  ""
                                )}

                                Cancel Order 
                                {data.status &&
                                  data.status.status == CANCELLED ? (
                                  <p className="m-0 productCurrentStatuscancle">
                                    {data.status ? data.status.statusText : ""}
                                  </p>
                                ) : (
                                  ""
                                )}

                                Completed Order
                                {data.status &&
                                  data.status.status == COMPLETED ? (
                                  <p className="m-0 productCurrentStatussuccess">
                                    {data.status ? data.status.statusText : ""}
                                  </p>
                                ) : (
                                  ""
                                )}
                              </div> */}
                            </div>
                            
                          </div>
                        </div>
                      </div>
                    </a>
                  </CustomLink>
                ))
              ) : (
                <Wrapper>
                  <SingleThinLineLoader width="80%" />
                  <SingleThinLineLoader width="70%" />
                  <SingleThinLineLoader width="60%" />
                  <SingleThinLineLoader width="50%" />
                  <SingleThinLineLoader width="40%" />
                  <SingleThinLineLoader width="30%" />
                  <SingleThinLineLoader width="20%" />
                  <SingleThinLineLoader width="10%" />
                </Wrapper>
              )}

              {/* Shipped Along with Title */}
              {OrderData &&
                OrderData &&
                OrderData.alongWith &&
                OrderData.alongWith.length > 0 ? (
                <h6
                  className="p-0 col-12 py-3 border-bottom"
                  style={{ fontSize: "14px" }}
                >
                  {locale?.Shippedalongwith} :
                </h6>
              ) : (
                ""
              )}

              {/* Shipped Along with Product Module */}
              {OrderData &&
                OrderData &&
                OrderData.alongWith &&
                OrderData.alongWith.length > 0
                ? OrderData.alongWith.map((data, index) => (
                  <CustomLink
                    href={`/product/${data.name.replace(/\//g, "-")}?pid=${data.productId
                      }&cpid=${data.centralProductId}`}
                    as={
                      `/product/${data.name.replace(/\//g, "-")}?pid=${data.productId
                        }`
                        .replace(/%20/g, "")
                        .replace(/,/g, "")
                        .replace(/ /g, "-") + `&cpid=${data.centralProductId}`
                    }
                  >
                    <a target="_blank" className="order_details">
                      <div
                        key={index}
                        className="mt-3 p-0 col-12 product_part"
                      >
                        <div className="mx-0 my-3 row">
                          <div className="p-0 text-center col-auto">
                            <img
                              src={
                                data.images
                                  ? data.images.medium ||
                                  data.images.large ||
                                  data.images.extraLarge
                                  : ""
                              }
                              alt={data.images ? data.images.altText : ""}
                              height="100px"
                              width="100%"
                              style={{ margin: "auto", objectFit: "contain", borderRadius:"8px" }}
                            ></img>
                          </div>
                          <div className=" col-7">
                            <div>
                              <h6 className="p_title">{data.name}</h6>
                              <div className="attributes">
                                {/* Product id Module */}
                                {/* <p className="m-0 pro_id pt-3">
                                  Product ID : {data.productId}
                                </p> */}

                                {/* Attributes Module */}
                                {getAttributes(data)}

                                {/* Quantity Module */}
                                <p className="m-0 variants">
                                  {locale.Quantity}:{" "}
                                  {data.quantity ? (
                                    <span>
                                      {data.quantity.value}{" "}
                                      {data.quantity.unit}
                                      (s)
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
                            {/* Complete Order Module */}
                            {data.status &&
                              data.status.status == COMPLETED ? (
                              <div className="invoice_link text-right">
                                <a
                                  className="Invoice"
                                  style={{ color: "#393D7F !important", borderRadius: '33px' }}
                                  href={data.invoiceLink}
                                  target="_blank"
                                >
                                  <i className="fas fa-info-circle mr-2" />
                                  <span>{locale?.Invoice}</span>
                                </a>
                              </div>
                            ) : (
                              ""
                            )}

                            <div id="product_price">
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

                              {/* Order Status Module */}
                              <div className="order_status">
                                {data.status &&
                                  data.status.status &&
                                  STATUS_PACK_1.includes(data.status.status) ? (
                                  <p className="m-0 productCurrentStatus">
                                    {data.status
                                      ? data.status.statusText
                                      : ""}
                                  </p>
                                ) : (
                                  ""
                                )}

                                {/* Cancel Order  */}
                                {data.status &&
                                  data.status.status == CANCELLED ? (
                                  <p className="m-0 productCurrentStatuscancle">
                                    {data.status
                                      ? data.status.statusText
                                      : ""}
                                  </p>
                                ) : (
                                  ""
                                )}

                                {/* Completed Order */}
                                {data.status &&
                                  data.status.status == COMPLETED ? (
                                  <p className="m-0 productCurrentStatussuccess">
                                    {data.status
                                      ? data.status.statusText
                                      : ""}
                                  </p>
                                ) : (
                                  ""
                                )}
                              </div>
                            </div>
                          </div>
                        </div>

                        
                      </div>
                    </a>
                  </CustomLink>
                ))
                : ""}

              {/* Order Tracking Module */}
              <OrdersTracking
                isLoaded={isLoaded}
                orderTrackingData={orderTrackingData}
                locale ={locale}
              />

              {/* Rating and Review Module */}
              {OrderData && OrderData.products
                ? OrderData.products.map((data) => (
                  <div className="mb-3 m-0 row align-items-center">
                    <div className="col-7 p-0">
                      {data.status && data.status.status == COMPLETED ? (
                        <div className="ratingSecproductweb">
                          <StarRatings
                            rating={
                              data.rattingData && data.rattingData.rating
                            }
                            starDimension="25px"
                            starSpacing="1px"
                            starRatedColor="#ffcd2f"
                          />
                        </div>
                      ) : (
                        ""
                      )}
                    </div>
                    <div className="col-5 text-right pl-0">
                      {data.status && data.status.status == COMPLETED ? (
                        data.rattingData.isRated == false ? (
                          <CustomLink
                            href={`/${POST_REVIEW}?pid=${data.productId}&cpid=${data.centralProductId}`}
                          >
                            <p className="m-0 user_review">{locale.WriteReview}</p>
                          </CustomLink>
                        ) : (
                          <CustomLink
                            href={`/${POST_REVIEW}?pid=${data.productId}&cpid=${data.centralProductId}`}
                          >
                            <p className="m-0 user_review">{locale.EditReview}</p>
                          </CustomLink>
                        )
                      ) : (
                        ""
                      )}
                    </div>
                  </div>
                ))
                : ""}

              {/* pickup Address */}
              {OrderData && OrderData.pickupAddress && OrderData.deliveryType == 2 ? (
                <div className="py-3 px-2 col-12 deliver_address border-top border-bottom">
                  <h4 className="m-0 address_header">{locale.PickupAddress}</h4>
                  <h6>
                    {OrderData.pickupAddress &&
                      OrderData.pickupAddress.name}
                  </h6>
                  {OrderData.pickupAddress.emiratesCountryId == "971" ? (
                    <p className="address-data">
                      {OrderData.pickupAddress.flatNumber && OrderData.pickupAddress.flatNumber.length > 0
                        ? (
                          <>
                            {OrderData.pickupAddress.flatNumber},{" "}
                          </>
                        )
                        : ""}
                      {OrderData.pickupAddress.addLine1 && OrderData.pickupAddress.addLine1.length > 0
                        ? (
                          <>
                            {OrderData.pickupAddress.addLine1},{" "}
                          </>
                        )
                        : ""}
                        {OrderData.pickupAddress.city && OrderData.pickupAddress.city.length > 0
                        ? (
                          <>
                            {OrderData.pickupAddress.city},{" "}
                          </>
                        )
                        : ""}
                        {OrderData.pickupAddress.emiratesRegionName && OrderData.pickupAddress.emiratesRegionName.length > 0
                        ? (
                          <>
                            {OrderData.pickupAddress.emiratesRegionName},{" "}
                          </>
                        )
                        : ""}
                        {OrderData.pickupAddress.postCode && OrderData.pickupAddress.postCode.length > 0
                        ? (
                          <>
                            {OrderData.pickupAddress.postCode},{" "}
                          </>
                        )
                        : ""}
                        {OrderData.pickupAddress.country && OrderData.pickupAddress.country.length > 0
                        ? (
                          <>
                            {OrderData.pickupAddress.country}
                          </>
                        )
                        : ""}.
                    </p>
                  ) : (
                    <p className="address-data">
                        {OrderData.pickupAddress.flatNumber && OrderData.pickupAddress.flatNumber.length > 0
                        ? (
                          <>
                            {OrderData.pickupAddress.flatNumber},{" "}
                          </>
                        )
                        : ""}
                        {OrderData.pickupAddress.addLine1 && OrderData.pickupAddress.addLine1.length > 0
                        ? (
                          <>
                            {OrderData.pickupAddress.addLine1},{" "}
                          </>
                        )
                        : ""}
                      {OrderData.pickupAddress.locality && OrderData.pickupAddress.locality.length > 0
                        ? (
                          <>
                            {OrderData.pickupAddress.locality},{" "}
                          </>
                        )
                        : ""}
                        {OrderData.pickupAddress.city && OrderData.pickupAddress.city.length > 0
                        ? (
                          <>
                            {OrderData.pickupAddress.city},{" "}
                          </>
                        )
                        : ""}
                        {OrderData.pickupAddress.state && OrderData.pickupAddress.state.length > 0
                        ? (
                          <>
                            {OrderData.pickupAddress.state},{" "}
                          </>
                        )
                        : ""}
                        {OrderData.pickupAddress.pincode && OrderData.pickupAddress.pincode.length > 0
                        ? (
                          <>
                            {OrderData.pickupAddress.pincode},{" "}
                          </>
                        )
                        : ""}
                        {OrderData.pickupAddress.country && OrderData.pickupAddress.country.length > 0
                        ? (
                          <>
                            {OrderData.pickupAddress.country}
                          </>
                        )
                        : ""}.
                    </p>
                  )}
                  <p>
                    {locale.Phone}:{" "}
                    {OrderData.pickupAddress &&
                      OrderData.pickupAddress.mobileNumberCode}{" "}
                    {OrderData.pickupAddress &&
                      OrderData.pickupAddress.mobileNumber}
                  </p>
                </div>
              ) : (
                ""
              )}

              {/* Delivery Address */}
              {OrderData && OrderData.deliveryAddress && OrderData.deliveryType !== 2 ? (
                <div className="py-3 px-2 col-12 deliver_address border-top border-bottom">
                  <h4 className="m-0 address_header">{locale.DeliveryAddress}</h4>
                  <span>
                    {OrderData.deliveryAddress &&
                      OrderData.deliveryAddress.name}
                  </span>
                  {","}{" "}
                  <span>
                  {locale.Phone}:{" "}
                    {OrderData.deliveryAddress &&
                      OrderData.deliveryAddress.mobileNumberCode}{" "}
                    {OrderData.deliveryAddress &&
                      OrderData.deliveryAddress.mobileNumber}
                  </span>
                   <p className="address-data">
                        {OrderData.deliveryAddress.flatNumber && OrderData.deliveryAddress.flatNumber.length > 0
                        ? (
                          <>
                            {OrderData.deliveryAddress.flatNumber},{" "}
                          </>
                        )
                        : ""}
                        {OrderData.deliveryAddress.addLine1 && OrderData.deliveryAddress.addLine1.length > 0
                        ? (
                          <>
                            {OrderData.deliveryAddress.addLine1},{" "}
                          </>
                        )
                        : ""}
                      {OrderData.deliveryAddress.locality && OrderData.deliveryAddress.locality.length > 0
                        ? (
                          <>
                            {OrderData.deliveryAddress.locality},{" "}
                          </>
                        )
                        : ""}
                        {OrderData.deliveryAddress.city && OrderData.deliveryAddress.city.length > 0
                        ? (
                          <>
                            {OrderData.deliveryAddress.city},{" "}
                          </>
                        )
                        : ""}
                        {OrderData.deliveryAddress.state && OrderData.deliveryAddress.state.length > 0
                        ? (
                          <>
                            {OrderData.deliveryAddress.state},{" "}
                          </>
                        )
                        : ""}
                        {OrderData.deliveryAddress.pincode && OrderData.deliveryAddress.pincode.length > 0
                        ? (
                          <>
                            {OrderData.deliveryAddress.pincode},{" "}
                          </>
                        )
                        : ""}
                        {OrderData.deliveryAddress.country && OrderData.deliveryAddress.country.length > 0
                        ? (
                          <>
                            {OrderData.deliveryAddress.country}
                          </>
                        )
                        : ""}.
                    </p>
                  
                </div>
              ) : (
                ""
              )}

              {/* Billing Address */}
              {OrderData && OrderData.billingAddress ? (
                <div className="py-3 px-2 col-12 deliver_address border-bottom">
                  <h4 className="m-0 address_header">{locale.BillingAddress}</h4> 
                
                  <span>
                    {OrderData.billingAddress && OrderData.billingAddress.name}
                  </span>
                {" ,"}{" "}
                  <span>
                    {locale.Phone}:{" "}
                    {OrderData.billingAddress &&
                      OrderData.billingAddress.mobileNumberCode}{" "}
                    {OrderData.billingAddress &&
                      OrderData.billingAddress.mobileNumber}
                  </span>
                  <p className="address-data">
                    {OrderData.billingAddress &&
                      OrderData.billingAddress.addLine1}
                    {OrderData.billingAddress &&
                      OrderData.billingAddress.locality}
                    ,{OrderData.billingAddress && OrderData.billingAddress.city}
                    .
                  </p>
                  
                </div>
              ) : (
                ""
              )}

              {/* Pricing Module */}
              <OrdersPricing selectedOrderForTrack={selectedOrderForTrack} OrderData={OrderData} />

              <style jsx>{`
              
                .variants {
                  font-size: 11px !important;
                  font-family:${FONT_FAMILY_NEWS};
                  text-transform: capitalize;
                  color:#B6B8CE !important;
                }
                .entries {
                  background: #C00AD82B;
                  color: #C00AD8;
                  font-size:14px;
                  font-family: ${FONT_FAMILY2};
                  padding: 5px;
                }
                .storename {
                  font-size: 11px !important;
                  text-transform: capitalize;
                  font-family:${FONT_FAMILY_NEWS};
                  color:#B6B8CE !important;
                }
                .storename span{
                  color:${THEME_COLOR};
                  font-size: 11px !important;
                }
                
                .pidText {
                  font-size: 11px !important;
                }

                .productCurrentStatus {
                  font-size: 11px;
                  text-transform: uppercase;
                  // font-weight: 500;
                  text-align: right;
                  color: purple;
                }

                #product_price {
                 
                }

                .order_details {
                  text-decoration: none;
                  color: #000;
                }

                .deliver_address h5 {
                  font-size: 14px;
                  //font-weight: 600;
                  margin-bottom: 15px;
                  margin-bottom: 5px;
                }

                .ratingSecproductweb :global(span) {
                  font-size: 30px;
                  color: #dfdfdf;
                  margin-right: 5px;
                  color: green;
                }

                .deliver_address span {
                  font-size: 17px;
                  font-family:${FONT_FAMILY2};
                  text-transform: capitalize;
                  margin-bottom: 5px;
                }

                .address_header {
                  font-size: 19px;
                  padding: 0 0 15px 0;
                  font-family:${FONT_FAMILY2};
                
                }

                .deliver_address p {
                  font-size: 13px;
                  margin: 0px;
                  font-family:${FONT_FAMILY_NEWS};
                  color:#333333;

                }

                .invoice_link {
                  // position: absolute;
                  right: 0;
                }

                .productCurrentStatuscancle {
                  font-size: 11px;
                  text-transform: uppercase;
                  // font-weight: 500;
                  text-align: right;
                  color: red;
                }

                .productCurrentStatussuccess {
                  font-size: 11px;
                  text-transform: uppercase;
                  // font-weight: 500;
                  text-align: right;
                  color: green;
                }

                :global(.cartProductAttrs:last-child .dotClass){
                  display:none;
                }

                :global(.cartProductAttrs .cartProductAttDetails){
                  padding: 0px 5px;
                  font-family:${FONT_FAMILY_NEWS};
                }

                :global(.cartProductAttrs:first-child .cartProductAttDetails){
                  padding-left: 0px !important;
                }

                .user_review {
                  color: ${THEME_COLOR};
                  cursor: pointer;
                }

                .final_price {
                  font-size: 14px;
                  font-family:${FONT_FAMILY2};
                }

                #oldPrice {
                  font-weight: 400;
                  font-size: 12px;
                  color: rgb(153, 153, 153);
                  text-decoration: line-through;
                }
                
              `}</style>
            </Wrapper>
          
    );
  }
}

const mapStateToProps = (state) => {
  return {
    selectedLang: state.selectedLang,
    locale: state.locale,
  };
};

export default connect(mapStateToProps)(withStyles(styles)(OrdersShippdAlong));
