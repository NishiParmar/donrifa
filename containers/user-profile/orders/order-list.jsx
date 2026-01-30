import React from "react";
import _JSXStyle from "styled-jsx/style";
import Rating from "react-rating";
import CustomLink from "../../../components/link/link";
import Button from "../../../components/button/button";
import { CANCEL_ORDER_URL, ENTRIES, ORDER_ENTRIES_URL, ORDER_PRODUCT_DETAIL, ORDER_URL, POST_REVIEW } from "../../../fixtures/path/path";
import {
  NEW,
  ACCEPTED,
  CANCELLED,
  PACKED,
  READY_FOR_PICKUP,
  IN_DISPATCH,
  COMPLETED,
  PICKED,
  PENDING_CONFROM,
  RETURN_INITIATE,
  RETURN_CANCELLED,
  RETURN_COMPLETED,
  IN_QC_RETURN_ORDER,
  Payment
} from "../../../fixtures/orders/order-status-codes";
import { PRODUCT_ORDER } from "../../../fixtures/orders/order-types";
import { getCookie, setCookie } from "../../../lib/session";
import Wrapper from "../../../hoc/wrapper";
import Model from "../../../components/model/model";

// Imported Components
import {
  getProductImage,
  getAttributes,
  getDistributorData,
} from "../../../lib/order/store-orders";
import {
  GREY_VARIANT_3,
  DEFAULT_STORE_ICON,
  DISTRIBUTOR_TYPE,
  Green_Icon,
  REVIEW_CAMERA,
  Red_Icon,
  PROFILE_IMG,
  CROSS_ICON,
  THEME_COLOR,
  WHITE_COLOR,
  BLACK_CROSS,
  BLACK_COLOR,
  FONT_FAMILY,
  FONT_FAMILY_LIGHT,
  FONT_FAMILY2,
  FONT_FAMILY_NEWS,
  FONT_FAMILY3_REGULAR,
} from "../../../lib/config";
import { convertToFloat } from "../../../lib/math/convertToFloat";
import { getUserType } from "../../../lib/user-actions/getUserType";
import { OrderTrackingButtons } from "./order-tracking-buttons";
import {
  getReviewsDataForOrder,
  postuserreview,
} from "../../../services/post-review";
import NormalProgressButton from "../../../components/loader/normal-button-with-loader";
import Snackbar from "../../../components/snackbar-new/snackbar";

// Redux Components
import { connect } from "react-redux";

// moment Components
import moment from "moment";
import Router from "next/router";
import StarRatings from "react-star-ratings";

const getProductStatus = (product) => {
  return product.status ? product.status.status : 99;
};

const getStoreLogo = (orderData) => {
  let finalLogo =
    orderData && orderData.storeLogo && orderData.storeLogo.logoImageMobile
      ? orderData.storeLogo.logoImageMobile ||
      orderData.storeLogo.logoImageweb ||
      DEFAULT_STORE_ICON
      : orderData.storeLogo || DEFAULT_STORE_ICON;

  return finalLogo;
};


