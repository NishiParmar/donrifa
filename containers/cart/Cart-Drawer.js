// Main React Components
import React from "react";
import _JSXStyle from "styled-jsx/style";
import Router from "next/router";
import { connect } from "react-redux";
import { BLACK_COLOR, FONT_FAMILY, FONT_FAMILY3_REGULAR, FONT_FAMILY_LIGHT } from "../../lib/config";
import dynamic from "next/dynamic";

// Wrapper Components
import Wrapper from "../../hoc/wrapper";

// Img && Color
import { Close_icon, THEME_COLOR, WHITE_COLOR, NO_CART_ORDER_FOUND,DEFAULT_CURRENCY, CROSS_ICON } from "../../lib/config";

// Imported Components
const Cartitemlist = dynamic(() => import("../product-cart/cart_itemlist"));
const CartPricing = dynamic(() => import("../product-cart/cart_pricing"));

import { getCookie, setCookie } from "../../lib/session";
const CircularUnderLoad = dynamic(() => import("../../components/loader/circular-loader"));
import NormalProgressButton from "../../components/loader/normal-button-with-loader";
import { getCartAction } from "../../redux/actions/cart/cart";
const ProductSaveLaterGrid = dynamic(() => import("../product-grid/productSaveLater-card"));
import { convertToFloat } from "../../lib/math/convertToFloat";
import Authmodals from "../authmodals";
import { isUserLoggedIn } from "../../lib/user-actions/isUserLoggedIn";
const Drawer = dynamic(() => import("../../components/Drawer/Drawer"),{ ssr: false });
const ProductGrid = dynamic(() => import("../product-grid/product-grid"));
const NoProductsFound = dynamic(() => import("../empty-screens/no-products"));

import { setDeliveryFees } from "../../redux/actions/deliveryFees/deliveryFees";
import { SHOW_SNACKBAR } from "../../redux/actions/actionTypes";
import { analytics_beginCheckout } from "../../components/Pixel/Google-Analytics";

const cartproductSettings = {
  dots: false,
  infinite: false,
  arrows: true,
  speed: 500,
  slidesToShow: 2,
  slidesToScroll: 1,
};
class CartIndex extends React.Component {
  state = {
    loading: false,
    similarBtnLoading: false,
    selfPickupLoading: false,
    savedLaterProducts: [],
    defaultDeliveryFees: false,
  };

  componentDidMount = async () => {
    let getDeliveryFeesServices = await import("../../services/cart");
    this.props.dispatch(getCartAction()); // get cart action
    // this.handlegetSavelaterProduct();
    this.handleUserAddress();
    if (isUserLoggedIn()) {
      const { myCart } = this.props;
      let addressId = getCookie("addressid");
      getDeliveryFeesServices
        .getDeliveryFees(myCart._id, addressId)
        .then((data) => {
          let fetchDeliveryFees = data && data.status;
          this.setState(
            {
              deliveryFees: data && data.data && data.data.data ? data.data.data.deliveryFee : 0,
            },
            () => {
              this.props.dispatch(setDeliveryFees(this.state.deliveryFees));
              this.props.dispatch(getCartAction()); // Get Cart Action
            }
          );

          if (fetchDeliveryFees == 200) {
            this.setState({
              deliveryFeesModel: false,
              ShowErrorDrawer: false,
              Selecteduseraddress: true,
              FinalSelectedAddress: true,
              btnLoading: false,
              defaultDeliveryFees: false,
            });
            Router.push(this.props.href);
          } else {
            this.setState({
              right: false,
              deliveryFeesModel: true,
              ShowErrorDrawer: true,
              btnLoading: false,
              defaultDeliveryFees: true,
            });
          }
        })
        .catch((err) => {
          this.setState({
            defaultDeliveryFees: true,
          });
        });
    } else {
      this.setState({
        defaultDeliveryFees: true,
      });
    }
  };

