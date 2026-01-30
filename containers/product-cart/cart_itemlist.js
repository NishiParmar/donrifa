import React from "react";
import _JSXStyle from "styled-jsx/style";
import { connect } from "react-redux";
import dynamic from "next/dynamic";

// Material-UI Components
import { withStyles } from "@material-ui/core/styles";
const MenuItem = dynamic(() => import("@material-ui/core/MenuItem"),{ ssr: false });
import FormControl from "@material-ui/core/FormControl";
import Select from "@material-ui/core/Select";
const Model = dynamic(() => import("../../components/model/model"),{ ssr: false });
import Router from "next/router";
// Content Components
import Wrapper from "../../hoc/wrapper";
// Images && Color
import {
  GREY_VARIANT_3,
  GREY_VARIANT_2,
  DEFAULT_CURRENCY,
  GREEN_COLOR,
  FONT_FAMILY,
  GREY_VARIANT_5,
  DISTRIBUTOR_TYPE,
  THEME_COLOR,
  PLACE_HOLDER,
  PLACE_HOLDER2,
  WHITE_COLOR,
  Cart_Delete,
  DEFAULT_CURRENCY_SYMBOL,
  STORE_CATEGORY_ID,
  DEFAULT_COUNTRY,
} from "../../lib/config";
import { convertToFloat } from "../../lib/math/convertToFloat";
import { getCookie, setCookie } from "../../lib/session";
import CloseIcon from "@material-ui/icons/Close";
import { CROSS_WHITE } from "../../lib/config"
import { manageUserCart } from "../../lib/cart/cart-operation";
import {
  getExtraQuantity,
  getCartProductUnit,
} from "../../lib/cart/getCartProductData";
import { getUserType } from "../../lib/user-actions/getUserType";
import { CartQtyOptions } from "../../fixtures/cart/cart";
import CustomLink from "../../components/link/link";
import { addToCartAction, getCartAction, setActionCart } from "../../redux/actions/cart/cart";
import { getMyIP } from "../../lib/platform/user-platform-data";
import { isUserLoggedIn } from "../../lib/user-actions/isUserLoggedIn";
import Authmodals from "../authmodals";
const ProductGrid = dynamic(() => import("../product-grid/product-grid"));
const NoProductsFound = dynamic(() => import("../empty-screens/no-products"));
import Geocode from "react-geocode";
import { getZipCodeFromGoogle } from "../../lib/location/location";
import { analytics_removeFromCart } from "../../components/Pixel/Google-Analytics";
const styles = (theme) => ({
  root: {
    display: "flex",
    flexWrap: "wrap",
  },
  formControl: {
    margin: 0,
    minWidth: 100,
  },
  selectEmpty: {
    marginTop: 0,
    border: "1px solid #d7d6d6",
    // padding: "15px 20px",
    textAlign: "center",
    height: "32px",
    minWidth: "130px",
    borderRadius: "2px",
    fontSize: "12px",
    fontWeight: 500,
    fontFamily: FONT_FAMILY,
  },
});

let fetchDeliveryFees;
class Cartitemlist extends React.Component {
  state = {
    Product: "",
    labelWidth: 0,
    dropdown: false,
    isFavouriteLocal: false
  };

  componentDidMount() {
    this.setState({ dropdown: true });
    this.handleDetectLocation();
  }

  componentDidUpdate(prevProps, prevState) {
    if (prevProps.myCart.sellers !== this.props.myCart.sellers) {
      if (this.props.cartData?.PromotionData?.promo_id) {
        this.hanldePromoCall();
      }
    }
  }

