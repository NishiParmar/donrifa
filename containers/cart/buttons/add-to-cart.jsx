import React from "react";
import _JSXStyle from "styled-jsx/style";
import { connect } from "react-redux";
import {
  DEFAULT_COUNTRY,
  HomeNormal_Heart,
  Selected_Heart,
  THEME_COLOR,
} from "../../../lib/config";
import Wrapper from "../../../hoc/wrapper";
import Authmodals from "../../authmodals/index";
const CircularProgress = dynamic(() => import("@material-ui/core/CircularProgress"));
const Model = dynamic(() => import("../../../components/model/model"),{ ssr: false });
const MainDrawer = dynamic(() => import("../../../components/Drawer/Drawer"),{ ssr: false });
const NotifyModel = dynamic(() => import("../../pdp-sections/mobile/notify-model"),{ ssr: false });

// Actions
import { manageUserCart } from "../../../lib/cart/cart-operation";
import { getCookie } from "../../../lib/session";
import Button from "../../../components/button/button";
import { isUserLoggedIn } from "../../../lib/user-actions/isUserLoggedIn";
import { getMyIP } from "../../../lib/platform/user-platform-data";
import { SHOW_SNACKBAR } from "../../../redux/actions/actionTypes";
import { analytics_addToCart } from "../../../components/Pixel/Google-Analytics";
import dynamic from "next/dynamic";
class AddCartButton extends React.Component {
  state = {
    vertical: "",
    CartError: false,
    ShowBtn: false,
    authLogin: false,
    // isFavouriteLocal: false,
    itemAddedCart: {},
    notifyModel: false,
  };

  componentDidMount() {
    const { product } = this.props;
    this.setState({
      ShowBtn: true,
      isFavouriteLocal: product.isFavourite,
    });
  }

  checkProductInCart = (product, myCart) => {
    const productID = product.childProductId;

    const productIncart = myCart?.sellers?.find((seller) =>
      seller?.products?.find((product) => product?._id && product._id === productID)
    )

    return productIncart;
  }
  // Open / Close Notify Model
  handleModel = (selectedProduct) => {
    this.setState({
      notifyModel: !this.state.notifyModel,
      selectedProduct: selectedProduct,
    });
  };

  
  //handle cart
  handleCart = (event, operationType, product, myCart, newQty, callback) => {
    const prodInCart = this.checkProductInCart(product, myCart);

    if(!prodInCart) {
      this.addToCart(event, operationType, product, myCart, newQty, callback);
    } else {
      this.props.dispatch({type: SHOW_SNACKBAR, data: {
        message: "Product is already in cart",
        variant: "error",
        timeout: 3000,
        horizontal: "left",
        vertical: "bottom",
        open: true
      }
      }
      )
    }
  }
  // ADD TO CART Module
  addToCart = (event, operationType, product, myCart, newQty, callback) => {
    event.preventDefault();
    event.stopPropagation();
    analytics_addToCart(product);
    let finalQty =
      product.mouData && product.mouData.mouQty ? product.mouData.mouQty : 1;

    if (this.props.itemAddedCart?.value > 0) {
      manageUserCart(
        event,
        3,
        product,
        myCart,
        this.props.itemAddedCart?.value + 1,
        callback
      );
    } else {
      manageUserCart(event, operationType, product, myCart, finalQty, callback);
    }

    if (this.props.handleSelectVarient) {
      this.props.handleSelectVarient({});
    }
  };

  // Close Cart Model
  handleCartClose = () => {
    this.setState({ CartError: false });
  };

  // Open / Close Auth Login
  handleMobileAuth = () => {
    this.setState({ authLogin: !this.state.authLogin });
  };

  // Auth Model
  handleAuthOpen = (event) => {
    event.preventDefault();
    event.stopPropagation();

    this.AuthRef.openAuthmodal();
  };

