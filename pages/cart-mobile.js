import React from "react";
import _JSXStyle from "styled-jsx/style";
import { connect } from "react-redux";
import Router from "next/router";
import { withRouter } from "next/router";

// Material-UI Components
import { withStyles } from "@material-ui/core/styles";
import MenuItem from "@material-ui/core/MenuItem";
import FormControl from "@material-ui/core/FormControl";
import Select from "@material-ui/core/Select";
import FormControlLabel from "@material-ui/core/FormControlLabel";
import Checkbox from "@material-ui/core/Checkbox";
import Geocode from "react-geocode";
// Content Components
import Context from "../context/context";
import Wrapper from "../hoc/wrapper";

// Imported Components
import { cartLength, isTaxAvailable } from "../lib/tax/tax";
import StaticMobileHeader from "../containers/header/static-mobile-header";
import MainDrawer from "../components/Drawer/Drawer";
import MobileLogin from "../pages/user";
import CircularProgressButton from "../components/loader/progress-loader";
import CartItems from "../components/restaurant-body/drawer/cart-items";
import EmptyCartMobile from "../containers/empty-screens/empty-checkout-mobile";
import ProductSaveLaterCard from "../containers/product-card/product-save-later";
import ActionResponseCheckout from "../containers/action-loaders/action-loader-checkout";
import Model from "../components/model/model";
import CustomSnackbar from "../components/snackbar/snackbar";
import MobileLoader from "../containers/mobile-progress/mobile-loader";
import CircularProgress from "@material-ui/core/CircularProgress";

// Libray Components
import { getMyIP } from "../lib/platform/user-platform-data";
import { isUserLoggedIn } from "../lib/user-actions/isUserLoggedIn";
import { convertToFloat } from "../lib/math/convertToFloat";
import { CartQtyOptions } from "../fixtures/cart/cart";
import { manageUserCart } from "../lib/cart/cart-operation";
import { getExtraQuantity, getCartProductUnitPDP } from "../lib/cart/getCartProductData";
import { getUserId } from "../lib/user-actions/getUserId";
import { getUserType } from "../lib/user-actions/getUserType";
import APICountry from "../lib/APICountry.json";
import { getCookie, getLocalStorage, setCookie } from "../lib/session";
import { cartMainValue, setBonusPoint, setFinalAmount } from "../redux/actions/deliveryFees/deliveryFees";
import { getCartAction, setActionCart } from "../redux/actions/cart/cart";

// Services Components
import { getAddress, getLocation } from "../services/address";
import { getUserWallet } from "../services/payment";
import { postOrder } from "../services/order";
import { getPromoCode } from "../services/promotion";

// Images && Color
import { DEFAULT_CURRENCY, DISTRIBUTOR_TYPE, THEME_COLOR, WHITE_COLOR, BLACK_COLOR, GREEN_COLOR, RIGHTARROW, DELIVERY, COD, CARD, MOBILE_LEFTARROW_LIGHT, FONT_FAMILY2, FONT_FAMILY, FONT_FAMILY_LIGHT, DEFAULT_CURRENCY_SYMBOL } from "../lib/config";
import { deleteSaveLaterProduct, getSaveLaterProduct, postMoveToCart, postSaveLaterProduct } from "../services/save-later";
import { getDeliveryFees } from "../services/cart";
import CustomSlider from "../components/slider/slider";
import { getAddressFromGoogle, getAddressLineFromGoogle, getAreaFromGoogle, getCityFromGoogle, getCountryFromGoogle, getZipCodeFromGoogle } from "../lib/location/location";
import { getPromo } from "../services/Promo";
import SelectCoupon from "../components/restaurant-body/drawer/SelectCouponDrawer";
import { SHOW_SNACKBAR } from "../redux/actions/actionTypes";
import { analytics_beginCheckout, analytics_selectContent } from "../components/Pixel/Google-Analytics";
let fetchDeliveryFees = "";

const styles = (theme) => ({
  root: {
    display: "flex",
    flexWrap: "wrap",
  },
  formControl: {
    margin: 0,
    minWidth: 85,
  },
  selectEmpty: {
    marginTop: 0,
    border: "1px solid #CFCFCF",
    padding: "0 10px",
    fontSize: "12px",
    borderRadius: "15px",
  },
  checked: {
    color: `${THEME_COLOR} !important`,
  },
});
// slider settings for product list
const productListSettings = {
  dots: false,
  infinite: false,
  arrows: false,
  speed: 500,
  slidesToShow: 2,
  slidesToScroll: 1,

  // responsive: [
  //   {
  //     breakpoint: 1540,
  //     settings: {
  //       slidesToShow: 5,
  //       slidesToScroll: 1,
  //       infinite: false,
  //       // initialSlide: 2
  //     },
  //   },
  // ],
  // responsive: [
  //   {
  //     breakpoint: 1000,
  //     settings: {
  //       slidesToShow: 4,
  //       slidesToScroll: 1,
  //       infinite: false,
  //       // initialSlide: 2
  //     },
  //   },
  // ],
  // responsive: [
  //   {
  //     breakpoint: 500,
  //     settings: {
  //       slidesToShow: 2.2,
  //       slidesToScroll: 2,
  //       infinite: false,
  //       // initialSlide: 2
  //     },
  //   },
  // ],
};

