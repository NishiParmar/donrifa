import React from "react";
import Router from "next/router";

// Content Components
import Context from "../../context/context";
import Wrapper from "../../hoc/wrapper";

// Redux Components
import { connect } from "react-redux";
import {
  RIGHTARROW,
  WHITE_COLOR,
  LIGHTGREY_COLOR,
  BG_LightGREY_COLOR_1,
  BLACK_COLOR,
  FONTGREY_COLOR,
  GREY_VARIANT_3,
  DEFAULT_CURRENCY,
  GREY_VARIANT_5,
  PRODUCT_CART,
  Chevron_PLP_RIght,
  THEME_COLOR,
} from "../../lib/config";
import Image from "../../components/image/image";
import InputBox from "../../components/input-box/input-box";
import MainDrawer from "../../components/Drawer/Drawer";
import CancelReasons from "../get-order-mobile/cancle-reasons";
import CircularProgressButton from "../../components/loader/progress-loader";
import { cancelOrder } from "../../services/order";
import ActionResponseCheckout from "../../containers/action-loaders/action-loader-checkout";
import { convertToFloat } from "../../lib/math/convertToFloat";

// Validations
import { PureTextValidator } from "../../lib/validation/validation";
import { getCanellationReason } from "../../services/order";
import { MOBILE_ORDER_MAINURL } from "../../fixtures/path/path";
class CancleOrder extends React.Component {
  state = {
    isFormValid: false,
    masterid: "",
    inputpayload: {},
  };

  componentDidMount() {
    // Checking it is Store Product or Single Product
    if (this.props.storeproduct) {
      this.setState({
        productId: this.props.selectedOrder && this.props.selectedOrder.orderId,
      });
    } else {
      this.setState({
        productId:
          this.props.selectedOrder &&
          this.props.selectedOrder.products &&
          this.props.selectedOrder.products[0] &&
          this.props.selectedOrder.products[0].productOrderId,
      });
    }

    this.checkIfFormValid(); // Form Validation
    this.getCancellationReasonFunc(); // Get Cancel Reason
  }

  // Cancllation API Call
  getCancellationReasonFunc = () => {
    getCanellationReason()
      .then((data) => {
        this.setState({ cancelReasons: data && data.data && data.data.data });
      })
      .catch((err) => {
        this.setState({ cancelReasons: [] });
      });
  };

  // Funtion for inputpayload
  handleOnchangeInput = (name) => (e) => {
    let inputControl = event.target;
    let tempsignUpPayload = this.state.inputpayload;
    tempsignUpPayload[[name]] = inputControl.value;
    this.setState({
      inputpayload: tempsignUpPayload,
    });
  };

  // Select Reason Module
  handleToggleDrawer = () => {
    this.setState({
      openDrawer: !this.state.openDrawer,
    });
  };

  // Cancle Product API Call
  handleCancleProduct = () => {
    this.setState(
      {
        successMsg: null,
        actionErrMsg: null,
        loadingMsg: "Cancelling your order..",
      },
      () => {
        this.ActionLoader.openDialog();
      }
    );

    let payload = {
      reason:
        this.props.selectedReason && this.props.selectedReason
          ? this.props.selectedReason
          : "",
      type: this.props.storeproduct ? "masterOrder" : "productOrder",
      orderId: this.state.productId,
    };

    cancelOrder(payload)
      .then(() => {
        this.setState(
          {
            successMsg: "Your order has been cancelled successfully.",
            actionErrMsg: null,
            loadingMsg: null,
          },
          () => {
            window.location.href = MOBILE_ORDER_MAINURL;
          }
        );
      })
      .catch((err) => {
        this.throwError(err.response);
      });
  };

  // Function to show error from the API
  throwError = (errData) => {
    switch (errData ? errData.status : "DEFAULT") {
      case 410:
        this.setState({
          successMsg: null,
          actionErrMsg: errData.data.message,
          loadingMsg: null,
        });
        break;

      default:
        this.setState({
          successMsg: null,
          actionErrMsg: errData && errData.data.message,
          loadingMsg: null,
        });
        break;
    }
  };

  // Funtion for form validation
  checkIfFormValid = () => {
    let isFormValid = false;

    isFormValid =
      this.props.selectedReason && this.state.inputpayload ? true : false;
    this.setState({ isFormValid: isFormValid });
  };

  // Close Drawer Module
  handleClose = () => {
    this.props.cancleproduct
      ? this.props.onClose("productcancle")
      : this.props.onClose("cancleProduct");
  };