  showSnackbar = (message, type, timeout, horizontal, vertical) => {
    this.props.dispatch({
      type: SHOW_SNACKBAR, 
      data:{
        message: message,
        variant: type,
        vertical: "bottom",
        horizontal: "left",
        timeout: 3000,
        open: true,
      }
    });
  };
  // Function for the Notification (Snakbar)
  handleSnackbarClose = (reason) => {
    if (reason === "clickaway") {
      return;
    }
    this.setState({ open: false });
  };

  // If Varient is there then calling api to get that product varients
  openVarients = async (event, product) => {
    const productVarientServices = await import('../../../services/similar-product')
    event.preventDefault();
    event.stopPropagation();

    productVarientServices.getProductVarient(product.childProductId)
      .then((data) => {
        this.setState(
          {
            varients: data && data.data && data.data.data ? data.data.data : [],
          },
          () => {
            this.props.handleVariants(this.state.varients);
          }
        );
      })
      .catch((err) => {
        this.setState(
          {
            varients: [],
          },
          () => {
            this.props.handleVariants(this.state.varients);
          }
        );
      });
  };

  // Add to Favourite API Call
  handleFavorite = async (event, product) => {
    const productServices = await import('../../../services/products')
    event.preventDefault();
    event.stopPropagation();
    let myIp = await getMyIP();

    let favoritePayload = {
      userid: getCookie("uid"),
      productid: product.childProductId,
      ipaddress: myIp,
      latitude: getCookie("lat") ? parseFloat(getCookie("lat")) : "",
      longitude: getCookie("long") ? parseFloat(getCookie("long")) : "",
      cityid: getCookie("ucity"),
      countryid: getCookie("country") || DEFAULT_COUNTRY,
    };

    if (this.state.isFavouriteLocal) {
      productServices.removeFromFavorite(favoritePayload)
        .then((data) => {
          if (this.props.showRemoveIcon) {
            this.props.onRemove(product);
          } else {
            this.setState({
              isFavouriteLocal: false,
            });
            this.props.setlocalFavOption(false);
          }
        })
        .catch((err) => { });
    } else {
      productServices.addToFavorite(favoritePayload)
        .then((data) => {
          this.handleWishlistDataLayer();
          this.setState({
            isFavouriteLocal: true,
          });
          this.props.setlocalFavOption(true);
        })
        .catch((err) => { });
    }
  };
  handleWishlistDataLayer = () => {
    const  { fbq, gtag } = window;
    if(fbq){
      fbq('track', 'AddToWishlist');
    }
  }

