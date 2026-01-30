import React, { Component } from "react";
import _JSXStyle from "styled-jsx/style";
import Wrapper from "../../../hoc/wrapper";
import Geocode from "react-geocode";
import {
  GREY_VARIANT_5,
  MOBILE_PRODUCT,
  THEME_COLOR,
  WHITE_COLOR,
  DISTRIBUTOR_TYPE,
  PRODUCT_PLACE_HOLDER,
  FLOW_TYPE,
  GREY_VARIANT_9,
  PLACE_HOLDER2,
  Cart_Delete,
  Cart_Heart,
  FILL_HEART_INSIZE,
  CROSS_ICON,
  STORE_CATEGORY_ID,
  DEFAULT_COUNTRY,
} from "../../../lib/config";
import { convertToFloat } from "../../../lib/math/convertToFloat";
import {
  getExtraQuantity,
  getCartProductUnit,
} from "../../../lib/cart/getCartProductData";
import { getUserType } from "../../../lib/user-actions/getUserType";
import Router from "next/router";
import BottomDrawer from "../../../components/Drawer/bottom-drawer";
import ProductMobileCard from "../../../containers/product-card/product-card-mobile";
import { getMyIP } from "../../../lib/platform/user-platform-data";
import { getCookie } from "../../../lib/session";
import { addToFavorite, removeFromFavorite } from "../../../services/products";
import { getSimilarProduct } from "../../../services/similar-product";
import CustomSlider from "../../slider/slider";
import NoProductsFound from "../../../containers/empty-screens/no-products";
import { addToCartAction, setActionCart } from "../../../redux/actions/cart/cart";
import { connect } from "react-redux";
import CartCardUi from "./cart-cardUI";
import { getLocation } from "../../../services/address";
import { getZipCodeFromGoogle } from "../../../lib/location/location";
import { getPromoCode } from "../../../services/promotion";
const productListSettings = {
  dots: false,
  infinite: false,
  arrows: true,
  speed: 500,
  slidesToShow: 3,
  slidesToScroll: 1,
  // initialSlide: 2,

  responsive: [
    {
      breakpoint: 1540,
      settings: {
        slidesToShow: 5,
        slidesToScroll: 1,
        infinite: false,
        // initialSlide: 2
      },
    },
  ],
  responsive: [
    {
      breakpoint: 1000,
      settings: {
        slidesToShow: 4,
        slidesToScroll: 1,
        infinite: false,
        // initialSlide: 2
      },
    },
  ],
  responsive: [
    {
      breakpoint: 500,
      settings: {
        slidesToShow: 2.1,
        slidesToScroll: 2,
        infinite: false,
        // initialSlide: 2
      },
    },
  ],
};

class CartItems extends Component {
    currentProductQtyUnit = (cartProducts, product) => {
        let isDistributor = getUserType() == DISTRIBUTOR_TYPE;

        let QtyUnit = getCartProductUnit(cartProducts, product, isDistributor);
        return QtyUnit;
    };

    state = {
        Drawer: false,
        productId: "",
        similarProduct: "",
        userNew: "",
    };

    componentDidMount = () => {
        this.handleDetectLocation();
    };

    componentDidUpdate = (prevProps, prevState) => {
        if (prevProps.myCart.sellers !== this.props.myCart.sellers) {
            if (this.props.cartData?.PromotionData?.promo_id) {
                this.hanldePromoCall(this.props.cartData?.PromotionData);
            }
        }
    };

    // Get Promo Code Module from Child to Parent
    hanldePromoCall = (promoCode) => {
        const { myCart, userProfileData, cartData } = this.props;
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
            currency_name: myCart ? myCart.currencyCode : "",
            user_id: myCart && myCart.user ? myCart.user.userId : "",
            currency_details: myCart ? myCart.currencyCode : "",
            pickup_state: 0,
            service_type: 1,
            wallet_state: 0,
            payment_method_type: 2,
            products: FilterArray,
            accounting: myCart && myCart.accounting ? myCart.accounting : {},
            user_name: userProfileData && userProfileData.name ? userProfileData.name : "",
            promo_code: promoCode.promo_code ? promoCode.promo_code : "",
            promo_id: promoCode.promo_id ? promoCode.promo_id : "",
            city: deliveryAddress && deliveryAddress.city,
            city_id: deliveryAddress && deliveryAddress.cityId,
            country: deliveryAddress && deliveryAddress.country,
            country_id: deliveryAddress && deliveryAddress.countryId,
        };

