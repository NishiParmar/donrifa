import { Component } from "react";
import { connect } from "react-redux";
import _JSXStyle from "styled-jsx/style";
import dynamic from "next/dynamic";

const MainDrawer = dynamic(() => import("../../components/Drawer/Drawer"),{ ssr: false });
const PromoCode = dynamic(() => import("../checkout/Promo-Code/PromoCode"),{ ssr: false });
import { setBonusPoint } from "../../redux/actions/deliveryFees/deliveryFees";
import { setActionCart } from "../../redux/actions/cart/cart";
import { CROSS, THEME_COLOR } from "../../lib/config";
import { SHOW_SNACKBAR } from "../../redux/actions/actionTypes";
class PromocodeModule extends Component {
  state = {
    UserPromoCode: {},
    UserCoupon: this.props.cartData && this.props.cartData.PromotionData ? this.props.cartData && this.props.cartData.PromotionData.promo_code : ""
  };
    
  handleOpenPromo = () => {
    const { myCart, rewardValue } = this.props;
    let ProductData = [];

    this.setState({ Promo: true });
    myCart && myCart.sellers
      ? myCart.sellers.map((order) => {
        ProductData = [...ProductData, ...order.products];
      })
      : "";

    let storeId =
      ProductData &&
      ProductData.map((data) => {
        return data && data.storeId ? data.storeId : "0";
      });

    this.setState({
      StoreID: storeId,
    }, () => {
      this.handlePromoCode(
        this.props.selectedAddress && this.props.selectedAddress.countryId,
        this.props.selectedAddress && this.props.selectedAddress.cityId,
        this.props.myCart && this.props.myCart._id,
        this.state.StoreID || storeId || 0
      );
    });
  };

  handlePromoCode = async (country, city, card, StoreID) => {
    const getPromoServices = await import("../../services/Promo");
    getPromoServices.getPromo(country, city, card, StoreID)
      .then((data) => {
        this.setState({ Promotion: data && data.data ? data.data.data : [] });
      })
      .catch((err) => {
        this.setState({ Promotion: [] });
      });
  };

  // Close Promo and handle Cart Value for Promo
  handleClosePromo = (data) => {
    data
      ? this.setState({ Promo: false, ClosePromo: true })
      : this.setState({ Promo: false });

    const { myCart, rewardValue } = this.props;

    let cartValue =
      myCart && myCart.accounting
        ? (myCart.accounting.finalTotal * 10) / 100
        : "";


    if (cartValue > rewardValue?.usageLimitMax) {
      this.setState({ userBonusValue: rewardValue?.usageLimitMax }, () => {
        if (this.state.userBonusValue < this.state.walletValue?.balance) {
          this.setState({ finalCartValue: this.state.userBonusValue }, () => {
            this.props.dispatch(setBonusPoint(this.state.finalCartValue));
          });
        } else {
          this.setState(
            { finalCartValue: this.state.walletValue?.balance },
            () => {
              this.props.dispatch(setBonusPoint(this.state.finalCartValue));
            }
          );
        }
      });
    } else {
      this.setState({ userBonusValue: cartValue }, () => {
        if (this.state.userBonusValue < this.state.walletValue?.balance) {
          this.setState({ finalCartValue: this.state.userBonusValue }, () => {
            this.props.dispatch(setBonusPoint(this.state.finalCartValue));
          });
        } else {
          this.setState(
            { finalCartValue: this.state.walletValue?.balance },
            () => {
              this.props.dispatch(setBonusPoint(this.state.finalCartValue));
            }
          );
        }
      });
    }
  };

  ApplyCoupon = () => {
    this.handleCouponData(this.state.UserCoupon);
    this.handleUserPromoCode(this.state.UserCoupon, true);
  };
  handleuserCoupon = (event) => {
    this.setState(
      {
        UserCoupon: event.target.value,

      },
      () => {
        // this.props.dispatch(setPromotion("promo_code", this.state.UserCoupon));
      }
    );
  }
  // Getting Promo from Child to Parent
  handleCouponData = (data) => {
    this.setState({
      UserCoupon: data,
    });
  };

  handleUserPromoCode = (data, staus) => {
    if (staus == true) {
      this.setState({ UserPromoCode: data, PromoId: "" }, () => {
        this.hanldePromoCall();
      });
    } else {
      this.setState(
        { UserPromoCode: data.code, PromoId: data.promo_id },
        () => {
          this.hanldePromoCall();
        }
      );
    }
  };