  render() {
    const { product, myCart, isMobile, gridView } = this.props;
    return (
      <Wrapper>
        {this.state.ShowBtn && (
          <div className="btn_module">
            {isMobile ? (
              <button className="btn btn-default addBtn form-control">
                <span>Add</span>
              </button>
            ) : (
              <Wrapper>
                <Button
                  className="addBtnClass"
                  disabled={this.props.isDisabled}
                  style={{ opacity: this.props.isDisabled ? "0.5" : "1" }}
                  onClick={
                    product.variantCount || product.isSizeAvailable 
                      ? 
                        product.isSizeAvailable == false
                        ? 
                          product.outOfStock ? () => this.handleModel(product) :
                          (event) =>
                            this.handleCart(
                              event,
                              0,
                              product,
                              myCart,
                              1,
                              this.props.dispatch
                            )
                        : product.variantCount == true
                          ? (event) => this.openVarients(event, product)
                          : product.outOfStock 
                          ? () => this.handleModel(product)
                          : (event) =>
                            this.handleCart(
                              event,
                              0,
                              product,
                              myCart,
                              1,
                              this.props.dispatch
                            )
                        : product.outOfStock
                        ? () => this.handleModel(product)
                        : (event) =>
                          this.handleCart(
                            event,
                            0,
                            product,
                            myCart,
                            1,
                            this.props.dispatch
                          )
                  }
                >
                  {this.props.cartLoading && this.props.addCartProductId == product.parentProductId ? (
                      <CircularProgress size={24} />
                  ) : product.variantCount || product.isSizeAvailable 
                    ? 
                      product.isSizeAvailable == false
                      ? 
                        product.outOfStock ? "NOTIFY ME" :
                        "ADD TO CART"
                      : product.variantCount == true
                        ?  "SELECT SIZE"
                        : product.outOfStock 
                        ? "NOTIFY ME"
                        : "ADD TO CART"
                    : product.outOfStock
                        ? "NOTIFY ME"
                        : "ADD TO CART"
                    }
                </Button>

                {/* Hide Module for Grid Module */}
                {this.props.similarItem ? (
                  ""
                ) : (
                  <div
                    className="ml-2"
                    onClick={
                      isUserLoggedIn()
                        ? (event) => this.handleFavorite(event, product)
                        : (event) => this.handleAuthOpen(event)
                    }
                  >
                    {this.props.localFavOptionenable ? (
                      !isUserLoggedIn() ? (
                        <img src={HomeNormal_Heart} alt="HomeNormal_Heart" style={{ width: "2.633vw", height: "2.633vw", border: '1px solid #B6B8CE', borderRadius: "40px" }} className="HomeNormal_Heart" />
                      ) : this.props.localFavOption ? (
                        <img
                          src={Selected_Heart}
                          className="selected_heart"
                          style={{ width: "2.633vw", height: "2.633vw", borderRadius: "40px" }}
                        />
                      ) : (
                        <img src={HomeNormal_Heart} alt="HomeNormal_Heart" style={{ width: "2.633vw", height: "2.633vw", border: '1px solid #B6B8CE', borderRadius: "40px" }} className="HomeNormal_Heart" />
                      )
                    ) : (
                      !isUserLoggedIn() ? (
                          <img src={HomeNormal_Heart} alt="HomeNormal_Heart" style={{ width: "2.633vw", height: "2.633vw", border: '1px solid #B6B8CE', borderRadius: "40px" }} className="HomeNormal_Heart" />
                        ) : this.state.isFavouriteLocal ? (
                          <img
                            src={Selected_Heart} alt="Selected_Heart"
                            className="selected_heart"
                            style={{ width: "2.633vw", height: "2.633vw", borderRadius: "40px" }}
                          />
                        ) : (
                          <img src={HomeNormal_Heart} alt="HomeNormal_Heart" style={{ width: "2.633vw", height: "2.633vw", border: '1px solid #B6B8CE', borderRadius: "40px" }} className="HomeNormal_Heart" />
                        )
                      )}
                    {/* {!isUserLoggedIn() ? (
                      <img src={HomeNormal_Heart} alt="HomeNormal_Heart" style={{ width: "2.633vw", height: "2.633vw", border: '1px solid #B6B8CE', borderRadius: "40px" }} className="HomeNormal_Heart" />
                    ) : this.state.isFavouriteLocal ? (
                      <img
                        src={Selected_Heart} alt="Selected_Heart"
                        className="selected_heart"
                        style={{ width: "2.633vw", height: "2.633vw", border: '1px solid #B6B8CE', borderRadius: "40px" }}
                      />
                    ) : (
                      <img src={HomeNormal_Heart} alt="HomeNormal_Heart" style={{ width: "2.633vw", height: "2.633vw", border: '1px solid #B6B8CE', borderRadius: "40px" }} className="HomeNormal_Heart" />
                    )} */}
                  </div>
                )}
              </Wrapper>
            )}
          </div>
        )}

        {/* Web Auth Model */}
        <Authmodals onRef={(ref) => (this.AuthRef = ref)} />

        {/* Mobile Login Auth Model */}
        {this.state.authLogin && <MainDrawer open={this.state.authLogin} onClose={this.handleMobileAuth}>
          <Authmodals
            IsMobile={this.props.isMobile}
            MobileView={this.props.isMobile}
            MobileClose={this.handleMobileAuth}
          />
        </MainDrawer>}

        {/* Error Show Single Store item in Cart */}
        {this.state.CartError && <Model open={this.state.CartError} onClose={this.handleCartClose}>
          <div className="Chart_cotainer">
            <div className="col-12 text-center py-3">
              <h5 className="sucess_text">Single store Item allow in cart.</h5>
              <button onClick={this.handleCartClose} className="email_close">
                Close
              </button>
            </div>
          </div>
        </Model>}

        {/* Notify Me Model */}
        {this.state.notifyModel && <Model open={this.state.notifyModel} onClose={this.handleModel}>
          <NotifyModel
            userProfileData={this.props.userProfileData}
            closeModel={this.handleModel}
            ProductData={this.state.selectedProduct}
            addTocart="a"
            // showSnackbar={this.showSnackbar}
            showSnackbar={this.props.showSnackbar}
          />
        </Model>}

        <style jsx>{`
          :global(.MuiSnackbarContent-root){
            flex-wrap: nowrap;
            width: max-content;
          }
          .sucess_text {
            font-size: 17px;
            font-weight: 400;
          }

          :global(.addBtnClass) {
            color: black!important;
            background: none;
            border: 1px solid ${"#B6B8CE"};
            font-size: 0.79vw;
            border-radius: 20px;
            padding: 0.329vw 0.987vw;
            width: ${gridView ? "80%" : "100%"};
            height: 2.436vw;
          }

          :global(.addBtnClass:focus) {
            outline: none !important;
          }

          .btn_module {
            display: flex;
            -webkit-box-align: center;
            align-items: center;
            justify-content: ${gridView ? "end" : "space-between"};
          }

          .addBtn {
            background-color: #ffff;
            border-radius: 4px !important;
            color: ${THEME_COLOR};
            padding: 4px 0px !important;
            border: 1px solid ${THEME_COLOR} !important;
            font-size: 12px !important;
            //font-weight: 600;
            display: flex;
            align-items: center;
            justify-content: space-around;
          }

          .plp_addcart {
            box-shadow: rgba(0, 0, 0, 0.1) 0px 0px 2px 0px;
            border: 1px solid ${THEME_COLOR};
            border-radius: 12px;
            height: 2.1vw;
            color: ${THEME_COLOR};
            width: 100%;
            margin-top: 15px;
            background: #fff;
            margin: 0;
          }
          .plp_addcart-mobile {
            box-shadow: rgba(0, 0, 0, 0.1) 0px 0px 2px 0px;
            border: 1px solid ${THEME_COLOR};
            border-radius: 12px;
            height: 25px;
            color: ${THEME_COLOR};
            width: 100%;
            margin-top: 15px;
            background: #fff;
            margin: 0;
          }
          .email_close {
            border: 1px solid ${THEME_COLOR};
            background: #fff;
            padding: 6px;
            width: 35%;
            color: ${THEME_COLOR};
            margin-top: 10px;
            // font-weight: 500;
          }
          .plus_style {
            display: flex;
            -webkit-box-align: center;
            align-items: center;
            border-color: rgb(166, 172, 179);
            -webkit-box-align: center;
            align-items: center;
            background-color: rgb(244, 246, 248);
            border: 0.8px solid rgb(166, 172, 179);
            border-radius: 20px;
            display: flex;
            height: 17px;
            -webkit-box-pack: center;
            justify-content: center;
            position: absolute;
            right: -2px;
            top: -2px;
            width: 17px;
          }
        `}</style>
      </Wrapper>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    locale: state.locale,
    myCart: state.myCart,
    cartProducts: state.cartProducts,
    userProfileData: state.userProfileData,
    updateCartAlreadyData: state.updateCartAlreadyData,
    cartLoading: state.cartLoading,
    addCartProductId: state.addCartProductId,
  };
};

export default connect(mapStateToProps)(AddCartButton);
