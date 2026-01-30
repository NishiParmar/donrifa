import React from "react";
import _JSXStyle from "styled-jsx/style";
import Router from "next/router";
import { inCartPDP } from "../../../lib/cart/inCart";
import {
  getCartProductQtyPDP,
} from "../../../lib/cart/getCartProductData";
import {
  EMAIL,
} from "../../../lib/input-control-data/input-definitions";
import { manageUserCart } from "../../../lib/cart/cart-operation";
import Model from "../../../components/model/model";

// Material-UI Components
import Wrapper from "../../../hoc/wrapper";
import {
  WHITE_COLOR,
  THEME_COLOR,
  DULL_RED,
  CART_ORANGE_COLOR,
  ADD_CART_MOBILE,
  REMOVE_CART_MOBILE,
  CROSS_ICON,
} from "../../../lib/config";
import Button from "../../../components/button/button";
import Image from "../../../components/image/image";
import { connect } from "react-redux";
import CircularProgress from "@material-ui/core/CircularProgress";

import ExceedQuantity from "../../substitute-product/exceed-product";
import BottomDrawer from "../../../components/Drawer/bottom-drawer";
import MainDrawer from "../../../components/Drawer/Drawer";
import Authmodals from "../../authmodals";
import QuntityExceed from "../../../components/reusable-component/product-quantity-exceed";

class PdpFooter extends React.Component {
  state = {
    qtyInState: 1,
    qtyTouched: false,
    isvalid: true,
    isFormValid: false,
    authLogin: false,
  };

  componentDidMount = () => {
    this.props.onRef ? this.props.onRef(this) : "";
    this.setState(
      {
        qtyInState: this.getCurrentQty() && this.getCurrentQty().value,
      },
      () => {
        this.props.setupDefaultVariants(this.props.ProductData);
      }
    );
  };

  handleIncrement = () => {
    let { value } = this.getCurrentQty() || {};
    let qty = !this.state.qtyTouched ? value : this.state.qtyInState;
    // maintain 1 variable for local quantity update detection by user
    this.setState({
      qtyInState: qty + 1,
      qtyTouched: true,
    });
  };

  handleDecrement = () => {
    if (this.state.qtyInState > 0 || !this.state.qtyTouched) {
      let { value } = this.getCurrentQty() || {};
      let qty = !this.state.qtyTouched ? value : this.state.qtyInState;

      // maintain 1 variable for local quantity update detection by user
      this.setState({
        qtyInState: qty - 1,
        qtyTouched: true,
      });
    }
  };

  handleBuyNow = (ProductData, event) => {
    // inCartPDP(selectedSizeVariant ? selectedSizeVariant.unitId : "", cartProducts)
    const { cartProducts, myCart } = this.props;
    const { selectedSizeVariant, selectedColorVariant } = this.state;
    let currentProductQty =
      cartProducts &&
      inCartPDP(
        selectedSizeVariant
          ? selectedSizeVariant.unitId
          : selectedColorVariant
          ? selectedColorVariant.unitId
          : "",
        cartProducts
      ) >= 0
        ? cartProducts[
            inCartPDP(
              selectedSizeVariant
                ? selectedSizeVariant.unitId
                : selectedColorVariant
                ? selectedColorVariant.unitId
                : "",
              cartProducts
            )
          ].quantity
        : 0;

    if (currentProductQty > 0) {
      Router.push("/cart");
    } else {
      manageUserCart(event, 0, ProductData, myCart, 1, this.props.dispatch);
      setTimeout(() => {
        Router.push("/cart");
      }, 150);
    }
  };

  // ADD TO CART Button
  addToCart = (
    event,
    operationType,
    Product,
    myCart,
    newQuantity,
    callback,
    currentQty
  ) => {
    const { ProductData, variantsDrawer } = this.props;

    let isVariantsAvailable =
      ProductData &&
      ProductData.variants &&
      ProductData.variants[0] &&
      ProductData.variants[0].sizeData &&
      ProductData.variants[0].sizeData.length > 1
        ? true
        : false;

    // if (this.props.APIvariants.length > 0) {
    //   this.props.handleVarietDrawer();
    // }

    // this.props.variantsDrawer ? this.props.closeVariantsDrawer() : ""; // close varient Drawer if it is Open When click on ADD TO CART button

    if (currentQty && currentQty.value > 0) {
      Router.push("/cart");
      return;
    }

    const { selectedSizeVariant, selectedColorVariant } = this.props;

    let pdpProdData = {
      ...Product,
      childProductId: selectedSizeVariant
        ? selectedSizeVariant.childProductId
        : selectedColorVariant
        ? selectedColorVariant.childProductId
        : Product.childProductId,
      unitId: selectedSizeVariant
        ? selectedSizeVariant.unitId
        : selectedColorVariant
        ? selectedColorVariant.unitId
        : Product.unitId,
    };

    let finalQty = Product?.mouData?.mouQty ? Product.mouData.mouQty : 1;

    isVariantsAvailable && !variantsDrawer // if Varient is Available and variantsDrawer is not open then it becomes true
      ? this.props.handleVarietDrawer()
      : manageUserCart(
          event,
          0,
          pdpProdData,
          myCart,
          finalQty,
          this.props.dispatch,
          "PDP"
        );

    this.setState({ qtyTouched: false });
  };

  handlePatchQtyCallback = (args) => {
    this.props.dispatch(args);
    setTimeout(() => {
      this.setState({ qtyTouched: false });
    }, 500);
  };

