import React from "react";
import _JSXStyle from "styled-jsx/style";
import Router from "next/router";
import { inCartPDP } from "../../../lib/cart/inCart";
import { getCartProductQtyPDP, getRafflesCartQtyPDP } from "../../../lib/cart/getCartProductData";
import { EMAIL } from "../../../lib/input-control-data/input-definitions";
import { manageUserCart } from "../../../lib/cart/cart-operation";
import Model from "../../../components/model/model";

// Material-UI Components
import Wrapper from "../../../hoc/wrapper";
import { WHITE_COLOR, THEME_COLOR, DULL_RED, CART_ORANGE_COLOR, ADD_CART_MOBILE, REMOVE_CART_MOBILE, CROSS_ICON, BLACK_COLOR, DEFAULT_LANGUAGE, IS_ORDER, TRIGGER_ORDER, DEBIT_TICKET, DISTRIBUTOR_TYPE } from "../../../lib/config";
import Button from "../../../components/button/button";
import Image from "../../../components/image/image";
import { connect } from "react-redux";
import CircularProgress from "@material-ui/core/CircularProgress";

import ExceedQuantity from "../../substitute-product/exceed-product";
import BottomDrawer from "../../../components/Drawer/bottom-drawer";
import MainDrawer from "../../../components/Drawer/Drawer";
import Authmodals from "../../authmodals";
import QuntityExceed from "../../../components/reusable-component/product-quantity-exceed";
import { getMyIP } from "../../../lib/platform/user-platform-data";
import { orderStatusUpdate, postOrder } from "../../../services/order";
import { getCookie, getLocalStorage, setCookie } from "../../../lib/session";
import { updateTicketWalletBalance } from "../../../services/ticketWallet";
import { getUserId } from "../../../lib/user-actions/getUserId";
import MainModel from "../../../components/model/model";
import { getUserType } from "../../../lib/user-actions/getUserType";
import { trackPurchase } from "../../../lib/fbPixel";
import { getCartAction } from "../../../redux/actions/cart/cart";
import MobileLogin from "../../../pages/user";
import { isUserLoggedIn } from "../../../lib/user-actions/isUserLoggedIn";
class PDPFooterRaffles extends React.Component {
  state = {
    qtyInState: 1,
    qtyTouched: false,
    isvalid: true,
    isFormValid: false,
    authLogin: false,
    ConfirmModel: false,
    ActualVarient:null,
    authOpen:false
  };

  componentDidMount = () => {
    this.props.onRef ? this.props.onRef(this) : "";
    this.setState({
      qtyInState: this.getCurrentQty() && this.getCurrentQty().value,
    });
  };

  // ADD TO CART Button
  addToCart = (event, operationType, Product, myCart, newQuantity, callback, currentQt,selectedTicket,selectedVarient) => {
     const { ProductData, TicektDrawer } = this.props;
   
    this.setState({ActualVarient: selectedVarient})
    const hasQty = currentQt > 0 || (currentQt && currentQt.value > 0);
    let price = selectedVarient?.price ;

    if((price == 0 && !this.state.ConfirmModel && TicektDrawer) || ( ProductData.tickets.length == 1 && ProductData.tickets[0].price == 0)){
      this.setState({  ConfirmModel: true });
    }else{
      if (hasQty && price > 0) {
        Router.push("/cart");
          this.setState({  ConfirmModel: false,ActualVarient:null });
      }else{
          let isVariantsAvailable = ProductData && ProductData.tickets && ProductData.tickets.length > 1 ? true : false;
          const { DefaultTicekt } = this.props;

          let pdpProdData = {
            ...ProductData,
            storeId: ProductData.storeId,
            ticketId: DefaultTicekt,
            campaignId: ProductData?.campaignId,
            unitId: ProductData?.unitId,
            childProductId: ProductData.childProductId,
          };

          let finalQty = "";
          isVariantsAvailable && !TicektDrawer// if Varient is Available and TicektDrawer is not open then it becomes true
            ? this.props.handleVarietDrawer()
            : manageUserCart(event, 0, pdpProdData, myCart, finalQty, this.props.dispatch, "PDP",selectedTicket)
            this.setState({ qtyTouched: false });
        }
    }
  };

