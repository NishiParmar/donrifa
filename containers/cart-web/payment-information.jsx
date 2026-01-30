import React, { useEffect } from "react";
import Router from "next/router";
import { connect, useDispatch } from "react-redux";
import _JSXStyle from "styled-jsx/style";
import { THEME_COLOR, DEFAULT_CURRENCY, WHITE_COLOR, BLACK_COLOR, GREEN_COLOR, FONT_FAMILY, Cart_Delete, FONT_FAMILY2, FONT_FAMILY_NEWS, FONT_FAMILY3_BOLD, FONT_FAMILY3_REGULAR, DEFAULT_CURRENCY_SYMBOL } from "../../lib/config";
import { convertToFloat } from "../../lib/math/convertToFloat";
import { setActionCart } from "../../redux/actions/cart/cart";
import { cartMainValue, setBonusPoint, setFinalAmount } from "../../redux/actions/deliveryFees/deliveryFees";
import CircularProgress from "@material-ui/core/CircularProgress";
import Wrapper from "../../hoc/wrapper";
import { withStyles } from "@material-ui/core/styles";
import { getCookie, getLocalStorage, setCookie, setLocalStorage } from "../../lib/session";
import CustomLink from "../../components/link/link";
import { Link } from "react-scroll";
import AthMovile from "./athMovilPayment";
import isEmpty from "lodash/isEmpty";

const styles = (theme) => ({
  Collapseroot: {
    width: "100%",
  },
  heading: {
    fontSize: "14px",
    fontWeight: theme.typography.fontWeightRegular,
    fontFamily: FONT_FAMILY,
  },
  root: {
    width: "90%",
  },
  button: {
    marginTop: theme.spacing.unit,
    marginRight: theme.spacing.unit,
  },
  actionsContainer: {
    marginBottom: theme.spacing(2),
  },
  resetContainer: {
    padding: theme.spacing(3),
  },
  rootselect: {
    display: "flex",
    flexWrap: "wrap",
  },
  formControl: {
    margin: 0,
    minWidth: 88,
    fontSize: "10px",
    "&:focus": {
      outline: "none",
    },
  },
  selectEmpty: {
    marginTop: 0,
    border: "1px solid #d7d6d6",
    padding: "8px 0",
    textAlign: "center",
    height: "28px",
    minWidth: "88px",
    borderRadius: "2px",
    fontSize: "10px",
    fontWeight: 500,
    fontFamily: FONT_FAMILY,
  },
});