        getPromoCode(Payload)
            .then((data) => {
                this.setState(
                    {
                        PromotionData: data && data.data ? data.data : "",
                    },
                    () => {
                        this.props.dispatch(setActionCart("PromotionData", this.state.PromotionData));
                        // this.props.getPromoPrice(this.state.PromotionData);
                    }
                );
            })
            .catch((err) => {});
    };

    handleDetectLocation = async () => {
        this.handleIpLocation();
    };

    handleIpLocation = () => {
        navigator.geolocation.getCurrentPosition((position) => {
            Geocode.fromLatLng(position.coords.latitude, position.coords.longitude)
                .then((response) => {
                    const zipCode = getZipCodeFromGoogle(response.results[0].address_components);
                    this.setState({
                        userNew: zipCode,
                    });
                })
                .catch((err) => {});
        });
    };

    // Handle PDP Page Routes Module
    handleRoutetoPdp = (item) => {
      console.log("handleRoutetoPdp",item)
      if(item?.campaignId?.length > 0) {
        let productName = item.name.replace(/\//g, "-").replace("&", "").replace("%", "").replace("0.5%", "").replace(/ /g, "-").replace("10%", "").replace("+", "").replace(/#/g, "%23").trim();
         Router.push(`/raffelse-details/${productName}?pid=${item.campaignId}&cpid=${item.centralProductId}`);
      }
      else {
       
          let productName = item.name.replace(/[, /]+/g, "-").trim();
          Router.push(`/product/${productName}?pid=${item._id}&cpid=${item.centralProductId}`);

      }

    };

    // Close Drawer
    closeDrawer = () => {
        this.setState({
            Drawer: false,
        });
    };

    handleAddItemCart = (data, action, modifyOperator, qty, addOns, isChildUpdate) => {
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
        };

        if (data && data.addToCartOnId != undefined) {
            payload.addToCartOnId = data && data.addToCartOnId.toString();
        }

        if (addOns && (action == 1 || action == 5)) {
            payload.newAddOns = addOns;
        }

        if (action == 5 && this.state.customItem 
          && this.state.customItem.addOnId && this.state.customItem.addOnId.addToCartOnId 
          && this.state.customItem.addOnId.addToCartOnId != "") {
            // delete payload.newQuantity;
            payload.addToCartOnId = this.state.customItem.addOnId.addToCartOnId.toString();
        }

        if (isChildUpdate == true && payload.action == 5 && this.state.currentProductId != this.state.prevProductId) {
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
                      this.props.dispatch(addToCartAction(payload));
                  }
              )
            : this.setState(
                  {
                      editValidatePopup: false,
                  },
                  () => {
                      this.props.dispatch(addToCartAction(payload));
                  }
              );
        setTimeout(() => {
            this.props.handleGetAddress();
        }, 1000);
    };
    // Add to Favourite API Call
    handleFavorite = async (event, product) => {
        event.preventDefault();
        event.stopPropagation();
        let myIp = await getMyIP();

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
            removeFromFavorite(favoritePayload)
                .then((data) => {
                    this.setState({
                        isFavouriteLocal: false,
                    });
                })
                .catch((err) => {});
        } else {
            addToFavorite(favoritePayload)
                .then((data) => {
                    this.handleWishlistDataLayer();
                    this.setState({
                        isFavouriteLocal: true,
                    });
                })
                .catch((err) => {});
        }
    };

    handleWishlistDataLayer = () => {
        const { fbq, gtag } = window;
        if (fbq) {
            fbq("track", "AddToWishlist");
        }
    };

    // Similar Product API Call
    handleSimilarProduct = (parentProductId) => {
        this.setState({
            productId: parentProductId,
        });
        getSimilarProduct(parentProductId)
            .then((data) => {
                this.setState({
                    similarProduct: data && data.data && data.data.products ? data.data.products : [],
                    Drawer: !this.state.Drawer,
                    productId: "",
                });
            })
            .catch((err) => {
                this.setState({
                    Drawer: !this.state.Drawer,
                    similarProduct: [],
                    productId: "",
                });
            });
    };

  render() {
    const { store, locale, currency, cartProducts, isHideProductEdit } =
      this.props;

    return (
      <Wrapper>
        <div className="Product_cart">
          <div className="pt-2 col-12 px-0">
            {store.products &&
              store.products.map((product, cartItemIndex) => (
                <CartCardUi
                  product={product}
                  cartItemIndex={cartItemIndex}
                  handleRoutetoPdp={this.handleRoutetoPdp}
                  currentProductQtyUnit={this.currentProductQtyUnit}
                  isHideProductEdit={isHideProductEdit}
                  handleAddItemCart={this.handleAddItemCart}
                  handleSimilarProduct={this.handleSimilarProduct}
                  handleFavorite={this.handleFavorite}
                  removeProductFromCart={this.props.removeProductFromCart}
                  locale={this.props.locale}
                  currency={currency}
                  cartProducts={cartProducts}
                  store={store}
                  tabwidth={this.props.tabwidth}
                  handleSaveLater={this.props.handleSaveLater}
                  handleAuthLogin={this.props.handleAuthLogin}
                  productActionButton={this.props.productActionButton}
                  UserLocation={this.state.userNew}
                />
              ))}
          </div>
        </div>

        {/* Similar Product Module */}
        <BottomDrawer open={this.state.Drawer} onClose={this.closeDrawer}>
          <div className="similar_container">
            <div className="col-12 py-3">
              <div className="row border-bottom pb-3 align-items-center">
                <div className="col-6">
                  <h5 className="m-0">Similar Items</h5>
                </div>
                <div className="col-6 text-right">
                  <img
                    src={CROSS_ICON}
                    width="15px"
                    onClick={this.closeDrawer}
                    alt=""
                  />
                </div>
              </div>
            </div>

            <div className="mb-4 slider_btn">
              {this.state.similarProduct.length > 0 ? (
                <CustomSlider settings={productListSettings}>
                  {this.state.similarProduct &&
                    this.state.similarProduct.map((product, pListIndex) => (
                      <ProductMobileCard
                        isMobileView={true}
                        key={"plist-" + pListIndex}
                        className="col-12 px-1"
                        {...product}
                        // productLoading={productLoading}
                        product={product}
                        isApiCalling={false}
                        similarView={true}
                      />
                    ))}
                </CustomSlider>
              ) : (
                <Wrapper>
                  <NoProductsFound similarItem={true} />
                </Wrapper>
              )}
            </div>
          </div>
        </BottomDrawer>

        <style jsx>{`
          .storeProduct {
            border-bottom: 1px solid #dee2e6;
          }
          .storeProduct:last-child {
            border-bottom: none !important;
          }
          .Product_cart {
            background: ${WHITE_COLOR};
            // box-shadow: 0px 6px 6px rgba(0, 0, 0, 0.1);
          }
          .deleteIcon {
            height: 20px;
            margin-bottom: 3px;
          }
          .QtyName {
            font-weight: 400;
            font-size: 12px;
          }
          .Cart_header {
            background: ${WHITE_COLOR};
            box-shadow: 0px 6px 6px rgba(0, 0, 0, 0.1);
            font-size: 14px;
            // font-weight: 500;
          }
          .productImageCss {
            height: 165px;
            width: 100%;
            object-fit: contain;
          }
          :global(.pName) {
            box-shadow: none !important;
          }
          .mfgName span {
            color: #7b7b7b;
            font-size: 12px;
            font-weight: 400;
          }
          .Minus {
            font-size: 27px;
            color: ${THEME_COLOR};
            cursor: pointer;
          }
          .Plus {
            font-size: 27px;
            color: ${THEME_COLOR};
            cursor: pointer;
          }
          .number {
            font-size: 16px;
          }
          .quantity_module {
            display: flex;
            justify-content: space-around;
            width: 120px;
            border: 1px solid rgb(153, 153, 153);
            height: 32px;
            -webkit-box-align: center;
            align-items: center;
            border-radius: 24px;
            margin-top: 7px;
          }
          .total_att {
            color: ${THEME_COLOR} !important;
            font-size: 13px !important;
          }
          .cartProductAttrs {
            margin: 0;
            font-size: 12px;
            text-transform: capitalize;
          }
          .roundSeperator {
            height: 4px;
            width: 4px;
            background: ${GREY_VARIANT_5};
            display: inline-block;
            border-radius: 50%;
            margin: 2px;
          }
          .attriName {
            // font-weight: 500;
            color: ${GREY_VARIANT_9};
            font-size: 12px;
          }
          .cart_seller span:nth-child(2) {
            font-size: 12px;
            color: ${THEME_COLOR};
            font-weight: 400;
            text-transform: capitalize;
          }
          .current_price {
            font-size: 15px;
            //font-weight: 600;
            color: black;
          }
          .old_price {
            font-size: 13px;
            color: #7b7b7b;
            text-decoration: line-through;
          }
          .discount_price {
            font-size: 13px;
            color: green;
          }
          .delete_cart {
            color: ${THEME_COLOR};
            background: ${WHITE_COLOR};
            border: none;
            width: 109px;
            height: 38px;
            font-size: 14px;
            //font-weight: 600;
          }
          :global(.emptyProduct) {
            height: 45vh !important;
          }
        `}</style>
      </Wrapper>
    );
  }
}

// export default CartItems;
const mapStateToProps = (state) => {
  return {
    myCart: state.myCart,
    cartData: state.cartData,
    PromotionData: state.PromotionData,
    userProfileData: state.userProfileData,
  };
};

export default connect(mapStateToProps)(CartItems);