  // Promo Apply API Call
  hanldePromoCall = async () => {
    const getPromoCodeServices = await import("../../services/promotion")
    const { myCart, userProfileData, cartData } = this.props;
    let city = this.props.selectedAddress?.city;
    let city_id = this.props.selectedAddress?.cityId;
    let country = this.props.selectedAddress?.country;
    let country_id = this.props.selectedAddress?.countryId || "620ca66bcf0bd360e40dfe23" ;
    let ProductData = [];
    myCart && myCart.sellers
      ? myCart.sellers.map((order) => {
        ProductData = [...ProductData, ...order.products];
      })
      : "";

    let storeId =
      ProductData &&
      ProductData.map((data) => {
        return data && data.storeId ? data.storeId : "0";
      });

    this.setState({
      StoreID: storeId,
    });

    let FilterArray =
      ProductData &&
      ProductData.map((data) => {
        return {
          name: data["name"],
          product_id: data["_id"],
          brandName: data["brandName"],
          centralproduct_id: data["centralProductId"],
          tax: data && data.accounting ? data.accounting.tax : [],
          // storecategory_id: data["storeId"],
          quantity: data && data.quantity ? data.quantity : {},
          store_id: storeId,
          cityId: "",
          unitPrice:
            data && data.accounting ? data.accounting.finalUnitPrice : [],
          price: data && data.accounting ? data.accounting.subTotal : [],
          delivery_fee:
            data && data.accounting ? data.accounting.deliveryFee : [],
          taxAmount: data && data.accounting ? data.accounting.taxAmount : [],
          category_id: [],
        };
      });

    let Payload = {
      email_id: myCart && myCart.user ? myCart.user.email : "",
      Category: myCart ? myCart.storeCategory || "ECommercePartner" : "",
      currency_symbol: myCart ? myCart.currencyCode : "",
      total_purchase_value:
        myCart && myCart.accounting ? myCart.accounting.finalTotal : "",
      cart_id: myCart ? myCart._id : "",
      delivery_fee:
        myCart && myCart.accounting ? myCart.accounting.deliveryFee : "",
      currency_name: myCart ? myCart.currencyCode : "",
      user_id: myCart && myCart.user ? myCart.user.userId : "",
      currency_details: myCart ? myCart.currencyCode : "",
      pickup_state: 0,
      service_type: 1,
      wallet_state: 0,
      payment_method_type: 2,
      products: FilterArray,
      accounting: myCart && myCart.accounting ? myCart.accounting : {},
      user_name:
        userProfileData && userProfileData.name ? userProfileData.name : "",
      promo_code: this.state.UserPromoCode ? this.state.UserPromoCode : "",
      promo_id: this.state.PromoId ? this.state.PromoId : "",
      city: city,
      city_id: city_id,
      country: country,
      country_id: country_id,
    };

    getPromoCodeServices.getPromoCode(Payload)
      .then((data) => {
        this.setState(
          {
            promoapllied: true,
            PromotionData: data && data.data ? data.data : "",
          },
          () => {
            this.props.dispatch({
              type: SHOW_SNACKBAR, 
              data:{
                vertical: "bottom",
                horizontal: "left",
                message: "Coupon Code Applied.",
                variant: "success",
                timeout: 3000,
                open: true,
              }
            });
            this.props.dispatch(setActionCart("PromotionData", this.state.PromotionData));
            this.props.getPromoPrice(this.state.PromotionData);
            this.handleCouponData(this.state.UserPromoCode);
          }
        );
      })
      .catch((err) => {
        this.throwError(err.response);
      });
  };

