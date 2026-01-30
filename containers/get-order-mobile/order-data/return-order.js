import React from "react";
import _JSXStyle from "styled-jsx/style";
import Router from "next/router";
import Rating from "react-rating";
import Head from "next/head";

// Content Components
import Context from "../../../context/context";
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
    DEFAULT_CURRENCY_SYMBOL,
} from "../../../lib/config";
import CancleOrder from "../../../containers/get-order-mobile/cancle-order";
import MainDrawer from "../../../components/Drawer/Drawer";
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
    getOrderOPackageData,
    getPackageOrderDetails,
    getOrderDetailsNoPackageId,
    getOrderSplitDetails,
    reorderApi,
} from "../../../services/order";
import TrackOrder from "../track-order";
import { SingleThinLineLoader } from "../../../components/loader/chimers";
import CustomLink from "../../../components/link/link";
import GetOrderMobileReview from "../getorder-review";
import ReturnProduct from "./return-product"
// Services Components
import { getDistributorData } from "../../../lib/order/store-orders";
import { CART_URL } from "../../../fixtures/path/path";

// Moment Js Components
import moment from "moment";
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
        } = this.props;
        const { OrderData, isLoaded } = this.state;

        const currency = SelectedProduct
            ? SelectedProduct.currencySymbol || DEFAULT_CURRENCY_SYMBOL
            : DEFAULT_CURRENCY;

        let STATUS_PACK_1 = [NEW, ACCEPTED, PACKED, READY_FOR_PICKUP, IN_DISPATCH];

        const { deliveryAddress, orderAccounting, billingAddress } =
            OrderData || {};

        let singlePrice =
            OrderData && OrderData.products && OrderData.products[0]
                ? OrderData.products[0]
                : {};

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
                                                    ? `${`PO Id : ${SelectedProduct.productOrderId}`}`
                                                    : OrderData && OrderData.childStoreOrderId
                                                        ? `${"S.Order Id"}: ${OrderData.childStoreOrderId} `
                                                        : `${"PO Id"}: ${SelectedProduct.packageId} `}
                                            </h6>
                                        </div>
                                        <div className="col-3 text-right pr-0"></div>
                                    </div>
                                </div>

                                {isLoaded ? (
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


                                                        {/* Product Data Module */}
                                                        <div className="py-3 col-12 border-bottom">
                                                            <div className="m-0 row">
                                                                <div className="p-0 text-center col-3">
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
                                                                            width: "auto",
                                                                            height: "70px",
                                                                            maxWidth: "100%",
                                                                            maxHeight: "100%",
                                                                            objectFit: "contain",
                                                                        }}
                                                                        alt={
                                                                            data &&
                                                                            data.images &&
                                                                            data.images.altText
                                                                        }
                                                                        priority
                                                                    />
                                                                </div>
                                                                <div className="pr-0 col-9">
                                                                    <p className="m-0 innerpro_name">
                                                                        {data && data.name}
                                                                    </p>

                                                                    <p className="m-0 store_name">
                                                                        Sold by : <span style={{ color: THEME_COLOR }}> {this.props.selectedStoreName} </span>
                                                                    </p>

                                                                    {/* Size && Color Module */}
                                                                    {data.attributes &&
                                                                        data.attributes.map(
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
                                                                    <p className="price_wrapper m-0">
                                                                        {currency}{" "}{data.accounting.subTotal}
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
                                                Shipped Along with :
                                            </p>
                                        ) : (
                                            ""
                                        )}

                                        {OrderData &&
                                            OrderData &&
                                            OrderData.alongWith &&
                                            OrderData.alongWith.length > 0
                                            ? OrderData.alongWith.map((alongData, index) => (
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
                                                                    Product ID : {alongData.productId}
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
                                                                    Quantity :{" "}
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
                                            : ""}

                                        {/* Track Order Module */}
                                        <div className="py-3 col-12 border-bottom ">
                                            <h6 className="mb-2">
                                                Track Shipment{" "}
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

                                                  
                                                    <div className="box_card__" key={index}>
                                                    <div className="d-flex justify-content-between align-items-center mx-2">
                                                        <div className="return_module">
                                                            <div className="return_order">
                                                                Return Order
                                                            </div>
                                                            <div className="" style={{ color: "#646464" }}>
                                                                RO ID : {data.packageId}
                                                            </div>
                                                        </div>

                                                    </div>

                                                        {/* Product Data Module */}
                                                        <div className="py-3 col-12 border-bottom">
                                                            <div className="m-0 row">
                                                                <div className="p-0 text-center col-3">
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
                                                                            width: "auto",
                                                                            height: "70px",
                                                                            maxWidth: "100%",
                                                                            maxHeight: "100%",
                                                                            objectFit: "contain",
                                                                        }}
                                                                        alt={
                                                                            data &&
                                                                            data.images &&
                                                                            data.images.altText
                                                                        }
                                                                        priority
                                                                    />
                                                                </div>
                                                                <div className="pr-0 col-9">
                                                                    <p className="m-0 innerpro_name">
                                                                        {data && data.name}
                                                                    </p>

                                                                    <p className="m-0 store_name">
                                                                        Sold by : <span style={{ color: THEME_COLOR }}> {this.props.selectedStoreName} </span>
                                                                    </p>

                                                                    {/* Size && Color Module */}
                                                                    {data.attributes &&
                                                                        data.attributes.map(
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
                                                                    <p className="price_wrapper m-0">
                                                                        {currency}{" "}{data.accounting.subTotal}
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
                                        <div className="py-3 col-12 border-bottom ">
                                            <h6 className="mb-2">
                                                Track Shipment{" "}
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
                                            ? OrderData.products.map((data) => (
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
                                                                        Write a Review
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
                                                                    Edit Review
                                                                </p>
                                                            )
                                                        ) : (
                                                            ""
                                                        )}
                                                    </div>
                                                </div>
                                            ))
                                            : ""}
                                        {/* return flow */}
                                        {singlePrice.status &&
                                            singlePrice.status.status == COMPLETED && singlePrice?.returnPolicy?.isReturn ?
                                            <div className="col-12">
                                                <div className="return_module" onClick={this.handleOpenReturn}>
                                                    <div className="row align-items-center">
                                                        <div className="col-10">
                                                            <h6 className="return_product">Return Product</h6>
                                                            <p className="m-0">Item can be returned or exchange upto {singlePrice?.returnPolicy?.noofdays} days</p>
                                                        </div>
                                                        <div className="col-2 text-right">
                                                            <Image src={Chevron_Left} priority/>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            : ""}
                                        {/* Address Module  */}
                                        {deliveryAddress ? (
                                            <Wrapper>
                                                <div className="py-3">
                                                    <div className="col-12">
                                                        <p className="address_title">Delivery Address</p>
                                                        <p className="m-0 user_name">
                                                            {deliveryAddress.name}
                                                        </p>
                                                        <p className="m-0 user_address py-1">
                                                            {deliveryAddress.addLine1}
                                                            {deliveryAddress.locality},{deliveryAddress.city}.
                                                        </p>
                                                        <p className="m-0 user_address border_line py-1">
                                                            Phone:
                                                            <span className="selected-order-phoneNumber">
                                                                {deliveryAddress.mobileNumberCode}{" "}
                                                                {deliveryAddress.mobileNumber}
                                                            </span>
                                                        </p>
                                                    </div>
                                                </div>

                                                <div className="py-2">
                                                    <div className="pb-3 border-bottom col-12">
                                                        <p className="address_title">Billing Address</p>
                                                        <p className="m-0 user_name">
                                                            {deliveryAddress.name}
                                                        </p>
                                                        <p className="m-0 user_address py-1">
                                                            {billingAddress.addLine1 &&
                                                                billingAddress.addLine1.length > 0
                                                                ? billingAddress.addLine1 + ", "
                                                                : ""}

                                                            {billingAddress.addLine2 &&
                                                                billingAddress.addLine2.length > 0
                                                                ? billingAddress.addLine2 + ", "
                                                                : ""}

                                                            {billingAddress.locality &&
                                                                billingAddress.locality.length > 0
                                                                ? billingAddress.locality + ", "
                                                                : ""}
                                                            {billingAddress.city &&
                                                                billingAddress.city.length > 0
                                                                ? billingAddress.city
                                                                : ""}
                                                        </p>
                                                        <p className="m-0 user_address py-1">
                                                            Phone:
                                                            <span className="selected-order-phoneNumber">
                                                                {deliveryAddress.mobileNumberCode}{" "}
                                                                {deliveryAddress.mobileNumber}
                                                            </span>
                                                        </p>
                                                    </div>
                                                </div>
                                            </Wrapper>
                                        ) : (
                                            ""
                                        )}

                                        {/* Pricing Module */}
                                        <div className="pt-2 price_module">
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
                                                                        singlePrice && singlePrice.singleUnitPrice
                                                                            ? singlePrice.singleUnitPrice
                                                                                .finalUnitPrice
                                                                            : "",
                                                                        2
                                                                    )}
                                                                </p>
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
                                                        {singlePrice ? (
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
                                                        )}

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
                                                    <div className="p-0 mb-2 mx-3 cart_Total">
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
                                                    </div>

                                                    {/* Saving Module */}
                                                    {convertToFloat(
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
                                                    )}

                                                    {/* Promo Discount Module */}
                                                    {OrderData &&
                                                        OrderData.accounting &&
                                                        OrderData.accounting.promoDiscount > 0 ? (
                                                        <div className="py-1 row cart_pricing total_saving">
                                                            <div className="col-6 text-left">
                                                                <p className="m-0 youSavedCaption youSavedAmount">
                                                                    Promo Discount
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
                                                Cancel Order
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
                                                Reorder
                                            </div>
                                        ) : (
                                            ""
                                        )}
                                    </Wrapper>
                                ) : (
                                    <Wrapper>
                                        <SingleThinLineLoader width="100%" />
                                        <SingleThinLineLoader width="90%" />
                                        <SingleThinLineLoader width="90%" />
                                        <SingleThinLineLoader width="80%" />
                                        <SingleThinLineLoader width="80%" />
                                        <SingleThinLineLoader width="70%" />
                                        <SingleThinLineLoader width="70%" />
                                        <SingleThinLineLoader width="60%" />
                                        <SingleThinLineLoader width="60%" />
                                        <SingleThinLineLoader width="50%" />
                                        <SingleThinLineLoader width="50%" />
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

                .cancel_btn {
                  color: #fc0b1e;
                  font-size: 16px;
                  // font-weight: 500;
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
                  //font-weight: 600;
                }

                .address_title {
                  //font-weight: 600 !important;
                  font-size: 15px;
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
                    font-size: 13px;
                    text-transform: uppercase;
                    //font-weight: 700;
                    text-align: left;
                    color: #00DEB4;
                }

                .productCurrentStatuscancle {
                  font-size: 13px;
                  
                  //font-weight: 600;
                  text-align: left;
                  color: ${THEME_COLOR};
                }

                .productCurrentStatussuccess {
                  font-size: 13px;
                  text-transform: uppercase;
                  // font-weight: 500;
                  text-align: left;
                  color: green;
                }

                .pro_id,
                .variants,
                .cartProductAttrs {
                  color: #000;
                  font-size: 12px;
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

                .innerpro_name {
                  font-size: 14px;
                }

                .address_title {
                  // font-weight: 500;
                }
                .return_order{
                    background: #FFB701;
                    color: white;
                    padding: 4px 6px;
                    border-radius: 4px;
                    text-transform: uppercase;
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
                  
                  border-radius: 8px;
                  padding: 10px 7px;
                 
                }
                .cart_Total p {
                  font-size: 13px;
                  font-weight: 400;
                  color: rgb(0, 0, 0);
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
                  font-weight: 400;
                  color: #000;
                }

                .border {
                  border: 0.5px solid #f0f0f1 !important;
                }

                .store_name {
                  font-size: 13px;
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
                .price_wrapper {
                    font-size: 15px;
                    //font-weight: 700;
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
                  text-transform: capitalize;
                  color: #727795;
                }

                .order_dec {
                  // color: rgb(151, 151, 151);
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

export default connect(mapStateToProps)(OrderProduct);