class OrderList extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      value: "",
      valuetitle: "",
      ShowPhotoFormat: false,
      currentprofilepicarr: "",
      ProductReview: [],
      Productid: "",
      RatingStar: "",
      defaultRating: 0,
      rateableAttrs: [],
      UpdatedTime: "",
      Delivery: false,
      UserImg: [],
      Loading: false,
    };

    this.handleSellerChange = this.handleSellerChange.bind(this);
    this.handleDriverChange = this.handleDriverChange.bind(this);
  }

  componentDidMount() {
    const { orders, totalOrders } = this.props;
    orders.storeOrders && orders.storeOrders.length > 0
      ? orders.storeOrders.map((orderData) =>
        orderData.products && orderData.products
          ? orderData.products.map((data) =>
            data && data.status && data.status.status
              ? this.setState({
                UpdatedTime: moment
                  .unix(data.status.updatedOnTimeStamp)
                  .format("D MMM, h:mm a"),
              })
              : ""
          )
          : " "
      )
      : "";
  }

  // Function for the Notification (Snakbar)
  handleSnackbarClose = (reason) => {
    if (reason === "clickaway") {
      return;
    }
    this.setState({ open: false });
  };

  // Open Rate Service model
  handlDeliveryRating = (data) => {

    let StoreId =
      data &&
        data.storeOrders &&
        data.storeOrders[0] &&
        data.storeOrders[0].driverDetails
        ? data.storeOrders[0].driverDetails.driverId
        : "";

    let orderId =
      data &&
      data.storeOrders &&
      data.storeOrders[0] &&
      data.storeOrders[0].storeOrderId;

    this.setState({
      OrderId: orderId,
      driverId: StoreId,
    });

    getReviewsDataForOrder(StoreId, orderId, data.storeCategoryId)
      .then((data) => {
        let { driverData, sellerData } = data.data.data;
        this.setState(
          {
            sellerData: sellerData,
            driverData: driverData ? driverData.attribute : [],
            Sellervalue: sellerData && sellerData.sellerReview,
            Drivervalue: driverData && driverData.driverReview,
            driverinfo: driverData,
          },

        );
      })
      .catch((err) => {
        this.setState({ sellerData: [], driverData: [] });
      });

    this.setState({
      Delivery: true,
    });
  };

  // Close deliver model
  handlDeliveryRatingClose = () => {
    this.setState({
      Delivery: false,
    });
  };

  // Function for Product Rating
  handlRating = (attributeData, data, event) => {
    const { attributeId } = attributeData || {};

    let PostRatingayload = {
      type: "1",
      productId: this.state.cpid,
      attributeId: attributeId || "",
      reviewTitle: "",
      reviewDescription: "",
      rating: event,
      images: [],
      city: "",
      country: "",
      reviewType: "0",
      driverId: this.state.driverId,
      orderId: this.state.OrderId,
    };

    if (attributeId) this.setState({ [attributeId]: event });
    else this.setState({ defaultRating: event });

    postuserreview(PostRatingayload).then((data) => {
    });
  };

  // For a Store Textarea
  handleSellerChange(event) {
    this.setState({
      Sellervalue:
        event.target.value && event.target.value.length > 0
          ? event.target.value
          : "",
    });
  }

  // For a Driver Textarea
  handleDriverChange(event) {
    this.setState({
      Drivervalue:
        event.target.value && event.target.value.length > 0
          ? event.target.value
          : "",
    });
  }

  handleRestaurantRoute = (data) => {
    setCookie("service", data.storeCategory);
    setCookie("storeid", data.storeId);
    setCookie("catId", data.storeCategoryId);
    let storeName = data.storeName.replace(/[, /]+/g, "-").trim();
    Router.push(
      `/food/${getCookie("ucity")}/${getCookie("service")}/${storeName}`
    );
  };

  // API Call for Review
  handlePostReview = (attributeData, event) => {
    const { attributeId } = attributeData || {};
    const { sellerAttrs, rateableAttrs, UserImg } = this.state;

    this.setState({ Loading: true });

    let PostReviewPayload = {
      type: "2",
      productId: "",
      attributeId: "",
      driverReview: this.state.Drivervalue,
      sellerReview: this.state.Sellervalue,
      rating: "",
      images: [],
      city: "",
      country: "",
      driverId: this.state.driverId,
      orderId: this.state.OrderId,
    };

    postuserreview(PostReviewPayload)
      .then((data) => {
        this.setState(
          {
            Loading: false,
            open: true,
            variant: "success",
            usermessage: "Rating/Review submited successfully",
          },
          () => {
            this.handlDeliveryRatingClose();
          }
        );
      })
      .catch(() => {
        this.setState(
          {
            open: true,
            variant: "error",
            usermessage: "Try, after some time",
            Loading: false,
          },
          () => {
            this.handlDeliveryRatingClose();
          }
        );
      });
  };

  render() {
    const {
      orders,
      currentOrder,
      handleReorder,
      handleReorderMaster,
      openTrackOrder,
      locale,
      totalOrders,
      StoreType,
      toggleStatusDrawer,
      storeOrderDetailsFunc,
    } = this.props;

    const {
      UpdatedTime,
      driverData,
      sellerData,
      driverinfo,
      UserProductImge,
      Loading,
    } = this.state;

    let STATUS_PACK_1 = [
      NEW,
      ACCEPTED,
      PACKED,
      PICKED,
      READY_FOR_PICKUP,
      IN_DISPATCH,
      PENDING_CONFROM,
      RETURN_INITIATE,
      // RETURN_COMPLETED
    ];
    let STATUS_PACK_2 = [
      ACCEPTED,
      PACKED,
      PICKED,
      READY_FOR_PICKUP,
      IN_DISPATCH,
      COMPLETED,
    ];
    return (
      <Wrapper>
        { orders?.storeOrders?.length > 0
          && orders.storeOrders.map((orderData, orderDataIndex) => (
            <Wrapper key={orderDataIndex}>
              {/* <div className="p-0 col-12 align-items-center">
                <div className="row py-3 border align-items-center">
                  <div className="col-6 d-flex p-0">
                    <div className="col-auto">
                      <img
                        src={getStoreLogo(orderData)}
                        // width="36px"
                        // height="36px"
                        style={{
                          width :"2.37vw",
                          height : "2.37vw"
                        }}
                      />
                    </div>
                    <div className="col-auto p-0">
                      <p className="m-0 store_name">{orderData.storeName}</p>
                      <p className="m-0 store_id">
                        {locale.StoreId}: {orderData.storeOrderId}
                      </p>
                    </div>
                  </div>
                  {orderData.status.status == CANCELLED || orderData.status.status == RETURN_INITIATE ||orderData.status.status == RETURN_COMPLETED ||orderData.status.status == RETURN_CANCELLED ||orderData.status.status == IN_QC_RETURN_ORDER  ? "" :
                    <div className="col-6 " style={{ display: "flex", justifyContent: "end" }}>
                      <span className="store_total">
                        {locale.StoreTotal} :{" "}
                        <span>
                          {getStoreLevelPriceCurrency(orderData.accounting)}{" "}
                          {convertToFloat(
                            getStoreLevelFinalPrice(orderData.accounting),
                            2
                          )}
                        </span>
                      </span>
                    </div>
                  }
                  {orderData &&
                    orderData.storeRattingData &&
                    orderData.storeRattingData.isRated == true ? (
                    <div className="col-2 text-center">
                      <p className="avg_rating">
                        <i className="fa fa-star" />
                        <span>
                          {orderData &&
                            orderData.storeRattingData &&
                            orderData.storeRattingData.rating}
                        </span>
                      </p>
                      <p className="m-0">You rated for Store</p>
                    </div>
                  ) : (
                    ""
                  )}

                  {orderData &&
                    orderData.driverRattingData &&
                    orderData.driverRattingData.isRated == true ? (
                    <div className="col-2 text-center">
                      <p className="avg_rating">
                        <i className="fa fa-star" />
                        <span>
                          {orderData &&
                            orderData.driverRattingData &&
                            orderData.driverRattingData.rating}
                        </span>
                      </p>
                      <p className="m-0">You rated for Driver</p>
                    </div>
                  ) : (
                    ""
                  )}

                  <div
                    className={
                      orderData &&
                        orderData.storeRattingData &&
                        orderData.storeRattingData.isRated == false
                        ? "col-6 text-right pr-0"
                        : "col-4 text-right pr-0"
                    }
                  >
                    <FlowTracking
                      toggleStatusDrawer={this.props.toggleStatusDrawer}
                      handleReorderMaster={handleReorderMaster}
                      storeOrderDetailsFunc={this.props.storeOrderDetailsFunc}
                      product={orderData}
                      orderData={orderData}
                      StoreType={StoreType}
                      orders={orders}
                      handlDeliveryRating={this.handlDeliveryRating}
                    />
                  </div>
                </div>
              </div> */}

              {/* Product Details Module */}
              {orderData.products &&
                orderData.products.map((product, productIndex) => (
                  <Wrapper>
                    <div
                      key={productIndex}
                      className="py-3 border row  prow"
                    >
                      {/* Product Img Module */}
                      { product && product?.campaignId && product?.campaignId?.length > 0 ? (
                        <Wrapper>
                             <div className="col-auto" >
                             <CustomLink
                              href={`/raffelse-details/${product.name
                                ?.replace(/\//g, "-")
                                .replace("&", '')
                                .replace("%", '')
                                .replace("0.5%", "")
                                .replace(/ /g, "-")
                                .replace("10%", "")
                                .replace("+", '')
                                .replace(
                                  /#/g,
                                  "%23"
                                )}?pid=${product?.campaignId}&cpid=${product?.campaignId}`}
                                as={
                                  `/raffelse-details/${product.name
                                    ?.replace(/\//g, "-")
                                    .replace("&", '')
                                    .replace("%", '')
                                    .replace("10%", "")
                                    .replace("0.5%", "")
                                    .replace("+", '')
                                    .replace(/#/g, "%23")}?pid=${product?.campaignId}`
                                    .replace(/%20/g, "-")
                                    .replace(/,/g, "")
                                    .replace(/ /g, "-") + `&cpid=${product?.campaignId}`
                                }
                              >
                                <div className="orderchip">
                                  <span>
                                    {product && product?.campaignId && product?.campaignId?.length > 0 ? locale.Entires :locale.Product}
                                  </span>
                                </div>

                                <a target="_blank">
                                  <img
                                    src={getProductImage(product)}
                                    style={{
                                      height: "10.797vw",
                                      width: "10.27vw",
                                      objectFit: "cover"
                                    }}
                                    alt=""
                                  />
                                </a>
                              </CustomLink>
                            </div>
                        </Wrapper>
                      ):(
                        <Wrapper>
                           <div className="col-auto" >
                          <CustomLink
                            href={`/product/${product.name.replace(
                              /\//g,
                              "-"
                            )}?pid=${product.productId}&cpid=${product.centralProductId
                              }`}
                            as={
                              `/product/${product.name.replace(
                                /\//g,
                                "-"
                              )}?pid=${product.productId}`
                                .replace(/%20/g, "")
                                .replace(/,/g, "")
                                .replace(/ /g, "-") +
                              `&cpid=${product.centralProductId}`
                            }
                          >
                            <div className="orderchip">
                              <span>
                                {product && product?.campaignId && product?.campaignId?.length > 0 ? locale.Entires :locale.Product}
                              </span>
                            </div>

                            <a target="_blank">
                              <img
                                src={getProductImage(product)}
                                style={{
                                  height: "10.797vw",
                                  width: "10.27vw",
                                  objectFit: "cover"
                                }}
                                alt=""
                              />
                            </a>
                          </CustomLink>
                          </div>
                        </Wrapper>
                      )}
                       

                      {/* Product Details Module */}
                        <div className="col productdetails pl-0">
                          <div className="d-flex justify-content-between">
                            {product && product?.campaignId && product?.campaignId?.length > 0 ? (
                              <Wrapper>
                                  <CustomLink
                                  href={`/raffelse-details/${product.name
                                    ?.replace(/\//g, "-")
                                    .replace("&", '')
                                    .replace("%", '')
                                    .replace("0.5%", "")
                                    .replace(/ /g, "-")
                                    .replace("10%", "")
                                    .replace("+", '')
                                    .replace(
                                      /#/g,
                                      "%23"
                                    )}?pid=${product?.campaignId}&cpid=${product?.campaignId}`}
                                    as={
                                      `/raffelse-details/${product.name
                                        ?.replace(/\//g, "-")
                                        .replace("&", '')
                                        .replace("%", '')
                                        .replace("10%", "")
                                        .replace("0.5%", "")
                                        .replace("+", '')
                                        .replace(/#/g, "%23")}?pid=${product?.campaignId}`
                                        .replace(/%20/g, "-")
                                        .replace(/,/g, "")
                                        .replace(/ /g, "-") + `&cpid=${product?.campaignId}`
                                    }
                                  fromorder={true}
                                >
                                  <a target="_blank" className="linkarchor">
                                    <p className="m-0 prodName">{product.name}</p>
                                    <p className="Product_id m-0">{locale?.ProductId}{" : "}{product?.productId}</p>
    
                                    <div className="pt-2">
                                      {getAttributes(product)}
                                    </div>
    
    
                                    {/* <p className="m-0 variants">
                                      {locale.Quantity}:{" "}
                                      {product.quantity ? (
                                        <span>
                                          {product.quantity.value}{" "}
                                          {product.quantity.unit}{" "}
                                          {"( 1 "}
                                          <span>
                                            <img src={BLACK_CROSS} style={{width: "5px",}}alt="cross" />
                                          </span>{" "}
                                            {product.accounting &&
                                              product.accounting.currencyCode
                                            }{" "}
                                            {product.singleUnitPrice
                                              && convertToFloat(
                                                product.singleUnitPrice &&
                                                product.singleUnitPrice.finalUnitPrice
                                              )
                                            }{" )"}
                                        </span>
                                      ) : (
                                        0
                                      )}
                                    </p> */}

                                     <p className="m-0 variants">
                                      {locale.ticketsCount}:{" "}
                                      <span>
                                          {product.quantity.value}{" "}
                                        </span>
                                    </p>

                                    {getUserType() == DISTRIBUTOR_TYPE
                                      ? getDistributorData(
                                        product.quantity,
                                        product.accounting,
                                        product.packaging
                                      )
                                      : ""}
                                  </a>
                                </CustomLink>
                              </Wrapper>
                            ) : (
                              <Wrapper>
                                <CustomLink
                                  href={`/product/${product.name.replace(
                                    /\//g,
                                    "-"
                                  )}?pid=${product.productId}&cpid=${product.centralProductId
                                    }`}
                                  as={
                                    `/product/${product.name.replace(
                                      /\//g,
                                      "-"
                                    )}?pid=${product.productId}`
                                      .replace(/%20/g, "")
                                      .replace(/,/g, "")
                                      .replace(/ /g, "-") +
                                    `&cpid=${product.centralProductId}`
                                  }
                                  fromorder={true}
                                >
                                  <a target="_blank" className="linkarchor">
                                    <p className="m-0 prodName">{product.name}</p>
                                    <p className="Product_id m-0">{locale?.ProductId}{" : "}{product?.productId}</p>
    
                                    <div className="pt-2">
                                      {getAttributes(product)}
                                    </div>
    
    
                                    <p className="m-0 variants">
                                      {locale.Quantity}:{" "}
                                      {product.quantity ? (
                                        <span>
                                          {product.quantity.value}{" "}
                                          {product.quantity.unit}{" "}
                                          {"( 1 "}
                                          <span>
                                            <img src={BLACK_CROSS} style={{width: "5px",}} alt="cross" />
                                          </span>{" "}
                                            {product.accounting &&
                                              product.accounting.currencyCode
                                            }{" "}
                                            {product.singleUnitPrice
                                              && convertToFloat(
                                                product.singleUnitPrice &&
                                                product.singleUnitPrice.finalUnitPrice
                                              )
                                            }{" )"}
                                        </span>
                                      ) : (
                                        0
                                      )}
                                    </p>
                                    {getUserType() == DISTRIBUTOR_TYPE
                                      ? getDistributorData(
                                        product.quantity,
                                        product.accounting,
                                        product.packaging
                                      )
                                      : ""}
                                  </a>
                                </CustomLink>
                              </Wrapper>
                            )}

                            {/* if there is Entries then track button and buy again button not displayed */}
                            { product && product?.campaignId && product?.campaignId?.length  > 0 ? (
                                <Wrapper>
                                  <div className="WebratingSec d-flex flex-column justify-content-between align-items-end">
                                    <div className="col-auto pr-0">
                                      <div className="orderprice">
                                            <CustomLink href={`${ENTRIES}/${product.productOrderId}/`}>
                                              <button className="details_button">{locale.Details}</button>
                                            </CustomLink>        
                                      </div>
                                    </div>
                                  </div>
                                </Wrapper>
                              ):(
                                <Wrapper>
                                  <div className="WebratingSec d-flex flex-column justify-content-between align-items-end">
                                    <div className="col-auto pr-0">
                                      <div className="orderprice">
                                          {
                                            product?.status?.status == 12 || product?.status?.status == 13 || product?.status?.status == 23 || product?.status?.status == 24 || product?.status?.status == 6 ? (
                                              product.returnPackageId ? (
                                                <CustomLink href={`${ORDER_URL}/${product.productOrderId}&rpkid=${product.returnPackageId}`}>
                                                  <button className="details_button">{locale.Details}</button>
                                                </CustomLink>
                                              ) : (
                                                <CustomLink href={`${ORDER_URL}/${product.productOrderId}&pkid=${product.packageId}`}>
                                                  <button className="details_button">{locale.Details}</button>
                                                </CustomLink>
                                                )                                       
                                            ) : product?.status?.status == 1 || product?.status?.status == 2 || product?.status?.status == 3 ||  product?.status?.status == 4 ? (
                                              <CustomLink href={`${ORDER_URL}/${product.productOrderId}/`}>
                                                <button className="details_button">{locale.Details}</button>
                                              </CustomLink>
                                            ) : (
                                              <CustomLink href={`${ORDER_URL}/${product.productOrderId}&pkid=${product.packageId}`}>
                                                <button className="details_button">{locale.Details}</button>
                                              </CustomLink>
                                            )
                                          }
                                      </div>
                                    </div>
                                    {/* Rating and Review Section */}
                                    {/* <div className="rateandReview py-1">
                                      {product.status && product.status.status == COMPLETED ? (
                                        product.rattingData && product.rattingData.isRated == false ? (
                                          <div>
                                            {StoreType == 1 ? (
                                              ""
                                            ) : (
                                              <CustomLink
                                                href={`/${POST_REVIEW}?pid=${product.productId}&cpid=${product.centralProductId}`}
                                              >
                                                <Button className="intial_rating">{locale.RateProduct}</Button>
                                              </CustomLink>
                                            )}
                                          </div>
                                        ) : (
                                          <Wrapper>
                                            <StarRatings
                                              rating={product.rattingData && product.rattingData.rating}
                                              starDimension="25px"
                                              starSpacing="1px"
                                              starRatedColor="green"
                                            />
                                            <CustomLink
                                              href={`/${POST_REVIEW}?pid=${product.productId}&cpid=${product.centralProductId}`}
                                            >
                                              <p className="m-0 editreview text-end" >{locale.EditReview}</p>
                                            </CustomLink>
                                          </Wrapper>
                                        )
                                      ) : (
                                        ""
                                      )}
                                    </div> */}
                                  </div>
                                </Wrapper>
                              ) }
                            
                          </div>
                          <div className="d-flex justify-content-between align-items-center pt-3">
                            {/* Price and Status */}
                            <div className="d-flex flex-column col-6 justify-content-between align-items-cente px-0">
                              <div className=" productdetailprice">
                                <p className="m-0">
                                  {product.accounting &&
                                    product.accounting.currencySymbol}{" "}
                                  {product.accounting
                                    ? convertToFloat(
                                      product.accounting &&
                                      product.accounting.finalUnitPrice,
                                      2
                                    )
                                    : 0.0}
                                </p>
                              
                              {/* Scrach price Module */}
                              {product.accounting &&
                                  product.accounting.taxableAmount < product.accounting.unitPrice ? (
                                  <p className="m-0">
                                    {product.accounting &&
                                      product.accounting.currencySymbol}
                                    {product.accounting
                                      ? convertToFloat(
                                        product.accounting &&
                                        product.accounting.unitPrice,
                                        2
                                      )
                                      : 0.0}
                                  </p>
                                ) : (
                                  " "
                                )}

                                {/* OfferDiscount Price Module */}
                                {convertToFloat(
                                  product.accounting &
                                  product.accounting
                                    .offerDiscount,
                                  2
                                ) > 0.0 ? (
                                  <Wrapper>
                                    <span className="ml-2 discountedPrice">
                                      {
                                        this.props.locale
                                          .productoldprice
                                      }
                                    </span>
                                  </Wrapper>
                                ) : (
                                  ""
                                )}

                                <div className="webdiscount_price">
                                    {product?.offerDetails?.offerType == 0 ? (
                                      <span>
                                        {product?.offerDetails?.offerType == 0 &&
                                          product?.offerDetails?.offerValue > 0 ? (
                                          <span>
                                            Flat {/* {currency} */}
                                            {product.accounting.currencyCode}{" "}
                                            {convertToFloat(
                                              product?.offerDetails?.offerValue,
                                              2
                                            )}&nbsp;{locale.OFF}
                                          </span>
                                        ) : (
                                          ""
                                        )}
                                      </span>
                                    ) : product?.offerDetails?.offerType > 0 &&
                                      parseFloat(product?.accounting?.unitPriceWithTax) > parseFloat(product?.accounting?.subTotal) ? (
                                      // product?.offerDetails?.offerValue > 0 ? (
                                      <span>
                                        {product.accounting.currencyCode}{" "}
                                        {product?.offerDetails?.offerValue}%
                                        {locale.OFF}
                                      </span>
                                    ) : (
                                      ""
                                    )}
                                </div>
                              </div>
                              
                              <div className="p-0">
                              {/* Order  */}
                              {orders.status &&
                                orders.status.status &&
                                STATUS_PACK_1.includes(orders.status.status) && (orders.payment_receipt_link == '' && orders.status.status != Payment)  ? (
                                <Wrapper>
                                  <p className="m-0 productCurrentStatus">
                                    {orders.status
                                      ? orders.status.statusText
                                      : ""}
                                  </p>

                                  <p className="order_date">{UpdatedTime}</p>
                                </Wrapper>
                              ) : (
                                ""
                              )}
                              {/* Cancel Order  */}
                              {orders.status &&
                                (orders.status.status == CANCELLED || orders.status.status == RETURN_CANCELLED ) && (orders.payment_receipt_link == '' && orders.status.status != Payment) ? (
                                <Wrapper>
                                  <p className="m-0 productCurrentStatuscancle">
                                    {orders.status
                                      ? orders.status.statusText
                                      : ""}
                                  </p>
                                  <p className="order_date">{UpdatedTime}</p>
                                </Wrapper>
                              ) : (
                                ""
                              )}
                              {/* Deliverd Order  */}
                              {orders.payment_receipt_link != '' && orders.status.status == Payment ? 
                                (
                                  <div>
                                    <p className="m-0 productCurrentStatus">{orders.status? orders.status.statusText: ""}</p>
                                    <p className="order_date">{UpdatedTime}</p>
                                    <p>{locale?.ManualMessage}</p>
                                  </div>
                                )
                                      :
                                (<div>
                                  {orders.status &&
                                  orders.status.status == COMPLETED ||  orders.status.status == RETURN_COMPLETED && (orders.payment_receipt_link == '' && orders.status.status != Payment) ? (
                                  <div 
                                    // onClick={() => this.openTrackOrder(product)}
                                  >
                                    {product?.campaignId != ""  ? (
                                      <p className="m-0 productCurrentStatussuccess text-center">
                                        {orders.status
                                          ? "PURCHASED"
                                          : ""}
                                      </p>
                                      ) : (
                                        <p className="m-0 productCurrentStatussuccess text-center">
                                            {orders.status
                                              ? orders.status.statusText
                                              : ""}
                                          </p>
                                      )}
                                    <p className="order_date">{UpdatedTime}</p>
                                  </div>
                                ) : (
                                  <div>
                                    <p className="m-0 productCurrentStatus">{orders.status ? orders.status.statusText : ""}</p>
                                  </div>
                                )}
                                </div>)     
                                      
                              }
                            </div>
                          </div>

                            {/* Track cancle and Bug Aiagn Button */}
                            <div className="trackandCancle">
                              {/* If there is Entries then track button and buyagain button not displayed */}
                              { product && product?.campaignId && product?.campaignId?.length  > 0 ? 
                                 ""
                              :
                                <OrderTrackingButtons
                                  totalOrders={totalOrders}
                                  product={product}
                                  currentOrder={currentOrder}
                                  handleReorder={handleReorder}
                                  handleReorderMaster={handleReorderMaster}
                                  openTrackOrder={openTrackOrder}
                                  toggleStatusDrawer={this.props.toggleStatusDrawer}
                                  storeOrderDetailsFunc={
                                    this.props.storeOrderDetailsFunc
                                  }
                                  orderData={orderData}
                                  StoreType={StoreType}
                                  locale={locale}
                                />
                              }
                            </div>

                          </div>
                        </div>
                    </div>
                  </Wrapper>
                ))}
            </Wrapper>
          ))
        }

        {/* Driver / Store rating-review Module */}
        <Model
          open={this.state.Delivery}
          onClose={this.handlDeliveryRatingClose}
        >
          <div
            className={
              driverData && driverData.length > 0
                ? "rating_container"
                : "rating_container_driver"
            }
          >
            <div className="col-12">
              <div
                className="close_model"
                onClick={this.handlDeliveryRatingClose}
              >
                <img src={CROSS_ICON} alt=""/>
              </div>
              <h5 className="review_heading">Rate & Review</h5>
              <p className="mb-2 pb-2 border-bottom">
                Please leave a rating for the entire delivery experience, your
                rating is in-valuable to us and helps is improve our entire
                service each day ! Every rating counts and is heard
              </p>
            </div>
            <div className="row m-0">
              <div className="col-6">
                {driverData && driverData.length > 0 ? (
                  <div className="rating_header ">
                    <p className="mb-1">Rate Driver</p>
                    <div className="row mx-0 align-items-center justify-content-center border-bottom pb-2 ">
                      <div className="col-auto pl-0">
                        <img
                          src={
                            driverinfo.profilePic
                              ? driverinfo.profilePic
                              : PROFILE_IMG
                          }
                          style={{ borderRadius: "50%" }}
                          width="50"
                          height="50"
                          alt=""
                        />
                      </div>
                      <div className="col pl-0">
                        <p className="mb-0" style={{ fontSize: "13px" }}>
                          Rate your delivery experience with
                        </p>
                        <p
                          className="mb-0"
                          style={{ fontSize: "13px", color: "#c7c7c7" }}
                        >
                          {driverinfo.driverName}
                        </p>
                      </div>
                    </div>
                  </div>
                ) : (
                  ""
                )}

                {/* Dynemic Driver Rating API Call */}
                {driverData && driverData.length > 0
                  ? driverData.map((attrb, attrbIndex) => (
                    <div
                      className="col-12 p-0 reviewbox"
                      key={"attrb-index-" + attrbIndex}
                    >
                      <h6 className="mb-2">{attrb.attributeName}</h6>
                      <Rating
                        // emptySymbol="fa fa-star-o fa-2x"
                        // fullSymbol="fa fa-star fa-2x"
                        fractions={1}
                        initialRating={
                          this.state[attrb.attributeId] ||
                          attrb.attributeRating
                        }
                        emptySymbol={[1, 2, 3, 4, 5].map((n) => (
                          <span className="icon-text">{n}</span>
                        ))}
                        fullSymbol={["1", "2", "3", "4", "5"].map((n) => (
                          <span
                            style={{
                              display: "block",
                              width: "100%",
                              height: "100%",
                              background: "green",
                            }}
                            className="icon-text"
                          >
                            {n}
                          </span>
                        ))}
                        onChange={(e) =>
                          this.handlRating(attrb, driverData, e)
                        }
                      />
                    </div>
                  ))
                  : ""}

                {sellerData &&
                  sellerData.attribute &&
                  sellerData.attribute.length > 0 ? (
                  <div className="rating_header border-bottom">
                    <p className="mb-1">Rate {sellerData.storeName}</p>
                  </div>
                ) : (
                  ""
                )}

                {/* Dynemic Seller Rating API Call */}
                {sellerData &&
                  sellerData.attribute &&
                  sellerData.attribute.length > 0
                  ? sellerData.attribute.map((attrb, attrbIndex) => (
                    <div
                      className="col-12 p-0 reviewbox"
                      key={"attrb-index-" + attrbIndex}
                    >
                      <h6 className="mb-2">{attrb.attributeName}</h6>
                      <Rating
                        // emptySymbol="fa fa-star-o fa-2x"
                        // fullSymbol="fa fa-star fa-2x"
                        fractions={1}
                        initialRating={
                          this.state[attrb.attributeId] ||
                          attrb.attributeRating
                        }
                        emptySymbol={[1, 2, 3, 4, 5].map((n) => (
                          <span className="icon-text">{n}</span>
                        ))}
                        fullSymbol={["1", "2", "3", "4", "5"].map((n) => (
                          <span
                            style={{
                              display: "block",
                              width: "100%",
                              height: "100%",
                              background: "green",
                            }}
                            className="icon-text"
                          >
                            {n}
                          </span>
                        ))}
                        onChange={(e) =>
                          this.handlRating(attrb, driverData, e)
                        }
                      />
                    </div>
                  ))
                  : ""}
              </div>

              <div className="col-6">
                {/* Driver Module */}
                {driverData && driverData.length > 0 ? (
                  <Wrapper>
                    <div className="rating_header border-bottom">
                      <p className="mb-1">Review Driver</p>
                    </div>
                    <div>
                      {/* <label className="label d-block m-0 mb-1">
                        Enter Description
                      </label> */}
                      <textarea
                        placeholder="Enter Description"
                        onChange={this.handleDriverChange}
                        className="review_text"
                        value={this.state.Drivervalue}
                      />
                    </div>
                  </Wrapper>
                ) : (
                  ""
                )}

                {/* Store Module */}
                <div className="rating_header border-bottom pt-3">
                  <p className="mb-1">Review Store</p>
                </div>
                <div>
                  <textarea
                    placeholder="Enter Description"
                    onChange={this.handleSellerChange}
                    className="review_text"
                    value={this.state.Sellervalue}
                  />
                </div>
              </div>

              {/* btn Module */}
              <div className="mt-3 row col-12 position-relative">
                <NormalProgressButton
                  loading={Loading}
                  driverrating={true}
                  onClick={this.handlePostReview}
                >
                  Submit
                </NormalProgressButton>
              </div>
            </div>
          </div>
        </Model>

        <Snackbar
          type={this.state.variant}
          message={this.state.usermessage}
          open={this.state.open}
          onClose={this.handleSnackbarClose}
        />

        <style jsx>{`
          .rating_container {
            width: 770px;
            height: auto;
          }
          .trackandCancle {
            cursor: pointer;
            display: flex;
            justify-content: space-around;
            align-items: center;
          }

          .rating_container_driver {
            width: 770px;
            height: 330px;
          }

          .rating_header {
            margin-bottom: 10px;
          }

          .rating_header p {
            // // font-weight: 500;
            font-size: 1.053vw;
          }

          .avg_rating {
            font-size: 18px;
            margin: 0;
          }

          .avg_rating > i {
            color: green;
            margin-right: 10px;
          }

          .review_text {
            width: 100%;
            height: 100px;
            border: 1px solid #ccc;
            padding-left: 5px;
            border-radius: 4px;
          }

          .reviewbox {
            margin-bottom: 25px;
          }

          .reviewbox p {
            font-size: 14px;
          }
          :global(.cartProductAttrs){
            margin: 0px;
            text-transform: capitalize;
            display: block;
            color: rgb(182, 184, 206);
            font-size: 0.724vw !important;
          }
          .close_model {
            position: absolute;
            top: 15px;
            right: 10px;
            cursor: pointer;
            font-size: 0.724vw;
          }

          .close_model img {
            width: 20px;
            cursor: pointer;
          }

          .review_heading {
            font-size: 25px;
            padding-top: 15px;
            padding-bottom: 5px;
            margin: 0;
          }

          :global(.MuiDialog-paperWidthSm) {
            max-width: inherit;
          }

          :global(.MuiDialog-paperScrollPaper) {
            max-height: inherit;
          }

          .border {
            border: 0.5px solid #f0f0f1 !important;
          }

          .label {
          }

          .store_name {
            font-size: 0.922vw;
            color: rgb(0, 0, 0);
            font-weight: normal;
            text-transform: capitalize;
          }

          .grocery_price {
            // font-weight: 500;
            font-size: 1.053vw;
          }

          .roundSeperator {
            height: 8px;
            width: 8px;
            background: rgb(221, 221, 221);
            display: inline-block;
            border-radius: 50%;
            margin: 0px 5px;
          }

          .orderprice p:nth-child(1) {
            // font-weight: 500;
            font-size: 14px;
            font-family: ${FONT_FAMILY_LIGHT};
          }
          .Product_id {
            color:#A1A4BE !important;
            font-family:${FONT_FAMILY_NEWS};
          }

          .details_button{
            border: 1px solid ${THEME_COLOR};
            font-family:${FONT_FAMILY2};
            padding: 0.461vw 2.304vw;
            border-radius: 4px;
            background: white;
            color: ${BLACK_COLOR};
            font-size: 16px;
          }

          .orderprice a {
            color: ${THEME_COLOR};
            font-size: 12px;
            cursor: pointer;
            font-family: ${FONT_FAMILY_LIGHT};
          }


          .store_id {
            font-size: 0.724vw;
            color: rgb(112, 112, 112);
          }

          .mainstore_total {
            font-size: 15px;
          }

          :global(.track_storeorder) {
            font-size: 12px;
            border: 1px solid ${THEME_COLOR};
            color: ${THEME_COLOR};
            padding: 3px 20px;
            border-radius: 1px;
            // font-weight: 500;
            background: transparent;
            height: 98%;
          }

          .mainstore_total span {
            //font-weight: 600;
          }

          .store_total {
            font-size: 0.922vw;
          }

          .store_total span {
            color: #000;
            //font-weight: 600;
          }

          .prow:hover {
            cursor: pointer;
          }

          .order_date {
            font-size: 12px;
            text-align: left;
            margin: 0;
          }

          .productdetails p:nth-child(1) {
            font-size: 19px !important;
            font-family:${FONT_FAMILY2};
            margin-bottom: 5px !important;
          }

          .productdetails p:nth-child(2) {
            font-size: 0.724vw;
            color: #727272;
            font-family:${FONT_FAMILY_NEWS};
          }

          .productdetails p:nth-child(3) {
            font-size: 0.724vw;
            color: #6E6E6E;
            font-weight: inherit;
          }

          .productdetails p:nth-child(4) {
            font-size: 12px;
            color: #B6B8CE;
            font-weight: inherit;
          }

          .prodName {
            font-size: 0.987vw !important;
            //font-weight: 600 !important;
          }

          .variants {
            font-size: 0.724vw !important;
            text-transform: capitalize;
          }

          .pidText {
            font-size: 0.856vw !important;
          }

          .linkarchor {
            text-decoration: none;
            color: #000;
          }

          .productdetailprice p:nth-child(1) {
            //font-weight: 700;
            font-size: 1.053vw;
          }

          .productdetailprice p:nth-child(2) {
            // font-weight: 500;
            font-size: 12px;
            text-decoration: line-through;
            color: #999;
          }
          :global(.WebratingSec > span > span) {
            color: green;
            font-size: 10px;
            height: auto;
            margin-right: 8px;
          }
          :global(.editreview) {
            text-align: left;
            font-size: 0.724vw;
            color: green;
            text-align: end;
            padding-top: 3px;
          }
          .productCurrentStatus {
            font-size: 12px;
            text-transform: uppercase;
            font-family:${FONT_FAMILY3_REGULAR};
            text-align: center;
            color: purple;
          }

          .productCurrentStatuscancle {
            font-size: 12px;
            text-transform: uppercase;
            font-family:${FONT_FAMILY3_REGULAR};
            text-align: center;
            color: red;
          }

          .productCurrentStatussuccess {
            font-size: 12px;
            text-transform: uppercase;
            font-family:${FONT_FAMILY3_REGULAR};
            color: green;
          }

          :global(.orderAction) {
            font-size: 0.79vw;
            padding: 5px 10px;
            border: 1px solid rgb(232, 232, 232);
            border-radius: 4px;
            margin-left: 1.053vw;
          }

          :global(.orderAction.orderCancelBtn) {
            color: rgb(128, 128, 128);
            border: 1px solid rgb(128, 128, 128);
            padding: 9px 25px;
          }
          .webdiscount_price {
            font-size: 0.9vw;
            color: green;
          }
          .product_Mdiscount {
            font-size: 14px;
          }
          .itemofferTag {
            font-size: 0.79vw;
            //font-weight: 600;
            text-transform: uppercase;
            color: ${THEME_COLOR};
            padding: 3px;
            padding-right: 0px;
            background: ${WHITE_COLOR};
          }
          .orderchip {
            background: #c00ad82b;
            color: #c00ad8;
            padding: 5px;
            text-align: center;
            border-radius: 2px;
            font-size:16px;
            font-family: ${FONT_FAMILY2};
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

export default connect(mapStateToProps)(OrderList);