let myIp = "";
class CartMobile extends React.Component {
  state = {
    MaterialLoading: true,
    isAddressFormValid: false,
    showAddress: false,
    address: {},
    checkedAddress: true,
    ShowBillingModule: true,
    loading: true,
    btnloading: false,
    UserLocation: {},
  };

  componentDidMount = async () => {
    const { cartData } = this.props;

    let data = await getAddress();
    this.handleAddressIP();
    this.handleResize();
    setTimeout(() => {
      this.setState(
        {
          UserAddress: data && data.data && data.data.data,
          MaterialLoading: true,
        },
        () => {
          let DefaultAddress =
            this.state.UserAddress && this.state.UserAddress.length > 0
              ? this.state.UserAddress.find((address, index) => {
                  return address.default ? address : null;
                })
              : "";
          this.state.UserAddress && this.state.UserAddress.length > 0
            ? setTimeout(() => {
                this.setState({
                  loading: false,
                  addressId: DefaultAddress?._id,
                  selectedAddress: DefaultAddress,
                });
                this.setUserAddress(this.state.UserAddress);
              }, 500)
            : ""; // Get Address Module from IP Location id User don't have any Location Default
          this.state?.UserAddress?.length > 0 ? setCookie("addressid", DefaultAddress?._id) : setCookie("addressid", "");
          this.handleGetAddress(DefaultAddress?._id);
        }
      );
    }, 600);
    this.props.dispatch(getCartAction());
    this.props.dispatch(setActionCart("confirmOrder", 3));
    this.handlegetSavelaterProduct();

    if (cartData?.PromotionData) {
      this.setState({
        selectedPromo: cartData?.PromotionData?.promo_code,
        validPromo: true,
      });
    }
  };
  handleGetAddress = (id) => {
    const { myCart } = this.props;
    getDeliveryFees(myCart._id, id || this.state.addressId)
      .then((data) => {
        fetchDeliveryFees = data && data.status;
        this.setState(
          {
            deliveryFees: data && data.data && data.data.data ? data.data.data.deliveryFee : 0,
          },
          () => {
            // this.props.dispatch(setDeliveryFees(this.state.deliveryFees));
            this.props.dispatch(getCartAction()); // Get Cart Action
          }
        );
      })
      .catch((err) => {});
  };
  // Set User Default Address if User has Logged in
  setUserAddress = (UserAddress) => {
    let DefaultAddress =
      UserAddress && UserAddress.length > 0
        ? UserAddress.find((userAddress, index) => {
            return userAddress.default ? userAddress : null;
          })
        : "";

    this.setState({
      address: DefaultAddress,
      addressid: DefaultAddress && DefaultAddress._id,
      selectedbillingaddress: DefaultAddress,
      isAddressFormValid: true,
      userDeafultAddress: false,
      showAddress: true,
    });
  };
  handleResize = () => {
    this.setState({
      tabwidth: window.outerWidth,
    });
  };
  // Get User Address from the IP Location
  handleAddressIP = async () => {
    this.handleIpLocation();
  };

  // Location Address API Call from IP
  handleIpLocation = () => {
    navigator.geolocation.getCurrentPosition((position) => {
      Geocode.fromLatLng(position.coords.latitude, position.coords.longitude)
        .then((response) => {
          const zipCode = getZipCodeFromGoogle(response.results[0].address_components);
          const country = getCountryFromGoogle(response.results[0].address_components);
          const city = getCityFromGoogle(response.results[0].address_components);
          const area = getAreaFromGoogle(response.results[0].address_components);
          // const Address = getAddressFromGoogle(response.results[0].address_components)
          let UserAddress = {
            zipCode: zipCode,
            country: country,
            city: city,
            area: area,
            // Address: Address
          };
          this.setState(
            {
              UserLocation: UserAddress,
              zipCode: zipCode,
            },
            () => {}
          );
        })
        .catch((err) => {});
    });
  };

  // Handle get product form saved for later

  handlegetSavelaterProduct = () => {
    const storeCategoryId = getCookie("catId");
    getSaveLaterProduct(storeCategoryId)
      .then((data) => {
        this.setState({
          savedLaterProducts: data?.data?.data?.products,
          loading: false,
        });
      })
      .catch((err) => {
        this.setState({
          savedLaterProducts: [],
          loading: false,
        });
      });
  };

  // Handle Move to cart product

  handleMoveToCart = (ProductData) => {
    this.setState({ loading: true });

    let saveLaterPaylod = {
      productId: ProductData?._id,
      storeId: ProductData?.storeId,
      storeCategoryId: getCookie("catId"),
    };

    postMoveToCart(saveLaterPaylod)
      .then(() => {
        this.props.dispatch(getCartAction()); // Get Cart Action
        this.handlegetSavelaterProduct();
        // this.setState({ loading: false })
      })
      .catch(() => {
        this.setState({ loading: false });
      });
  };

  // Handle delete product form saved for later