  throwError = (errData) => {
    switch (errData ? errData.status : "DEFAULT") {
      case 400:
        this.props.dispatch({
          type: SHOW_SNACKBAR, 
          data:{
            vertical: "bottom",
            horizontal: "left",
            message: errData.data.message,
            variant: "error",
            timeout: 3000,
            open: true,
          }
        });
        break;
      case 409:
        this.props.dispatch({
          type: SHOW_SNACKBAR, 
          data:{
            vertical: "bottom",
            horizontal: "left",
            message: errData.data.message,
            variant: "error",
            timeout: 3000,
            open: true,
          }
        });
        break;
      default:
        this.props.dispatch({
          type: SHOW_SNACKBAR, 
          data:{
            vertical: "bottom",
            horizontal: "left",
            message: errData.data.message,
            variant: "error",
            timeout: 3000,
            open: true,
          }
        });
        break;
    }
  };
  RemoveCoupon = () => {
    this.setState({ UserCoupon: "" });
    this.props.dispatch(
      setActionCart("PromotionData", "")
    );
    this.props.getPromoPrice("");
  }
  render() {
    const { cartData } = this.props;
    const PromotionData = cartData && cartData.PromotionData;
    return (
      <>
        <div className="col-12">
          <div className="d-flex justify-content-between align-items-center">
            <p className="m-0 header_module" >Apply Coupon Code</p>
            <p className="m-0 View_all" onClick={this.handleOpenPromo}>View Coupons</p>
          </div>

          <div className="pin_input mt-3 pb-4 border-bottom col-12 px-0">
            <div className="row">
              {/*  */}
              {/* {PromotionData && PromotionData.total_amt ? (
                <input
                  className="inputFiled_pin col"
                  type="text"
                  placeholder="Enter Coupon Code"

                  value={
                    PromotionData.promo_code
                      ? PromotionData.promo_code
                      : this.state.UserCoupon
                  }
                />
              ) : (
                <div className="enter_promo col-8">

                  <input
                    className="inputFiled_pin"
                    type="text"
                    placeholder="Enter Coupon Code"
                    onChange={this.handleuserCoupon}
                    value={this.state.UserCoupon}
                  // disabled={props.promo ? true : false}
                  />
                </div>
              )} */}
              <div className="enter_promo col">
              <span className="position-relative">
                <input
                  className="inputFiled_pin"
                  type="text"
                  placeholder="Enter Coupon Code"
                  onChange={this.handleuserCoupon}
                  value={this.state.UserCoupon}
                // disabled={props.promo ? true : false}
                />
                {this.state.UserCoupon && <img src={CROSS}
                  width="10px"
                  className="cross-position"
                  style={{
                    filter: "invert(58%) sepia(47%) saturate(1%) hue-rotate(357deg) brightness(93%) contrast(101%)",
                    cursor: 'pointer'
                  }}
                  alt="CROSS ICON"
                  onClick={this.handleCross} 
                />}
              </span>
              </div>
              <div className="col-auto">
                {PromotionData?.promo_code
                  ? <button
                    className="apply_button"
                    disabled= {!this.state.UserCoupon}
                    onClick={this.RemoveCoupon}
                  // disabled={props.promo ? true : false}
                  >
                    {/* {this.state.UserPromoCode ? "CHANGE" : "APPLY"} */}
                    REMOVE
                  </button>
                  :
                  <button
                    className="apply_button"
                    disabled= {!this.state.UserCoupon}
                    onClick={this.ApplyCoupon}
                  // disabled={props.promo ? true : false}
                  >
                    {/* {this.state.UserPromoCode ? "CHANGE" : "APPLY"} */}
                    APPLY
                  </button>
                }
              </div>

            </div>

          </div>
        </div>

        {/* Promo Drawer */}
        <MainDrawer open={this.state.Promo} onClose={this.handleClosePromo}>
          <PromoCode
            handleClosePromo={this.handleClosePromo}
            PromotionCoupon={this.state.Promotion}
            handleCouponData={this.handleCouponData}
            handleUserPromoCode={this.handleUserPromoCode}
          />
        </MainDrawer>


        <style jsx>
          {`.cross-position{
                  position: absolute;      
                  right: 10px;      
                  top: 50%;      
                  transform: translateY(-50%);      
                }            
                .header_module{
                    border-top: 1.5px solid rgb(247, 247, 247);
                    font-size: 16px;
                    //font-weight: 600;
                    padding: 10px 0px;
                }
                .inputFiled_pin{
                    width: 100%;
                    height: 2.633vw;
                    border-radius: 24px;
                    border: 1px solid #9faab7;
                    padding-left: 14px;
                    padding-right: 24px;
                    font-size : 0.856vw;
                 }
                 .View_all{
                   font-size :14px;
                   font-weight:600;
                   text-transform : uppercase;
                   color : ${THEME_COLOR};
                   cursor:pointer;
                 }
                 .apply_button{
                    background: none;
                    border: 1px solid ${THEME_COLOR};
                    height: 2.502vw;
                    border-radius: 24px;
                    width: 9.875vw;
                    color:${THEME_COLOR};
                    font-size: 0.856vw;
                }
                .apply_button:disabled {
                  border: 1px solid grey;
                  color: grey;
                }
                .enter_promo {
                  position: relative;
                }
                .inputLabel {
                  text-align: left;
                  font: bold 12px / 21px clanpro-medium;
                  letter-spacing: 0.36px;
                  color: rgb(182, 184, 206);
                  opacity: 1;
                }
               
      
                .enter_promo a {
                  position: absolute;
                  right: 25px;
                  top: 12px;
                  //font-weight: 600;
                  color: ${THEME_COLOR};
                  cursor: pointer;
                }
                `}
        </style>
      </>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    selectedLang: state.selectedLang,
    locale: state.locale,
    Promotion: state.Promotion,
    myCart: state.myCart,
    cartData: state.cartData,
  };
};

export default connect(mapStateToProps)(PromocodeModule);