  buyFree = (event, operationType, Product, myCart, newQuantity, callback, currentQt,selectedTicket,selectedVarient) => {
    if(isUserLoggedIn() && getCookie('uid') ){
      const { ProductData, TicektDrawer } = this.props;
      const { DefaultTicekt } = this.props;
      let pdpProdData = {
        ...ProductData,
        storeId: ProductData.storeId,
        ticketId: DefaultTicekt,
        campaignId: ProductData?.campaignId,
        unitId: ProductData?.unitId,
        childProductId: ProductData.childProductId,
      };
      let { userProfileData } = this.props;
      let isDistributor = getUserType(userProfileData) == DISTRIBUTOR_TYPE && Product.mouData && Product.mouData.mouQty ? true : false;
      let finalQty = isDistributor ? Product.mouData.mouQty : 1;
      // After calling manageUserCart, refetch cart data
      manageUserCart(event, 0, pdpProdData, myCart, finalQty, this.props.dispatch, "PDP", "")
        .then(() => {
          if(this.state.ActualVarient?.price == 0){
            this.fetchLatestCart();
          }
        })
        .catch(() => {
          this.setState({ ConfirmModel: false });
        });
    }else{
      this.handleAuthLogin();
    }    
  }
  
  throwErrorOrder = (errData) => {
      switch (errData ? errData.status : "DEFAULT") {
        case 410:
          this.setState(
            {
              successMsg: null,
              actionErrMsg: errData.data.message,
              loadingMsg: null,
            },
  
          );
          break;
        case 404:
          this.setState(
            {
              successMsg: null,
              actionErrMsg:
                "Currently we are not delivering in your area, plz try with some other location.",
              loadingMsg: null,
            },
  
          );
          break;
        default:
          this.setState(
            {
              successMsg: null,
              actionErrMsg: errData && errData.data.message,
              loadingMsg: null,
            },
  
          );
          break;
      }
  };
    // Fetch latest cart data from API instead of Redux
  fetchLatestCart = async () => {
    try {
      const CartServices = await import('../../../services/cart');
      const cartResponse = await CartServices.getCart();
      // Safely extract sellers and products
      if (cartResponse?.data?.data?.sellers && Array.isArray(cartResponse.data.data.sellers)) {
        // Extract all products from all sellers into a flat array
        const allCartProducts = [];
        cartResponse.data.data.sellers.forEach((seller) => {
          if (seller && seller.products && Array.isArray(seller.products)) {
            allCartProducts.push(...seller.products);
          }
        });
        this.setState({ latestCartProducts: Array.isArray(allCartProducts) ? allCartProducts : [] });
      
        if(this.state.ConfirmModel){
        setTimeout(() => {
          this.handleCheckout(cartResponse?.data?.data?._id);
        }, 1000);
      }
      } else {
        console.warn('Cart response structure invalid, setting empty latestCartProducts');
        this.setState({ latestCartProducts: [] });
      }
    } catch (error) {
      console.error('Error fetching latest cart:', error);
      this.setState({ latestCartProducts: [] });
    }
  }

  handlePatchQtyCallback = (args) => {
    this.props.dispatch(args);
    setTimeout(() => {
      this.setState({ qtyTouched: false });
    }, 500);
  };

  // Path Cart API Call
  handlePatchCart = (event, operationType, Product, myCart, newQuantity, callback, currentQty) => {
    const { qtyInState } = this.state;
    if (newQuantity && newQuantity + 1 > Product.maxQuantityPerUser && operationType != 2) {
      this.handleOpenQuantity(Product);
      return;
    } else {
      if (newQuantity && newQuantity + 1 > Product.availableQuantity) {
      
        alert("You are exceeding limit,we don't have enough stock");
      } else {
        const { DefaultTicekt, ProductData, myCart} = this.props;
        let selecedIds= "";
        myCart?.sellers?.forEach((item)=> {
              const data2 = item?.products.find(({ticketDetails}) => ticketDetails?.ticketId === DefaultTicekt)
              if(data2)
              {
                selecedIds = data2.addToCartOnId;
              }
          })
        // let addToCartOnId = 
        
        let pdpProdData = {
          ...ProductData,
          stoeId: ProductData.storeId,
          addToCartOnId: selecedIds.toString() || '',
          ticketId: DefaultTicekt && DefaultTicekt,
          campaignId: ProductData?.campaignId,
          unitId: ProductData?.unitId,
          childProductId: ProductData.childProductId,
        };

        // remove the prodcuct from cart if the selected quantity is 0.
        if (qtyInState == 0) {
          manageUserCart(null, operationType, pdpProdData, this.props.myCart, newQuantity, this.handlePatchQtyCallback, "PDP")
          return;
        }
        manageUserCart(null, operationType, pdpProdData, this.props.myCart, newQuantity, this.handlePatchQtyCallback, "PDP")
      }
    }
  };