  handleDeleteProduct = (ProductData) => {
    this.setState({ loading: true });
    let productDeletePaylod = {
      productId: ProductData?._id,
      storeId: ProductData?.storeId,
      storeCategoryId: getCookie("catId"),
    };

    deleteSaveLaterProduct(productDeletePaylod)
      .then(() => {
        this.props.dispatch(getCartAction()); // Get Cart Action
        this.handlegetSavelaterProduct();
        // this.setState({ loading: false })
      })
      .catch(() => {
        this.setState({ loading: false });
      });
  };

  handleSaveLater = (ProductData) => {
    if (isUserLoggedIn()) {
      this.setState({ loading: true });
      let saveLaterData = {
        productId: ProductData?._id,
        storeId: ProductData?.storeId,
        storeCategoryId: getCookie("catId"),
      };

      postSaveLaterProduct(saveLaterData)
        .then(() => {
          this.props.dispatch(getCartAction()); // Get Cart Action
          this.handlegetSavelaterProduct();
          // this.setState({ loading:false })
        })
        .catch(() => {
          this.setState({ loading: false });
        });
    } else {
      this.handleAuthLogin();
    }
  };

  handleLoader = () => {
    this.setState({
      loading: !this.state.loading,
    });
  };

  // Open / Close User Auth Model Login Module
  handleAuthLogin = () => {
    this.setState({ authOpen: !this.state.authOpen });
  };

  // Open Checkout Address Drawer Module
  OpenCheckout = () => {
    this.setState({ btnloading: true });
    analytics_beginCheckout(this.props.cartProducts);
    Router.push(
      {
        pathname: "/manage-address",
        query: {},
      },
      { pathname: "/manage-address" }
    );
  };

  // if User Delete all the data then IpLocation API get Again call and set address According to the API Responce
  handleNewAddress = () => {
    this.setState({ userDeafultAddress: true, address: false, confromOrder: false }, () => {
      this.handleUserAddress();
    });
  };

  // Getting Current Address From Selected Data
  handleCurrentAddress = (data) => {
    if (data != "") {
      this.setState({
        address: data,
        selectedbillingaddress: data,
        isAddressFormValid: true,
        addressid: data._id,
        UserLocation: false,
        userDeafultAddress: false,
        ShowBillingModule: true,
      });
    }
  };

  // Cart DropDown
  getCartDropDown = (product) => {
    const { classes, cartProducts } = this.props;

    let minQty = product && product.mouData && product.mouData.mouQty ? product.mouData.mouQty : 1; // get minimum order quantity in case of distributor

    let CartQtyOptionsDist = [...CartQtyOptions, ...getExtraQuantity(minQty)];
    let isDistributor = getUserType() == DISTRIBUTOR_TYPE;

    let currentProductQtyUnit = getCartProductUnitPDP(cartProducts, isDistributor, product);

    let cartQtyDropdown = (
      <FormControl className={classes.formControl}>
        <Select value={product.quantity.value} onChange={(event) => this.handleQtyChange(event, product)} displayEmpty name="Product" className={classes.selectEmpty}>
          {product && product.maxQuantity
            ? product.maxQuantity.map((cartQty, cartIndex) =>
                cartIndex + 1 >= minQty ? (
                  <MenuItem value={cartQty}>
                    {cartQty} {currentProductQtyUnit}
                  </MenuItem>
                ) : (
                  ""
                )
              )
            : ""}
        </Select>
      </FormControl>
    );

    return cartQtyDropdown;
  };

  // Qty Change API Call (Patch Cart)
  handleQtyChange = (event, product) => {
    event ? event.preventDefault() : "";
    event ? event.stopPropagation() : "";

    let newQty = event.target.value;

    if (newQty > product.availableQuantity) {
      // this.setState({ exceedQty: true });
      this.setState({
        availableQuantity: true,
        availableproductQuantity: product.availableQuantity,
        productUnits: product && product.mouData && product.mouData.mesurmentQuantity ? product.mouData.mesurmentQuantity : "nos",
      });
    } else {
      manageUserCart(null, 3, product, this.props.myCart, newQty, this.props.dispatch); // calling function to update the cart for the product
    }
  };

  // Delete Product from Cart Module
  removeProductFromCart = (product, event) => {
    event ? event.preventDefault() : "";
    event ? event.stopPropagation() : "";

    manageUserCart(null, 3, product, this.props.myCart, 0, this.props.dispatch); // calling function to update the cart for the product
  };

  // Close Cart
  handleCartClose = () => {
    Router.back();
  };

  // Open / Close Promo Code Drawer
  handleCouponDrawer = () => {
    this.setState({
      isCouponDrawer: !this.state.isCouponDrawer,
    });

    const { myCart } = this.props;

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

    this.handlePromoCode(this.state.selectedAddress && this.state.selectedAddress.countryId, this.state.selectedAddress && this.state.selectedAddress.cityId, this.props.myCart && this.props.myCart._id, this.state.StoreID || storeId || 0);
  };

  handlePromoCode = (country, city, card, StoreID) => {
    getPromo(country, city, card, StoreID)
      .then((data) => {
        this.setState({ Promotion: data && data.data ? data.data.data : [] });
      })
      .catch((err) => {
        this.setState({ Promotion: [] });
      });
  };

