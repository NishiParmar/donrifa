import React from "react";
import { connect } from "react-redux";
import _JSXStyle from "styled-jsx/style";
import Wrapper from "../../hoc/wrapper";
import { RIGHTARROW, THEME_BG_COLOR, WHITE_COLOR, TICEKT, PAYONLINE, PAYCARD, FONT_FAMILY, FONT_FAMILY2, FONT_FAMILY_LIGHT, FONT_FAMILY_IM } from "../../lib/config";
import { getOrderSplitDetails } from "../../services/order";
import moment from "moment/moment";
import { formatOrderDateUnix } from "../../lib/date-operation/date-operation";
import { convertToFloat } from "../../lib/math/convertToFloat";

class RafflesDrawer extends React.Component {
  state = {
    UpdatedTime: "",
    OrderData: [],
    isLoaded: false,
  };
  componentDidMount() {
    const { seletedproduct } = this.props;

    let TrackingDate = seletedproduct && seletedproduct.status ? seletedproduct.status.updatedOnTimeStamp : "";

    let dateString = moment.unix(TrackingDate).format("Do MMM YYYY, h:mm a");
    this.setState({ UpdatedTime: dateString });

    this.handleOrderDetails();
  }

  // If Package Id is not there then this Function will Call
  handleOrderDetails = () => {
    const { seletedproduct } = this.props;

    getOrderSplitDetails(seletedproduct.productOrderId)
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

  // Convert timestamp into date Format
  newDateFormat = (timestamp) => {
    let newDat = moment.unix(timestamp);
    return newDat.format("DD MMM yyyy");
  };

  render() {
    const { onClose, locale } = this.props;
    const { OrderData } = this.state;

    const { billingAddress } = OrderData || {};

    let products = OrderData?.products?.[0];
    let Accounting = OrderData?.accounting;
    let Currency = products?.currencySymbol;

    return (
      <Wrapper>
        {OrderData && (
          <Wrapper>
            <div className="mobile_header">
              <div className="main_header mobileHeader">
                <div
                  className="py-2 col-12"
                  style={{
                    boxShadow: "rgb(0 0 0 / 30%) 0px 0px 5px 0px",
                    zIndex: "9",
                  }}
                >
                  <div className="m-0 align-items-center row">
                    <div className="p-0 col-1" onClick={()=>{onClose("raffles")}}>
                      <img src={RIGHTARROW} alt="close" height={18} width={18} />
                    </div>
                    <div className="col-10 text-center">
                      <h6 className="m-0 mobile_heading">
                        <span className="order_id">{products?.productOrderId}</span>
                        <span className="subheading_text">{locale?.OrderId}</span>
                      </h6>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="content">
              <div className="row m-0">
                <div className="col-12">
                  <div className="mt-3">
                    <div className="product_img mb-3">
                      <img className="IMGE" src={products?.images?.medium} alt={products?.images?.altText} />
                    </div>
                    <div className="product_description">
                      <h6 className="m-0">{products?.name}</h6>
                      <p className="m-0">{locale?.ProductId}: {products?.productOrderId}</p>
                      <p style={{ marginTop: "8px" }}>
                        {locale?.productsold} : <span>{products?.storeName}</span>
                      </p>
                      <p className="mb-0">{locale?.Tickets} :{products?.ticketDetails?.numberOfTicket}</p>
                      <p className="bottom_text">
                        <span>
                          {products?.currencySymbol} {products?.ticketDetails?.price}
                        </span>
                        <span>{locale?.RAFFLES}</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="payment_information">
                <div className="row m-0">
                  <div className="col-12">
                    <div className="purchase_content py-3">
                      <h6>{locale?.Purchased}</h6>
                      <p>
                        ON <span>2{formatOrderDateUnix(OrderData?.createdTimeStamp)}</span>
                      </p>
                      <div className="ticket_img">
                        <img src={TICEKT} alt=""/>
                        <div className="overlay">
                          <h1>
                            {products?.ticketDetails?.numberOfTicket} <br   />
                            {locale?.Tickets}
                          </h1>
                          <p>{locale?.DrawOn} {this.newDateFormat(products?.drawDateTimeStemp)}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mobile_line" />
                {/* Billing address section mobile */}
                {billingAddress && (
                  <div className="col-12">
                    <div className="address_content py-3">
                      <h6>{locale.BillingAddress}</h6>
                      <p className="mb-0">
                        {billingAddress?.name ? (
                          billingAddress?.name
                        ) : (
                          <>
                            {billingAddress?.firstName} {billingAddress?.lastName}
                          </>
                        )}{" "}
                        <span>{locale?.home}</span>
                      </p>
                      <p className="mb-0 sub_address_mbl">
                        {billingAddress?.flatNumber} <br />
                        {billingAddress?.addLine1} <br />
                        {billingAddress?.addLine2 && billingAddress?.addLine2.length > 0 ? billingAddress?.addLine2 + "" : ""}
                        {billingAddress?.locality}, {billingAddress?.city}, <br />
                        {billingAddress?.state}, {billingAddress?.pincode}, {billingAddress?.country}.
                      </p>
                      {billingAddress?.landmark && billingAddress?.landmark.length > 0 ? (
                        <p className="m-0 mobile_address text-truncate">
                          {locale.Landmark} : {billingAddress?.landmark}
                        </p>
                      ) : (
                        ""
                      )}
                      <p>
                        {" "}
                        {locale.Phone}: {billingAddress?.mobileNumberCode} {billingAddress?.mobileNumber}
                      </p>
                    </div>
                  </div>
                )}

                <div className="mobile_line" />
                {/* Payment section Mobile */}
                <div className="Mbl_paymentsection col-12 mb-5 py-3">
                  <h6>{locale.PAYMENTINFORMATION}</h6>
                  <div className="">
                    <div className="col-12 cart_box px-0 border-bottom">
                      <div className="pt-3">
                        <div className="row cart_pricing">
                          <div className="col-6 text-left sub_price_mbl">
                            <p className="m-0">{locale.Sub_Total}</p>
                          </div>
                          <div className="col-6 text-right sub_price_mbl">
                            <p className="m-0">
                              {Currency} {convertToFloat(Accounting && Accounting?.finalUnitPrice, 2)}
                            </p>
                          </div>
                        </div>
                      </div>

                      {Accounting && Accounting?.tax.length > 0
                        ? Accounting?.tax.map((producttax) => (
                            <Wrapper>
                              <div className="row cart_pricing">
                                <div className="col-6 text-left sub_price_mbl">
                                  <p className="m-0">{producttax && producttax.taxName}</p>
                                </div>
                                <div className="col-6 text-right">
                                  <p className="m-0 sub_price_mbl">
                                    {Currency} {convertToFloat(producttax && producttax.totalValue, 2)}
                                  </p>
                                </div>
                              </div>
                            </Wrapper>
                          ))
                        : ""}

                      <div className="p-0 mb-2 col-12 cart_Total">
                        <div className="py-2 row">
                          <div className="col-6 text-left sub_price_mbl">
                            <p className="m-0">{locale.orderTotal}</p>
                          </div>
                          <div className="col-6 text-right">
                            <p className="m-0 sub_price_mbl" >
                              {Currency} {convertToFloat(Accounting && Accounting?.finalTotal, 2)}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="p-0 mb-2 col-12 grand_total">
                      <div className="py-2 row">
                        <div className="col-6 text-left">
                          <p className="m-0 grandTotal ">{locale.GRANDTOTAL}</p>
                        </div>
                        <div className="col-6 text-right">
                          <p className="m-0 grandTotal">
                            {Currency} {convertToFloat(Accounting && Accounting?.finalTotal, 2)}
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="py-3 d-flex justify-content-between">
                      <Wrapper>
                        {Accounting && Accounting?.payBy && Accounting?.payBy?.card && Accounting?.payBy?.card > 0 ? (
                          <div className="row m-0 w-100 cart_pricing">
                            <div className="col-6 text-left pl-0 d-felx aligne-items-center">
                              <span>
                                <img src={PAYONLINE} className="pr-2" alt=""/>
                              </span>
                              <span className="m-0" style={{ fontSize: "14px", fontWeight: "600" }}>
                                {" "}
                                {locale.onlineCard}
                              </span>
                            </div>
                            <div className="col-6 text-right pr-0">
                              <p className="m-0">
                                {Currency} {convertToFloat(Accounting?.payBy?.card, 2)}
                              </p>
                            </div>
                          </div>
                        ) : (
                          ""
                        )}

                        {Accounting && Accounting?.payBy && Accounting?.payBy?.cash && Accounting?.payBy?.cash > 0 ? (
                          <div className="row m-0 w-100 cart_pricing">
                            <div className="col-6 text-left pl-0">
                              <p className="m-0" style={{ fontSize: "14px", fontWeight: "600" }}>
                                {" "}
                                {locale.PayCash}
                              </p>
                            </div>
                            <div className="col-6 text-right pr-0">
                              <p className="m-0">
                                {Currency} {convertToFloat(Accounting?.payBy?.cash, 2)}
                              </p>
                            </div>
                          </div>
                        ) : (
                          ""
                        )}

                        {Accounting && Accounting?.payBy && Accounting?.payBy?.rewardWallet > 0 ? (
                          <div className="row cart_pricing">
                            <div className="col-6 text-left">
                              <p className="m-0">{locale.PaidByRewardPoint}</p>
                            </div>
                            <div className="col-6 text-right">
                              <p className="m-0">
                                {Currency} {Accounting?.payBy?.rewardWallet ? convertToFloat(Accounting?.payBy?.rewardWallet, 2) : 0.0}
                              </p>
                            </div>
                          </div>
                        ) : (
                          ""
                        )}

                        {Accounting && Accounting?.payBy && Accounting?.payBy?.wallet > 0 ? (
                          <div className="row cart_pricing">
                            <div className="col-6 text-left d-flex aligne-items-center">
                              <span>
                                <img src={PAYCARD} className="pr-2" alt=""/>
                              </span>
                              <sapn className="m-0">{locale.PaidByWallet}</sapn>
                            </div>
                            <div className="col-6 text-right">
                              <p className="m-0">
                                {Currency} {Accounting?.payBy?.wallet ? convertToFloat(Accounting?.payBy?.wallet, 2) : 0.0}
                              </p>
                            </div>
                          </div>
                        ) : (
                          ""
                        )}
                      </Wrapper>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Wrapper>
        )}

        <style jsx>{`
          .main_header {
            position: fixed;
            top: 0;
            background:${WHITE_COLOR};
            z-index: 999;
            width: 100%;
          }
          .grandTotal {
            font-size: 16px;
            font-family: ${FONT_FAMILY2};
          }
          .IMGE {
            width: 100%;
            object-fit: contain;
            aspect-ratio: 2/1;
          }
          .mobile_header .mobile_heading {
            display: flex;
            flex-direction: column;
          }
          .mobile_header .mobile_heading .order_id {
            font-size: 18px;
            color: #2f2f2f;
          }
          .mobile_header .mobile_heading .subheading_text {
            font-size: 12px;
            color: #9599b9;
          }
          .content {
            height: 100vh;
            width: 100vw;
            background: var(--border-light);
            padding-top: 50px;
          }
          .payment_information {
            background: ${WHITE_COLOR};
          }
          .product_img {
            background: ${WHITE_COLOR};
            padding: 10px;
            text-align: center;
          }
          .product_description h6 {
            color: #2f2f2f;
            font-size: 16px;
          }
          .product_description p,
          .purchase_content p {
            color: #9599b9;
          }
          .product_description span {
            color: ${THEME_BG_COLOR};
          }
          .product_description .bottom_text {
            display: flex;
            justify-content: space-between;
            align-items: center;
          }
          .product_description .bottom_text span {
            color: #2f2f2f;
            font-family: ${FONT_FAMILY};
          }
          .product_description .bottom_text span:nth-child(2) {
            color: #c00ad8;
            background: #c00ad82b;
            border-radius: 4px;
            padding: 2px 5px;
          }
          .payment_information h6 {
            font-size: 18px;
            font-family:${FONT_FAMILY2};
            text-transform: uppercase;
            color: var(--font-color);
          }
          .purchase_content h6 {
            color: #0580fc;
            text-transform: capitalize;
            margin-bottom: 0;
          }
          .purchase_content p > span {
            color: #2f2f2f;
            text-transform: uppercase;
          }
          .ticket_img {
            position: relative;
          }
          .ticket_img img {
            width: 100%;
          }
          .ticket_img .overlay h1 {
            position: absolute;
            top: 24px;
            left: 47px;
            text-transform: uppercase;
            margin-bottom: 0;
            font-size: 45px;
          }
          .sub_address_mbl {
            font-family:${FONT_FAMILY_LIGHT};
            color:#2F2F2F;
          }
          .ticket_img .overlay p {
            position: absolute;
            text-transform: uppercase;
            color: ${WHITE_COLOR};
            margin-bottom: 0;
            bottom: 15%;
            left: 50%;
            transform: translate(-50%, 15%);
          }
          .address_content {
            color: #2f2f2f;
          }
          .address_content p:nth-child(2) {
           font-family:${FONT_FAMILY_IM};
          }
          .sub_price_mbl {
            font-family:${FONT_FAMILY_LIGHT};
          }
          .address_content p > span {
            background: #2f2f2f;
            color: ${WHITE_COLOR};
            border-radius: 4px;
            font-size: 10px;
            padding: 5px;
            border: none;
            margin-left: 5px;
          }
          .mobile_line {
            height: 7px;
            background-color: #f7f8ff;
          }
          .payment_content {
            border-bottom: 1px solid #e7e9fa;
          }
          .payment_content p,
          .total p {
            font-size: 14px;
          }
          .total > div {
            margin-bottom: 20px;
          }
          .total h6 {
            margin-bottom: 0;
          }
          .total img {
            margin-right: 15px;
            width: 18px;
            height: 18px;
          }
        `}</style>
      </Wrapper>
    );
  }
}
const mapStateToProps = (state) => {
  return {
    locale: state.locale,
  };
};

export default connect(mapStateToProps)(RafflesDrawer);
