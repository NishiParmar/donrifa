import React from "react";
import _JSXStyle from "styled-jsx/style";

// Content Components
import Context from "../../../../context/context";
import Wrapper from "../../../../hoc/wrapper";

// Material-UI Components
import { withStyles } from "@material-ui/core/styles";

// Redux Components
import { connect } from "react-redux";

// Assets
import { GREY_VARIANT_8, GREEN_COLOR, FONT_FAMILY2, BLACK_COLOR, FONT_FAMILY_IM, FONT_FAMILY_NEWS } from "../../../../lib/config";
import { convertToFloat } from "../../../../lib/math/convertToFloat";
import {
  handlePaymentMethod,
  handlePaymentMethodPrice,
} from "./order-breakdown";

const styles = () => ({});

class OrdersPricing extends React.Component {
  render() {
    const { selectedOrderForTrack, OrderData,locale } = this.props;

    const { name, images, storeName, accounting, attributes } =
      selectedOrderForTrack || {};
    const { currencySymbol } = accounting || {};
    return (
          <Wrapper>
            <div className="m-0 row pt-3">
              <div className="col-12 px-2">
                <table className="BillingTable">
                  <tr className="text-left">
                    <span className="address_header">{locale?.PAYMENTINFORMATION}</span>
                  </tr>

                  {/* Price Module */}
                  <tr >
                    <td className="py-2">
                      <table id="SubTable">
                        {/* SubTotal Module */}
                        <tr>
                          <td className="text-left">{locale.Subtotal} :</td>
                          <td className="text-right">
                            {currencySymbol}{" "}
                            {convertToFloat(
                              accounting ? accounting.finalUnitPrice : "",
                              2
                            )}
                          </td>
                        </tr>

                        {/* Shipping Fees Module */}
                        <tr>
                          <td className="text-left">{locale.ShippingFees} :</td>
                          <td className="text-right">
                            {currencySymbol}{" "}
                            {accounting
                              ? convertToFloat(accounting.deliveryFee, 2)
                              : ""}
                          </td>
                        </tr>
                        {accounting?.promoDiscount > 0 ?
                          <tr>
                            <td className="text-left">{locale.PromoDiscount} :</td>
                            <td className="text-right">
                              {currencySymbol}{" "}
                              {accounting
                                ? convertToFloat(accounting.promoDiscount, 2)
                                : ""}
                            </td>
                          </tr>
                          : ""}
                        

                        {/* Tax Module */}
                        {accounting &&
                          accounting.tax &&
                          accounting.tax.length > 0
                          ? accounting.tax.map((data, index) => (
                            <tr key={index}>
                              <td className="text-left">
                                {data.taxName} :
                              </td>
                              <td className="text-right">
                                {currencySymbol}{" "}
                                {convertToFloat(data.totalValue, 2)}
                              </td>
                            </tr>
                          ))
                          : ""}
                      </table>
                    </td>
                  </tr>

                  {/* Final Price Module */}
                  <tr className="row flex-column px-3 priceModule">
                    <td>
                      <table id="SubTable">
                        <tr>
                          <th className="text-left">{locale?.GRANDTOTAL}</th>
                          <th className="text-right">
                            {currencySymbol}{" "}
                            {accounting
                              ? convertToFloat(accounting.finalTotal, 2)
                              : ""}
                          </th>
                        </tr>
                      </table>
                    </td>
                  </tr>

                  {/* Saving Module */}
                  {accounting &&
                    accounting.offerDiscount &&
                    accounting.offerDiscount > 0.0 ? (
                    <tr>
                      <td>
                        <table id="SubTable" className="discount-table">
                          <tr>
                            <th className="text-left">{locale.youSavings}</th>
                            <th className="text-right">
                              {currencySymbol}{" "}
                              {accounting
                                ? convertToFloat(accounting.offerDiscount, 2)
                                : ""}
                            </th>
                          </tr>
                        </table>
                      </td>
                    </tr>
                  ) : (
                    ""
                  )}

                  {/* Payment BreakDown Module */}
                  <tr className="text-left d-flex">
                    <span className="address_header pt-3">{locale.paymentBreakdown}</span>
                  </tr>

                  {/* Payment BreakDown Module */}
                  {
                    <tr>
                      <td>
                        <table id="SubTable">
                          {/* Payment BreakDown Module */}
                          {

                            OrderData &&
                              OrderData.accounting &&
                              OrderData.accounting.payBy &&
                              OrderData.accounting.payBy.card > 0 ? (
                              <div className="col-12 px-0 pt-2">
                                <div className="row mx-0">
                                  <div className="col-6 text-left px-0">
                                    <p className="m-0 selected-order-billing" style={{ fontWeight: "600", fontSize: "14px" }}>
                                      {OrderData.paymentTypeText} ({OrderData.transactionTypeText})
                                    </p>
                                  </div>
                                  <div className="col-6 text-right px-0">
                                    <p className="m-0 selected-order-billing" style={{ fontWeight: "600", fontSize: "14px" }}>
                                      {OrderData &&
                                        OrderData.accounting &&
                                        OrderData.accounting
                                          .currencySymbol}{" "}
                                      {OrderData &&
                                        OrderData.accounting &&
                                        OrderData.accounting.payBy &&
                                        OrderData.accounting.payBy.card}
                                    </p>
                                  </div>
                                </div>
                              </div>
                            ) : (
                              ""
                            )}

                          {accounting &&
                            accounting.payBy &&
                            accounting.payBy.cash &&
                            accounting.payBy.cash > 0 ? (
                            <tr>
                              <td className="text-left">{locale.PayByCash} :</td>
                              <td className="text-right">
                                {currencySymbol}{" "}
                                {convertToFloat(accounting.payBy.cash, 2)}
                              </td>
                            </tr>
                          ) : (
                            ""
                          )}

                          {accounting &&
                            accounting.payBy &&
                            accounting.payBy.rewardWallet &&
                            accounting.payBy.rewardWallet > 0 ? (
                            <tr>
                              <td className="text-left">
                                {locale.PaidByRewardPoint} :
                              </td>
                              <td className="text-right">
                                {currencySymbol}{" "}
                                {convertToFloat(
                                  accounting.payBy.rewardWallet,
                                  2
                                )}
                              </td>
                            </tr>
                          ) : (
                            ""
                          )}

                          {accounting &&
                            accounting.payBy &&
                            accounting.payBy.wallet &&
                            accounting.payBy.wallet > 0 ? (
                            <tr>
                              <td className="text-left">{locale.PaidByWallet} :</td>
                              <td className="text-right">
                                {currencySymbol}{" "}
                                {convertToFloat(accounting.payBy.wallet, 2)}
                              </td>
                            </tr>
                          ) : (
                            ""
                          )}
                        </table>
                      </td>
                    </tr>
                  }
                  {/* Payment BreakDown Total Pricing Module */}
                  <tr>
                    <td>
                      <table id="SubTable">
                        <tr>
                          <th className="text-left">{locale.Total}</th>
                          <th className="text-right">
                            {currencySymbol}{" "}
                            {convertToFloat(
                              accounting && accounting.finalTotal,
                              2
                            )}
                          </th>
                        </tr>
                      </table>
                    </td>
                  </tr>
                </table>
              </div>
            </div>

            <style jsx>{`
              .BillingTable {
                width: 100%;
                margin-bottom: 8px;
              }
              .grandTotal > tr > p {
                color:${BLACK_COLOR} !important;
                font-family:${FONT_FAMILY_IM} !important;

              }

              .BillingTable > tr > span {
                border-bottom: none;
                padding: 7px 0;
                font-size: 19px;
                text-transform: capitalize;
                font-family:${FONT_FAMILY2} !important;
              }

              .priceModule{
                border-bottom: 1px solid ${GREY_VARIANT_8};
              }
            

              .BillingTable #SubTable {
                width: 100%;
              }

              .BillingTable #SubTable > tr > td {
                font-size: 13px;
                padding: 5px 0;
                font-family:${FONT_FAMILY_NEWS};
              
              }

              .BillingTable #SubTable > tr > th {
                border-top: 1px solid ${GREY_VARIANT_8};
                padding: 5px 0;
                font-size: 14px;
               
              }
              :global(.orderToggle_costDetail_final) {
                font-size: 13px;
                color: #000000;
               
              }
              .address_header {
                font-size: 15px;
                padding: 0 0 15px 0;
                font-family:${FONT_FAMILY2} !important;
                text-transform: uppercase;
              
              }
              .BillingTable .discount-table > tr > th {
                color: ${GREEN_COLOR};
                font-weight: 400 !important;
                font-size: 12px !important;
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

export default connect(mapStateToProps)(withStyles(styles)(OrdersPricing));