  // Get Promo Code Module from Child to Parent
  SavePromocode = (promoCode) => {
    const { myCart, userProfileData, DefaultAddress, cartData } = this.props;
    const deliveryAddress = cartData && cartData.deliveryAddress;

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

    let FilterArray =
      ProductData &&
      ProductData.map((data) => {
        return {
          name: data["name"],
          product_id: data["_id"],
          brandName: data["brandName"],
          centralproduct_id: data["centralProductId"],
          tax: data && data.accounting ? data.accounting.tax : [],
          quantity: data && data.quantity ? data.quantity : {},
          store_id: storeId,
          cityId: "",
          unitPrice: data && data.accounting ? data.accounting.finalUnitPrice : [],
          price: data && data.accounting ? data.accounting.subTotal : [],
          delivery_fee: data && data.accounting ? data.accounting.deliveryFee : [],
          taxAmount: data && data.accounting ? data.accounting.taxAmount : [],
          category_id: [],
        };
      });

    let Payload = {
      email_id: myCart && myCart.user ? myCart.user.email : "",
      Category: myCart ? myCart.storeCategory || "ECommercePartner" : "",
      currency_symbol: myCart ? myCart.currencyCode : "",
      total_purchase_value: myCart && myCart.accounting ? myCart.accounting.finalTotal : "",
      cart_id: myCart ? myCart._id : "",
      delivery_fee: myCart && myCart.accounting ? myCart.accounting.deliveryFee : "",
      currency_name: "INR",
      user_id: myCart && myCart.user ? myCart.user.userId : "",
      currency_details: "INR",
      pickup_state: 0,
      service_type: 1,
      wallet_state: 0,
      payment_method_type: 2,
      products: FilterArray,
      accounting: myCart && myCart.accounting ? myCart.accounting : {},
      user_name: userProfileData && userProfileData.name ? userProfileData.name : "",
      promo_code: promoCode.code ? promoCode.code : "",
      promo_id: promoCode.promo_id ? promoCode.promo_id : "",
      city: deliveryAddress && deliveryAddress.city,
      city_id: deliveryAddress && deliveryAddress.cityId,
      country: deliveryAddress && deliveryAddress.country,
      country_id: deliveryAddress && deliveryAddress.countryId,
    };

    getPromoCode(Payload)
      .then((data) => {
        this.handleCouponDrawer();
        this.props.dispatch({
          type: SHOW_SNACKBAR,
          data: {
            message: "Coupon Code Applied",
            variant: "success",
            timeout: 3000,
            horizontal: "left",
            vertical: "bottom",
            open: true,
          },
        });
        this.setState(
          {
            selectedPromo: promoCode.code,
            selectedPromoId: promoCode.promo_id,
            validPromo: true,
            PromotionData: data && data.data ? data.data : "",
          },
          () => {
            analytics_selectContent(this.state.PromotionData);
            this.props.dispatch(setActionCart("PromotionData", this.state.PromotionData));
            // this.props.getPromoPrice(this.state.PromotionData);
          }
        );
      })
      .catch((err) => {
        this.handleCouponDrawer();
        this.setState({ validPromo: false });
        this.throwErrorPromo(err.response);
      });
  };

  // Show Promo API Error
  throwErrorPromo = (errData) => {
    switch (errData ? errData.status : "DEFAULT") {
      case 400:
        this.props.dispatch({
          type: SHOW_SNACKBAR,
          data: {
            message: errData.data.message,
            variant: "error",
            vertical: "bottom",
            horizontal: "left",
            timeout: 3000,
            open: true,
          },
        });
        break;

      default:
        this.props.dispatch({
          type: SHOW_SNACKBAR,
          data: {
            message: errData.data.message,
            variant: "error",
            vertical: "bottom",
            horizontal: "left",
            timeout: 3000,
            open: true,
          },
        });
        break;
    }
  };

  RemoveCoupon = () => {
    this.setState({ selectedPromo: "", validPromo: false, PromotionData: "" });
    this.props.dispatch(setActionCart("PromotionData", ""));
    // this.props.getPromoPrice("");
  };

