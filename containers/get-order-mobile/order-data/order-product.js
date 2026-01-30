import React from "react";
import _JSXStyle from "styled-jsx/style";
import Router from "next/router";
import Rating from "react-rating";
import Head from "next/head";
import dynamic from "next/dynamic";
import Wrapper from "../../../hoc/wrapper";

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
  RIGHTARROW,
  BLACK_COLOR,
  BLACK_CROSS,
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
import {
  getPackageOrderDetails,
  getOrderSplitDetails,
  reorderApi,
} from "../../../services/order";
import TrackOrder from "../track-order";
import CustomLink from "../../../components/link/link";
// Services Components
import { getDistributorData } from "../../../lib/order/store-orders";
import { CART_URL } from "../../../fixtures/path/path";

// Dynamic import
const ReturnProduct = dynamic(() => import("./return-product"));
const GetOrderMobileReview = dynamic(()=> import("../getorder-review"));
const CancleOrder = dynamic(() => import("../../../containers/get-order-mobile/cancle-order"));
const MainDrawer = dynamic(() => import("../../../components/Drawer/Drawer"),{ ssr: false });

// Moment Js Components
import moment from "moment";
import { FONT_FAMILY_LIGHT } from "../../../lib/config";
import { FONT_FAMILY2 } from "../../../lib/config";
import { FONT_FAMILY_IM } from "../../../lib/config";

class OrderProduct extends React.Component {
  state = {
    UpdatedTime: "",
    OrderData: [],
    trackorder: false,
    isLoaded: false,
    userReview: false,
    cancelOrder: false,
    returnDrawer: false
  };
  handleOpenReturn = () => {
    this.setState({ returnDrawer: true })
  }
  handleCloeReturn = () => {
    this.setState({ returnDrawer: false })
  }
  componentDidMount() {
    const { SelectedProduct } = this.props;

    let TrackingDate =
      SelectedProduct && SelectedProduct.status
        ? SelectedProduct.status.updatedOnTimeStamp
        : "";

    let dateString = moment.unix(TrackingDate).format("Do MMM YYYY, h:mm a");
    this.setState({ UpdatedTime: dateString });

    SelectedProduct && SelectedProduct.packageId
      ? this.handlePackageDetails()
      : this.handleOrderDetails();
  }

  // If Package Id is not there then this Function will Call
  handleOrderDetails = () => {
    const { SelectedProduct } = this.props;

    getOrderSplitDetails(SelectedProduct.productOrderId)
      .then((data) => {
        const { orderStatus } = data.data.data;
        this.setState({
          OrderData: data && data.data && data.data.data,
          isLoaded: true,
          orderTrackingData: orderStatus,
        });
      })
      .catch((err) => {
        this.setState({ OrderData: [] });
      });
  };

