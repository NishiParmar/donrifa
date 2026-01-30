import React from "react";
import _JSXStyle from "styled-jsx/style";
import Router from "next/router";

// Content Components
import Context from "../../context/context";
import Wrapper from "../../hoc/wrapper";

// Img && Color
import {
  RIGHTARROW,
  DEFAULT_CURRENCY,
  GREY_VARIANT_5,
  GREY_VARIANT_3,
  Chevron_Left,
  DISTRIBUTOR_TYPE,
  WHITE_COLOR,
  THEME_COLOR,
} from "../../lib/config";

// Redux Components
import { connect } from "react-redux";

// Imported Components
import OrderSplitData from "./order-data/order-split";
import OrderProduct from "./order-data/return-order";
import Image from "../../components/image/image";
import Button from "../../components/button/button";
import { PRODUCT_ORDER } from "../../fixtures/orders/order-types";
import { reorderApi } from "../../services/order";
import { CART_URL } from "../../fixtures/path/path";
import MainDrawer from "../../components/Drawer/Drawer";
import OrderTrack from "./track-order";
import { getOrderSplitDetails } from "../../services/order";
import InfoTooltip from "../../components/tooltip/info-tooltip";
import CustomLink from "../../components/link/link";
import { SingleThinLineLoader } from "../../components/loader/chimers";

// moment
import moment from "moment";

class GetorderProduct extends React.Component {
  state = {
    trackorder: false,
    UpdatedTime: "",
  };

  componentDidMount() {
    const { seletedproduct } = this.props;

    let TrackingDate =
      seletedproduct && seletedproduct.status
        ? seletedproduct.status.updatedOnTimeStamp
        : "";

    let dateString = moment.unix(TrackingDate).format("Do MMM YYYY, h:mm a");
    this.setState({ UpdatedTime: dateString });

    this.getSplitOrder(seletedproduct); // Get Split Order API Call
  }

  // API Call for to get Slipt Order Data
  getSplitOrder = (seletedproduct) => {
    const { productOrderId } = seletedproduct;

    getOrderSplitDetails(productOrderId)
      .then((data) => {
        this.setState(
          {
            OrderSplit:
              data && data.data && data.data.data ? data.data.data : [],
          },
          () => {}
        );
      })
      .catch((err) => {
        this.setState({ OrderSplit: [] });
      });
  };

  // To go back
  handleBack = () => {
    this.props.onClose("Product");
  };

  // ReOrder API Call
  handleReorder = (orderId, type, event) => {
    event.preventDefault();
    event.stopPropagation();

    let payload = {
      orderId: String(orderId),
      type: type,
    };

    reorderApi(payload)
      .then((data) => {
        window.location.href = "/" + CART_URL;
      })
      .catch((err) => {});
  };

  // Open Tracker Drawer
  openTrackDrawer = () => {
    this.setState({
      trackorder: true,
    });
  };

  // Close tracker Drawer
  closeTrackDrawer = () => {
    this.setState({ trackorder: false });
  };

  render() {
    const { classes, seletedproduct, myCart } = this.props;
    const { handleReorder } = this;
    const {
      trackorder,
      selectedOrderForTrack,
      UpdatedTime,
      OrderSplit,
      SelectedOrderStatus,
    } = this.state;


    return (
      <Context.Consumer>
        {(context) => {
          return (
            <Wrapper>
              <div className="filterproduct_content">
                {/* Header Sections */}
                <div className="col-12 py-3 border-bottom sticky-filter-header">
                  <div className="row filterContainer align-items-center pr-0 mx-0">
                    <div className="col-4 pl-0 text-left">
                      <a>
                        <Image
                          src={RIGHTARROW}
                          onClick={this.handleBack}
                          className="filterIcons"
                          style={{ height: "13px" }} priority 
                        /> 
                      </a>
                    </div>
                    <div className="col-auto text-center pl-0 pr-0">
                      <h6 className="title m-0">
                        {/* ID: {seletedproduct && seletedproduct.productOrderId} */}
                        Order Details
                      </h6>
                    </div>
                    <div className="col-4 text-right pr-0 "></div>
                  </div>
                </div>

                {/* Body Module */}
                
                  <Wrapper>
                    <OrderProduct
                      SelectedProduct={seletedproduct}
                      onClose={this.handleBack}
                      selectedStoreId={this.props.selectedStoreId}
                      selectedStoreName={this.props.selectedStoreName}
                    />
                  </Wrapper>
                
              </div>

              {/* Cancle reason Module */}
              <MainDrawer open={trackorder} onClose={this.closeTrackDrawer}>
                <OrderTrack
                  onClose={this.closeTrackDrawer}
                  selectedOrderForTrack={
                    this.state.SelectedOrderStatus
                      ? this.state.SelectedOrderStatus
                      : ""
                  }
                  seletedproduct={seletedproduct}
                />
              </MainDrawer>

              <style jsx>{`
                .filterproduct_content {
                  width: 100vw;
                  height: 100vh;
                }

                :global(.main_subtotal > div > button) {
                  left: 50px;
                }

                .orderaction {
                  color: ${THEME_COLOR} !important;
                  font-size: 16px;
                }

                .cancle_order {
                  background: #ffbfc7;
                  border: 1px solid red;
                  padding: 10px 15px;
                  font-size: 13px;
                  margin-top: 25px;
                  margin-bottom: 15px;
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
                  color: red;
                }

                .productCurrentStatussuccess {
                  font-size: 13px;
                  text-transform: uppercase;
                  // font-weight: 500;
                  text-align: left;
                  color: green;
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
                  font-size: 14px;
                  margin-bottom: 5px;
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

export default connect(mapStateToProps)(GetorderProduct);