  // Path Cart API Call
  handlePatchCart = (
    event,
    operationType,
    Product,
    myCart,
    newQuantity,
    callback,
    currentQty
  ) => {
    const { qtyInState } = this.state;

    if (
      newQuantity &&
      newQuantity + 1 > Product.maxQuantityPerUser &&
      operationType != 2
    ) {
      this.handleOpenQuantity(Product);
      return;
    } else {
      if (newQuantity && newQuantity + 1 > Product.availableQuantity) {
        alert("You are exceeding limit,we don't have enough stock");
      } else {
        const { selectedSizeVariant, selectedColorVariant } = this.props;
        let pdpProdData = {
          ...Product,
          childProductId: selectedSizeVariant
            ? selectedSizeVariant.childProductId
            : selectedColorVariant
            ? selectedColorVariant.childProductId
            : Product.childProductId,
          unitId: selectedSizeVariant
            ? selectedSizeVariant.unitId
            : selectedColorVariant
            ? selectedColorVariant.unitId
            : Product.unitId,
        };

        // remove the prodcuct from cart if the selected quantity is 0.
        if (qtyInState == 0) {
          manageUserCart(
            null,
            operationType,
            pdpProdData,
            this.props.myCart,
            newQuantity,
            this.handlePatchQtyCallback
          );
          return;
        }

        manageUserCart(
          null,
          operationType,
          pdpProdData,
          this.props.myCart,
          newQuantity,
          this.handlePatchQtyCallback
        ); // calling function to update the cart for the product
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
    const {
      cartProducts,
      ProductData,
      selectedColorVariant,
      selectedSizeVariant,
    } = this.props;

    return getCartProductQtyPDP(
      cartProducts,
      ProductData,
      selectedColorVariant,
      selectedSizeVariant
    );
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

  render() {
    const {
      cartProducts,
      myCart,
      ProductData,
      selectedColorVariant,
      selectedSizeVariant,
      dispatch,
      locale,
      outOfStock,
      variantsDrawer,
    } = this.props;
    const { handleChange } = this;
    const { qtyTouched, qtyInState, isvalid } = this.state;

    // get attributes from cart products
    let currentProductQty = this.getCurrentQty();

    let finalQtyToShow = qtyTouched
      ? qtyInState
      : currentProductQty && currentProductQty.value;

    let isVariantsAvailable =
      ProductData &&
      ProductData.variants &&
      ProductData.variants[0] &&
      ProductData.variants[0].sizeData &&
      ProductData.variants[0].sizeData.length > 1
        ? true
        : false;

    const Cross = (
      <div
        class="col-auto text-right pr-4"
        onClick={this.props.handleCloseExceedQty}
      >
        <img src={CROSS_ICON} height="13px" className="jsx-3480786277" alt=""/>
      </div>
    );

    return (
      <Wrapper>
        <div className="pdp-footer">
          {!currentProductQty ||
          outOfStock ||
          (currentProductQty && currentProductQty.value < 1) ? (
            outOfStock ? (
              <Wrapper>
                <div className="col-6 px-0">
                  <p className="outOfStock text-center text-danger">
                    {locale?.outOfStock}
                  </p>
                </div>
                <div className="col-6 px-0">
                  <Button className="buy-now" onClick={this.props.opennotifyModel}>
                    {locale?.notifyMe}
                  </Button>
                </div>
              </Wrapper>
            ) : (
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
                        currentProductQty
                      )
                    }
                  >
                    {locale?.addToCart}
                  </Button> 
                )}
              </div>
            )
          ) : (
            <Wrapper>
              <div className="d-flex w-100 wrapperClass">
                <div className="col-6 px-0 d-flex align-items-center justify-content-center">
                  <Button
                    className="cart-btn numbers"
                  >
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
                  <Button
                    className="buy-now"
                    onClick={(event) =>
                      this.addToCart(
                        event,
                        0,
                        ProductData,
                        myCart,
                        1,
                        dispatch,
                        currentProductQty
                      )
                    }
                  >
                    {currentProductQty > 0 ||
                    (currentProductQty && currentProductQty.value > 0)
                      ? locale.goToCart
                      : locale.addToCart}
                  </Button>
                </div>
              </div>
            </Wrapper>
          )}
        </div>


        {/* Model to open when quantity exceeded than stock quantity */}
        <BottomDrawer
          open={this.props.exceedQty}
          onClose={this.props.handleCloseExceedQty}
        >
          <ExceedQuantity
            Cross={Cross}
            ProductData={ProductData}
            handleExceedQty={this.props.handleExceedQty}
            handleCloseExceedQty={this.props.handleCloseExceedQty}
            handleOpensubstituteProduct={this.props.handlesubstituteProduct}
          />
        </BottomDrawer>

        <Model open={this.state.isExceed} onClose={this.handleCloseQuantity}>
          <QuntityExceed
            productQuantity={this.state.productQuantity}
            productUnits={this.state.productUnits}
            handleCloseQuantity={this.handleCloseQuantity}
            isMobile={this.props.isMobile}
          />
        </Model>

        {/* Login Module */}
        <MainDrawer open={this.state.authLogin} onClose={this.LoginDrawerClose}>
          <Authmodals
            IsMobile={this.props.isMobile}
            MobileView={true}
            MobileClose={this.LoginDrawerClose}
          />
        </MainDrawer>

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
            border-radius: 4px;
            text-transform: uppercase;
            font-size: 15px;
            // height: 100% !important;
          }

          .wrapperClass {
            border-radius: 40px;
            background: ${THEME_COLOR};
          }
          

          .pdp-footer :global(.buy-now) {
            background: ${THEME_COLOR};
            color: #2F2F2F;
            height: 50px;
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
        `}</style>
      </Wrapper>
    );
  }
}

const mapStateToProp = (state) => {
  return {
    userProfileData: state.userProfileData,
    cartLoading: state.cartLoading,
  };
};

export default connect(mapStateToProp, null)(PdpFooter);