  handleOpenQuantity = (product) => {
    this.setState({
      isExceed: true,
      productQuantity: product.maxQuantityPerUser,
      productUnits: product.mouData && product.mouData.mesurmentQuantity,
    });
  };

  handleCloseQuantity = () => {
    this.setState({
      isExceed: false,
    });
  };

  // returns the current quantity of product in cart.
  getCurrentQty = () => {
    const { cartProducts, ProductData,DefaultTicekt } = this.props;
    return getRafflesCartQtyPDP(cartProducts && cartProducts, ProductData,DefaultTicekt);
  };

  LoginDrawerClose = () => {
    this.setState({ authLogin: !this.state.authLogin });
  };

  // Checking Validation
  checkIfFormValid = () => {
    let isFormValid = false;
    isFormValid = this.state[EMAIL] == 1 ? true : false;
    this.setState({ isFormValid: isFormValid });
  };

  handleCheckout = async(cartId) => {
          const { cartData, myCart } = this.props;
            const deliveryAddress = cartData && cartData.deliveryAddress;
            const billingAddress = cartData && cartData.billingAddress;
          let myIp = await getMyIP();
          let OrderPayload = {
            cartId: cartId || '',
            addressId: deliveryAddress && deliveryAddress._id ? deliveryAddress._id : "",
            billingAddressId: this.state.checkedAddress
              ? deliveryAddress && deliveryAddress._id
                ? deliveryAddress._id
                : billingAddress && billingAddress._id
              : billingAddress && billingAddress._id
                ? billingAddress._id
                : "",
            coupon: cartData?.PromotionData ? cartData.PromotionData.promo_code : "",
            promoId: cartData?.PromotionData ? cartData.PromotionData.promo_id : "",
            discount: Number(0),
            latitude: getCookie("lat") ? getCookie("lat") : DEFAULT_LAT,
            longitude: getCookie("long") ? getCookie("long") : DEFAULT_LONG,
            ipAddress: myIp,
            storeType: 8,
            delivery: [],
            orderType: 2,
            extraNote: this.state.Notes ? this.state.Notes : "",
            tip: 0,
            orderImages: [],
  
            onlinePaymentMethod:20,
            payByRewardWallet: cartData && cartData.bonusPay ? true : false,
            cardId: '',
            paymentType: 1,
            payByWallet: cartData && cartData.Wallet ? true : false,
            userId: getUserId() || 1,
          };
  
          postOrder(OrderPayload)
        .then((data) => {
          setCookie("deliveryFeeCalculate", 0);
          setCookie(IS_ORDER, false);

          const OrderId = data && data.data && data.data.data ? data.data.data.orderId : "";
          if (OrderId) {
              trackPurchase({
                value: myCart.accounting.finalTotalMulti,       
                currency: myCart.currencyCode,    
                order_id: getLocalStorage('orderId'),
                payment_method: "Purchase 0 price Raffle",      
                content_ids: myCart.sellers[0].products[0]._id,    
              });

            // Order Status Update after free ticket purchase
            let OrderStatusPayload = {
              orderId: OrderId,
              statusId: 7,
              cartId: myCart && myCart._id,
              campaignId: myCart.sellers[0].products[0].campaignId || '',
              freeTicketCount: this.state.selectedTicket || '0',
            };
            orderStatusUpdate(OrderStatusPayload).then((res) => {
              this.props.dispatch(getCartAction());
               this.setState({ ConfirmModel: false });
                Router.push("/thank-you")
            }).catch(err => {
            });
        }
      }).catch(err => {
        console.log('err =>', err);
        this.throwErrorOrder(err.response);
      })
  };

   //function to open a modal
  handleModel = (ConfirmModel) => {
    this.setState({
      ConfirmModel
    });
  };

    // Open / Close User Auth Model Login Module
  handleAuthLogin = () => {
    this.setState({ authOpen: !this.state.authOpen });
  };