  handleGetAddress = async () => {
    const getAddressServices = await import("../../services/address");
    getAddressServices
      .getAddress()
      .then((data) => {
        this.setState(
          {
            UserAddress: data && data.data && data.data.data ? data.data.data : [],
          },
          () => {
            let DefaultAddress =
              this.state.UserAddress && this.state.UserAddress.length > 0
                ? this.state.UserAddress.find((address, index) => {
                    return address.default ? address : null;
                  })
                : "";

            this.setState({
              addressid: DefaultAddress._id,
              selectedAddress: DefaultAddress,
            });
          }
        );
      })
      .catch((err) => {
        this.setState({
          UserAddress: [],
          addressLoad: false,
        });
      });
  };

  // Function to get Address
  handleUserAddress = async () => {
    const getAddressServices = await import("../../services/address");
    getAddressServices
      .getAddress()
      .then((data) => {
        this.setState(
          {
            UserAddress: data && data.data && data.data.data ? data.data.data : [],
            addressLength: data && data.data && data.data.data ? data.data.data.length : [],
            addressLoad: false,
          },
          () => {
            let DefaultAddress =
              this.state.UserAddress && this.state.UserAddress.length > 0
                ? this.state.UserAddress.find((address, index) => {
                    return address.default ? address : null;
                  })
                : "";
            this.setState({
              selectedAddress: DefaultAddress,
            });
            this.state.UserAddress.length > 0 ? setCookie("addressid", DefaultAddress?._id) : setCookie("addressid", "");
          }
        );
      })
      .catch((err) => {
        this.setState({
          UserAddress: [],
          addressLoad: false,
        });
      });
  };

  // unused function
  // Delivery Feess API Call Module
  handleGetDeliveryFeess = async () => {
    const countDeliveryFeeServices = await import("../../services/cart");
    const { myCart } = this.props;
    this.setState({ FeesLoading: true });

    await this.props.dispatch(getCartAction()); // Get Cart Action

    countDeliveryFeeServices
      .countDeliveryFee(myCart._id, this.state.selectedAddress._id)
      .then((data) => {
        fetchDeliveryFees = data && data.status;
        this.setState(
          {
            deliveryFees: data && data.data && data.data.data ? data.data.data.deliveryFee : 0,
            FeesLoading: false,
          },
          () => {
            this.props.dispatch(setDeliveryFees(this.state.deliveryFees));
          }
        );
      })
      .catch((err) => {
        this.setState({ FeesLoading: false });
      });
  };

  // Min Order Value Check for Order Delivery
  handleOrderValue = () => {
    if (isUserLoggedIn()) {
      if (window.location.pathname == "/cart") {
        this.props.onClose();
      } else {
        this.setState({
          loading: true,
        });
        analytics_beginCheckout(this.props.cartProducts);
        Router.push(`/cart`);
      }
    } else {
      this.handleAuthOpen();
    }
  };

  handleAuthOpen = () => {
    this.AuthRef.openAuthmodal();
  };
  handleScrollToId = () => {
    let element = document.getElementById("message");
    element.scrollIntoView();
  };
  // Terms Route
  handleTerms = () => {
    Router.push(`/customer-service/static/pages/Terms-Conditions`);
  };

  // Handle get product form saved for later
  handlegetSavelaterProduct = async () => {
    const getSaveLaterProductServices = await import("../../services/save-later");
    this.setState({ isloded: true });

    const storeCategoryId = getCookie("catId");
    getSaveLaterProductServices
      .getSaveLaterProduct(storeCategoryId)
      .then((data) => {
        this.setState({
          savedLaterProducts: data?.data?.data?.products,
          isloded: false,
        });
      })
      .catch((err) => {
        this.setState({
          savedLaterProducts: [],
          isloded: false,
        });
      });
  };