  render() {
    const { isFormValid, openDrawer, cancelReasons, loading } = this.state;
    const { selectedReason, selectedOrder, singleproduct, locale } = this.props;
    let currenySymbol =
      selectedOrder &&
      selectedOrder.products &&
      selectedOrder.products[0] &&
      selectedOrder.products[0].currencySymbol
        ? selectedOrder.products[0].currencySymbol
        : "";


    return (
      <Context.Consumer>
        {(context) => {
          return (
            <Wrapper>
              <div className="filterproduct_content">
                {/* Header Sections */}
                <div className="col-12 py-3 border-bottom sticky-filter-header">
                  <div className="row filterContainer align-items-center pr-0 mx-0">
                    <div className="col-3 pl-0 text-left">
                      <a>
                        <Image
                          src={RIGHTARROW}
                          onClick={this.handleClose}
                          className="filterIcons"
                          style={{ height: "13px" }}
                          priority
                        />
                      </a>
                    </div>
                    <div className="col-6 text-center pr-0">
                      <h6 className="title m-0">{locale?.CancelOrder}</h6>
                    </div>
                    <div className="col-4 text-right pr-0"></div>
                  </div>
                </div>

                {/* Product Module */}
                {this.props.storeproduct ? (
                  <div className=" col-12 order_details py-3 border-bottom">
                    <h4>
                      {locale?.ORDERNO} :{" "}
                      <span>{selectedOrder && selectedOrder.orderId}</span>
                    </h4>
                    <p>
                      {selectedOrder &&
                        selectedOrder.sellers &&
                        selectedOrder.sellers.length}{" "}
                      {locale?.Product}
                    </p>
                  </div>
                ) : (
                  <Wrapper>
                    {selectedOrder.products && selectedOrder.products.length > 0
                      ? selectedOrder.products.map((product, productIndex) => (
                          <Wrapper key={productIndex}>
                            <div className="col-12 border-bottom">
                              <div className="pt-3 m-0 row">
                                <div className="p-0 text-center col-2">
                                  <img
                                    src={
                                      (product &&
                                        product.images &&
                                        product.images.large) ||
                                      product.images.medium
                                    }
                                    style={{
                                      width: "auto",
                                      height: "80px",
                                      maxWidth: "100%",
                                      maxHeight: "100%",
                                      objectFit: "contain",
                                    }}
                                    alt=""
                                  />
                                </div>
                                <div className="pr-0 col-10">
                                  <p className="m-0 innerpro_name">
                                    {product && product.name}
                                  </p>

                                  {/* Size && Color Module */}
                                  <div>
                                    {product.attributes &&
                                      product.attributes.map(
                                        (attrData, attrIndex) =>
                                          attrData.value &&
                                          (attrData.value.length > 0 ||
                                            attrData.value > 0) ? (
                                            <span className="cartProductAttrs d-flex">
                                              <span>{attrData.attrname}</span>:
                                              <span>{attrData.value}</span>
                                              {attrIndex <
                                              product.attributes.length - 1 ? (
                                                <span className="roundSeperator"></span>
                                              ) : (
                                                ""
                                              )}
                                            </span>
                                          ) : (
                                            ""
                                          )
                                      )}
                                  </div>

                                  {/* Price Module */}
                                  <div className="mb-2">
                                    <span>
                                      {product.quantity &&
                                        product.quantity.value}{" "}
                                      {product.quantity &&
                                        product.quantity.unit}{" "}
                                      * {currenySymbol}
                                      {product.accounting &&
                                        product.accounting.finalTotal}
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </Wrapper>
                        ))
                      : ""}
                  </Wrapper>
                )}

                {/* Body Module */}
                <div className="col-12 CancelReason_Sec">
                  <div className="row align-items-center">
                    <div className="col-12 p-0 py-3">
                      <h6 className="secHeading">{locale?.ReasonforCancellation} *</h6>
                      <form>
                        <div className="m-0 row">
                          <div className="col-12">
                            <div
                              className="CancelReason_input position-relative"
                              onClick={this.handleToggleDrawer}
                            >
                              <img
                                src={Chevron_PLP_RIght}
                                width="15px"
                                className="cancle_product"
                                alt=""
                              />
                              <p>
                                {selectedReason ? (
                                  selectedReason
                                ) : (
                                  <span>{locale?.SelectReasonfor}</span>
                                )}
                              </p>
                            </div>
                          </div>
                          <div className="pt-2 col-12">
                            <InputBox
                              type="text"
                              className="refund_dec"
                              placeholder={locale?.commentsOpt}
                              name="comments"
                              onChange={this.handleOnchangeInput("comments")}
                              onKeyPress={PureTextValidator}
                              autocomplete="off"
                            ></InputBox>
                          </div>
                        </div>
                      </form>
                    </div>
                  </div>
                </div>
                <div className="col-12 Refund_Sec">
                  <div className="row align-items-center">
                    <div className="col-12 p-0 py-3">
                      <h6 className="secHeading">{locale?.RefundStatus}</h6>
                      <p className="refund_note mb-3 px-3">
                        {locale?.ForOnlineWallete}
                      </p>
                      <p className="refund_note m-0 px-3">
                        {locale?.ForCash}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Btn Module */}
                <div className="col-12 cancel_btn">
                  <CircularProgressButton
                    buttonText={locale?.SubmitRequest}
                    onClick={this.handleCancleProduct}
                    loading={loading}
                    disabled={!this.state.isFormValid}
                    btnCss={'w-100'}
                  />
                </div>
              </div>

              {/* Cancle reason Module */}
              <MainDrawer open={openDrawer} onClose={this.handleToggleDrawer}>
                <CancelReasons
                  selectedReason={selectedReason}
                  cancelReasons={cancelReasons}
                  selectedOrder={selectedOrder}
                  singleproduct={singleproduct}
                  cancleproduct={this.props.cancleproduct}
                  IsOpen={this.props.IsOpen}
                  onClose={this.props.onClose}
                  storeproduct={this.props.storeproduct}
                  locale={locale}
                />
              </MainDrawer>

              {/* Action Loader Module */}
              <ActionResponseCheckout
                onRef={(ref) => (this.ActionLoader = ref)}
                handleResponseActions={this.handleResponseActions}
                handleErrResponseActions={this.handleErrResponseActions}
                loadingMsg={this.state.loadingMsg}
                actionErrMsg={this.state.actionErrMsg}
                successMsg={this.state.successMsg}
                top={10}
                circleColor="#1ed25f"
                preventDialogClose={true}
              />

              <style>{`
                .filterproduct_content {
                  width: 100vw;
                  height: 100vh;
                }

                .innerpro_size {
                    font-size: 11px;
                    color: #707070;
                }

                .product_price .discountedPrice {
                  color: ${GREY_VARIANT_3};
                  text-decoration: line-through;
                  font-size: 13px;
                  // font-weight: 500;
                  color: #999 !important;
                }

                .product_price .finalPrice {
                  font-size: 14px;
                  // font-weight: 500;
                }
  
                .innerpro_name {
                  font-size: 14px;
                  // font-weight: 500;
                }  

                .cancelOrder_Sec {
                  background: ${BG_LightGREY_COLOR_1};
                }

                .ProductDetail_Sec,
                .CancelReason_Sec,
                .Refund_Sec {
                  background: ${WHITE_COLOR};
                  margin: 5px 0;
                }

                .pImg_Sec img {
                  width: 100%;
                  object-fit: contain;
                  margin: 0 auto;
                }

                .cancle_product {
                  position: absolute;
                  right: 0;
                  font-size: 11px;
                }

                .p_name {
                  font-size: 15px;
                  margin: 0;
                  //font-weight: 600;
                }

                .roundSeperator {
                  height: 8px;
                  width: 8px;
                  background: ${GREY_VARIANT_5};
                  display: inline-block;
                  border-radius: 50%;
                  margin: 0px 5px;
                }

                .CancelReason_input p {
                  font-size: 13px;
                  color: ${BLACK_COLOR};
                  border-bottom: 1px solid ${LIGHTGREY_COLOR} !important;
                  padding-bottom: 10px;
                  padding-right: 11px;
                }

                .CancelReason_input p span {
                  color: ${LIGHTGREY_COLOR};
                }

                .cartProductAttrs {
                  margin: 0;
                  font-size: 12px !important;
                  text-transform: capitalize;
                  color: #979797;
                }

                .order_details > h4 {
                  font-size: 15px;
                }

                .order_details > h4 span {
                  font-size: 15px;
                  color: ${THEME_COLOR};
                }

                .order_details > p {
                  font-size: 13px;
                  margin: 0;
                }

                .p_color {
                  color: ${FONTGREY_COLOR};
                  font-size: 12px;
                }

                .p_price {
                  font-size: 15px;
                  font-weight: bolder !important;
                  margin: 0;
                }

                .secHeading {
                  font-size: 16px;
                  //font-weight: 600;
                  padding: 10px 15px;
                  text-align: left;
                }
                
                .refund_dec {
                  font-size: 13px;
                  border-bottom: 1px solid #ddd !important;
                  border: none;
                  width: 100%;  
                  padding-bottom: 10px;      
                }

                .refund_dec:focus {
                    outline: none;            
                }

                .refund_note {
                  font-size: 12px;
                }

                .SubmitReq button{
                  width: 100%;
                  margin: 38px 0;
                  border: 1px solid gray;
                  text-transform: capitalize;
                }

                .mpro_name {
                  font-size: 14px;
                }

                .mpro_status {
                  font-size: 14px;
                  color: green;
                }

                .cancel_btn  {
                    position: fixed;
                    bottom: 15px;
                    // width: 92%;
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
  };
};

export default connect(mapStateToProps)(CancleOrder);