  render() {
    const { myCart, ProductData, dispatch, locale, outOfStock ,isTicketPurchase,selectedTicket, selectedVarient } = this.props;
    const { qtyTouched, qtyInState } = this.state;
    // get attributes from cart products
    let currentProductQty = this.getCurrentQty();
    let finalQtyToShow = currentProductQty && currentProductQty.value;

    const Cross = (
      <div class="col-auto text-right pr-4" onClick={this.props.handleCloseExceedQty}>
        <img src={CROSS_ICON} height="13px" class="jsx-3480786277" alt=""/>
      </div>
    );
    return (
      <Wrapper>
        <div className="pdp-footer">
          {!currentProductQty || (currentProductQty && currentProductQty.value < 1 )  ? (
            (
              <div className="col-12 px-0">
                {this.props.cartLoading ? (
                  <div className="col-12 text-center">
                    <CircularProgress size={24} />
                  </div>
                ) : (
                  <Button
                    className="buy-now"
                    onClick={(event) =>
                      this.addToCart(
                        event,
                        0, // for Initial Product 0
                        ProductData,
                        myCart,
                        1,
                        dispatch,
                        currentProductQty,
                        selectedTicket,selectedVarient
                      )
                    }
                  >
                    {locale?.Participate}
                  </Button>
                )}
              </div>
            )
          ) : (
            <Wrapper>
              <div className="d-flex w-100 wrapperClass">
                <div className="col-6 px-0 d-flex align-items-center justify-content-center">
                  <Button className="cart-btn numbers">
                    {this.props.cartLoading ? (
                      <CircularProgress size={24} />
                    ) : (
                      <Wrapper>
                        <span
                          className={"minus"}
                          onClick={(event) =>
                            this.handlePatchCart(
                              event,
                              2, // For Descrese Product type is 2
                              ProductData,
                              myCart,
                              finalQtyToShow,
                              dispatch,
                              currentProductQty
                            )
                          }
                        >
                          <Image src={REMOVE_CART_MOBILE} priority/>
                        </span>
                        <span className={"qty-value"}>{finalQtyToShow}</span>
                        <span
                          className={"plus"}
                          onClick={(event) =>
                            this.handlePatchCart(
                              event,
                              1, // For increase Product type is 1
                              ProductData,
                              myCart,
                              finalQtyToShow,
                              dispatch,
                              currentProductQty
                            )
                          }
                        >
                          <Image src={ADD_CART_MOBILE} priority/>
                        </span>
                      </Wrapper>
                    )}
                  </Button> 
                </div>

                <div className="col-6 px-0">
                  <Button className="buy-now" onClick={(event) => this.addToCart(event, 0, ProductData, myCart, 1, dispatch, currentProductQty,selectedTicket,selectedVarient)}>
                    {currentProductQty > 0 || (currentProductQty && currentProductQty.value > 0) ? locale.CONTINUE : locale.Participate}
                  </Button>
                </div>
              </div>
            </Wrapper>
          )}
        </div>

        {/* Model to open when quantity exceeded than stock quantity */}
        <BottomDrawer open={this.props.exceedQty} onClose={this.props.handleCloseExceedQty}>
          <ExceedQuantity Cross={Cross} ProductData={ProductData} handleExceedQty={this.props.handleExceedQty} handleCloseExceedQty={this.props.handleCloseExceedQty} handleOpensubstituteProduct={this.props.handlesubstituteProduct} />
        </BottomDrawer>

        <Model open={this.state.isExceed} onClose={this.handleCloseQuantity}>
          <QuntityExceed productQuantity={this.state.productQuantity} productUnits={this.state.productUnits} handleCloseQuantity={this.handleCloseQuantity} isMobile={this.props.isMobile} />
        </Model>

        {/* Login Module */}
        <MainDrawer open={this.state.authLogin} onClose={this.LoginDrawerClose}>
          <Authmodals IsMobile={this.props.isMobile} MobileView={true} MobileClose={this.LoginDrawerClose} />
        </MainDrawer>

          {/* Login Auth Module Drawer */}
        <MainDrawer onClose={this.handleAuthLogin} open={this.state.authOpen} anchor="bottom">
          <MobileLogin isCalledAsComponent={true} onClose={this.handleAuthLogin} />
        </MainDrawer>

        <MainModel
          open={this.state.ConfirmModel}
          onClose={() => this.handleModel(false)}
        >
          <div
            className="p-4"
            style={{ fontSize: "18px", fontWeight: 500 }}
          >
            <span>{locale?.FreeVarientPurchase1}<span className="hightlight-ticket">{ProductData?.productName}</span></span> <br />
            <span>{locale?.FreeVarientPurchase2}</span> <br />
            <div
              className="mt-3 d-flex justify-content-center general-button-wrapper"
              style={{ fontSize: "14px", fontWeight: 500 }}
            >
              <div className="d-flex justify-content-center">
                <div
                  className="confirm general-button"
                  onClick={(event) =>
                    this.buyFree(
                      event,
                      0,
                      ProductData,
                      myCart,
                      1,
                      this.props.dispatch,
                      1
                    )
                  }
                >
                  {locale?.Yes}
                </div>
              </div>
              <div className="d-flex justify-content-center">
                <div
                  className="cancel general-button"
                  onClick={() => this.handleModel(false)}
                >
                   {locale?.No}
                </div>
              </div>
            </div>
          </div>
        </MainModel>

        <style jsx>{`
        
          :global(.MuiDialog-paper) {
            margin: 0px;
          }
          .qty-value {
            color: ${THEME_COLOR};
          }
          :global(.err_email label) {
            margin: 0;
            margin: 0;
          }

          .notify_header {
            font-size: 14px;
            color: #707070;
          }

          .notify_btn {
            border-top: 1px solid #707070;
          }

          :global(.notify_btn > div > div > div) {
            margin: 5px 0;
          }

          .notify_btn > div p {
            padding-top: 15px;
            color: ${THEME_COLOR};
          }

          .notify_user {
            background: transparent !important;
            border: none !important;
          }

          :global(.inputControlGroup) {
            padding-bottom: 20px;
          }

          :global(.notify_input) {
            width: 100%;
            border: 1.3px solid #d1d1d1;
            border-radius: 4px;
            padding: 5px 10px;
            font-size: 14px;
            margin-top: 20px;
          }

          :global(.MuiDialog-paper) {
            margin: 0 !important;
          }

          :global(.notify_input:focus) {
            outline: none;
          }

          .notify_content {
            width: 300px;
            height: auto;
            padding: 10px 0;
          }

          :global(.MuiDialog-paperWidthSm) {
            max-width: inherit !important;
          }

          :global(.MuiDialog-paperScrollPaper) {
            max-height: inherit !important;
            flex-direction: inherit !important;
          }

          .pdp-footer :global(button) {
            width: 100%;
            padding: 10px 15px;
            border: none;
            border-radius: 40px;
            text-transform: uppercase;
            font-size: 15px;
            // height: 100% !important;
          }

          .wrapperClass {
            border-radius: 4px;
            background: ${THEME_COLOR};
          }

          .pdp-footer :global(.buy-now) {
            background: ${THEME_COLOR};
            color: ${BLACK_COLOR};
            height: 50px;
            border-radius:4px;
            opacity: 1;
            //font-weight: 600;
          }

          .pdp-footer :global(.cart-btn) {
            background: ${WHITE_COLOR};
            // font-weight: 500;
          }

          .pdp-footer :global(.cart-btn.numbers) {
            height: 54px;
            border-radius: 4px;
            height: 97%;
            width: 99%;
            padding: 10px 15px;
          }

          .pdp-footer :global(.update-cart) {
            background: ${CART_ORANGE_COLOR};
            color: ${WHITE_COLOR};
            // font-weight: 500;
            height: 50px;
          }
          .pdp-footer :global(.cart-btn:focus) {
            outline: none !important;
          }

          .pdp-footer :global(.cart-btn span) {
            width: 30%;
            display: inline-block;
            font-size: 20px;
          }

          .pdp-footer :global(.cart-btn .minus, .cart-btn .plus) {
            color: ${THEME_COLOR};
          }

          .outOfStock {
            color: ${DULL_RED};
            font-size: 14px;
            text-align: left;
            padding: 15px;
            margin: 0;
          }
          .hightlight-ticket{
            color: #F6CD46 !important;
          }
          .general-button-wrapper{
            gap: 12px;
          }
          .cancel.general-button {
            background-color: #ffffff;
            transition: 0.3s ease-in-out;
          }
          .cancel.general-button:hover{
            background-color: #2f2f2f;
            border-color: #2f2f2f;
            color: #ffffff;
          }
          .confirm.general-button:hover {
              background-color: #f1ca4c;
              border-color: #f1ca4c;
          }
          .general-button {
            background-color: #f6cb02;
            border: 1px solid #f6cb02;
            padding: 10px 28px;
            font-size: 14px;
            line-height: 19px;
            display: flex;
            align-items: center;
            cursor: pointer;
          }
          :global(.genral_space) {
            background-color: ${WHITE_COLOR};
            padding: 10px 16px 20px 16px;
          }
        `}</style>
      </Wrapper>
    );
  }
}

const mapStateToProp = (state) => {
  return {
    userProfileData: state.userProfileData,
    cartLoading: state.cartLoading,
    cartProducts: state.cartProducts,
  };
};

export default connect(mapStateToProp, null)(PDPFooterRaffles);