  // Handle Move to cart product
  handleMoveToCart = async (ProductData) => {
    const postMoveToCartServices = await import("../../services/save-later");
    this.setState({ isloded: true });

    let saveLaterPaylod = {
      productId: ProductData?._id,
      storeId: ProductData?.storeId,
      storeCategoryId: getCookie("catId"),
    };

    postMoveToCartServices
      .postMoveToCart(saveLaterPaylod)
      .then(() => {
        this.props.dispatch({
          type: SHOW_SNACKBAR,
          data: {
            vertical: "bottom",
            horizontal: "left",
            message: "Product Added Successfully",
            variant: "success",
            timeout: 3000,
            open: true,
          },
        });
        this.props.dispatch(getCartAction()); // Get Cart Action
        this.handlegetSavelaterProduct();
        // this.setState({ isloded: false })
      })
      .catch((err) => {
        this.props.dispatch({
          type: SHOW_SNACKBAR,
          data: {
            vertical: "bottom",
            horizontal: "left",
            message: err.message,
            variant: "error",
            timeout: 3000,
            open: true,
          },
        });
        this.setState({ isloded: false });
      });
  };

  // Handle delete product form saved for later
  handleDeleteProduct = async (ProductData) => {
    const deleteSaveLaterProductServices = await import("../../services/save-later");
    this.setState({ isloded: true });
    let productDeletePaylod = {
      productId: ProductData?._id,
      storeId: ProductData?.storeId,
      storeCategoryId: getCookie("catId"),
    };
    deleteSaveLaterProductServices
      .deleteSaveLaterProduct(productDeletePaylod)
      .then(() => {
        this.props.dispatch({
          type: SHOW_SNACKBAR,
          data: {
            vertical: "bottom",
            horizontal: "left",
            message: "Product Deleted Successfully",
            variant: "success",
            timeout: 3000,
            open: true,
          },
        });
        this.props.dispatch(getCartAction()); // Get Cart Action
        this.handlegetSavelaterProduct();
        // this.setState({ isloded: false })
      })
      .catch((err) => {
        this.props.dispatch({
          type: SHOW_SNACKBAR,
          data: {
            vertical: "bottom",
            horizontal: "left",
            message: err.message,
            variant: "error",
            timeout: 3000,
            open: true,
          },
        });
        this.setState({ isloded: false });
      });
  };

  closeDrawer = () => {
    this.setState({
      productDrawer: false,
    });
  };

  // Similar Product API Call
  handleSimilarProduct = async (parentProductId) => {
    let getSimilarProductServices = await import("../../services/similar-product");
    this.setState({
      similarBtnLoading: true,
      SelectedparentProductId: parentProductId,
    });

    getSimilarProductServices
      .getSimilarProduct(parentProductId)
      .then((data) => {
        this.setState({
          productDrawer: !this.state.productDrawer,
          similarProduct: data && data.data && data.data.products ? data.data.products : [],
          similarBtnLoading: false,
        });
      })
      .catch((err) => {
        this.setState({
          productDrawer: !this.state.productDrawer,
          similarProduct: [],
          similarBtnLoading: false,
        });
      });
  };

  // Get Final Promo Price from Child to Parent
  getPromoPrice = (PromotionData) => {
    this.setState({
      PromotionData: PromotionData,
    });
  };

