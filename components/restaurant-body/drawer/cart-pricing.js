// Main React Components
import React, { Component } from "react";
import _JSXStyle from "styled-jsx/style";

// Wrapper Components
import Wrapper from "../../../hoc/wrapper";

// Imported Components
import { convertToFloat } from "../../../lib/math/convertToFloat";
import { isTaxAvailable } from "../../../lib/tax/tax";

// Img && Color
import { WHITE_COLOR, BLACK_COLOR, GREEN_COLOR, FONT_FAMILY_LIGHT, FONT_FAMILY, FONT_FAMILY2 } from "../../../lib/config";

class CartPricing extends Component {
  render() {
    const { locale, currency, myCart, PromotionData, deliveryFees } = this.props;
    // + parseFloat(deliveryFees ? deliveryFees : 0)
    const total = parseFloat(myCart.accounting ? myCart.accounting.finalTotal : 0)  - 
    parseFloat(PromotionData && PromotionData.reduced_amt || 0)
    return (
      <Wrapper>
        <div className="col-12 cart_box cart_spacing">
          <div className="">
            <p className="m-0 price_container">{locale.priceDetails}</p>
          </div>

          <div className="pt-3">
            {/* SubTotal Module */}
            {/* <div className="row cart_pricing">
              <div className="col-6 text-left">
                <p className="m-0 tax_value">
                  {locale.Subtotal}{" "}
                </p>
              </div>
              <div className="col-6 text-right">
                <p className="m-0">
                  {currency}{" "}
                  {convertToFloat(
                    myCart.accounting &&
                    myCart.accounting.finalUnitPrice,
                    2
                  )}
                </p>
              </div>
            </div> */}

            <div className="row cart_pricing">
              <div className="col-6 text-left">
                <p className="m-0">{locale?.BagTotal}</p>
              </div>
              <div className="col-6 text-right">
                <p className="m-0">
                  {currency}{" "}
                  {convertToFloat(
                    myCart.accounting
                      ? myCart.accounting.unitPrice
                      : "0.00",
                    2
                  )}
                </p>
              </div>
            </div>

              {convertToFloat(
                myCart.accounting
                  ? myCart.accounting.offerDiscount
                  : "",
                2
              ) > 0.0 ? (
                <div className="row cart_pricing cart_saving">
                  <div className="col-6 text-left">
                    <p className="m-0 saving_amount">
                    {locale?.BagDiscount}
                    </p>
                  </div>
                  <div className="col-6 text-right">
                    <p className="m-0 saving_amount">
                      {currency}{" "}
                      {convertToFloat(
                        myCart.accounting &&
                        myCart.accounting.offerDiscount,
                        2
                      )}
                    </p>
                  </div>
                </div>
              ) : (
                ""
              )}

              <div className="row cart_pricing">
                <div className="col-6 text-left">
                  <p className="m-0">{locale?.SubTotal}</p>
                </div>
                <div className="col-6 text-right">
                  <p className="m-0">
                    {currency}{" "}
                    {convertToFloat(
                      myCart.accounting
                        ? myCart.accounting.taxableAmount
                        : "0.00",
                      2
                    )}
                  </p>
                </div>
              </div>
              <div className="row cart_pricing">
                <div className="col-6 pr-0 text-left">
                  <p className="m-0">{locale?.ShippingCharge}</p>
                </div>
                <div className="col-6 p-0 text-right shipping_loader">
                  {this.props.FeesLoading ?
                    <div className="pr-4">
                      <CircularProgress size={24} />
                    </div>
                    :
                    <Wrapper>
                      {myCart.accounting
                        && myCart.accounting.deliveryFee > 0 ?
                        <p className="m-0 pr-3">
                          {currency}{" "}
                          {convertToFloat(
                            myCart.accounting
                              ? myCart.accounting.deliveryFee
                              : "0.00",
                            2
                          )}
                        </p> : <p className="m-0 pr-3">
                          {locale?.Free}
                        </p>}
                    </Wrapper>
                  }

                </div>
              </div>
            {/* Tax Module */}
            {/* {isTaxAvailable(myCart) ? (
              myCart &&
                myCart.accounting &&
                myCart.accounting.tax &&
                myCart.accounting.tax.length > 0 ? (
                <div className="row cart_pricing">
                  <div className="col-6 text-left">
                    <p className="m-0 tax_value">Taxes :</p>
                  </div>
                  <div className="col-6 text-right"></div>
                </div>
              ) : (
                ""
              )
            ) : (
              ""
            )} */}

            {/* Tax Module */}
            {isTaxAvailable
              ? myCart &&
              myCart.accounting &&
              myCart.accounting.tax &&
              myCart.accounting.tax.length > 0 &&
              myCart.accounting.tax.map((data, index) => (
                <Wrapper>
                  <div key={index} className="row cart_pricing">
                    <div className="col-6 text-left">
                      <p className="m-0 tax_value">{data.taxName}</p>
                    </div>
                    <div className="col-6 text-right">
                      <p className="m-0">
                        {currency} {convertToFloat(data.totalValue, 2)}
                      </p>
                    </div>
                  </div>
                </Wrapper>
              ))
              : ""}
          </div>
          {/* <div className="row cart_pricing">
            <div className="col-6  text-left">
              <p className="m-0">{"Shipping Fee"}</p>
            </div>
            <div className="col-6 text-right">
              <p className="m-0">
                {currency}{" "}
                {convertToFloat(
                  myCart.accounting && myCart.accounting.deliveryFee,
                  2
                )}
              </p>
            </div>
          </div> */}
          {myCart.accounting &&
            myCart.accounting.serviceFeeTotal > 0 ? (
            <div className="row cart_pricing">
              <div className="col-6  text-left">
                <p className="m-0">{"Service Fee"}</p>
              </div>
              <div className="col-6  text-right">
                <p className="m-0">
                  {currency}{" "}
                  {convertToFloat(
                    myCart.accounting &&
                    myCart.accounting.serviceFeeTotal,
                    2
                  )}
                </p>
              </div>
            </div>
          ) : (
            ""
          )}
          
          {
            PromotionData && PromotionData.error ? (
              ""
            ) : PromotionData && PromotionData.reduced_amt > 0.0 ? (
              <div className="col-12 p-0 mb-2 saving_amount">
                <div className="pb-2 row">
                  <div className="col-6 text-left">
                    <p className="m-0 youSavedCaption youSavedAmount">
                      {locale?.CouponApplied}
                    </p>
                  </div>
                  <div className="col-6 text-right">
                    <p className="m-0 youSavedAmount">
                      {currency}{" "}
                      {convertToFloat(
                        PromotionData && PromotionData.reduced_amt,
                        2
                      )}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              ""
            )
          }

          {/* To Pay Module */}
          <div className="p-0 col-12 cart_Total pb-2">
            {convertToFloat(
              myCart.accounting
                ? myCart.accounting.offerDiscount
                : "",
              2
            ) > 0.0 ? (
              <div className="py-2 row">
                <div className="col-6 text-left">
                  <p className="m-0 orderTotalClass">
                    {locale.orderTotal}
                  </p>
                </div>
                <div className="col-6 text-right">
                  <p className="m-0 orderTotalClass">
                    {currency}{" "}
                    {convertToFloat(
                      myCart.accounting
                        ? myCart.accounting.finalTotal
                        : "",
                      2
                    )}
                  </p>
                </div>
              </div>
            ) : (
              <div className="py-2 row">
                <div className="col-6 text-left">
                  <p className="m-0 orderTotalClass">
                    {locale.orderTotal}
                  </p>
                </div>
                <div className="col-6 text-right">
                  <p className="m-0 orderTotalClass">
                    {currency}{" "}
                    {convertToFloat(
                      myCart.accounting
                        ? myCart.accounting.finalTotal
                        : "",
                      2
                    )}
                  </p>
                </div>
              </div>
            )}
          </div>
          
        </div>

        <style jsx>{`
        .cart_pricing .shipping_loader p{
          font-family: ${FONT_FAMILY_LIGHT};

        }
          .cart_pricing p {
            color: #2F2F2F;
            font-size: 13px;
            font-family:${FONT_FAMILY_LIGHT};
            margin-bottom: 6px !important;
          }

          .border-dotted {
            border-bottom: 1.5px dashed rgb(157, 157, 157);
            padding-bottom: 10px;
          }

          .cart_Total {
            border-top: 2px solid #F8F9F9;
            padding: 5px 0px 5px 0px;
          }

          .cart_Total p {
            font-size: 14px;
            //font-weight: 600;
            font-family: ${FONT_FAMILY_LIGHT};
          }

          .orderTotalClass {
            color: ${BLACK_COLOR};
            //font-weight: 600 !important;
            font-size: 14px !important;
          }

          .saving_amount {
            color: ${GREEN_COLOR} !important;
            font-weight: 500 !important;
            margin: 0 !important;
            font-size:13px;
          }

          .price_container {
            color: ${BLACK_COLOR};
            font-family:${FONT_FAMILY2};
            font-size: 15px !important;
          }

          .cart_box {
            background: ${WHITE_COLOR};
            padding: 15px;
          }

          .cart_spacing {
            padding-bottom: 90px !important;
          }
        `}</style>
      </Wrapper>
    );
  }
}

export default CartPricing;