  render() {
    const { locale, myCart, cartProducts, classes, cartData, PromotionData } = this.props;
    const { showAddress, UserLocation, address, MaterialLoading, ShowBillingModule, confromOrder, selectedbillingaddress, loading } = this.state;

    const Sellers = myCart && myCart.sellers && myCart.sellers.length > 0 ? myCart.sellers : [];

    const currency = myCart ? myCart.currencySymbol || DEFAULT_CURRENCY_SYMBOL : DEFAULT_CURRENCY;

    const total = parseFloat(myCart.accounting ? myCart.accounting.finalTotal : 0) - parseFloat((cartData?.PromotionData && cartData?.PromotionData.reduced_amt) || 0);

    return (
      <Wrapper>
        <Context.Provider value={{ locale: locale }}>
          {/* Body Module */}
          {this.state.loading ? (
            <div className="position-absolute col-12 d-flex justify-content-center align-items-center" style={{ height: "100vh" }}>
              <CircularProgress />
            </div>
          ) : (
            <Wrapper>
              {/* Header Module */}
              <StaticMobileHeader HeaderName={`${locale?.Cart} (${cartLength(cartProducts) || 0})`} onClose={this.handleCartClose} img={MOBILE_LEFTARROW_LIGHT} />

              <div className="cart_container">
                {/* Delivery Address Module */}
                {cartLength(cartProducts) > 0 ? (
                  <div className="py-3 col-12 user_address">
                    <div className="pb-2 row align-items-center">
                      <div className="col-6 text-left">
                        <p className="m-0 address_title">{locale.DeliverTo}</p>
                      </div>
                      <div className="col-6 text-right">
                        {isUserLoggedIn() ? (
                          showAddress ? (
                            <a onClick={() => this.OpenCheckout(1)}>
                              <span className="address_deliveryBtn">{locale.change}</span>
                            </a>
                          ) : (
                            <a onClick={() => this.OpenCheckout(1)}>
                              <span className="address_deliveryBtn">{locale.addnewaddress}</span>
                            </a>
                          )
                        ) : (
                          <a onClick={this.handleAuthLogin}>
                            <span className="address_deliveryBtn">{locale.addnewaddress}</span>
                          </a>
                        )}
                      </div>
                    </div>

                    {/* User Address Line Module If - User Address || Else - User Address from IP*/}
                    {showAddress ? (
                      <Wrapper>
                        <div style={{ overflow: "hidden" }}>
                          <div className="d-flex">
                            <p className="m-0 address_name">{address && address.name}</p>
                            <span className="address_tag">{address && address.taggedAs}</span>
                          </div>
                          <p className="mb-1 userd_address">
                            {address && address.flatNumber && address && address.flatNumber.length > 0 ? address && address.flatNumber + ", " : ""} {address && address.addLine1} {address && address.locality} {address && address.city}{" "}
                            {address && address.pincode}
                          </p>
                          <p className="mb-1 userd_address">
                            {/* {address && address.mobileNumberCode}- */}
                            {address && APICountry?.[address.countryCode]?.dial_code} {address && address.mobileNumber}
                          </p>
                        </div>
                      </Wrapper>
                    ) : (
                      <div>
                        <p className="m-0 user_address">
                          {UserLocation && UserLocation.city ? `${UserLocation.city} ,` : ``}
                          {UserLocation && UserLocation.area ? `${UserLocation.area} ,` : ``}
                          {UserLocation && UserLocation.country} -{UserLocation && UserLocation.zipCode}
                        </p>
                      </div>
                    )}
                  </div>
                ) : (
                  ""
                )}

                {/* Cart Products Module */}
                {cartProducts && cartProducts.length > 0 ? (
                  <Wrapper>
                    <div className="cart_bg">
                      {/* Product List Module */}
                      <div className="Product_cart">
                        {Sellers &&
                          Sellers.map((store, storeIndex) =>
                            store.products ? (
                              <CartItems
                                store={store}
                                cartProducts={cartProducts}
                                locale={locale}
                                handleSaveLater={this.handleSaveLater}
                                currency={currency}
                                isHideProductEdit={confromOrder}
                                getCartDropDown={this.getCartDropDown}
                                myCart={myCart}
                                removeProductFromCart={this.removeProductFromCart}
                                handleGetAddress={this.handleGetAddress}
                                tabwidth={this.state.tabwidth}
                                handleAuthLogin={this.handleAuthLogin}
                                UserLocation1={this.state.UserLocation1}
                              />
                            ) : (
                              ""
                            )
                          )}
                      </div>

                      {/* PromoCode Module */}
                      {/* <div className="col-12 Product_cart  py-2">
                          <div className="col-12 p-0 d-flex align-items-center">
                            <div className="col pl-0 my-1 address_title">
                              Apply Coupon
                            </div>
                          </div>

                          <div className="pb-2 pt-1">
                            {this.state.validPromo ? (
                              <p className="couponClass justify-content-between d-flex m-0">
                                <span>
                                  {this.state.selectedPromo}
                                </span>
                                <span>
                                  <button
                                    className="apply_button"
                                    onClick={this.RemoveCoupon}
                                  >
                                  
                                    REMOVE
                                  </button>
                                </span>
                              </p>
                            ) : (
                              <p
                                className="couponClass m-0"
                                onClick={this.handleCouponDrawer}
                              >
                                Select Coupon
                              </p>
                            )}
                          </div>
                        </div> */}

                      {/* Cart Pricing Module */}
                      <div className={this.state.savedLaterProducts?.length > 0 ? `pb-2` : ` cart_spacing`}>
                        <div className="col-12 cart_box">
                          <div className="cartPrice">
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
                              <div className="col-6 text-left Cart_mobile_subprice">
                                <p className="m-0">{locale?.BagTotal}</p>
                              </div>
                              <div className="col-6 text-right Cart_mobile_subprice">
                                <p className="m-0">
                                  {currency} {convertToFloat(myCart.accounting ? myCart.accounting.unitPrice : "0.00", 2)}
                                </p>
                              </div>
                            </div>

                            {convertToFloat(myCart.accounting ? myCart.accounting.offerDiscount : "", 2) > 0.0 ? (
                              <div className="row cart_pricing cart_saving">
                                <div className="col-6 text-left">
                                  <p className="m-0 saving_amount">{locale?.BagDiscount}</p>
                                </div>
                                <div className="col-6 text-right">
                                  <p className="m-0 saving_amount">
                                    {currency} {convertToFloat(myCart.accounting && myCart.accounting.offerDiscount, 2)}
                                  </p>
                                </div>
                              </div>
                            ) : (
                              ""
                            )}

                            <div className="row cart_pricing">
                              <div className="col-6 text-left Cart_mobile_subprice">
                                <p className="m-0">{locale?.SubTotal}</p>
                              </div>
                              <div className="col-6 text-right Cart_mobile_subprice">
                                <p className="m-0">
                                  {currency} {convertToFloat(myCart.accounting ? myCart.accounting.taxableAmount : "0.00", 2)}
                                </p>
                              </div>
                            </div>
                            <div className="row cart_pricing">
                              <div className="col-6 pr-0 text-left Cart_mobile_subprice">
                                <p className="m-0">{locale?.ShippingCharge}</p>
                              </div>
                              <div className="col-6 p-0 text-right shipping_loader">
                                {this.props.FeesLoading ? (
                                  <div className="pr-4">
                                    <CircularProgress size={24} />
                                  </div>
                                ) : (
                                  <Wrapper>
                                    {myCart.accounting && myCart.accounting.deliveryFee > 0 ? (
                                      <p className="m-0 pr-3 Cart_mobile_subprice">
                                        {currency} {convertToFloat(myCart.accounting ? myCart.accounting.deliveryFee : "0.00", 2)}
                                      </p>
                                    ) : (
                                      <p className="m-0 pr-3">{locale?.Free}</p>
                                    )}
                                  </Wrapper>
                                )}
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
                                      <div className="col-6 text-left Cart_mobile_subprice">
                                        <p className="m-0 tax_value">{data.taxName}</p>
                                      </div>
                                      <div className="col-6 text-right Cart_mobile_subprice">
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
                          {myCart.accounting && myCart.accounting.serviceFeeTotal > 0 ? (
                            <div className="row cart_pricing">
                              <div className="col-6  text-left Cart_mobile_subprice">
                                <p className="m-0">{locale?.ServiceFee}</p>
                              </div>
                              <div className="col-6  text-right Cart_mobile_subprice">
                                <p className="m-0">
                                  {currency} {convertToFloat(myCart.accounting && myCart.accounting.serviceFeeTotal, 2)}
                                </p>
                              </div>
                            </div>
                          ) : (
                            ""
                          )}
                          {/* To Pay Module */}
                          <div className="p-0 col-12 pb-2">
                            {convertToFloat(myCart.accounting ? myCart.accounting.offerDiscount : "", 2) > 0.0 ? (
                              <div className="py-2 row">
                                <div className="col-6 text-left Cart_mobile_subprice">
                                  <p className="m-0 orderTotalClass">{locale.orderTotal}</p>
                                </div>
                                <div className="col-6 text-right Cart_mobile_subprice">
                                  <p className="m-0 orderTotalClass">
                                    {currency} {convertToFloat(myCart.accounting ? myCart.accounting.finalTotal : "", 2)}
                                  </p>
                                </div>
                              </div>
                            ) : (
                              <div className="py-2 row">
                                <div className="col-6 text-left Cart_mobile_subprice">
                                  <p className="m-0 orderTotalClass">{locale.orderTotal}</p>
                                </div>
                                <div className="col-6 text-right Cart_mobile_subprice">
                                  <p className="m-0 orderTotalClass">
                                    {currency} {convertToFloat(myCart.accounting ? myCart.accounting.finalTotal : "", 2)}
                                  </p>
                                </div>
                              </div>
                            )}
                          </div>

                          {cartData.PromotionData && cartData.PromotionData.error ? (
                            ""
                          ) : cartData.PromotionData && cartData.PromotionData.reduced_amt > 0.0 ? (
                            <div className="col-12 p-0 mb-2 saving_amount">
                              <div className="pb-2 row">
                                <div className="col-6 text-left">
                                  <p className="m-0 youSavedCaption youSavedAmount">{locale?.CouponApplied}</p>
                                </div>
                                <div className="col-6 text-right">
                                  <p className="m-0 youSavedAmount">
                                    {currency} {convertToFloat(cartData.PromotionData && cartData.PromotionData.reduced_amt, 2)}
                                  </p>
                                </div>
                              </div>
                            </div>
                          ) : (
                            ""
                          )}
                          {/* To Pay Module */}
                          <div className="p-0 col-12 cart_Total">
                            {convertToFloat(myCart.accounting ? myCart.accounting.offerDiscount : "", 2) > 0.0 ? (
                              <div className="row cart_pricing cart_saving">
                                <div className="col-6 text-left">
                                  <p className="m-0 saving_amount">{locale.YouSaved}</p>
                                </div>
                                <div className="col-6 text-right">
                                  <p className="m-0 saving_amount">
                                    {currency} {total}
                                  </p>
                                </div>
                              </div>
                            ) : (
                              <div className="py-2 mb-4 row">
                                <div className="col-6 text-left">
                                  <p className="m-0 orderTotalClass">{locale?.GRANDTOTAL}</p>
                                </div>
                                <div className="col-6 text-right">
                                  <p className="m-0 orderTotalClass">
                                    {" "}
                                    {currency}
                                    {" "}
                                    {convertToFloat(total, 2)}
                                  </p>
                                </div>
                              </div>
                            )}
                          </div>

                          {/* Saved for later Module*/}
                          {/* {this.state.savedLaterProducts &&
                            this.state.savedLaterProducts.length > 0 && (
                              <div className="cart_box mt-2">
                                <p className="m-0 price_container pb-2">
                                  Saved For Later
                                </p>
                                <div className="col-12  p-0">
                                  <div className="row">
                                    {this.state.savedLaterProducts &&
                                      this.state.savedLaterProducts.length > 0
                                      ? // <CustomSlider settings={productListSettings}>{
                                      this.state.savedLaterProducts.map(
                                        (product, plIndex) => (
                                          <ProductSaveLaterCard
                                            isMobileView={true}
                                            key={`plist-${plIndex}`}
                                            className="col-6 itemProduct"
                                            {...product}
                                            product={product}
                                            handleMoveToCart={this.handleMoveToCart}
                                            parentProductId={product?.centralProductId}
                                            childProductId={product?._id}
                                            finalPriceList={product?.accounting}
                                            handleDeleteProduct={
                                              this.handleDeleteProduct
                                            }
                                          />
                                        )
                                      )
                                      : // }</CustomSlider>
                                      ""
                                      // <div>No product found</div>
                                    }
                                  </div>
                                </div>
                              </div>
                            )} */}
                        </div>

                        {/* Btn Module */}
                        <div className="p-0 col-12 m-0 py-3 total_value row">
                          <div className="col-5">
                            <span className="cart_mainTotal">
                              {" "}
                              {currency}
                              {" "}
                              {convertToFloat(total, 2)}
                            </span>
                            <span className="total_amount">{locale.totalAmount}</span>
                          </div>
                          <div className="col-7">
                            <div className="cart_checkout">
                              <div className="text-right">
                                <CircularProgressButton buttonText={locale?.PlaceOrder} onClick={isUserLoggedIn() && getCookie('uid') ? this.OpenCheckout : this.handleAuthLogin} type={"submit"} loading={this.state.btnloading} />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Wrapper>
                ) : (
                  <div className="col-12 text-center">
                    <EmptyCartMobile handleLoader={this.handleLoader} message={locale?.EmptyCart} locale={locale} />
                  </div>
                )}
              </div>
              {/* Saved for later Module*/}
              {this.state.savedLaterProducts && this.state.savedLaterProducts.length > 0 && (
                <div className="cart_box cart_spacing  mt-2">
                  <p className="m-0 price_container pb-2">{locale?.Savedforlater}</p>
                  <div className="col-12  p-0">
                    <div className="row">
                      {
                        this.state.savedLaterProducts && this.state.savedLaterProducts.length > 0
                          ? // <CustomSlider settings={productListSettings}>{
                            this.state.savedLaterProducts.map((product, plIndex) => (
                              <ProductSaveLaterCard
                                isMobileView={true}
                                key={"plist-"}
                                className="col-6 itemProduct"
                                {...product}
                                product={product}
                                handleMoveToCart={this.handleMoveToCart}
                                parentProductId={product?.centralProductId}
                                childProductId={product?._id}
                                finalPriceList={product?.accounting}
                                handleDeleteProduct={this.handleDeleteProduct}
                              />
                            ))
                          : // }</CustomSlider>
                            ""
                        // <div>No product found</div>
                      }
                    </div>
                  </div>
                </div>
              )}
            </Wrapper>
          )}
        </Context.Provider>

        {/* Login Auth Module Drawer */}
        <MainDrawer onClose={this.handleAuthLogin} open={this.state.authOpen} anchor="bottom">
          <MobileLogin isCalledAsComponent={true} onClose={this.handleAuthLogin} />
        </MainDrawer>

        {/* Model dialogs Product Available not Avaible */}
        <Model open={this.state.availableQuantity} onClose={this.closeModel}>
          <div className="qunatity_container_cart">
            <div className="col-12 p-0 text-center">
              <p className="notAvailble_mobile">
                Only {this.state.availableproductQuantity} {this.state.productUnits} of this product are in stock , so you cannot order more than {this.state.availableproductQuantity} {this.state.productUnits}.
              </p>
              <button onClick={this.closeModel} className="close_btn">
                {this.props.locale?.CLOSE_BTN}
              </button>
            </div>
          </div>
        </Model>

        {/* Promocode Drawer */}
        <MainDrawer open={this.state.isCouponDrawer} onClose={this.handleCouponDrawer}>
          <SelectCoupon handleCouponDrawer={this.handleCouponDrawer} SavePromocode={this.SavePromocode} selectedPromo={this.state.selectedPromo} Promotion={this.state.Promotion} MobilePromo={this.props.MobilePromo} />
        </MainDrawer>
        {/* Action Loader */}
        <ActionResponseCheckout
          onRef={(ref) => (this.ActionLoader = ref)}
          handleResponseActions={this.handleResponseActions}
          handleErrResponseActions={this.handleErrResponseActions}
          loadingMsg={this.state.loadingMsg}
          actionErrMsg={this.state.actionErrMsg}
          successMsg={this.state.successMsg}
          top={10}
          circleColor="#1ed25f"
        />

        <style jsx>{`
          .cart_box {
            background: ${WHITE_COLOR};
            padding: 15px;
          }
          .Cart_mobile_subprice p{
            font-family:${FONT_FAMILY_LIGHT};
          }

          :global(.cart_checkout > div > div > div) {
            margin: 0;
          }

          :global(.cart_checkout > div > div > div button) {
            padding: 12px 0;
            font-size: 13px;
            width: 100%;
            box-shadow: none;
          }

          .payment_box {
            box-shadow: rgb(0 0 0 / 10%) 0px 1px 6px;
            background: ${WHITE_COLOR};
          }

          :global(.cart_checkout > div > div > div button:focus) {
            outline: none;
          }

          .cart_bg {
            background: #f7f8ff;
            padding-top: 5px;
          }

          .user_address {
            background: ${WHITE_COLOR};
          }

          .address_title {
            color: ${BLACK_COLOR};
            font-family:${FONT_FAMILY2};
            font-size: 15px !important;
          }

          .userd_address {
            font-size: 13px;
            font-family:${FONT_FAMILY_LIGHT};
          }

          :global(.cart_loader > div) {
            padding-top: 70px;
          }

          .couponClass {
            border: 2px dashed ${GREEN_COLOR};
            border-radius: 3px;
            padding: 9px;
            color: ${GREEN_COLOR};
            font-size: 12px;
          }

          .address_deliveryBtn {
            font-size: 16px;
            color: ${THEME_COLOR};
            font-family:${FONT_FAMILY2};
            text-transform: uppercase;
          }

          .cart_pricing p {
            color: ${BLACK_COLOR};
            font-size: 13px;
            font-weight: 400;
            margin-bottom: 5px !important;
          }

          .cart_saving {
            // border-top: 1.5px solid rgb(247, 247, 247);
            // border-bottom: 1.5px solid rgb(247, 247, 247);
          }

          .saving_amount {
            color: ${GREEN_COLOR} !important;
            font-weight: 500 !important;
            margin: 0 !important;
          }

          .tax_value {
            color: #808080 !important;
          }

          .cart_Total {
            border-top: 1.5px dashed #9d9d9d;
            padding: 5px 0px 5px 0px;
          }

          .cart_Total p {
            font-size: 14px;
            //font-weight: 600;
          }

          .orderTotalClass {
            color: ${BLACK_COLOR};
            //font-weight: 600 !important;
            font-size: 13px !important;
          }

          .address_name {
          font-family:${FONT_FAMILY};
            font-size: 14px;
            color: black;
          }

          .cart_container {
            margin-top: 60px;
          }

          .address_tag {
            padding: 4px 8px;
            font-family:${FONT_FAMILY_LIGHT};
            background: #2f2f2f;
            color: ${WHITE_COLOR};
            font-size: 10px;
            border-radius: 3px;
            margin-left: 14px;
          }

          .Product_cart {
            background: ${WHITE_COLOR};
            margin: 7px 0;
          }

          :global(.MuiInput-underline:before, .MuiInput-underline:after) {
            border-bottom: none !important;
          }

          .cart_spacing {
            padding-bottom: 90px !important;
          }

          .price_container {
            color: ${BLACK_COLOR};
            font-family:${FONT_FAMILY2};
            font-size: 15px !important;
          }

          :global(.pay_amountBtn > div > div) {
            margin: 0;
          }

          .couponClass {
            border: 2px dashed ${THEME_COLOR};
            border-radius: 33px;
            padding: 9px;
            color: ${THEME_COLOR};
            font-size: 12px;
            // font-weight: 500;
          }

          .apply_button {
            background: none;
            border: 1px solid ${THEME_COLOR};
            /* height: 2.502vw; */
            /* -webkit-border-radius: 24px; */
            -moz-border-radius: 24px;
            border-radius: 24px;
            /* width: 9.875vw; */
            color: ${THEME_COLOR};
            font-size: 2.856vw;
          }

          :global(.pay_amountBtn > div > div button) {
            padding: 10px 16px;
            font-size: 13px;
            width: 100%;
            box-shadow: none;
          }

          .total_value {
            position: fixed;
            width: 100%;
            bottom: 0;
            align-items: center;
            background: ${WHITE_COLOR};
            box-shadow: rgba(0, 0, 0, 0.1) 10px 20px 20px 20px;
            z-index: 9;
          }

          .cart_mainTotal {
            display: block;
            font-size: 17px;
            //font-weight: 600;
            color: #040404;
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
    myCart: state.myCart,
    cartProducts: state.cartProducts,
    menuCategories: state.menuCategories,
    currentLocation: state.currentLocation,
    MobilePromo: state.MobilePromo,
    DefaultAddress: state.DefaultAddress,
    userProfileData: state.userProfileData,
    pointChecked: state.pointChecked,
    bonusPoint: state.bonusPoint,
    cartLoading: state.cartLoading,
    deliveryFees: state.deliveryFees,
    cartData: state.cartData,
    PromotionData: state.PromotionData,
  };
};

export default connect(mapStateToProps)(withStyles(styles)(withRouter(CartMobile)));
