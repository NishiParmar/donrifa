import React from "react";
import _JSXStyle from "styled-jsx/style";

// Content Components
import Wrapper from "../../hoc/wrapper";

// Img && Color
import { GREY_VARIANT_2, GREEN_COLOR, DEFAULT_CURRENCY, BLACK_COLOR, FONT_FAMILY_LIGHT, FONT_FAMILY, FONT_FAMILY_NEWS, DEFAULT_CURRENCY_SYMBOL } from "../../lib/config";

// Imported Components
import { convertToFloat } from "../../lib/math/convertToFloat";

// Material-UI Components
import { withStyles } from "@material-ui/core/styles";

// Redux
import { connect } from "react-redux";
import { cartMainValue, setBonusPoint, setFinalAmount } from "../../redux/actions/deliveryFees/deliveryFees";
import { CircularProgress } from "@material-ui/core";

const styles = (theme) => ({
  root: {
    display: "flex",
    flexWrap: "wrap",
  },
  formControl: {
    margin: 0,
    minWidth: 140,
  },
  selectEmpty: {
    marginTop: 0,
    border: "1px solid",
    textAlign: "center",
    height: "40px",
    borderRadius: "4px",
  },
});

class CartPricing extends React.Component {
  state = {
    Product: "",
    labelWidth: 0,
    dropdown: false,
    MinStoreOrder: [],
    walletValue: "",
  };

  componentDidMount() {
    this.setState({ dropdown: true });
  }

  // Show Price with Promo and Bonus and Cart Total
  showCartPrice = (PromotionData, myCart) => {
    const { promoapllied } = this.props;
    let FinalAmount = myCart.accounting.finalTotal - PromotionData.reduced_amt;
    let deliverFeesApply = this.props.deliveryFees ? this.props.deliveryFees : 0;

    if (promoapllied || PromotionData) {
      let cartValue = (FinalAmount * 10) / 100;
      let FinalTotal;
      let removeReward;
      let walletBalance = false;

      if (cartValue.toFixed(2) < this.state.walletValue.balance) {
        FinalTotal = this.state.walletValue.balance;
        removeReward = FinalAmount - cartValue;
        walletBalance = false;

        let CheckWalletPrice = cartValue.toFixed(2);

        if (CheckWalletPrice > this.props.bonusPoint) {
          this.props.dispatch(setBonusPoint(this.props.bonusPoint));
        } else {
          this.props.dispatch(setBonusPoint(CheckWalletPrice));
        }
      } else {
        FinalTotal = cartValue.toFixed(2);
        removeReward = FinalAmount - cartValue;

        walletBalance = true;

        if (FinalTotal > this.props.bonusPoint) {
          this.props.dispatch(setBonusPoint(this.props.bonusPoint)); // Main Bonus Point Value Action
        } else {
          this.props.dispatch(setBonusPoint(FinalTotal)); // Main Bonus Point Value Action
        }
      }

      this.props.dispatch(setFinalAmount(FinalAmount));

      let RazorPayAmount;

      if (promoapllied || PromotionData) {
        RazorPayAmount = this.props.pointChecked ? myCart.accounting.finalTotal - PromotionData.reduced_amt - this.props.bonusPoint : myCart.accounting.finalTotal - PromotionData.reduced_amt;
      } else {
        RazorPayAmount = this.props.pointChecked ? myCart.accounting.finalTotal - this.props.bonusPoint : myCart.accounting.finalTotal;
      }

      this.props.dispatch(cartMainValue(this.props.pointChecked ? (walletBalance == true ? FinalAmount - this.props.bonusPoint : RazorPayAmount) : FinalAmount)); // Action Dispatch for RazorPay Total Amount

      return this.props.pointChecked ? (walletBalance == true ? FinalAmount - this.props.bonusPoint : RazorPayAmount) : FinalAmount;
    } else if (this.props.pointChecked) {
      this.props.dispatch(cartMainValue(myCart.accounting.finalTotal - this.props.bonusPoint)); // Action Dispatch for RazorPay Total Amount

      return myCart.accounting.finalTotal - this.props.bonusPoint;
    } else {
      this.props.dispatch(setFinalAmount(myCart.accounting.finalTotal));
      return myCart.accounting.finalTotal;
    }
  };