  render() {
    const { myCart, onClose, cartProducts, locale } = this.props;
    const { sellers } = myCart;
    const currency = myCart ? myCart.currencyCode || DEFAULT_CURRENCY : DEFAULT_CURRENCY;
    const isCartAvailable = sellers && sellers.length > 0;
    return (
      <Wrapper>
        <div className="cart_cotainer">
          {/* Header Module */}
          <div className="col-12 headerSticky">
            <div className="row header_cart">
              <div className="col-8 text-left">
                <p>
                  {locale?.CartDrawer} ( {cartProducts && cartProducts.length} )
                </p>
              </div>
              <div className="col-4 text-right">
                <img src={Close_icon} onClick={onClose} alt=""/>
              </div>
            </div>
          </div>

          {this.state.isloded ? (
            <>
              <div className="col-12 d-flex loderSections justify-content-center align-items-center" style={{ height: "100vh" }}>
                <CircularUnderLoad
                  loaderStyle={{
                    color: THEME_COLOR,
                  }}
                  thickness={3}
                />
              </div>
            </>
          ) : (
            <Wrapper>
              {cartProducts && cartProducts.length > 0 ? (
                <div className="cartBody">
                  {/* Cart Products Module */}
                  <Cartitemlist
                    myCart={myCart}
                    handlegetSavelaterProduct={this.handlegetSavelaterProduct}
                    handleLoader={this.handleLoader}
                    handleGetDeliveryFeess={this.handleGetDeliveryFeess}
                    selectedAddress={this.state.selectedAddress}
                    getPromoPrice={this.getPromoPrice}
                  />

                  {/* Promo Module */}
                  {/* <div id="message">
                    <PromocodeModule
                      myCart={myCart}
                      getPromoPrice={this.getPromoPrice}
                      selectedAddress={this.state.selectedAddress}
                    />
                  </div> */}

                  {/* Cart Pricing Module */}
                  <div>
                    <CartPricing myCart={myCart} locale={locale} FeesLoading={this.state.FeesLoading} PromotionData={this.state.PromotionData} deliveryFees={this.state.deliveryFees} defaultDeliveryFees={this.state.defaultDeliveryFees} />
                  </div>

                  <div className="" id="message">
                    {/* 3 Slogan */}
                    {/* <div className="col-12 pt-4 pb-3">
                      <div className="row align-center  ">
                        <div className="col-4">
                          <div className="d-flex" style={{ paddingBottom: "10px" }}>
                            <img src={Cart_Free} style={{ width: "0.987vw" }} />
                            <p className="Free_Return m-0 pl-2">Free returns</p>
                          </div>
                        </div>
                        <div className="col-4">
                          <div className="d-flex" style={{ paddingBottom: "10px" }}>
                            <img src={Cart_Trusted} style={{ width: "0.987vw" }} />
                            <p className="Free_Return m-0 pl-2">Trusted shipping</p>
                          </div>
                        </div>
                        <div className="col-4 pl-0 pr-2">

                          <div className="d-flex justify-content-end" style={{ paddingBottom: "10px" }}>
                            <img src={Cart_ContactLess} style={{ width: "0.987vw" }} />
                            <p className="Free_Return m-0 pl-2">Contactless delivery</p>
                          </div>
                        </div>
                      </div>
                    </div> */}
                    <div className="Info col-12">
                      <div className="other_details">
                        <div className="d-flex">
                          <i className="fa fa-info-circle" style={{ fontSize: "14px", paddingRight: "7px" }}></i>
                          <span>{locale?.applicableMsg} </span>
                        </div>
                      </div>
                    </div>
                    {/* Card Image section */}
                    {/* <div className="col-12">
                      <div className="pt-2 d-flex justify-content-center">
                        <img 
                          src={CDN_IMAGE + "card-1.svg"}
                          width={"45px"}
                          className="currency_flag"
                          style={{
                            paddingRight: "0.658vw",
                            paddingTop: "0.658vw",
                          }}
                        />
                        <img
                          src={CDN_IMAGE + "card-2.svg"}
                          width={"45px"}
                          className="currency_flag"
                          style={{
                            paddingRight: "0.658vw",
                            paddingTop: "0.658vw",
                          }}
                        />
                        <img
                          src={CDN_IMAGE + "card-3.svg"}
                          width={"45px"}
                          className="currency_flag"
                          style={{
                            paddingRight: "0.658vw",
                            paddingTop: "0.658vw",
                          }}
                        />
                        <img
                          src={CDN_IMAGE + "card-4.svg"}
                          width={"45px"}
                          className="currency_flag"
                          style={{
                            paddingRight: "0.658vw",
                            paddingTop: "0.658vw",
                          }}
                        />
                        <img
                          src={CDN_IMAGE + "card-6.svg"}
                          width={"45px"}
                          className="currency_flag"
                          style={{
                            paddingRight: "0.658vw",
                            paddingTop: "0.658vw",
                          }}
                        />
                        <img
                          src={CDN_IMAGE + "card-7.svg"}
                          width={"45px"}
                          className="currency_flag"
                          style={{
                            paddingRight: "0.658vw",
                            paddingTop: "0.658vw",
                          }}
                        />
                        <img
                          src={CDN_IMAGE + "card-8.svg"}
                          width={"45px"}
                          className="currency_flag"
                          style={{
                            paddingRight: "0.658vw",
                            paddingTop: "0.658vw",
                          }}
                        />
                        <img
                          src={CDN_IMAGE + "card-9.svg"}
                          width={"45px"}
                          className="currency_flag"
                          style={{
                            paddingRight: "0.658vw",
                            paddingTop: "0.658vw",
                          }}
                        />
                         <img
                        src={Mastercard}
                        width={"auto"}
                        height={"30px"}
                        style={{ paddingRight: "10px", paddingTop: "10px" }}
                      />
                      </div>
                    </div> */}
                  </div>
                  {this.state.savedLaterProducts && this.state.savedLaterProducts.length > 0 ? "" : <div className="" style={{ paddingBottom: "90px" }}></div>}
                  {/* Footer Module */}
                  <div className="col-12 cart_footerbtn">
                    {/* Btn Module */}
                    <div className="row align-items-center">
                      <div className="col-4">
                        <p className="m-0" style={{ fontSize: "16px",fontFamily: "clanpro-narrmedium"}}>
                          {" "}
                          {currency} {convertToFloat(myCart.accounting ? myCart.accounting.finalTotal : "0.00", 2)}
                        </p>
                        <p className="m-0" style={{ color: "#a1a4be", cursor: "pointer", fontFamily: FONT_FAMILY3_REGULAR, fontSize: "14px" }} onClick={this.handleScrollToId}>
                        {locale?.TOTALAMOUNT} 
                        </p>
                      </div>
                      <div className="col-8">
                        <div className="pb-3 cart_checkout position-relative">
                          {isCartAvailable ? (
                            <NormalProgressButton loading={this.state.loading} onClick={this.handleOrderValue}>
                              {locale?.prcdCheckout}
                            </NormalProgressButton>
                          ) : (
                            <button
                              style={{
                                background: "#999",
                                cursor: "not-allowed",
                              }}
                              disabled
                            >
                              {locale?.prcdCheckout}
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="col-12 mt-5 text-center no_cart">
                  <img src={NO_CART_ORDER_FOUND} width="50%" alt=""/>
                  <p className="my-2">{locale?.CartemptyMsg}</p>
                </div>
              )}

              {/* Saved for later */}
              {this.state.savedLaterProducts && this.state.savedLaterProducts.length > 0 && (
                <div className="cartPriceContainer pt-4">
                  <div className="px-3 w-100 border-top">
                    <div className="savedLater py-2 px-2">{locale?.Savedforlater}</div>
                    <div className="px-2 row">
                      {this.state.savedLaterProducts && this.state.savedLaterProducts.length > 0 ? (
                        // <CustomSlider settings={cartproductSettings}>
                        this.state.savedLaterProducts.map((product, plIndex) => (
                          <div className="col-6 px-0">
                            <ProductSaveLaterGrid
                              tabwidth={this.props.tabwidth}
                              key={plIndex}
                              {...product}
                              product={product}
                              handleSimilarProduct={this.handleSimilarProduct}
                              handleMoveToCart={this.handleMoveToCart}
                              // arrowView={arrowView}
                              loading={this.state.similarBtnLoading}
                              SelectedparentProductId={this.state.SelectedparentProductId}
                              // storeProfile={true}
                              childProductId={product?._id}
                              centralProductId={product?.centralProductId}
                              finalPriceList={product?.accounting}
                              handleDeleteProduct={this.handleDeleteProduct}
                            />
                          </div>
                        ))
                      ) : (
                        // </CustomSlider>
                        <div>{locale?.Noproductfound}</div>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </Wrapper>
          )}
        </div>

        {/* Similar Product Drawer */}
        <Drawer anchor="right" open={this.state.productDrawer} onClose={this.closeDrawer}>
          <div className="col-12">
            <div className="row d-flex mx-0 mb-3 pb-3 align-items-center drawer_header border-bottom mt-3">
              <img src={CROSS_ICON} width="15px" onClick={this.closeDrawer} alt=""/>
              <h5 className="m-0 ml-3">Similar Items</h5>
            </div>

            <div className="similar_product_container row">
              {this.state.similarProduct && this.state.similarProduct.length > 0 ? (
                this.state.similarProduct.map((product, plIndex) => <ProductGrid key={plIndex} {...product} product={product} similarItem={true} />)
              ) : (
                <NoProductsFound similarItem={true} />
              )}
            </div>
          </div>
        </Drawer>
        <Authmodals onRef={(ref) => (this.AuthRef = ref)} />
        <style jsx>{`
          .align-center {
            display: flex;
            justify-content: center;
          }
          .cart_cotainer {
            width: 500px;
            // height: 100vh;
            position: relative;
          }
          .cartPriceContainer {
            padding-bottom: 4.5rem !important;
          }
          .savedLater {
            margin: 0px;
            font-size: 18px;
            //font-weight: 600;
          }
          .other_details {
            background: rgb(248, 248, 248);
            padding: 10px;
            height: 3.292vw;
            font-size: 0.79vw;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
          }
          .similar_product_container {
            width: 500px;
          }
          .Free_Return {
            font-size: 0.856vw;
            // font-weight: 400;
            font-family: ${FONT_FAMILY_LIGHT};
          }
          .header_cart {
            padding: 20px 0;
            align-items: center;
          }

          .headerSticky {
            position: sticky;
            top: 0;
            background: #fff;
            border: none;
            z-index: 999;
            box-shadow: 0 -4px 17px rgb(0 0 0 / 38%);
          }

          .header_cart p {
            margin: 0;
            font-size: 18px;
            //font-weight: 600;
            font-family: ${FONT_FAMILY};
          }

          .header_cart img {
            width: 15px;
            cursor: pointer;
          }

          .store_text {
            margin: 0;
            font-size: 17px;
            //font-weight: 600;
          }

          .store_name {
            font-size: 14px;
            //font-weight: 600;
            margin-bottom: 5px;
          }

          .store_value {
            font-size: 13px;
            color: red;
          }

          :global(.confromslot) {
            height: 35px;
            border: none;
            padding: 1px 15px;
            border-radius: 3px;
            font-size: 12px;
            color: ${WHITE_COLOR};
            background: ${THEME_COLOR};
            width: auto;
            margin-top: 10px;
          }

          :global(.cart_checkout button) {
            border: 1px solid ${THEME_COLOR};
            background: ${THEME_COLOR};
            color: ${BLACK_COLOR};
            border-radius: 4px;
            width: 100%;
            padding: 10px;
            letter-spacing: 1px;
            // font-weight: 500;
            font-size: 16px;
          }

          :global(.cart_selfdelivery button) {
            border: 1px solid ${THEME_COLOR};
            background: ${WHITE_COLOR};
            color: ${THEME_COLOR};
            border-radius: 2px;
            width: 100%;
            padding: 10px;
            letter-spacing: 1px;
            // font-weight: 500;
            font-size: 16px;
          }

          :global(.cart_checkout > div) {
            top: 90% !important;
            margin-top: -41px !important;
          }

          .cart_checkout button:hover {
            opacity: 0.8;
            transition: 0.3s;
          }

          .cart_footerbtn {
            position: fixed;
            bottom: 0px;
            width: 500px;
            z-index: 22;
            background: rgb(255, 255, 255);
          }

          .close_model {
            width: 15px;
            cursor: pointer;
          }

          .no_cart {
            height: 40vh;
            display: flex;
            justify-content: center;
            align-items: center;
            flex-direction: column;
          }

          .no_cart p {
            font-size: 15px;
            // font-weight: 500;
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
  };
};

export default connect(mapStateToProps)(CartIndex);