const PaymentInformation = (props) => {
  // const [PromotionData, setPromotionData] = React.useState({})
  const [activeTip, setactiveTip] = React.useState("");
  const [expanded, setexpanded] = React.useState("");
  const [walletValue, setwalletValue] = React.useState("");
  const [Coupon, setCoupon] = React.useState("");
  const [clickConfirm, setClickConfirm] = React.useState(false);
  const dispatch = useDispatch();

  useEffect(() => {
    AthMovilTokeApi();
  }, []);

  const AthMovilTokeApi = async () => {
    if (isEmpty(getCookie("ATHPtoken")) || getCookie("ATHPtoken") == "undefined") {
      const atHPaymentService = await import("../../services/athMovilToken");
      atHPaymentService
        .ATHMovileToken()
        .then((data) => {
          let PublickToken = data?.data?.data?.publicToken;
          console.log("PublickTokenPublickToken", PublickToken);
          setCookie("ATHPtoken", PublickToken);
        })
        .catch((error) => {
          console.log("errro", error);
        });
    }
  };

  // Show Price with Promo and Bonus and Cart Total
  const getPrice = (PromotionData, myCart) => {
    const { promoapllied } = props;
    let totalAmount = 0;
    let FinalAmount = myCart.accounting.finalTotal - PromotionData.reduced_amt;
    let deliverFeesApply = props.deliveryFees ? props.deliveryFees : 0;
    let DriverTip = activeTip ? parseFloat(activeTip) : 0;

    if (promoapllied || PromotionData) {
      let cartValue = (FinalAmount * 10) / 100;
      let FinalTotal;
      let removeReward;
      let walletBalance = false;

      if (cartValue.toFixed(2) < walletValue.balance) {
        FinalTotal = walletValue.balance;
        removeReward = FinalAmount - cartValue;
        walletBalance = false;

        let CheckWalletPrice = cartValue.toFixed(2);

        if (CheckWalletPrice > props.bonusPoint) {
          dispatch(setBonusPoint(props.bonusPoint));
        } else {
          dispatch(setBonusPoint(CheckWalletPrice));
        }
      } else {
        FinalTotal = cartValue.toFixed(2);
        removeReward = FinalAmount - cartValue;

        walletBalance = true;

        if (FinalTotal > props.bonusPoint) {
          dispatch(setBonusPoint(props.bonusPoint)); // Main Bonus Point Value Action
        } else {
          dispatch(setBonusPoint(FinalTotal)); // Main Bonus Point Value Action
        }
      }

      dispatch(setFinalAmount(FinalAmount));

      let RazorPayAmount;

      if (promoapllied || PromotionData) {
        RazorPayAmount = props.pointChecked ? myCart.accounting.finalTotal - PromotionData.reduced_amt - props.bonusPoint : myCart.accounting.finalTotal - PromotionData.reduced_amt;
      } else {
        RazorPayAmount = props.pointChecked ? myCart.accounting.finalTotal - props.bonusPoint : myCart.accounting.finalTotal;
      }

      dispatch(cartMainValue(props.pointChecked ? (walletBalance == true ? FinalAmount - props.bonusPoint : RazorPayAmount) : FinalAmount)); // Action Dispatch for RazorPay Total Amount
      totalAmount = props.pointChecked ? (walletBalance == true ? FinalAmount - props.bonusPoint : RazorPayAmount) : FinalAmount;
      setLocalStorage('totalAmount',totalAmount);
      return props.pointChecked ? (walletBalance == true ? FinalAmount - props.bonusPoint : RazorPayAmount) : FinalAmount;
    } else if (props.pointChecked) {
      dispatch(cartMainValue(myCart.accounting.finalTotal - props.bonusPoint)); // Action Dispatch for RazorPay Total Amount
      totalAmount = myCart.accounting.finalTotal - props.bonusPoint;
      setLocalStorage('totalAmount',totalAmount);
      return myCart.accounting.finalTotal - props.bonusPoint;
    } else {
      dispatch(setFinalAmount(myCart.accounting.finalTotal + DriverTip));
      totalAmount = myCart.accounting.finalTotal + DriverTip;
      setLocalStorage('totalAmount',totalAmount);
      return myCart.accounting.finalTotal + DriverTip;
    }
  };

  // const analytics_removeFromCart = (cartData) => {
  //   const  { gtag } = window;
  //   if(cartData){
  //     if(gtag){
  //       gtag("event", "purchase", {
  //         value: cartData.accounting.finalTotal,
  //         tax: cartData.accounting.taxAmount,
  //         shipping: cartData.accounting.deliveryFee,
  //         currency: cartData.currencySymbol,
  //         coupon: cartData.coupon,
  //         items: cartData.sellers.map((seller) => {
  //           seller.products.map((item) => {
  //             return {
  //               item_id: item._id,
  //              item_name: item.name,
  //              coupon: item.offerDetails.offerTitle,
  //              currency: item.currencySymbol,
  //              item_brand: item.brandName,
  //              item_list_id: item.storeId,
  //              item_list_name: item.storeName,
  //              item_variant: item.color,
  //              price: item.accounting.finalTotal,
  //            }
  //           })
  //         })
  //     });
  //     }
  //   }
  // }

  const showSellerInfo = (supplier) => {
    setCookie("storeId", supplier.storeId);
    Router.push(`/store/${supplier.supplierName}/${supplier.storeId}`);
  };
  const handleuserCoupon = (e) => {
    props.handleCouponData(e.target.value);
    setCoupon(e.target.value);
  };
  const RemoveCoupon = () => {
    setCoupon("");
    dispatch(setActionCart("PromotionData", ""));
  };
  const ApplyCoupon = () => {
    props.handleCouponData(Coupon);
    props.handleUserPromoCode(Coupon, true);
  };

  const { myCart, locale, cartData } = props;
  const { sellers } = myCart || {};
  const PromotionData = cartData && cartData.PromotionData;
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
      <>
        <div className="col-12 cart_sticky">
          <div className="sticky_container">
            {!props.fromCart && (
              <Wrapper>
                <div className="">
                  <div className="header_container__ px-3">
                    <h5>{locale?.OrderDetails}</h5>
                  </div>
                  <div>
                    {myCart && myCart.sellers
                      ? myCart.sellers.map((data, index) => (
                          <div key={index} className="col-12 checkout_box p-0">
                            {data.products
                              ? data.products.map((product, productindex) => (
                                  <div className="col-12 mt-3 p-0" style={{ cursor: "pointer" }}>
                                    <div className="row">
                                      <div className="col-3">
                                        {product && product?.campaignId && product?.campaignId?.length > 0 ? (
                                          <Wrapper>
                                            <CustomLink
                                              href={`/raffelse-details/${product.name?.replace(/\//g, "-")}?pid=${product.campaignId}&cpid=${product.campaignId}`}
                                              as={`/raffelse-details/${product.name?.replace(/\//g, "-")}?pid=${product.campaignId}`.replace(/%20/g, "").replace(/,/g, "").replace(/ /g, "-") + `&cpid=${product.campaignId}`}
                                            >
                                              <img src={product.images.large} height={"150px"} style={{ height: "9.875vw" }} width={"100%"} className="image_style" alt=""/>
                                            </CustomLink>
                                          </Wrapper>
                                        ) : (
                                          <Wrapper>
                                            <CustomLink
                                              href={`/product/${product.name?.replace(/\//g, "-")}?pid=${product._id}&cpid=${product.centralProductId}`}
                                              as={`/product/${product.name?.replace(/\//g, "-")}?pid=${product._id}`.replace(/%20/g, "").replace(/,/g, "").replace(/ /g, "-") + `&cpid=${product.centralProductId}`}
                                            >
                                              <img src={product.images.large} height={"150px"} style={{ height: "9.875vw" }} width={"100%"} className="image_style" alt=""/>
                                            </CustomLink>
                                          </Wrapper>
                                        )}
                                      </div>
                                      <div className="col-9">
                                        <div className="product_details">
                                          <div className="brand_style">{product.brandName}</div>
                                          {product && product?.campaignId && product?.campaignId?.length > 0 ? (
                                            <Wrapper>
                                              <CustomLink
                                                href={`/raffelse-details/${product.name?.replace(/\//g, "-")}?pid=${product.campaignId}&cpid=${product.campaignId}`}
                                                as={`/raffelse-details/${product.name?.replace(/\//g, "-")}?pid=${product.campaignId}`.replace(/%20/g, "").replace(/,/g, "").replace(/ /g, "-") + `&cpid=${product.campaignId}`}
                                              >
                                                <div className="ProductName_style">
                                                  <h5>{product.name}</h5>
                                                </div>
                                              </CustomLink>
                                            </Wrapper>
                                          ) : (
                                            <Wrapper>
                                              <CustomLink
                                                href={`/product/${product.name?.replace(/\//g, "-")}?pid=${product._id}&cpid=${product.centralProductId}`}
                                                as={`/product/${product.name?.replace(/\//g, "-")}?pid=${product._id}`.replace(/%20/g, "").replace(/,/g, "").replace(/ /g, "-") + `&cpid=${product.centralProductId}`}
                                              >
                                                <div className="ProductName_style">
                                                  <h5>{product.name}</h5>
                                                </div>
                                              </CustomLink>
                                            </Wrapper>
                                          )}

                                          <div className="variant_details">
                                            <div className="d-flex">
                                              {product.attributes &&
                                                product.attributes.map((attrData, attrIndex) =>
                                                  attrData.value && (attrData.value.length > 0 || attrData.value > 0) ? (
                                                    <p className="m-0 pr-2">
                                                      {attrData.attrname}: <span>{attrData.value}</span>{" "}
                                                    </p>
                                                  ) : (
                                                    ""
                                                  )
                                                )}
                                            </div>
                                            {locale?.productsold} :{" "}
                                            <span style={{ color: THEME_COLOR }} onClick={() => showSellerInfo(product)}>
                                              {product.storeName}
                                            </span>
                                          </div>


                                          {product && product?.campaignId && product?.campaignId?.length > 0 && (
                                            <Wrapper>
                                              <div className="variant_details">
                                                {locale?.ticketsCount} :{" "}
                                                <span style={{ color: THEME_COLOR }} onClick={() => showSellerInfo(product)}>
                                                  {product?.ticketDetails?.numberOfTicket}
                                                </span>
                                              </div>
                                            </Wrapper>
                                          )}                        

                                         {product.numberOfFreeTickets &&
                                            <Wrapper>
                                              <div className="variant_details">
                                             {locale?.FreeTicket} :{" "}
                                              <span
                                                style={{ color: THEME_COLOR }}>
                                                {product.numberOfFreeTickets}
                                              </span>
                                            </div>
                                            </Wrapper>
                                          }

                                        
                                          <div className="d-flex align-items-center justify-content-between">
                                            <div className="d-flex">
                                              <p className="m-0 real-price sd">
                                                {product.quantity ? product.quantity.value : ""} {"x"} {myCart.currencySymbol} {convertToFloat(product.sellerSingleUnitPrice && product.sellerSingleUnitPrice.taxableAmount, 2)}
                                              </p>
                                              <p className="m-0">
                                                {product.sellerSingleUnitPrice.taxableAmount < product.sellerSingleUnitPrice.unitPrice ? (
                                                  <p className="m-0 script-price ml-2">
                                                    {myCart.currencySymbol}
                                                    {convertToFloat(product.sellerSingleUnitPrice && product.sellerSingleUnitPrice.unitPrice, 2)}
                                                  </p>
                                                ) : (
                                                  ""
                                                )}
                                              </p>
                                            </div>
                                            <div className="d-flex">
                                              <p className="m-0 real-price">
                                                {myCart.currencySymbol} {convertToFloat(product.accounting && product.accounting.taxableAmount, 2)}
                                              </p>

                                              {/* {product.accounting.taxableAmount <
                                          product.accounting.unitPrice ? (
                                          <p className="m-0 script-price ml-2">
                                            {myCart.currencySymbol}
                                            {convertToFloat(
                                              product.accounting &&
                                              product.accounting.unitPrice,
                                              2
                                            )}
                                          </p>
                                        ) : (
                                          ""
                                        )} */}
                                            </div>
                                          </div>
                                          <div className="Delete_button">
                                            <img
                                              src={Cart_Delete}
                                              // width={"12px"}
                                              onClick={(e) => props.removeProductFromCart(e, product)}
                                              style={{
                                                cursor: "pointer",
                                                width: "0.79vw",
                                              }}
                                              alt=""
                                            />
                                          </div>
                                        </div>
                                      </div>
                                      {/* {product.inStock == false ? (
                                      <div className="col-12 p-3">
                                        <div className="ProductNotAvailable d-flex justify-content-between align-items-cente">
                                          <div className="d-flex">
                                            <div>
                                              <ReportProblemOutlinedIcon />
                                            </div>
                                            <div className="pl-2 pt-1">{locale?.ProductNoLonger}</div>
                                          </div>
                                          <div className="pt-1 cursor-pointer" onClick={(e) => props.removeProductFromCart(e, product)}>
                                            {locale?.REMOVE}
                                          </div>
                                        </div>
                                      </div>
                                    ) : (
                                      ""
                                    )} */}
                                    </div>
                                  </div>
                                ))
                              : ""}
                          </div>
                        ))
                      : " "}
                  </div>
                </div>
              </Wrapper>
            )}
            <div className="cart-height">
              <div className="header_container__ mb-2 px-3">
                <h5>{locale?.PAYMENTINFORMATION}</h5>
              </div>
              <div className="px-3">
                <div className="row cart_pricing" id={"section-1"}>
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

                {/* SubTotal Module */}
                <div className="pt-1">
                  <div className="d-flex cart_pricing">
                    <div className="col-6 p-0 text-left">
                      <p className="m-0">{locale?.SubTotal}</p>
                    </div>
                    <div className="col-6 p-0 text-right">
                      <p className="m-0">
                        {currency} {convertToFloat(myCart.accounting && myCart.accounting.taxableAmount, 2)}
                      </p>
                    </div>
                  </div>

                  {myCart.accounting && myCart.accounting.serviceFeeTotal > 0 ? (
                    <div className="row cart_pricing">
                      <div className="col-6 p-0 text-left">
                        <p className="m-0">{locale?.ServiceFee}</p>
                      </div>
                      <div className="col-6 p-0 text-right">
                        <p className="m-0">
                          {currency} {convertToFloat(myCart.accounting && myCart.accounting.serviceFeeTotal, 2)}
                        </p>
                      </div>
                    </div>
                  ) : (
                    ""
                  )}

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

                {/* Shipping Fees */}
                <div className="row cart_pricing">
                  <div className="col-6 pr-0 text-left">
                    <p className="m-0">{locale.ShippingFees}</p>
                  </div>
                  <div className="col-6 p-0 text-right shipping_loader">
                    {myCart.accounting && myCart.accounting.deliveryFee > 0 ? (
                      <p className="m-0 pr-3">
                        {currency} {convertToFloat(myCart.accounting ? myCart.accounting.deliveryFee : "0.00", 2)}
                      </p>
                    ) : (
                      <p className="m-0 pr-3">{locale?.Free}</p>
                    )}
                  </div>
                </div>

                {/* Reward Bonus Module */}
                {props.pointChecked ? (
                  <div className="col-12 p-0 mb-2 saving_total">
                    <div className="pt-2 row">
                      <div className="col-6 p-0 text-left">
                        <p className="m-0 youSavedCaption youSavedAmount">{locale?.RewardApplied}</p>
                      </div>
                      <div className="col-6 text-right">
                        <p className="m-0 youSavedAmount">
                          {currency} {props.bonusPoint}
                        </p>
                      </div>
                    </div>
                  </div>
                ) : (
                  ""
                )}

                {/* Order Total Module */}

                {/* Coupon Code Module */}
                {PromotionData && PromotionData.reduced_amt > 0.0 ? (
                  <div className="col-12 p-0 mb-2 saving_total">
                    <div className="pb-2 row m-0">
                      <div className="col-6 p-0 text-left">
                        <p className="m-0 youSavedCaption youSavedAmount">{locale?.CouponApplied}</p>
                      </div>
                      <div className="col-6 p-0 text-right">
                        <p className="m-0 youSavedAmount">
                          {currency} {convertToFloat(PromotionData && PromotionData.reduced_amt, 2)}
                        </p>
                      </div>
                    </div>
                  </div>
                ) : (
                  ""
                )}

                <div className="total_wrapper">
                  <div className="total">
                    <h5>{locale?.GRANDTOTAL}</h5>
                    <h5>
                      {" "}
                      {currency}
                      {" "}
                      {convertToFloat(myCart.accounting ? getPrice(PromotionData || "", myCart) : "", 2)}
                    </h5>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="fixedclass">
            <div className="col-12 sticky-botton px-3">
              <div className="row m-0">
                <div className="col-12">
                  <div className="other_details">
                    <div className="d-flex ">
                   
                          <div>
                            <i className="fa fa-info-circle" style={{ fontSize: "14px", paddingRight: "7px", opacity: "0.3" }}></i>
                            <span className="applied_text">{locale?.applicableMsg} </span>
                          </div>
                    
                    </div>
                  </div>
                </div>
                <div className="col-5 p-0">
                  <div className="total_wrapper">
                    <div className="total" style={{ display: "block" }}>
                      <h5>
                        {" "}
                        {currency}
                        {" "}
                        {convertToFloat(myCart.accounting ? getPrice(PromotionData || "", myCart) : "", 2)}
                      </h5>
                      <Link to={`section-1`} smooth={true} offset={-120} duration={1000} style={{ display: "block" }}>
                        <p className="m-0" style={{ color: "#a1a4be", cursor: "pointer", fontFamily: FONT_FAMILY3_REGULAR, fontSize: "14px" }}>
                          {locale?.TOTALAMOUNT}
                        </p>
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="col-7 p-0">
                  <div className="button_container h-100">
                    
                  {
                    props.checkOut ?
                     (myCart.accounting ? getPrice(PromotionData || "", myCart) : "") == 0.00 ? (
                      <button className="continue_button" onClick={props.handleFreePurchase}>
                        {props.loading ? <CircularProgress size={24} /> : locale?.continue}
                      </button>
                    ) :
                    (
                    props.type && props.type != "Card" ? (
                        props.type && props.type == "ATH" ? (
                          <>
                            <AthMovile handleATHmovilePayments={props.handleATHmovilePayments} />
                          </>
                        ) : (
                          props.type && props.type == "P2P" ? (
                            <button
                            className={`${!clickConfirm  ? 'continue_button' : 'Disable_continue_button'}`} 
                            disabled={clickConfirm}
                            onClick={() => {
                              props.handlePlaceToPayments();setClickConfirm(true)
                              // analytics_removeFromCart(myCart)
                            }}
                          >
                            {props.loading ? <CircularProgress size={24} /> : locale?.PayWithPlacetpPay} 
                          </button>
                          ) : (
                              props.type && props.type == "BankTransfer" ? 
                                 <button 
                                  disabled={clickConfirm}
                                  className={`${!clickConfirm  ? 'continue_button' : 'Disable_continue_button'}`} 
                                  onClick={() => {props.handleBankTransfer();setClickConfirm(true)}}>
                                    {props.loading ? <CircularProgress size={24} /> : locale?.continue}
                                </button>
                               :  <button
                                className="continue_button"
                                onClick={() => {
                                  props.handleRedirect();
                                  // analytics_removeFromCart(myCart)
                                }}
                              >
                                {props.loading ? <CircularProgress size={24} /> : props.type == "COD" || props.type == "Onine" ? props.type == "Onine" ? locale?.Confirm__payBTN : locale?.Confirm_checkoutBTN : locale?.continue}
                              </button>
                            )
                          
                        )
                      ) : props.type == "Card" && props.CardID ? (
                        <button className="continue_button" onClick={props.handleRedirect}>
                          {props.loading ? <CircularProgress size={24} /> : props.type == "COD" || props.type == "Card" ? props.type == "Card" ? locale?.Confirm__payBTN : locale?.Confirm_checkoutBTN : locale?.continue}
                        </button>
                      ) : (
                        <button disabled className="Disable_continue_button">{locale?.continue}</button>
                      )
                    ) : props.shipping ? (
                      cartData ? (
                        <button className="continue_button" onClick={props.handleRedirect}>
                          {props.loading ? <CircularProgress size={24} /> : locale?.continue}
                        </button>
                      ) : (
                        <button disabled className="Disable_continue_button">{locale?.continue}</button>
                      )
                    ) : (
                      <button className="continue_button" onClick={props.handleRedirect}>
                        {props.loading ? <CircularProgress size={24} /> : locale?.continue}
                      </button>
                    )
                  }
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <style jsx>
          {`
            .cross-position{
              position: absolute;
              right: 10px;
              top: 50%;
              transform: translateY(-50%);
            }
            .fixedclass {
              position: fixed;
              bottom: 0;
              }
            .cart-height{
              // min-height:calc(100vh - 245px);
              // max-height: calc(100vh - 245px);
            }
            .Info {
              margin-top: ${props.fromCart && "110px!important"};
            }
              .align-center {
                display; flex;
                justify-content: center;
              }
              .continue_button{
                  border: none;
                  background: ${THEME_COLOR};
                  color: #2F2F2F;
                  height: 100%;
                  width: 100%;
                  border-radius: 4px;
                  text-transform: uppercase;
                  font-size: 18px;
                  font-family:${FONT_FAMILY3_BOLD}
              }
              .applied_text{
                color:#B6B8CE;
              }
              .button_container{
                padding-top:10px;
              }
              .brand_style{
                color: #4D4D4D;
                text-transform: uppercase;
                font-size : 0.79vw;
              }
              .ProductName_style h5{
                font-size: 1.185vw;
                font-family: ${FONT_FAMILY_NEWS}
                width: 80%;
                display: -webkit-box;
                -webkit-line-clamp: 2;
                -webkit-box-orient: vertical;
                overflow: hidden;
                text-overflow: ellipsis;
              }
              .Disable_continue_button{
                  border: none;
                  background: #999;
                  color: ${WHITE_COLOR};
                  height: 100%;
                  width: 100%;
                  border-radius: 4px;
                  text-transform: uppercase;
                  font-size: 0.922vw;
              }
              .number{
                  font-size: 16px;
              }
              .other_details{
                  background: rgb(248, 248, 248);
                  padding: 10px;
                  height:3.292vw;
                  font-size :0.79vw;
                  display: flex;
                  flex-direction: column;
                  justify-content: center;
                  align-items: center;
              }
              .View_all{
                font-size :14px;
                font-weight:600;
                text-transform : uppercase;
                color : ${THEME_COLOR};
                cursor:pointer;
              }
              .sticky-botton{
                position: -webkit-sticky;
                position: sticky;
                bottom: 0px;
                background: white;
                z-index: 1;
                padding: 6px 10px;
                
              }
              :global(.continue_button .MuiCircularProgress-colorPrimary){
                  color: white !important;
              }
              :global(.shipping_loader .MuiCircularProgress-colorPrimary){
                color: ${THEME_COLOR} !important;
            }
              .image_style{
                object-fit: cover;
                border-radius: 8px;
              }
              .Free_Return{
                  font-size: 0.856vw;
                  font-weight: 400;
                  
              }
              .Minus{
                  font-size:27px;
                  color:${THEME_COLOR};
                  cursor:pointer;
              }
              .anotherCss {
                  display: flex;
                  flex-direction: column;
                  align-items: end;
              }
              .Plus {
                  font-size:27px;
                  color:${THEME_COLOR};
                  cursor:pointer;
              }
              .quantity_module{
                  display: flex;
                  justify-content: space-around;
                  width: 100px;
                  border: 1px solid rgb(153, 153, 153);
                  height: 30px;
                  -webkit-box-align: center;
                  align-items: center;
                  border-radius: 24px;
                  margin-top: 0px;
              }

              .applyedPromo{
                font-size: 1.01vw;
                height: 100%;
                border: 2px dashed ${THEME_COLOR};
                border-radius: 33px;
                padding: 5px 16px;
              }
              
              .total{
                display: flex;
                justify-content: space-between;
                padding-top: 10px;
                border-top: 1.5px solid rgb(247, 247, 247);
                font-family:${FONT_FAMILY}
              }
              .total h5{
                  margin: 0px;
                  font-size: 17px;

              }
              .lebal_style{
                  font-size: 0.856vw;

              
              }
              :global(.MuiPaper-rounded){
                  box-shadow: none !important;
                  border-top: 1px solid #dee2e6;
                  border-bottom: 1px solid rgb(247, 247, 247);
              }
              .subTotal{
                display: flex;
                justify-content: space-between;
                align-items: center;
                margin-bottom: 6px;
              }
              .main_header h5{
                  margin: 0px;
                  font-size: 18px;
                  margin-bottom: 17px;
                  margin-top: 17px;
                  font-family: ${FONT_FAMILY};
              }

              .bar-container {
                  width: 80%;
                  background-color: #f1f1f1;
                  text-align: center;
                  color: white;
                }
                .bar-4 {
                  width: 30%;
                  height: 5px;
                  background-color: #2196f3;
                }
                .commonBar {
                  border-radius: 3px;
                  display: flex;
                  align-items: center;
                  height: 5px !important;
                }

                .checkout-box-total {
                  background: #fff;
                  box-shadow: 0px 1px 6px rgba(0, 0, 0, 0.1);
                  padding: 15px 15px;
                }
                .variant_details p {
                  font-size: 0.79vw;
                  color: #A1A4BE;
                  text-transform: capitalize;
                  margin-bottom: 2px !important;
                  font-family: ${FONT_FAMILY_NEWS}
                }
                  .variant_details{
                    font-size: 0.79vw;
                  }
                  .script-price{
                    color:#9faab7;
                    font-size:0.922vw;
                    font-weight:500;
                    text-decoration: line-through;
                }
                .real-price{
                    font-size: 1.053vw;
                    font:family: ${FONT_FAMILY3_REGULAR}
                }
                .bill_detail {
                  position: sticky;
                  top: 94px;
                }
      
                .fchooseBtn {
                  border: 1px solid #00184e;
                  padding: 5px;
                  color: #00184e;
                  font-weight: 550;
                  dispay: flex;
                  justify-content: center;
                  align-items: center;
                  background: #fff;
                  height: 50px !important;
                  cursor: pointer;
                  width: 215px;
                }
                .header_module{
                  margin: 0;
                  font-size: 14px;
                }
                .schooseBtn {
                  border: 2px solid #00184e;
                  text-transform: uppercase;
                  padding: 5px;
                  color: #fff;
                  background: #00184e;
                  font-weight: 550;
                  dispay: flex;
                  justify-content: center;
                  align-items: center;
                  height: 50px !important;
                  cursor: pointer;
                  width: 215px;
                }
      
                .apply_promo {
                  text-align: center;
                  padding: 8px !important;
                  margin-top: 20px;
                  cursor: pointer;
                }
                :global(.addCardBtnpay) {
                  height: 35px;
                  font-size: 12px;
                  width: 100%;
                  color: ${WHITE_COLOR} !important;
                  margin-top: 5px;
                  border-width: initial;
                  border-style: none;
                  border-color: initial;
                  border-image: initial;
                  padding: 1px 15px;
                  border-radius: 3px;
                  background: ${THEME_COLOR};
                }
                .driver_tip {
                  border: 1px solid ${BLACK_COLOR};
                  padding: 5px 20px;
                  cursor: pointer;
                }

                .cart_sticky {
                  min-height: 100%;
                  display: flex;
                  flex-direction: column;
                  justify-content: space-between;
                }
                
      
                .driver_Activetip {
                  border: 1px solid ${THEME_COLOR} !important;
                  background: ${THEME_COLOR};
                  color: ${WHITE_COLOR};
                  padding: 5px 20px;
                  cursor: pointer;
                }
      
                .order-detail {
                  font-size: 14px;
                  padding-bottom: 10px;
                  padding-left: 15px;
                  margin: 5px 0;
                }
      
                .total_price {
                  font-size: 0.856vw;
                  padding-top: 5px;
                  border-top: 1.5px solid rgb(247, 247, 247);
                }
      
                .unit_price {
                  font-size: 11px;
                  padding: 5px 0;
                  text-decoration: line-through;
                }

                .ProductNotAvailable{
                  background: #efc3c6;
                  padding: 14px;
                  color: red;
                  border-radius: 8px;
                }
      
                .cart_pricing p {
                  color: #000000;
                  font-size: 0.99vw;
                  font-weight: 400;
                  margin-bottom: 5px !important;
                  font-family:${FONT_FAMILY_NEWS}
                }
      
                :global(.cart_pricing .taxRow) {
                  font-size: 10px;
                }
      
                .apply_coupon {
                  position: absolute;
                  right: 25px;
                  top: 10px;
                  font-size: 14px;
                  cursor: pointer;
                }
      
                .remove_coupon {
                  position: absolute;
                  right: 25px;
                  top: 30px;
                  font-size: 14px;
                  cursor: pointer;
                  color: red !important;
                }
      
                .cart_Total {
                
                  border-top: 1.5px solid rgb(247, 247, 247);
                  padding: 5px 0px 5px 0px;
                }
      
                
                .youSavedAmount {
                  font-size: 15px;
                  color: ${GREEN_COLOR};
                }
      
                .cart_Total p {
                  font-size: 14px;
                }
      
                .remove_checkout {
                  font-size: 11px;
                  color: rgb(58, 58, 191);
                  cursor: pointer;
                  text-transform: uppercase;
                }
      
                :global(.checkout_coupon) {
                  width: 100%;
                  background: transparent;
                  padding: 8px;
                  font-size: 15px;
                  border: 2px dashed green;
                  text-align: left;
                  color: green;
                  padding-left: 10px;
                  padding-right: 60px;
                  margin-bottom: 5px;
                  margin-top: 20px;
                }
      
                .checkout_bill {
                  border-bottom: 1px solid #bababa;
                }
      
                .checkout_bill > div p {
                  font-size: 0.856vw;
                }
      
                .checkout_amount p {
                  font-size: 14px;
                }
      
                .checkout_product p:nth-child(1) {
                  font-size: 14px;
                }
      
                .contact-delivery {
                  display: block;
                  width: 100%;
                }
      
                .checkout_product p:nth-child(2) {
                  font-size: 12px;
                  color: #979797;
                }
      
                .checkout_note {
                  border-bottom: 1px solid #bababa;
                }
      
                .checkout_note > div input {
                  width: 100%;
                  border: none;
                  background: #efefef;
                  padding: 8px;
                  font-size: 12px;
                }
      
                .product_details .product_name {
                  font-size: 0.856vw;
                  // font-weight: 500;
                }
                .product_details{
                  position: relative;
                }
                .Delete_button{
                  position: absolute;
                  top: 7px;
                  right: 25px;
                }
                .product_details .product_nameseller {
                  font-size: 11px;
                  color: #979797;
                }
      
                .seller_name {
                  font-size: 10px;
                  color: rgb(151, 151, 151);
                  text-transform: uppercase;
                  // font-weight: 500;
                }
      
                .seller_namepro {
                  font-size: 12px;
                  color: rgb(58, 58, 191);
                  text-transform: capitalize;
                }
      
                .popupPara {
                  padding-bottom: 5px;
                  color: #282c3f;
                  font-size: 20px;
                }
      
                .validatePopUp {
                  -webkit-box-shadow: 0px 3px 17px 0px rgba(0, 0, 0, 0.75);
                  -moz-box-shadow: 0px 3px 17px 0px rgba(0, 0, 0, 0.75);
                  box-shadow: 0px 3px 17px 0px rgba(0, 0, 0, 0.75);
                  z-index: 999 !important;
                }
      
                .bill-detail-container {
                  box-shadow: rgba(0, 0, 0, 0.1) 0px 1px 6px;
                  background: ${WHITE_COLOR};
                  padding: 15px 0px;
                }
              .middle {
                  margin-top: ${"10px"};
                  justify-content: center;
                  width: 70%;
                  display: flex;
                  align-items: center;
                }
                div + button{
                  margin-top: 0;
                }
              .apply_button{
                  background: none;
                  margin-left: 15px;
                  height: 2.502vw;
                  border-radius: 24px;
                  width: 9.875vw;
                  border: 1px solid ${THEME_COLOR};
                  color:${THEME_COLOR};
                  font-size: 0.856vw;
              }
              .apply_button:disabled {
                border: 1px solid grey;
                color: grey;
              }
              .header_container__ {
                margin-top: 13px;
                background: rgb(247, 248, 255);
                padding: 0.658vw 0px;
                border-radius: 6px;
              }
              .header_container__ h5 {
                margin: 0px;
                font-size: 18px;
                font-family: ${FONT_FAMILY2};
                }
              .inputFiled_pin{
                  width: 100%;
                  height: 2.633vw;
                  border-radius: 24px;
                  border: 1px solid #9faab7;
                  padding: 0 24px 0 14px;
                  font-size : 0.856vw;
              }
              `}
        </style>
      </>
    );
};
// export default PaymentInformation;

const mapStateToProps = (state) => {
  return {
    selectedLang: state.selectedLang,
    locale: state.locale,
    Promotion: state.Promotion,
    myCart: state.myCart,
    deliveryFees: state.deliveryFees,
    driverFees: state.driverFees,
    pointChecked: state.pointChecked,
    bonusPoint: state.bonusPoint,
    cartData: state.cartData,
  };
};

export default connect(mapStateToProps)(withStyles(styles)(PaymentInformation));