  handleDetectLocation = async () => {
    this.handleIpLocation();
  };
  handleIpLocation = () => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        Geocode.fromLatLng(position.coords.latitude, position.coords.longitude)
          .then((response) => {
            const zipCode = getZipCodeFromGoogle(
              response.results[0].address_components
            );
            this.setState(
              {
                // loading: true,
                zipCode: zipCode
              },
              () => {

              }
            );
          })
          .catch((err) => {

          });
      },

    );
  };
  handleQtyChange = (event, product) => {
    event ? event.preventDefault() : "";
    event ? event.stopPropagation() : "";

    let newQty = event.target.value;
    manageUserCart(
      null,
      3,
      product,
      this.props.myCart,
      newQty,
      this.props.dispatch
    ); // calling function to update the cart for the product
  };
  handleFavorite = async (event, product) => {
    const addToFavoriteServices = await import("../../services/products")
    event.preventDefault();
    event.stopPropagation();
    let myIp = await getMyIP();
    if (isUserLoggedIn()) {
      let favoritePayload = {
        userid: getCookie("uid"),
        productid: product._id,
        ipaddress: myIp,
        latitude: getCookie("lat") ? parseFloat(getCookie("lat")) : "",
        longitude: getCookie("long") ? parseFloat(getCookie("long")) : "",
        cityid: getCookie("ucity"),
        countryid: getCookie("country") || DEFAULT_COUNTRY,
      };

      if (this.state.isFavouriteLocal) {
        addToFavoriteServices.removeFromFavorite(favoritePayload)
          .then((data) => {
            this.setState({
              isFavouriteLocal: false,
            });
          })
          .catch((err) => { });
      } else {
        addToFavoriteServices.addToFavorite(favoritePayload)
          .then((data) => {
            this.handleWishlistDataLayer();
            this.setState({
              isFavouriteLocal: true,
            });
          })
          .catch((err) => { });
      }
    } else {
      this.handleAuthOpen();
    }
  };
  handleWishlistDataLayer = () => {
    const { fbq, gtag } = window;
    if (fbq) {
      fbq('track', 'AddToWishlist');
    }
  }

  handleAuthOpen = () => {
    this.AuthRef.openAuthmodal();
  };


  hanldePromoCall = async () => {
    const getPromoCodeServices = await import("../../services/promotion")
    const { myCart, userProfileData, cartData } = this.props;
    let city = this.props.selectedAddress?.city;
    let city_id = this.props.selectedAddress?.cityId;
    let country = this.props.selectedAddress?.country;
    let country_id = this.props.selectedAddress?.countryId || "620ca66bcf0bd360e40dfe23";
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
      promo_code: cartData?.PromotionData?.promo_code ? cartData?.PromotionData?.promo_code : "",
      promo_id: cartData?.PromotionData?.promo_id ? cartData?.PromotionData?.promo_id : "",
      city: city,
      city_id: city_id,
      country: country,
      country_id: country_id,
    };

    // this.props.dispatch(getPromotion(Payload));
    getPromoCodeServices.getPromoCode(Payload)
      .then((data) => {
        this.setState(
          {
            PromotionData: data && data.data ? data.data : "",
          },
          () => {
            this.props.dispatch(
              setActionCart("PromotionData", this.state.PromotionData)
            );
            this.props.getPromoPrice(this.state.PromotionData);
          }
        );
      })
      .catch((err) => {
        // this.throwError(err.response);
      });
  };

  removeProductFromCart = (product, event) => {
    event ? event.preventDefault() : "";
    event ? event.stopPropagation() : "";
    analytics_removeFromCart(product);
    manageUserCart(null, 4, product, this.props.myCart, 0, this.props.dispatch); // calling function to update the cart for the product
  };


  preventQtyChange = (event) => {
    event.preventDefault();
    event.stopPropagation();
  };

  handleChange = (event) => {
    this.setState({ [event.target.name]: event.target.value });
  };

  // Add or Minus Cart Item
  handleAddItemCart = (
    data,
    action,
    modifyOperator,
    qty,
    cartStatus,
    isChildUpdate
  ) => {
    const { restaurantData, myCart } = this.props;

    let newQty = 1;
    if (action == 2) {
      if (modifyOperator == 0) {
        newQty = qty - 1;
      } else {
        newQty = qty + 1;
      }
    }
    let payload = {
      storeCategoryId: STORE_CATEGORY_ID,
      productId: data._id || (data && data.data._id) || data.parentProductId,
      centralProductId: data?._id ||
        data.centralProductId ||
        (data && data.data.centralProductId) ||
        data.childProductId ||data?.addToCartOnId,
      unitId: data.unitId || (data && data.data.unitId),
      campaignId:data?.campaignId,
      storeId: data?.storeId || restaurantData?.storeData.storeId,
      ticketId : data?.ticketDetails?.ticketId,
      action: newQty == 0 ? 3 : action,
      newQuantity: newQty,
      storeTypeId: 1,
      typeOfCart: 1,
      cartType: 2,
      offers: data.offers,
      cartStatus: cartStatus
    };

    let DeliveryFeesPayload = {
      cartId: myCart._id,
      deliveryAddressId: this.props.selectedAddress?._id,
    }

    if (data && data.addToCartOnId != undefined) {
      payload.addToCartOnId = data && data.addToCartOnId.toString();
    }

    if (cartStatus && (action == 1 || action == 5)) {
      payload.newAddOns = cartStatus;
    }

    if (
      action == 5 &&
      this.state.customItem &&
      this.state.customItem.addOnId &&
      this.state.customItem.addOnId.addToCartOnId &&
      this.state.customItem.addOnId.addToCartOnId != ""
    ) {
      // delete payload.newQuantity;
      payload.addToCartOnId =
        this.state.customItem.addOnId.addToCartOnId.toString();
    }

    if (
      isChildUpdate == true &&
      payload.action == 5 &&
      this.state.currentProductId != this.state.prevProductId
    ) {
      payload.action = 6;
      payload.oldProductId = this.state.prevProductId;
      payload.productId = this.state.currentProductId;
    }

    // Checking Addons Avaible or Not
    data && data.addOnsCount == "true"
      ? this.setState(
        {
          editValidatePopup: true,
        },
        () => {
          this.props.dispatch(addToCartAction(payload, DeliveryFeesPayload));
          // this.props.handleGetDeliveryFeess();    
        }
      )
      : this.setState(
        {
          editValidatePopup: false,
        },
        () => {
          this.props.dispatch(addToCartAction(payload, DeliveryFeesPayload));
          // this.props.handleGetDeliveryFeess();
        }
      );
  };

  handleSimilarProduct = async (parentProductId) => {
    const getSimilarProductServices = await import("../../services/similar-product")
    this.setState({
      loading: true,
      SelectedparentProductId: parentProductId,
    });

    getSimilarProductServices.getSimilarProduct(parentProductId)
      .then((data) => {
        this.setState({
          productDrawer: !this.state.productDrawer,
          similarProduct:
            data && data.data && data.data.products ? data.data.products : [],
          loading: false,
        });
      })
      .catch((err) => {
        this.setState({
          productDrawer: !this.state.productDrawer,
          similarProduct: [],
          loading: false,
        });
      });
  };

  closeDrawer = () => {
    this.setState({
      productDrawer: false,
    });
  };
  showSellerInfo = (supplier) => {
    setCookie("storeId", supplier.storeId);
    Router.push(`/store/${supplier.storeName.replace("-", "_")
      .replace(/ /g, "-")
      .replace(/&/g, "%26")}/${supplier.storeId}`);
  };
  handleSaveLater = async (ProductData) => {
    const postSaveLaterProductServices = await import("../../services/save-later")
    // this.setState({ isloded: true });
    // this.props.handleLoader();

    if (isUserLoggedIn()) {
      let saveLaterData = {
        productId: ProductData?._id,
        storeId: ProductData?.storeId,
        storeCategoryId: getCookie("catId")
      }

      postSaveLaterProductServices.postSaveLaterProduct(saveLaterData)
        .then(() => {
          this.props.dispatch(getCartAction()); // Get Cart Action
          this.props.handlegetSavelaterProduct()
          this.setState({ isloded: false })
        })
        .catch(() => {
          this.props.handleLoader && this.props.handleLoader();
          this.setState({ isloded: false })
        });
    } else {
      this.handleAuthOpen()
    }
  }

  getCartDropDown = (product) => {
    const { classes, cartProducts ,locale} = this.props;
    const { maxQuantity } = product;

    let minQty =
      product && product.mouData && product.mouData.mouQty
        ? product.mouData.mouQty
        : 1; // get minimum order quantity in case of distributor

    let CartQtyOptionsDist = [...CartQtyOptions, ...getExtraQuantity(minQty)];
    let isDistributor = getUserType() == DISTRIBUTOR_TYPE;

    let currentProductQtyUnit = getCartProductUnit(
      cartProducts,
      product,
      isDistributor
    );

    let cartQtyDropdown = (
      <FormControl className={classes.formControl}>
        <Select
          value={product && product.quantity ? product.quantity.value : ""}
          onChange={(event) => this.handleQtyChange(event, product)}
          displayEmpty
          name="Product"
          className={classes.selectEmpty}
        >
          {!isDistributor &&
            maxQuantity &&
            maxQuantity.length > 0 &&
            maxQuantity.map(
              (cartQty, cartIndex) =>
                cartIndex + 1 >= minQty && (
                  <MenuItem value={cartQty} key={"cart-qty-desk" + cartIndex}>
                    {cartQty} {currentProductQtyUnit}
                  </MenuItem>
                )
            )}
        </Select>
      </FormControl>
    );

    return cartQtyDropdown;
  };

  render() {
    const { classes, myCart,locale} = this.props;
    const cartData =
      myCart && myCart.sellers && myCart.sellers.length > 0
        ? myCart.sellers
        : [];
    const currency = myCart.currencySymbol || DEFAULT_CURRENCY_SYMBOL;

    return (

      <Wrapper>
        {/* Body Module */}
        <div className="row justify-content-center m-0 pb-3">
          <div className="col-12">
            <div className="row">
              <div className="col-12">
                {cartData && cartData.length > 0
                  ? cartData.map((cart, cartIndex) => (
                    <div
                      className="cart_box"
                      key={"cart-desk-" + cartIndex}
                    >
                      {cart && cart.products && cart.products.length > 0
                        ? cart.products?.slice(0).reverse().map((product, productIndex) => (
                          // Redirect to PDP page

                          <div
                            className="py-3 row productRow  border-top"
                            key={
                              "cart-product-desk-" + productIndex
                            }
                          >
                            <div className="col-3 text-center pr-0">
                            {product && product?.campaignId && product?.campaignId?.length > 0 ? (
                              <Wrapper>
                                 <CustomLink
                                  href={`/raffelse-details/${product?.name?.replace(
                                    /\//g,
                                    "-"
                                  ).replace(/\//g, "-")
                                    .replace("0.5%", "")
                                    .replace("&", '')
                                    .replace("%", '')
                                    .replace("10%", "")
                                    .replace(/#/g, "%23")}?pid=${product?.campaignId}&cpid=${product?.campaignId
                                    }`}
                                  as={
                                    `/raffelse-details/${product?.name.replace(
                                      /\//g,
                                      "-"
                                    ).replace(/\//g, "-")
                                      .replace("0.5%", "")
                                      .replace("&", '')
                                      .replace("%", '')
                                      .replace("10%", "")
                                      .replace(/#/g, "%23")}?pid=${product.campaignId}`
                                      .replace(/%20/g, "")
                                      .replace(/,/g, "")
                                      .replace(/ /g, "-") +
                                    `&cpid=${product.campaignId}`
                                  }
                                >
                                  <img
                                    src={
                                      product.images
                                        ? product.images.small ||
                                        product.images.thumbnail ||
                                        product.images.image
                                        : PLACE_HOLDER
                                    }
                                    onError={(e) => {
                                      e.target.onerror = null;
                                      e.target.src = PLACE_HOLDER2;
                                    }}
                                    className={"cartProductImage"}
                                    alt=""
                                  />
                                </CustomLink>
                              </Wrapper>
                            ):(
                              <Wrapper>
                                <CustomLink
                                  href={`/product/${product.name.replace(
                                    /\//g,
                                    "-"
                                  ).replace(/\//g, "-")
                                    .replace("0.5%", "")
                                    .replace("&", '')
                                    .replace("%", '')
                                    .replace("10%", "")
                                    .replace(/#/g, "%23")}?pid=${product._id}&cpid=${product.centralProductId
                                    }`}
                                  as={
                                    `/product/${product.name.replace(
                                      /\//g,
                                      "-"
                                    ).replace(/\//g, "-")
                                      .replace("0.5%", "")
                                      .replace("&", '')
                                      .replace("%", '')
                                      .replace("10%", "")
                                      .replace(/#/g, "%23")}?pid=${product._id}`
                                      .replace(/%20/g, "")
                                      .replace(/,/g, "")
                                      .replace(/ /g, "-") +
                                    `&cpid=${product.centralProductId}`
                                  }
                                >
                                  <img
                                    src={
                                      product.images
                                        ? product.images.small ||
                                        product.images.thumbnail ||
                                        product.images.image
                                        : PLACE_HOLDER
                                    }
                                    onError={(e) => {
                                      e.target.onerror = null;
                                      e.target.src = PLACE_HOLDER2;
                                    }}
                                    className={"cartProductImage"}
                                    alt=""
                                  />
                                </CustomLink>
                              </Wrapper>
                            )}
                            </div>
                            <div className="col-9 cartpro_header">
                              {/* Product Name Module */}
                              <div className="d-flex justify-content-between align-items-baseline">
                              {product && product?.campaignId && product?.campaignId?.length > 0 ? (
                                <Wrapper>
                                  <CustomLink
                                   href={`//raffelse-details/${product.name.replace(
                                    /\//g,
                                    "-"
                                  ).replace(/\//g, "-")
                                    .replace("0.5%", "")
                                    .replace("&", '')
                                    .replace("%", '')
                                    .replace("10%", "")
                                    .replace(/#/g, "%23")}?pid=${product.campaignId}&cpid=${product.campaignId
                                    }`}
                                  as={
                                    `/raffelse-details/${product.name.replace(
                                      /\//g,
                                      "-"
                                    ).replace(/\//g, "-")
                                      .replace("0.5%", "")
                                      .replace("&", '')
                                      .replace("%", '')
                                      .replace("10%", "")
                                      .replace(/#/g, "%23")}?pid=${product.campaignId}`
                                      .replace(/%20/g, "")
                                      .replace(/,/g, "")
                                      .replace(/ /g, "-") +
                                    `&cpid=${product.campaignId}`
                                  }
                                >
                                  <div>
                                    <div className="brand_style">{product.brandName}</div>
                                    <h4 className="m-0">
                                      {product.name}
                                    </h4>
                                  </div>
                                  </CustomLink>
                                </Wrapper>
                              ):(
                                <Wrapper>
                                  <CustomLink
                                  href={`/product/${product.name.replace(
                                    /\//g,
                                    "-"
                                  ).replace(/\//g, "-")
                                    .replace("0.5%", "")
                                    .replace("&", '')
                                    .replace("%", '')
                                    .replace("10%", "")
                                    .replace(/#/g, "%23")}?pid=${product._id}&cpid=${product.centralProductId
                                    }`}
                                  as={
                                    `/product/${product.name.replace(
                                      /\//g,
                                      "-"
                                    ).replace(/\//g, "-")
                                      .replace("0.5%", "")
                                      .replace("&", '')
                                      .replace("%", '')
                                      .replace("10%", "")
                                      .replace(/#/g, "%23")}?pid=${product._id}`
                                      .replace(/%20/g, "")
                                      .replace(/,/g, "")
                                      .replace(/ /g, "-") +
                                    `&cpid=${product.centralProductId}`
                                  }
                                >
                                  <div>
                                    <div className="brand_style">{product.brandName}</div>
                                    <h4 className="m-0">
                                      {product.name}
                                    </h4>
                                  </div>
                                  </CustomLink>
                                </Wrapper>
                              )}
                                
                                <img
                                  src={Cart_Delete}
                                  onClick={this.removeProductFromCart.bind(
                                    this,
                                    product
                                  )}
                                  style={{ cursor: "pointer", width: "0.79vw" }}
                                  alt=""
                                />
                              </div>
                              {/* Attributes Module */}
                              <div className="pt-2">
                                {product.attributes &&
                                  product.attributes.map(
                                    (attrData, attrIndex) =>
                                      attrData.value &&
                                        (attrData.value.length > 0 ||
                                          attrData.value > 0) ? (
                                        <span className="cartProductAttrs">
                                          <span>
                                            {attrData.attrname} :
                                          </span>
                                          <span>
                                            {" "}
                                            {attrData.value}
                                          </span>
                                          {attrIndex <
                                            product.attributes
                                              .length -
                                            1 ? (
                                            <span className="roundSeperator"></span>
                                          ) : (
                                            ""
                                          )}{" "}
                                        </span>
                                      ) : (
                                        ""
                                      )
                                  )}
                              </div>

                              {/* Seller Module */}
                              <div className="cartpro_seller">
                                <span>
                                  {locale?.productsold} :
                                </span>{" "}
                                <span onClick={() => this.showSellerInfo(product)}>{cart.name}</span>
                              </div>

                              {product && product?.campaignId && product?.campaignId?.length > 0 && (
                                <div className="cartpro_seller">
                                  <span>
                                    {locale?.ticketsCount} :
                                  </span>{" "}
                                  <span>{product?.ticketDetails?.numberOfTicket}</span>
                                </div>

                              )}

                              <div className="d-flex justify-content-between pt-2">
                                <div className="d-flex align-items-center">
                                  {/* Product price Module */}


                                  <div className="quantity_module">
                                    <div
                                      className="Minus"
                                      onClick={() =>
                                        this.handleAddItemCart(
                                          product,
                                          2,
                                          0,
                                          product.quantity && product.quantity.value,
                                          "removedcart"
                                        )
                                      }
                                    >
                                      {" "}
                                      -{" "}
                                    </div>
                                    <div className="number">
                                      {product.quantity && product.quantity.value}
                                    </div>
                                    <div
                                      className="Plus"
                                      onClick={() =>
                                        this.handleAddItemCart(
                                          product,
                                          2,
                                          1,
                                          product.quantity && product.quantity.value,
                                          "addedcart"
                                        )
                                      }
                                    >
                                      +
                                    </div>
                                  </div>
                                  <div className="Product_Price">
                                    {/* Final Price Module */}
                                    <span className="finalPrice">
                                      {currency}{" "}
                                      {convertToFloat(
                                        product.accounting &&
                                        product.accounting
                                          .taxableAmount,
                                        2
                                      )}
                                    </span>

                                    {product.accounting.taxableAmount <
                                      product.accounting.unitPrice ? (
                                      <span className="discountedPrice mx-2">
                                        {currency}
                                        {convertToFloat(
                                          product.accounting &&
                                          product.accounting.unitPrice, 2
                                        )}
                                      </span>
                                    ) : (
                                      ""
                                    )}

                                    {/* OfferDiscount Price Module */}
                                    {convertToFloat(
                                      product.accounting &
                                      product.accounting
                                        .offerDiscount,
                                      2
                                    ) > 0.0 ? (
                                      <Wrapper>
                                        <span className="ml-2 discountedPrice">
                                          {
                                            locale
                                              ?.productoldprice
                                          }
                                        </span>
                                      </Wrapper>
                                    ) : (
                                      ""
                                    )}
                                    <div className="webdiscount_price">
                                      {product?.offerDetails?.offerType == 0 ? (
                                        <span>
                                          {product?.offerDetails?.offerType == 0 &&
                                            product?.offerDetails?.offerValue > 0 ? (
                                            <span>
                                              {locale?.Flat} {currency}{" "}
                                              {convertToFloat(
                                                product?.offerDetails?.offerValue,
                                                2
                                              )}
                                              {locale?.OFF}
                                            </span>
                                          ) : (
                                            ""
                                          )}
                                        </span>
                                      ) : product?.offerDetails?.offerType > 0 ?
                                        parseFloat(product?.accounting?.unitPriceWithTax) > parseFloat(product?.accounting?.subTotal) ?
                                          (
                                            <span>
                                              {product?.offerDetails?.offerValue}%
                                              {locale?.OFF}
                                            </span>
                                          ) : ""
                                        : ""
                                      }
                                    </div>
                                  </div>
                                </div>

                              </div>
                              {/* Similart item and Save For Later */}
                              {/* <div className="d-flex align-items-center pt-2">
                                <div
                                  className="More_text"
                                  style={{ cursor: "pointer" }}
                                  onClick={() =>
                                    this.handleSaveLater(product)
                                  }
                                >
                                  {locale?.SaveForLater}
                                </div>
                                <div className="lity_css mx-3">|</div>
                                <div
                                  className="More_text"
                                  style={{ cursor: "pointer" }}
                                  onClick={() =>
                                    this.handleSimilarProduct(product.centralProductId)
                                  }
                                >
                                  {locale?.SeeMoreLikeThis}
                                </div>
                              </div> */}
                            </div>
                            {/* {product.inStock == false ? (
                              <div className="col-12 p-3">
                                <div className="ProductNotAvailable d-flex justify-content-between align-items-cente">
                                  <div className="d-flex">
                                    <div><ReportProblemOutlinedIcon /></div>
                                    <div className="pl-2 pt-1">{locale?.ProductNoLonger}</div>
                                  </div>
                                  <div className="pt-1 cursor-pointer" onClick={this.removeProductFromCart.bind(
                                    this,
                                    product
                                  )}>
                                    {locale?.REMOVE}
                                  </div>
                                </div>
                              </div>
                            ) : ""} */}
                            {/* DropDown Module */}

                          </div>

                        ))
                        : ""}
                    </div>
                  ))
                  : ""}
              </div>
            </div>
          </div>
        </div>
        <Authmodals onRef={(ref) => (this.AuthRef = ref)} />

        <Model

          open={this.state.productDrawer}
          onClose={this.closeDrawer}
        >
          <div className="col-12" style={{ width: "58vw" }}>
            <div className="row d-flex mx-0 mb-3 py-3 align-items-center drawer_header border-bottom">
              <div className="close_btnproduct">               
                <img src={CROSS_WHITE} onClick={this.closeDrawer} alt=""/>
              </div>
              <h5 className="m-0 ml-3">{locale?.SimilarItems}</h5>
            </div>

            <div className="similar_container_section  row">
              {this.state.similarProduct &&
                this.state.similarProduct.length > 0 ? (
                this.state.similarProduct.map((product, plIndex) => (
                  <ProductGrid
                    key={plIndex}
                    {...product}
                    product={product}
                    similarItem={true}
                    extraClass={"col-3"}
                  />
                ))
              ) : (
                <NoProductsFound similarItem={true} />
              )}
            </div>
          </div>
        </Model>
        <style jsx>
          {`
                .product_Mdiscount {
                  font-size: 14px;
                }
                .itemofferTag {
                  font-size: 0.79vw;
                  //font-weight: 600;
                  text-transform: uppercase;
                  color: ${THEME_COLOR};
                  padding: 3px;
                  padding-right: 0px;
                   background: ${WHITE_COLOR};
                }
      
                  .close_btnproduct{
                      position: absolute;
                      right: -34px;
                      top: 0;
                      z-index: 9999;
                      cursor: pointer;
                  }
                  .idproofLable {
                    width: 150px !important;
                    font-size: 13px;
                    color: green;
                    // font-weight: 500;
                    text-transform: capitalize;
                    background: #98fb98;
                    padding: 0 15px;
                    display: flex;
                    justify-content: center;
                  }
                  .lity_css{
                    color: #999;  
                }
                  :global(.packagingData) {
                    font-size: 11px;
                    margin: 0;
                    text-transform: capitalize;
                    // font-weight: 500;
                    font-size: 10px !important;
                    color: #979797;
                  }

                  .productRow:hover {
                    cursor: pointer;
                  }
                  :global(.MuiDialog-paperWidthSm){
                    max-width: 1133px !important;
                  }
                  :global(.similar_container_section){
                    overflow-y: auto !important;
                    overflow-x: hidden !important;
                    height : 80vh;
                  }
                  .cart_details p {
                    font-size: 16px;
                    // font-weight: 500;
                    border-bottom: 1.5px solid ${GREY_VARIANT_2};
                    margin-top: 2px !important;
                    text-transform: capitalize;
                  }

                  .cartpro_header h4 {
                    font-size: 1.222vw;
                    //font-weight: 600;
                    width: 303px;
                    display: -webkit-box;
                    -webkit-line-clamp: 2;
                    -webkit-box-orient: vertical;
                    overflow: hidden;
                    text-overflow: ellipsis;
                    // padding-top: 5px;
                  }

                  .cartpro_header p {
                    font-size: 12px;
                    color: #979797;
                  }
                  .Minus{
                    font-size:1.777vw;
                    color:${THEME_COLOR};
                    cursor:pointer;
                }
                .Plus{
                    font-size:1.777vw;
                    color:${THEME_COLOR};
                    cursor:pointer;
                }
                .number{
                    font-size: 1.053vw;
                }
                .More_text{
                  font-size: 0.79vw;
                  // font-weight: 500;
                  color: #999;
              }
              
                .quantity_module{
                    display: flex;
                    justify-content: space-around;
                    width: 7.875vw;
                    border: 1px solid #999;
                    height: 2.04vw;
                    align-items: center;
                    border-radius: 4px;
                    margin-right: 10px;
                }
                  .cart_details .rx-message {
                    color: #9f9f9f;
                    font-size: 11px;
                    text-align: right;
                    display: flex;
                    align-items: center;
                    justify-content: flex-end;
                  }

                  .ProductNotAvailable{
                    background: #efc3c6;
                    padding: 14px;
                    color: red;
                    border-radius: 8px;
                  }

                  .cart_details .rx-message img {
                    width: 10px;
                    margin-right: 8px;
                  }

                  .cartpro_seller {
                    padding: 2px 0;
                  }

                  .cartpro_seller span:nth-child(1) {
                    font-size: 11px;
                    color: #979797;
                    text-transform: uppercase;
                    // font-weight: 500;
                  }

                  .cartpro_seller span:nth-child(2) {
                    font-size: 11px;
                    color: ${THEME_COLOR};
                    text-transform: capitalize;
                  }

                  .Product_Price .finalPrice {
                    font-size: 16px;
                    //font-weight: 600;
                  }

                  .Product_Price .discountedPrice {
                    color: ${GREY_VARIANT_3};
                    text-decoration: line-through;
                    font-size: 13px;
                    // font-weight: 500;
                    color: #999 !important;
                  }

                  .Product_Price .offerTag {
                    color: ${GREEN_COLOR};
                    font-size: 13px;
                    // font-weight: 500;
                  }

                  .cart_empty {
                    clear: both;
                    font-size: 12px;
                    color: ${THEME_COLOR};
                    cursor: pointer;
                    text-transform: uppercase;
                    // font-weight: 500;
                  }

                  .cartProductImage {
                    height: 170px;
                    width: 100%;
                    object-fit: cover;
                    border-radius: 13px;
                  }

                  .productColor {
                    text-transform: capitalize;
                    font-size: 10px !important;
                    // font-weight: 500;
                  }

                  .cartProductAttrs {
                    margin: 0;
                    font-size: 12px !important;
                    color: #979797;
                  }
                  .brand_style{
                    color: #999;
                    font-size: 0.92vw;
                    //font-weight: 600;
                    text-transform: uppercase;
                  
                } 
                  .roundSeperator {
                    height: 8px;
                    width: 8px;
                    background: ${GREY_VARIANT_5};
                    display: inline-block;
                    border-radius: 50%;
                    margin: 0px 5px;
                  }
                    .webdiscount_price {
                      font-size: 0.9vw;

                    color: green;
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
    myCart: state.myCart,
    cartProducts: state.cartProducts,
    cartData: state.cartData,
    userProfileData: state.userProfileData,
  };
};

export default connect(mapStateToProps)(withStyles(styles)(Cartitemlist));