  // If Package Id is there then this Function will Call
  handlePackageDetails = () => {
    const { SelectedProduct } = this.props;

    getPackageOrderDetails(
      SelectedProduct.packageId,
      SelectedProduct.productOrderId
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

  // Open / Close Tracker Drawer
  handleTrackDrawer = () => {
    this.setState({
      trackorder: !this.state.trackorder,
    });
  };

  // Cancel Order Module
  handleCancelProduct = () => {
    this.setState({
      cancelOrder: !this.state.cancelOrder,
    });
  };

  // Open Review Drawer
  closeReviewModal = () => {
    this.setState({ userReview: false });
  };

  // Close Review Drawer
  openReviewModal = (data) => {
    this.setState({ userReview: true, ratingProduct: data });
  };

  // Reorder Single Product Module
  handleReorder = () => {
    const { OrderData } = this.state;

    let payload = {
      orderId:
        OrderData &&
        OrderData.products &&
        OrderData.products[0] &&
        OrderData.products[0].productOrderId,
      type: "productOrder",
    };

    reorderApi(payload)
      .then((data) => {
        Router.push("/" + CART_URL);
      })
      .catch((err) => { });
  };

  render() {
    const {
      classes,
      OrderSplit,
      SelectedProduct,
      splitProduct,
      SelectedProductIndex,
      locale
    } = this.props;
    const { OrderData, isLoaded } = this.state;
    const currency = SelectedProduct ? SelectedProduct.currencySymbol || DEFAULT_CURRENCY_SYMBOL : DEFAULT_CURRENCY;

    let STATUS_PACK_1 = [NEW, ACCEPTED, PACKED, READY_FOR_PICKUP, IN_DISPATCH];

    const { deliveryAddress, orderAccounting, billingAddress } =
      OrderData || {};

    let singlePrice =
      OrderData && OrderData.products && OrderData.products[0]
        ? OrderData.products[0]
        : {};

    return  (
            <Wrapper>
              <Head>
                <link
                  rel="stylesheet"
                  href="https://use.fontawesome.com/releases/v5.8.1/css/all.css"
                />
              </Head>

              <div className="detail_container">
                {/* Header Sections */}
                <div className="col-12 py-3 border-bottom sticky-filter-header">
                  <div className="row filterContainer align-items-center pr-0 mx-0">
                    <div className="col-3 pl-0 text-left">
                      <a>
                        <Image
                          src={RIGHTARROW}
                          onClick={this.props.onClose}
                          className="filterIcons"
                          style={{ height: "13px" }}
                          priority
                        />
                      </a>
                    </div>
                    <div className="col-6 text-center pl-0 pr-0">
                      <h6 className="title m-0">
                        {SelectedProduct && SelectedProduct.productOrderId
                          ? `${`${SelectedProduct.productOrderId}`}`
                          : OrderData && OrderData.childStoreOrderId
                            ? `${"S.Order Id"}: ${OrderData.childStoreOrderId} `
                            : `${"PO Id"}: ${SelectedProduct.packageId} `}
                      </h6>
                    </div>
                    <div className="col-3 text-right pr-0"></div>
                  </div>
                </div>

                {isLoaded  ? (
                  <Wrapper>
                    {/* Body Module */}
                    {OrderData && OrderData.products
                      ? OrderData.products.map((data, index) => (
                        <CustomLink
                          href={`/product/${data.name.replace(
                            /\//g,
                            "-"
                          )}?pid=${data.productId}&cpid=${data.centralProductId
                            }`}
                          as={
                            `/product/${data.name.replace(/\//g, "-")}?pid=${data.productId
                              }`
                              .replace(/%20/g, "")
                              .replace(/,/g, "")
                              .replace(/ /g, "-") +
                            `&cpid=${data.centralProductId}`
                          }
                        >
                          <div className="box_card" key={index}>
                            {OrderData &&
                              OrderData.status &&
                              OrderData.status.status == 3 ? (
                              ""
                            ) : splitProduct ? (
                              <div className="mx-0 pb-2 row align-items-center border_dotted">
                                <div className="col-1">
                                  <i className="fas fa-box-open box_icon"></i>
                                </div>
                                <div className="col-10">
                                  <h6 className="m-0 box_title">
                                    Box {SelectedProductIndex + 1}
                                  </h6>
                                  <p className="m-0 packge_id">
                                    {data.packageId
                                      ? `PID : ${data.packageId}`
                                      : ""}
                                  </p>
                                </div>
                              </div>
                            ) : data.status &&
                              data.status.status > ACCEPTED ? (
                              <div className="mx-0 pb-2 row align-items-center border_dotted">
                                <div className="col-1">
                                  <i className="fas fa-box-open box_icon"></i>
                                </div>
                                <div className="col-10">
                                  <h6 className="m-0 box_title">Box</h6>
                                  <p className="m-0 packge_id">
                                    {data.packageId
                                      ? `PID : ${data.packageId}`
                                      : ""}
                                  </p>
                                </div>
                              </div>
                            ) : (
                              ""
                            )}

                            {/* Product Data Module */}
                            <div className="py-3 col-12 border-bottom single-product">
                              <div className="m-0 row">
                                <div className="p-0 text-center  singleImageSection">
                                  <Image
                                    src={
                                      data && data.images
                                        ? data.images.medium ||
                                        data.images.large ||
                                        data.images.extraLarge ||
                                        data.images.small
                                        : ""
                                    }
                                    style={{
                                      width: "100%",
                                      // height: "auto",
                                      // maxWidth: "100%",
                                      // maxHeight: "100%",
                                      objectFit: "contain",
                                      aspectRatio:"2/1",
                                    }}
                                    alt={
                                      data &&
                                      data.images &&
                                      data.images.altText
                                    }
                                    priority
                                  />
                                </div>
                                <div className="pr-0 pt-2">
                                  <p className="m-0 innerpro_name">
                                    {data && data.name}
                                  </p>

                                  {/* Size && Color Module */}
                                  <div className="d-flex">
                                    {data.attributes &&
                                      data.attributes.map(
                                        (attrData, attrIndex) =>
                                          attrData.value &&
                                            (attrData.value.length > 0 ||
                                              attrData.value > 0) ? (
                                                <>
                                                <span className="cartProductAttrs">
                                                  <span className="cartProductAttDetails">
                                                    <span className="">{attrData.attrname}</span>:{" "}
                                                    <span title={attrData.value}>{attrData.value}</span>
                                                  </span>
                                                  <span className="dotClass">●</span>
                                                </span>{" "}
                                              </>
                                          ) : (
                                            ""
                                          )
                                      )}
                                  </div>

                                  <div className="store_name">
                                    <span className="text_lite">{locale?.productsold}:</span>{" "}
                                    <span style={{ color: THEME_COLOR }}>
                                    {this.props.selectedStoreName}
                                    </span>
                                  </div>

                                  {/* <p className="m-0 variants">
                                    Quantity :{" "}
                                    {data.quantity ? (
                                      <span>
                                        {data.quantity.value}{" "}
                                        {data.quantity.unit}
                                      </span>
                                    ) : (
                                      0
                                    )}
                                  </p> */}

                                  <p className="m-0 variants pt-1">
                                  {locale?.Quantity}:{" "}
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
                          </div>
                        </CustomLink>
                      ))
                      : ""}

                    {/* Product Shipped Along with Module */}
                    {OrderData &&
                      OrderData &&
                      OrderData.alongWith &&
                      OrderData.alongWith.length > 0 ? (
                      <p className="col-12 m-0 along_header">
                        {locale?.Shippedalongwith} :
                      </p>
                    ) : (
                      ""
                    )}

                    {OrderData &&
                      OrderData &&
                      OrderData.alongWith &&
                      OrderData.alongWith.length > 0
                      && OrderData.alongWith.map((alongData, index) => (
                        <div
                          key={index}
                          className="py-3 col-12 border-bottom"
                        >
                          <CustomLink
                            href={`/product/${alongData.name.replace(
                              /\//g,
                              "-"
                            )}?pid=${alongData.productId}&cpid=${alongData.centralProductId
                              }`}
                            as={
                              `/product/${alongData.name.replace(
                                /\//g,
                                "-"
                              )}?pid=${alongData.productId}`
                                .replace(/%20/g, "")
                                .replace(/,/g, "")
                                .replace(/ /g, "-") +
                              `&cpid=${alongData.centralProductId}`
                            }
                          >
                            <div className="m-0 row">
                              <div className="p-0 text-center col-2">
                                <Image
                                  src={
                                    alongData && alongData.images
                                      ? alongData.images.medium ||
                                      alongData.images.large ||
                                      alongData.images.extraLarge ||
                                      alongData.images.small
                                      : ""
                                  }
                                  style={{
                                    width: "auto",
                                    height: "70px",
                                    maxWidth: "100%",
                                    maxHeight: "100%",
                                    objectFit: "contain",
                                  }}
                                  alt={
                                    alongData &&
                                    alongData.images &&
                                    alongData.images.altText
                                  }
                                  priority
                                />
                              </div>
                              <div className="pr-0 col">
                                <p className="m-0 innerpro_name">
                                  {alongData && alongData.name}
                                </p>

                                {/* Product id Module */}
                                <p className="m-0 pro_id">
                                  {locale?.ProductId} : {alongData.productId}
                                </p>

                                {/* Size && Color Module */}
                                {alongData.attributes &&
                                  alongData.attributes.map(
                                    (attrData, attrIndex) =>
                                      attrData.value &&
                                        (attrData.value.length > 0 ||
                                          attrData.value > 0) ? (
                                        <span className="cartProductAttrs">
                                          <span>{attrData.attrname}</span>:{" "}
                                          <span>{attrData.value}</span>{" "}
                                          {attrIndex <
                                            alongData.attributes.length - 1 ? (
                                            <span className="roundSeperator"></span>
                                          ) : (
                                            ""
                                          )}{" "}
                                        </span>
                                      ) : (
                                        ""
                                      )
                                  )}

                                <p className="m-0 variants">
                                  {locale?.Quantity} :{" "}
                                  {alongData.quantity ? (
                                    <span>
                                      {alongData.quantity.value}{" "}
                                      {alongData.quantity.unit}
                                      (s)
                                    </span>
                                  ) : (
                                    0
                                  )}
                                </p>

                                {/* Cartonn // Quantitlty Module */}
                                {getUserType() == DISTRIBUTOR_TYPE
                                  ? getDistributorData(
                                    alongData.quantity,
                                    alongData.accounting,
                                    alongData.packaging
                                  )
                                  : ""}
                              </div>
                            </div>
                          </CustomLink>
                        </div>
                      ))
                      }

                    {/* Track Order Module */}
                    <div className="py-3 col-12 border-bottom">
                      <h6 className="mb-2 trackshipment">
                        {locale?.TrackShipment}{" "}
                        {OrderData.partnerDetails &&
                          OrderData.partnerDetails.trackingId ? (
                          <span>
                            (
                            {OrderData.partnerDetails &&
                              OrderData.partnerDetails.trackingId
                              ? OrderData.partnerDetails.trackingId
                              : ""}
                            )
                          </span>
                        ) : (
                          ""
                        )}
                      </h6>
                      <div
                        className="row align-items-center"
                        onClick={this.handleTrackDrawer}
                      >
                        <div className="col-10">
                          {OrderData.status &&
                            OrderData.status.status &&
                            STATUS_PACK_1.includes(OrderData.status.status) ? (
                            <div>
                              <p className="m-0 productCurrentStatus">
                                {OrderData && OrderData.status
                                  ? OrderData.status.statusText
                                  : ""}
                              </p>
                              <p className="m-0 order_dec">
                                {this.state.UpdatedTime}
                              </p>
                            </div>
                          ) : (
                            ""
                          )}
                          {OrderData.status &&
                            OrderData.status.status == 0 ? (
                            <div>
                              <p className="m-0 productCurrentStatuscancle">
                                {OrderData && OrderData.status
                                  ? OrderData.status.statusText
                                  : ""}
                              </p>
                              <p className="m-0 order_dec">
                                {this.state.UpdatedTime}
                              </p>
                            </div>
                          ) : (
                            ""
                          )}
                          {/* Cancel Order  */}
                          {OrderData.status &&
                            OrderData.status.status == CANCELLED ? (
                            <div>
                              <p className="m-0 productCurrentStatuscancle">
                                {OrderData && OrderData.status
                                  ? OrderData.status.statusText
                                  : ""}
                              </p>
                              <p className="m-0 order_dec">
                                {this.state.UpdatedTime}
                              </p>
                            </div>
                          ) : (
                            ""
                          )}

                          {/* Completed Order */}
                          {OrderData.status &&
                            OrderData.status.status == COMPLETED ? (
                            <div>
                              <p className="m-0 productCurrentStatussuccess">
                                {OrderData && OrderData.status
                                  ? OrderData.status.statusText
                                  : ""}
                              </p>
                              <p className="m-0 order_dec">
                                {this.state.UpdatedTime}
                              </p>
                            </div>
                          ) : (
                            ""
                          )}
                        </div>
                        <div className="col-2 text-right">
                          <Image src={Chevron_Left} priority/>
                        </div>
                      </div>
                    </div>

                    {/* Rating and Review Module */}
                    {OrderData &&
                      OrderData.products &&
                      OrderData.products.length > 0
                      && OrderData.products.map((data) => (
                        <div className="m-0 row align-items-center">
                          <div className="col-7 pr-0">
                            {data.status &&
                              data.status.status == COMPLETED ? (
                              <div className="ratingSecproduct">
                                <Rating
                                  emptySymbol="fa fa-star-o"
                                  fullSymbol="fa fa-star-o"
                                  initialRating={convertToFloat(
                                    data.rattingData &&
                                    data.rattingData.rating,
                                    1
                                  )}
                                  readonly={"true"}
                                  onChange={(rate) =>
                                    this.handlRating(rate, data)
                                  }
                                />
                              </div>
                            ) : (
                              ""
                            )}
                          </div>
                          <div className="col-5 text-right pl-0">
                            {data.status &&
                              data.status.status == COMPLETED ? (
                              data.rattingData.isRated == false ? (
                                <div
                                  onClick={this.openReviewModal.bind(
                                    this,
                                    data
                                  )}
                                >
                                  <p className="m-0 user_review">
                                    {locale?.WriteReview}
                                  </p>
                                </div>
                              ) : (
                                <p
                                  className="m-0 user_review"
                                  onClick={this.openReviewModal.bind(
                                    this,
                                    data
                                  )}
                                >
                                  {locale?.EditReview}
                                </p>
                              )
                            ) : (
                              ""
                            )}
                          </div>
                        </div>
                      ))
                      }

                    {/* return flow */}
                    {/* {singlePrice.status &&
                      singlePrice.status.status == COMPLETED && singlePrice?.returnPolicy?.isReturn && (moment().unix() <  singlePrice?.returnApplicable) ?
                      <div className="col-12">
                        <div className="return_module" onClick={this.handleOpenReturn}>
                          <div className="row align-items-center">
                            <div className="col-10">
                              <h6 className="return_product">Return Product</h6>
                                <span className="text-right d-flex returnAvaliable">
                                  <span>
                                    Return Available Till : {" "}
                                  </span>
                                  <span>
                                    {moment.unix(singlePrice?.returnApplicable).format("Do MMM YYYY")}
                                  </span>
                                </span>
                            </div>
                            <div className="col-2 text-right">
                              <Image src={Chevron_Left} />
                            </div>
                          </div>
                        </div>
                      </div>
                      : ""} */}

                    {/* Address Module  */}
                    {deliveryAddress ? (
                      <Wrapper>
                        {OrderData.deliveryType == 2 ? (
                          <>
                            <div className="col-12 bg-white py-2 border-bottom">
                              <div className="row align-items-center">
                                <div className="col-12 order_id_main_selected">
                                  {locale?.PickupAddress}
                                </div>
                                <div className="col-12">
                                  <p className="m-0 py-1  selected-order-delivery-name">
                                    {OrderData &&
                                      OrderData.pickupAddress &&
                                      OrderData.pickupAddress.name}
                                  </p>
                                </div>
                                <div className="col-12">
                                  {/* <p className="m-0 py-1 text_lite selected-order-delivery-name">
                                    {OrderData &&
                                      OrderData.pickupAddress &&
                                      OrderData.pickupAddress.addLine1}{" "}
                                    {OrderData &&
                                      OrderData.pickupAddress &&
                                      OrderData.pickupAddress.locality}
                                  </p> */}
                                  {OrderData.pickupAddress.emiratesCountryId == "971" ? (
                                    <p className="m-0 py-1 text_lite">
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
                                    <p className="m-0 py-1 text_lite">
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
                                </div>

                                {OrderData.pickupAddress.landmark && OrderData.pickupAddress.landmark.length > 0 ? (
                                  <div className="col-12 py-1">
                                    <span className="selected-order-phone">{locale?.Landmark}:</span>{" "}
                                    <span className="text_lite">
                                      {OrderData &&
                                        OrderData.pickupAddress &&
                                        OrderData.pickupAddress
                                          .landmark}
                                    </span>
                                  </div>
                                ) : (
                                  ""
                                )}
                                <div className="col-12 py-1">
                                  <span className="selected-order-phone">{locale?.Phone}:</span>{" "}
                                  <span className="text_lite">
                                    {OrderData &&
                                      OrderData.pickupAddress &&
                                      OrderData.pickupAddress
                                        .mobileNumberCode}{" "}
                                    {OrderData &&
                                      OrderData.pickupAddress &&
                                      OrderData.pickupAddress.mobileNumber}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </>
                        ) : (
                          <>
                            <div className="col-12 bg-white py-2 border-bottom">
                              <div className="row align-items-center">
                                <div className="col-12 order_id_main_selected">
                                  {locale?.DeliveryAddress}
                                </div>
                                <div className="col-12">
                                  <p className="m-0 py-1  selected-order-delivery-name">
                                    {OrderData &&
                                      OrderData.deliveryAddress &&
                                      OrderData.deliveryAddress.name}
                                  </p>
                                </div>
                                <div className="col-12">
                                  {/* <p className="m-0 py-1 text_lite selected-order-delivery-name">
                                    {OrderData &&
                                      OrderData.deliveryAddress &&
                                      OrderData.deliveryAddress.addLine1}{" "}
                                    {OrderData &&
                                      OrderData.deliveryAddress &&
                                      OrderData.deliveryAddress.locality}
                                  </p> */}
                                  {OrderData.deliveryAddress.emiratesCountryId == "971" ? (
                                    <p className="m-0 py-1 text_lite">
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
                                        {OrderData.deliveryAddress.city && OrderData.deliveryAddress.city.length > 0
                                        ? (
                                          <>
                                            {OrderData.deliveryAddress.city},{" "}
                                          </>
                                        )
                                        : ""}
                                        {OrderData.deliveryAddress.emiratesRegionName && OrderData.deliveryAddress.emiratesRegionName.length > 0
                                        ? (
                                          <>
                                            {OrderData.deliveryAddress.emiratesRegionName},{" "}
                                          </>
                                        )
                                        : ""}
                                        {OrderData.deliveryAddress.postCode && OrderData.deliveryAddress.postCode.length > 0
                                        ? (
                                          <>
                                            {OrderData.deliveryAddress.postCode},{" "}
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
                                  ) : (
                                    <p className="m-0 py-1 text_lite">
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
                                  )}
                                </div>
                                {OrderData.deliveryAddress.landmark && OrderData.deliveryAddress.landmark.length > 0 ? (
                                  <div className="col-12 py-1">
                                    <span className="selected-order-phone">{locale?.Landmark}:</span>{" "}
                                    <span className="text_lite">
                                      {OrderData &&
                                        OrderData.deliveryAddress &&
                                        OrderData.deliveryAddress
                                          .landmark}
                                    </span>
                                  </div>
                                ) : (
                                  ""
                                )}
                                <div className="col-12 py-1">
                                  <span className="selected-order-phone">{locale?.Phone}:</span>{" "}
                                  <span className="text_lite">
                                    {OrderData &&
                                      OrderData.deliveryAddress &&
                                      OrderData.deliveryAddress
                                        .mobileNumberCode}{" "}
                                    {OrderData &&
                                      OrderData.deliveryAddress &&
                                      OrderData.deliveryAddress.mobileNumber}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </>
                        )}
                        <div className="col-12 bg-white py-2">
                          <div className="row align-items-center">
                            <div className="col-12 order_id_main_selected">
                              {locale?.BillingAddress}
                            </div>
                            <div className="col-12">
                              <p className="m-0 py-1  selected-order-delivery-name">
                                {OrderData &&
                                  OrderData.billingAddress &&
                                  OrderData.billingAddress.name}
                              </p>
                            </div>
                            <div className="col-12">
                              {OrderData.billingAddress.emiratesCountryId == "971" ? (
                                <p className="m-0 py-1 text_lite">
                                  {OrderData.billingAddress.flatNumber && OrderData.billingAddress.flatNumber.length > 0
                                    ? (
                                      <>
                                        {OrderData.billingAddress.flatNumber},{" "}
                                      </>
                                    )
                                    : ""}
                                  {OrderData.billingAddress.addLine1 && OrderData.billingAddress.addLine1.length > 0
                                    ? (
                                      <>
                                        {OrderData.billingAddress.addLine1},{" "}
                                      </>
                                    )
                                    : ""}
                                    {OrderData.billingAddress.city && OrderData.billingAddress.city.length > 0
                                    ? (
                                      <>
                                        {OrderData.billingAddress.city},{" "}
                                      </>
                                    )
                                    : ""}
                                    {OrderData.billingAddress.emiratesRegionName && OrderData.billingAddress.emiratesRegionName.length > 0
                                    ? (
                                      <>
                                        {OrderData.billingAddress.emiratesRegionName},{" "}
                                      </>
                                    )
                                    : ""}
                                    {OrderData.billingAddress.postCode && OrderData.billingAddress.postCode.length > 0
                                    ? (
                                      <>
                                        {OrderData.billingAddress.postCode},{" "}
                                      </>
                                    )
                                    : ""}
                                    {OrderData.billingAddress.country && OrderData.billingAddress.country.length > 0
                                    ? (
                                      <>
                                        {OrderData.billingAddress.country}
                                      </>
                                    )
                                    : ""}.
                                </p>
                              ) : (
                                <p className="m-0 py-1 text_lite">
                                    {OrderData.billingAddress.flatNumber && OrderData.billingAddress.flatNumber.length > 0
                                    ? (
                                      <>
                                        {OrderData.billingAddress.flatNumber},{" "}
                                      </>
                                    )
                                    : ""}
                                    {OrderData.billingAddress.addLine1 && OrderData.billingAddress.addLine1.length > 0
                                    ? (
                                      <>
                                        {OrderData.billingAddress.addLine1},{" "}
                                      </>
                                    )
                                    : ""}
                                  {OrderData.billingAddress.locality && OrderData.billingAddress.locality.length > 0
                                    ? (
                                      <>
                                        {OrderData.billingAddress.locality},{" "}
                                      </>
                                    )
                                    : ""}
                                    {OrderData.billingAddress.city && OrderData.billingAddress.city.length > 0
                                    ? (
                                      <>
                                        {OrderData.billingAddress.city},{" "}
                                      </>
                                    )
                                    : ""}
                                    {OrderData.billingAddress.state && OrderData.billingAddress.state.length > 0
                                    ? (
                                      <>
                                        {OrderData.billingAddress.state},{" "}
                                      </>
                                    )
                                    : ""}
                                    {OrderData.billingAddress.pincode && OrderData.billingAddress.pincode.length > 0
                                    ? (
                                      <>
                                        {OrderData.billingAddress.pincode},{" "}
                                      </>
                                    )
                                    : ""}
                                    {OrderData.billingAddress.country && OrderData.billingAddress.country.length > 0
                                    ? (
                                      <>
                                        {OrderData.billingAddress.country}
                                      </>
                                    )
                                    : ""}.
                                </p>
                              )}
                            </div>
                            {OrderData.billingAddress.landmark && OrderData.billingAddress.landmark.length > 0 ? (
                              <div className="col-12 py-1">
                                <span className="selected-order-phone">{locale?.Landmark}:</span>{" "}
                                <span className="text_lite">
                                  {OrderData &&
                                    OrderData.billingAddress &&
                                    OrderData.billingAddress
                                      .landmark}
                                </span>
                              </div>
                            ) : (
                              ""
                            )}
                            <div className="col-12 py-1">
                              <span className="selected-order-phone">{locale?.Phone}:</span>{" "}
                              <span className="text_lite">
                                {OrderData &&
                                  OrderData.billingAddress &&
                                  OrderData.billingAddress
                                    .mobileNumberCode}{" "}
                                {OrderData &&
                                  OrderData.billingAddress &&
                                  OrderData.billingAddress.mobileNumber}
                              </span>
                            </div>
                          </div>
                        </div>
                      </Wrapper>
                    ) : (
                      ""
                    )}

                    {/* Pricing Module */}
                    <div className="pt-2 price_module">
                      <p className="mx-3  m-0 address_title pb-2">
                        {locale?.priceDetails}
                      </p>
                      <div className="">
                        <div className="col-12 cart_box">
                          <div>
                            <div className="py-1 row cart_pricing">
                              <div className="col-6 text-left">
                                <p className="m-0 main_subtotal">
                                  {locale?.Subtotal}
                                </p>
                              </div>
                              <div className="col-6 text-right">
                                <p className="m-0">
                                {currency}{" "}
                                  {convertToFloat(
                                    OrderData.accounting &&
                                    OrderData.accounting.finalUnitPrice,
                                    2
                                  )}
                                </p>
                              </div>
                            </div>

                            {/* Shipping fees Module */}
                            <div className="col-12 px-0">
                              <div className="row mx-0">
                                <div className="col-6 text-left px-0">
                                  <p className="m-0 selected-order-billing">
                                    {locale?.ShippingFees}
                                  </p>
                                </div>
                                <div className="col-6 text-right px-0">
                                  <p className="m-0 selected-order-billing">
                                    {`${OrderData.accounting.deliveryFee === 0
                                      ? "Free"
                                      : OrderData.accounting.currencyCode
                                      } ${convertToFloat(
                                        OrderData.accounting &&
                                        OrderData.accounting
                                          .deliveryFee,
                                        2
                                      )}`}
                                  </p>
                                </div>
                              </div>
                            </div>

                            {/* Shipping Fees Module */}
                            {/* <div className="py-1 row cart_pricing">
                              <div className="col-6 text-left">
                                <p className="m-0">Delivery Fees</p>
                              </div>
                              <div className="col-6 text-right">
                                <p className="m-0">
                                  {currency}
                                  {convertToFloat(
                                    OrderData && OrderData.accounting
                                      ? OrderData.accounting.deliveryFee
                                      : "0",
                                    2
                                  )}
                                </p>
                              </div>
                            </div> */}

                            {/* Tax Module */}
                            {/* {singlePrice ? (
                              singlePrice.singleUnitPrice &&
                                singlePrice.singleUnitPrice.tax &&
                                singlePrice.singleUnitPrice.tax.length > 0 ? (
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
                            )} */}

                            {singlePrice
                              ? singlePrice.singleUnitPrice &&
                                singlePrice.singleUnitPrice.tax
                                ? singlePrice.singleUnitPrice.tax.map(
                                  (producttax) => (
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
                                              producttax &&
                                              producttax.totalValue,
                                              2
                                            )}
                                          </p>
                                        </div>
                                      </div>
                                    </Wrapper>
                                  )
                                )
                                : ""
                              : ""}
                          </div>

                          {/* Order Total Module */}
                          {/* <div className="p-0 mb-2 mx-3 cart_Total">
                            <div className="py-2 border_both row">
                              <div className="col-6 p-0 text-left">
                                <p className="m-0">Total After tax</p>
                              </div>
                              <div className="col-6 p-0 text-right">
                                <p className="m-0">
                                  {currency}{" "}
                                  {convertToFloat(
                                    singlePrice && singlePrice.singleUnitPrice
                                      ? singlePrice.singleUnitPrice.subTotal
                                      : "",
                                    2
                                  )}
                                </p>
                              </div>
                            </div>
                          </div> */}

                          {/* Saving Module */}
                          {/* {convertToFloat(
                            OrderData && OrderData.singleUnitPrice
                              ? OrderData.singleUnitPrice.offerDiscount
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
                                    OrderData &&
                                    OrderData.singleUnitPrice &&
                                    OrderData.singleUnitPrice.offerDiscount,
                                    2
                                  )}
                                </p>
                              </div>
                            </div>
                          ) : (
                            ""
                          )} */}

                          {OrderData.accounting &&
                            OrderData.accounting.offerDiscount &&
                            OrderData.accounting.offerDiscount > 0 ? (
                            <div className="row py-1 cart_pricing total_saving">
                              <div className="col-6 text-left">
                                <p className="m-0 youSavedCaption youSavedAmount">
                                {locale?.youSavings}
                                </p>
                              </div>
                              <div className="col-6 text-right">
                                <p className="m-0 youSavedAmount">
                                  {currency}{" "}
                                  {convertToFloat(OrderData.accounting.offerDiscount, 2)}
                                </p>
                              </div>
                            </div>
                          ) : (
                            <div className="row py-1 cart_pricing total_saving">
                              <div className="col-6 text-left">
                                <p className="m-0 youSavedCaption youSavedAmount">
                                  {locale?.YouSaved}
                                </p>
                              </div>
                              <div className="col-6 text-right">
                                <p className="m-0 youSavedAmount">
                                  {currency}{" "}
                                  {convertToFloat(OrderData.accounting.offerDiscount, 2)}
                                </p>
                              </div>
                            </div>
                          )}

                          {/* Promo Discount Module */}
                          {OrderData &&
                            OrderData.accounting &&
                            OrderData.accounting.promoDiscount > 0 ? (
                            <div className="py-1 row cart_pricing total_saving">
                              <div className="col-6 text-left">
                                <p className="m-0 youSavedCaption youSavedAmount">
                                  {locale?.PromoDiscount}
                                </p>
                              </div>
                              <div className="col-6 text-right">
                                <p className="m-0 youSavedAmount">
                                  {currency}{" "}
                                  {convertToFloat(
                                    OrderData &&
                                    OrderData.accounting &&
                                    OrderData.accounting.promoDiscount,
                                    2
                                  )}
                                </p>
                              </div>
                            </div>
                          ) : (
                            ""
                          )}

                           <div className="p-0 mb-2 mx-3 cart_Total">
                            <div className="py-2 border_both row">
                              <div className="col-6 p-0 text-left">
                                <p className="m-0">{locale?.Total}</p>
                              </div>
                              <div className="col-6 p-0 text-right">
                                <p className="m-0">
                                  {currency}{" "}
                                  {convertToFloat(
                                    OrderData.accounting &&
                                    OrderData.accounting.finalTotal,
                                    2
                                  )}
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {OrderData &&
                      OrderData.status &&
                      OrderData.status.status == 1 || OrderData.status.status == 0 ? (
                      <div
                        className="col-12 cancel_btn py-3"
                        onClick={() => this.handleCancelProduct()}
                      >
                        {locale?.CancelOrder}
                      </div>
                    ) : (
                      ""
                    )}

                    {OrderData &&
                      OrderData.status &&
                      OrderData.status.status == 3 ? (
                      <div
                        className="col-12 reorder_btn py-3"
                        onClick={() => this.handleReorder()}
                      >
                        {locale?.Reorder}
                      </div>
                    ) : (
                      ""
                    )}
                  </Wrapper>
                ) : (
                  <Wrapper>
                     {[...Array(4)].map((item) => (
                      <div className={"col-12"} key={item}>
                        <div style={{ aspectRatio: "1/1" }} className="w-100 animate" />
                        <span className="animate mt-2 d-inline-block" style={{ height: 50, width: "100%", borderRadius: 5 }} />
                      </div>
                    ))}
                   
                  </Wrapper>
                )}
              </div>

              {/* Cancel Order Module */}
              <MainDrawer
                open={this.state.cancelOrder}
                onClose={this.handleCancelProduct}
              >
                <CancleOrder
                  onClose={this.handleCancelProduct}
                  storeproduct={false}
                  selectedOrder={OrderData}
                />
              </MainDrawer>
              <MainDrawer
                open={this.state.returnDrawer}
                onClose={this.handleCloeReturn}
              >
                <ReturnProduct
                  onClose={this.handleCloeReturn}
                  OrderData={OrderData}
                  splitProduct={this.props.splitProduct}
                  selectedStoreName={this.props.selectedStoreName}
                />
              </MainDrawer>
              {/* Tracking Order Module */}
              <MainDrawer
                open={this.state.trackorder}
                onClose={this.handleTrackDrawer}
              >
                <TrackOrder
                  selectedOrderForTrack={this.state.orderTrackingData}
                  onClose={this.handleTrackDrawer}
                  splitProduct={this.props.splitProduct}
                  SelectedProduct={this.props.SelectedProduct}
                  SelectedProductIndex={this.props.SelectedProductIndex}
                  locale={locale}
                />
              </MainDrawer>

              {/* Review Drawer */}
              <MainDrawer
                onClose={this.closeReviewModal}
                open={this.state.userReview}
              >
                <GetOrderMobileReview
                  ratingProduct={this.state.ratingProduct}
                  handleOrder={this.handleOrder}
                  onClose={this.closeReviewModal}
                  orderreview={true}
                  productRating={true}
                />
              </MainDrawer>

              <style jsx>{`
                .detail_container {
                  width: 100vw;
                  height: 100vh;
                }
                .trackshipment {
                  font-family:${FONT_FAMILY2};
                  font-size:18px;
                }
                .commonclass {
                  font-family:${FONT_FAMILY2};
                  font-size:18px;
                }

                .cancel_btn {
                  color: #fc0b1e;
                  font-size: 16px;
                }

                .selected-order-delivery-name {
                  font-size: 13px;
                  color:#2F2F2F;
                  font-family:${FONT_FAMILY_IM};
                }

                .selected-order-phone {
                  font-size: 13px;
                  font-family:${FONT_FAMILY_LIGHT};
                  color: #2F2F2F;
                }

                .order_id_main_selected {
                  font-size: 18px;
                  color: ${BLACK_COLOR};
                  font-family:${FONT_FAMILY2};
                }
                .order_id_main_selected_date {
                  font-size: 13px;
                  font-weight: 400;
                  color: ${BLACK_COLOR};
                }

                .reorder_btn {
                  color: ${THEME_COLOR};
                  font-size: 16px;
                  // font-weight: 500;
                }

                .box_card {
                  padding-top: 60px;
                }

                .border_dotted {
                  border-bottom: 1px dotted #000;
                }

                .product_cancel {
                  color: red !important;
                }

                .box_icon {
                  font-size: 17px;
                  color: red;
                }

                .box_title {
                  font-size: 17px;
                }

                .innerpro_name {
                  font-size: 14px;
                  font-family:${FONT_FAMILY_LIGHT};
                }

                .text_lite{
                  color: #2F2F2F;
                  font-family:${FONT_FAMILY_LIGHT};
                }

                .address_title {
                  font-family:${FONT_FAMILY2};
                  font-size: 18px;
                  color: #000000;
                }

                .ratingSecproduct :global(span) {
                  font-size: 30px;
                  
                  margin-right: 5px;
                  color: green;
                }

                .user_review {
                  font-size: 14px;
                  color: #393d7f;
                }

                .order_tracking h6 {
                  font-size: 14px;
                }
                .return_product{
                  font-size: 15px;
                  //font-weight: 700;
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

                .selected-order-phoneNumber {
                  font-size: 13px;
                  font-weight: 400;
                  font-family: "Poppins";
                  color: #0000ff;
                }

                .productCurrentStatus {
                  font-family:${FONT_FAMILY_IM};
                  font-size: 13px;
                  text-transform: uppercase;
                  text-align: left;
                  color: purple;
                }

                .productCurrentStatuscancle {
                  font-family:${FONT_FAMILY_IM};
                  font-size: 13px;
                  text-align: left;
                  color: ${THEME_COLOR};
                }

                .productCurrentStatussuccess {
                  font-family:${FONT_FAMILY_IM};
                  font-size: 13px;
                  text-transform: uppercase;
                  text-align: left;
                  color: green;
                }

                .pro_id,
                .variants,
                .cartProductAttrs {
                  color: #9599B9;
                  font-family:${FONT_FAMILY_LIGHT};
                  font-size: 12px;
                }

                .dotClass{
                  color: #9599B9;
                }
                :global(.cartProductAttrs:last-child .dotClass){
                  display:none;
                }
    
                :global(.cartProductAttrs .cartProductAttDetails){
                  padding: 0px 5px;
                }
    
                :global(.cartProductAttrs:first-child .cartProductAttDetails){
                  padding-left: 0px !important;
                }

                .user_name {
                  font-size: 14px;
                  // font-weight: 500;
                }

                .user_address {
                  font-size: 13px;
                  color: #000;
                }

                .orderaction {
                  color: ${THEME_COLOR} !important;
                  font-size: 16px;
                }

                .innerpro_size {
                  font-size: 11px;
                  color: #707070;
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
                .return_module{
                  background: #F7F8FF;
                  border-radius: 8px;
                  padding: 10px 7px;
                  margin-top: 14px;
                }
                .cart_Total p {
                  font-size: 17px;
                  font-family:${FONT_FAMILY2};
                  color:${BLACK_COLOR};
                }

                .cancel_order {
                  margin-bottom: 30px;
                  border-top: 0.5px solid #f0f0f1 !important;
                  padding-top: 10px;
                }

                .cancel_order:focus {
                  outline: none;
                }

                .cart_pricing p {
                  font-size: 13px;
                  font-family:${FONT_FAMILY_LIGHT};
                  color: #2F2F2F;
                }

                .border {
                  border: 0.5px solid #f0f0f1 !important;
                }

                .store_name {
                  font-size: 12px;
                  color: rgb(0, 0, 0);
                  font-weight: normal;
                  text-transform: capitalize;
                }

                .reorder {
                  font-size: 12px;
                  padding: 5px 0;
                  border: none;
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
                  color: green !important;
                }

                .user_name {
                  font-size: 14px;
                  // font-weight: 500;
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
                  font-size: 12px;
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
                  font-family:${FONT_FAMILY_LIGHT};
                  text-transform: capitalize;
                  color: #9599B9;
                }

                .order_dec {
                  color:#9599B9;
                  font-family:${FONT_FAMILY_LIGHT};
                  font-size: 13px;
                }

                .price_module {
                  background: ${WHITE_COLOR};
                  // background: #f8f8f8;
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
    cartProducts: state.cartProducts,
    myCart: state.myCart,
  };
};

export default connect(mapStateToProps)(OrderProduct);