  render() {
    const { myCart, locale, PromotionData } = this.props;
    const currency = myCart ? myCart.currencySymbol || DEFAULT_CURRENCY_SYMBOL : DEFAULT_CURRENCY;

    // check if the tax data is available or not, and is having any valid name or not.
    const isTaxAvailable =
      myCart &&
      myCart.accounting &&
      myCart.accounting.tax &&
      myCart.accounting.tax.length > 0 &&
      myCart.accounting.tax.filter((tax) => tax.taxName && tax.taxName.length > 0) &&
      myCart.accounting.tax.filter((tax) => tax.taxName && tax.taxName.length > 0).length > 0;
    return (
      <Wrapper>
        <div className="col-12 ">
          <div className="col-12 p-0 cartPrice border-top">
            <p className="m-0">{locale?.priceDetails}</p>
          </div>

          {/* SubTotal Module */}
          <div className="pt-2">
            <div className="row cart_pricing">
              <div className="col-6 text-left">
                <p className="m-0">{locale?.BagTotal}</p>
              </div>
              <div className="col-6 text-right">
                <p className="m-0">
                  {currency} {convertToFloat(myCart.accounting ? myCart.accounting.unitPrice : "0.00", 2)}
                </p>
              </div>
            </div>

            {convertToFloat(myCart.accounting ? myCart.accounting.offerDiscount : "", 2) > 0.0 ? (
              <div className="col-12 p-0 saving_total">
                <div className="pb-2 row">
                  <div className="col-6 text-left">
                    <p className="m-0 youSavedCaption youSavedAmount">{locale?.BagDiscount}</p>
                  </div>
                  <div className="col-6 text-right">
                    <p className="m-0 youSavedAmount">
                      {currency} {convertToFloat(myCart.accounting ? myCart.accounting.offerDiscount : "0.00", 2)}
                    </p>
                  </div>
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
                  {currency} {convertToFloat(myCart.accounting ? myCart.accounting.taxableAmount : "0.00", 2)}
                </p>
              </div>
            </div>
            <div className="row cart_pricing">
              <div className="col-6 pr-0 text-left">
                <p className="m-0">{locale?.ShippingCharge}</p>
              </div>
              <div className="col-6 p-0 text-right shipping_loader">
                {this.props.deliveryFeesLoading ? (
                  <div className="pr-4">
                    <CircularProgress size={24} />
                  </div>
                ) : (
                  <Wrapper>
                    {myCart.accounting && myCart.accounting.deliveryFee > 0 ? (
                      <p className="m-0 pr-3">
                        {currency} {convertToFloat(myCart.accounting ? myCart.accounting.deliveryFee : "0.00", 2)}
                      </p>
                    ) : this.props.defaultDeliveryFees ? (
                      <p className="m-0 pr-3">{locale?.Tobeestimatedatcheckout}</p>
                    ) : (
                      <p className="m-0 pr-3">{locale?.Free}</p>
                    )}
                  </Wrapper>
                )}
              </div>
            </div>
            {/* Tax Module */}
            {/* {isTaxAvailable ? (
              myCart &&
                myCart.accounting &&
                myCart.accounting.tax &&
                myCart.accounting.tax.length > 0 ? (
                <div className="row cart_pricing">
                  <div className="col-6 text-left">
                    <p className="m-0">Taxes :</p>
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

          {/* Promo Module */}
          {PromotionData && PromotionData.reduced_amt > 0.0 ? (
            <div className="p-0 my-2 col-12 cart_Total">
              <div className="py-2 row">
                <div className="col-6 text-left">
                  <p className="m-0 youSavedAmount">{locale?.CouponApplied}</p>
                </div>
                <div className="col-6 text-right">
                  <p className="m-0 youSavedAmount">
                    {currency} {convertToFloat(PromotionData && PromotionData.reduced_amt, 2)}
                  </p>
                </div>
              </div>
            </div>
          ) : (
            ""
          )}

          {/* Order Total Module */}
          <div className="p-0 my-2 col-12 grand_total">
            <div className="py-2 row">
              <div className="col-6 text-left">
                <p className="m-0">{locale?.GRANDTOTAL}</p>
              </div>
              <div className="col-6 text-right">
                <p className="m-0">
                  {currency} {convertToFloat(myCart.accounting ? this.showCartPrice(PromotionData || "", myCart) : "", 2)}
                </p>
              </div>
            </div>
          </div>

          {/* Saving Module */}
          {/* {convertToFloat(
            myCart.accounting ? myCart.accounting.offerDiscount : "",
            2
          ) > 0.0 ? (
            <div className="col-12 p-0 mb-2 saving_total">
              <div className="pb-2 row">
                <div className="col-6 text-left">
                  <p className="m-0 youSavedCaption youSavedAmount">
                    {locale.YouSaved}
                  </p>
                </div>
                <div className="col-6 text-right">
                  <p className="m-0 youSavedAmount">
                    {currency}{" "}
                    {convertToFloat(
                      myCart.accounting
                        ? myCart.accounting.offerDiscount
                        : "0.00",
                      2
                    )}
                  </p>
                </div>
              </div>
            </div>
          ) : (
            ""
          )} */}
        </div>

        <style jsx>
          {`
            .cart_pricing p {
              color: #000;
              font-size: 14px;
              font-family:${FONT_FAMILY_NEWS};
              margin-bottom: 7px !important;
            }

            .cartPriceContainer {
              padding-bottom: 4rem !important;
            }

            :global(.cart_pricing .taxRow) {
              font-size: 10px;
            }

            .youSavedCaption {
              font-size: 12px;
            }

            .youSavedAmount {
              font-size: 14px;
              color: ${GREEN_COLOR};
            }

            .cart_Total {
              border-bottom: 1.5px solid rgb(247, 247, 247);
              border-top: 1.5px solid rgb(247, 247, 247);
              padding: 5px 0px 5px 0px;
            }

            .cart_Total p {
              font-size: 14px;
             font-family: ${FONT_FAMILY};
            }
             .grand_total {
              border-top: 1.5px solid rgb(247, 247, 247);
              padding: 5px 0px 5px 0px;
            }

            .grand_total p {
              font-size: 14px;
             font-family: ${FONT_FAMILY};
            }

            .cart_terms p {
              color: ${BLACK_COLOR};
              font-size: 12px;
            }

            .tax_value {
              color: #808080 !important;
            }

            .cartPrice p {
              // border-bottom: 1.5px solid ${GREY_VARIANT_2};
              font-size: 16px;
              padding: 10px 0;
            }
          `}
        </style>
      </Wrapper>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    selectedLang: state.selectedLang,
    locale: state.locale,
    deliveryFeesLoading: state.deliveryFeesLoading,
  };
};

export default connect(mapStateToProps)(withStyles(styles)(CartPricing));
