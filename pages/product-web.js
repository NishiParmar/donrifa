import React from "react";
import _JSXStyle from "styled-jsx/style";
import Router from "next/router";
// import "../scss/common.scss";
import { FacebookProvider, ShareButton } from "react-facebook";
import dynamic from "next/dynamic";
import PopperMenu from "../components/poper-menu/poper-menu";
const Button = dynamic(() => import("@material-ui/core/Button"),{ ssr: false });
const ProductGrid = dynamic(() => import("../containers/product-grid/product-grid"));
const DeliveryOption = dynamic(() => import("../containers/pdp-sections/delivery-option"));
const CartDrawer = dynamic(() => import("../components/Drawer/Drawer"),{ ssr: false });
const Model = dynamic(() => import("../components/model/model"),{ ssr: false });
const ExceedQuantity = dynamic(() => import("../containers/substitute-product/exceed-product"),{ ssr: false });
const SubstituteProduct = dynamic(() => import("../containers/substitute-product/substitute-product"),{ ssr: false });
const CustomSlider = dynamic(() => import("../components/slider/slider"),{ ssr: false });
const CartIndex = dynamic(() => import("../containers/cart/Cart-Drawer"),{ ssr: false });

// Material-UI Components
import { withStyles } from "@material-ui/core/styles";
import { Breadcrumbs, Paper } from "@material-ui/core";
import NavigateNextIcon from "@material-ui/icons/NavigateNext";
// React Reveal Module
import * as Scroll from "react-scroll";
// Redux Compoents
import { connect } from "react-redux";
import { FacebookIcon, EmailIcon, WhatsappIcon, EmailShareButton, WhatsappShareButton } from "react-share";

import ProductImageSection from "../components/ProductPDP/ImgSection";
import Image from "../components/image/image";
import QuationAnswer from "../containers/pdp-sections/QuationAnswer";

// Imported Components
import Variations from "../containers/pdp-sections/variants";
import PriceData from "../containers/pdp-sections/price-data";
import HighLights from "../containers/pdp-sections/highlights";
import OverViewIndex from "../containers/pdp-sections/overview";
// import ProductShopTheLook from "../containers/pdp-sections/tabs/product-shopTheLook";

// Actions
import CustomLink from "../components/link/link";
import Authmodals from "../containers/authmodals/index";
import SubFooter from "../components/subfooter/home-subFooter";
import CircularProgressButton from "../components/loader/progress-loader";

// Content Components
import Wrapper from "../hoc/wrapper";
import { manageUserCart } from "../lib/cart/cart-operation";
import { inCartPDP } from "../lib/cart/inCart";
import { CartQtyOptions } from "../fixtures/cart/cart";
import { TinyButton as ScrollUpButton } from "react-scroll-up-button";
import { getCookie, setCookie } from "../lib/session";
import { getCartProductUnitPDP, getCartProductQtyPDP, getExtraQuantity } from "../lib/cart/getCartProductData";
import { getUserType } from "../lib/user-actions/getUserType";
import { isUserLoggedIn } from "../lib/user-actions/isUserLoggedIn";

// Services Components
import { requiredValidator } from "../lib/validation/validation";
// import PdpReviews from "../containers/pdp-sections/tabs/pdp-reviews";
import { getMyIP } from "../lib/platform/user-platform-data";
import { getParameterByName } from "../lib/url/getQueryParameterValue";
import { addToCartAction } from "../redux/actions/cart/cart";
import { SHOW_SNACKBAR } from "../redux/actions/actionTypes";
import ProductStickyHeader from "../containers/pdp-sections/product-sticky-header";

// Img && Color
import {
  APP_NAME,
  DEFAULT_CURRENCY,
  THEME_COLOR,
  DARK_GREY,
  GREEN_COLOR,
  DULL_RED,
  DULL_ORANGE,
  DULL_YELLOW,
  WHITE_COLOR,
  GREY_VARIANT_1,
  MAROON_COLOR,
  FONT_FAMILY,
  DISTRIBUTOR_TYPE,
  BLACK_COLOR,
  NEW_SHARE,
  DESK_LOGO,
  CROSS,
  EMAIL,
  FB_APP_ID,
  FONT_FAMILY_LIGHT,
  FONT_FAMILY_IM,
  FONT_FAMILY2,
  BebasNeue_REGULAR,
  STORE_CATEGORY_ID,
} from "../lib/config";
import { parseStringToHtml } from "../lib/parsers/html-parser";
import ProductSpecifications from "../containers/pdp-sections/tabs/product-specifications";
import ProductSpecificationsMedicine from "../containers/pdp-sections/tabs/product-specificationsMedicin";

// slider settings for product list
const productListSettings = {
  dots: false,
  infinite: false,
  arrows: true,
  speed: 500,
  slidesToShow: 5,
  slidesToScroll: 5,
  // initialSlide: 2,

  responsive: [
    {
      breakpoint: 1540,
      settings: {
        slidesToShow: 5,
        slidesToScroll: 5,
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
        slidesToScroll: 4,
        infinite: false,
        // initialSlide: 2
      },
    },
  ],
  responsive: [
    {
      breakpoint: 500,
      settings: {
        slidesToShow: 2.2,
        slidesToScroll: 2,
        infinite: false,
        // initialSlide: 2
      },
    },
  ],
};

const styles = (theme) => ({
  breadCrumbsRoot: {
    justifyContent: "center",
    flexWrap: "wrap",
  },
  selectEmpty: {
    margin: 0,
    minWidth: 100,
  },
  root: {
    display: "flex",
    flexWrap: "wrap",
  },
  formControl: {
    margin: 0,
    minWidth: 100,
    fontSize: "12px",
    // width: 70,
    "&:focus": {
      outline: "none",
    },
  },
  selectEmpty: {
    marginTop: 0,
    border: "1px solid #d7d6d6",
    // padding: "15px 20px",
    textAlign: "center",
    height: "48px",
    minWidth: "130px",
    borderRadius: "33px",
    fontSize: "12px",
    fontWeight: 500,
    fontFamily: FONT_FAMILY,
    "& ::before": {
      left: "19px",
      right: "19px",
    },
    "& :before": {
      left: "19px",
      right: "19px",
    },
    "& :hover:not(.Mui-disabled):before": {
      left: "19px",
      right: "19px",
    },
  },
  buttoncart: {
    margin: "0",

    background: THEME_COLOR,
    boxShadow: "none !important",
    fontFamily: BebasNeue_REGULAR,
    fontWeight: 800,
    borderRadius: "4px",
    fontSize: "1.3vw",
    height: "2.962vw",
    textTransform: "uppercase",
    width: "100%",
    "&:hover": {
      background: THEME_COLOR,
      opacity: 0.8,
      transition: "0.3s",
    },
  },
  productBtn: {
    margin: "0",
    padding: "7px 30px",
    background: WHITE_COLOR,
    border: `1px solid #3e3a3a`,
    color: THEME_COLOR,
    width: "100%",
    height: "2.962vw",
    boxShadow: "none !important",
    fontSize: "0.922vw",
    fontFamily: FONT_FAMILY,
    borderRadius: "4px",
    "&:hover": {
      background: WHITE_COLOR,
      opacity: 0.8,
      transition: "0.3s",
    },
  },
  notifyBtn: {
    margin: "0",
    padding: "12px 25px",
    background: THEME_COLOR,
    borderRadius: "4px",
    boxShadow: "none !important",
    fontSize: "0.922vw",
    fontFamily: FONT_FAMILY,
    fontWeight: 400,
    textTransform: "capitalize",
    "&:hover": {
      background: THEME_COLOR,
      opacity: 0.8,
      transition: "0.3s",
    },
  },
  leftIcon: {
    marginRight: theme.spacing.unit,
  },
});

class ProductWeb extends React.Component {

  state = {
    ProductLoad: "",
    moreDetails: false,
    color: "",
    ProductAddCart: false,
    tabsdata: false,
    checkValue: false,
    hover: 0,
    exceedQty: false,
    substituteProduct: false,
    trigger: 2,
    searchName: "",
    expanded: null,
    imgThumbs: [],
    open: false,
    replace: false,
    isFavouriteLocal: false,
    ProductHeader: this.props.productDetail && this.props.productDetail[0] && this.props.productDetail[0].productName ? this.props.productDetail.data[0].productName : "",
    ProductBlogID: this.props.productDetail && this.props.productDetail[0] && this.props.productDetail[0].blogId ? this.props.productDetail.data[0].blogId : "",
    ProductThumbImg:
      this.props.productDetail && this.props.productDetail.data && this.props.productDetail.data[0] && this.props.productDetail.data[0].images[0]
        ? this.props.productDetail.data[0].images[0]
        : this.props.productDetail && this.props.productDetail.data && this.props.productDetail.data[0] && this.props.productDetail.data[0].mobileImage[0]
          ? this.props.productDetail.data[0].mobileImage[0]
          : "",
    ProductImges: [],
    ProductData: this.props.productDetail && this.props.productDetail.data && this.props.productDetail.data[0] ? this.props.productDetail.data[0] : null,
    btndisable: true,
    activeColor: null,
    // activeCapacity: null,
    activityLoader: false,
    CartError: false,
    cartOpen: false,
    loading: false,
    skip: 0,
    limit: 5,
    deliveryModel: false,
    totalFreeTicket: 0
  };

  // Open / Close Delivery Model
  handleDeliveryModel = () => {
    this.setState({ deliveryModel: !this.state.deliveryModel });
  };

  openAllDetails = () => {
    this.setState({ moreDetails: !this.state.moreDetails })
  }

  // User Select Address from Exciting Address Module
  handlePinModule = (data) => {
    this.setState({ zipCode: data.pincode, address: data.addLine1, deliveryModel: false }, () => this.handleDelivery());
  };

  // User Enter Pincode Check Delivery Module
  handlePinCodeModule = (pin) => {
    let tempaddressPayload = {};
    if (pin.length >= 5) {
      var geocoder = new window.google.maps.Geocoder();
      geocoder.geocode({ address: pin }, (results, status) => {
        if (status == window.google.maps.GeocoderStatus.OK) {
          let lat = results[0].geometry.location.lat();
          let lng = results[0].geometry.location.lng();

          tempaddressPayload["latitude"] = lat;
          tempaddressPayload["longitude"] = lng;
          let latlng = new window.google.maps.LatLng(lat, lng);
          geocoder.geocode({ latLng: latlng }, (results, status) => {
            let resLength = results && results[0].address_components.length;
            if (status === window.google.maps.GeocoderStatus.OK) {
              if (resLength <= 5) {
                tempaddressPayload["city"] = results[0].address_components[resLength - 3].long_name;
                tempaddressPayload["state"] = results[0].address_components[resLength - 5].long_name;
                tempaddressPayload["country"] = results[0].address_components[resLength - 2].long_name;
                tempaddressPayload["pincode"] = pin;
                this.setState(
                  {
                    addressPayload: tempaddressPayload,
                    pinValidate: true,
                  },
                  () => this.handleGetAddress()
                );
              } else {
                tempaddressPayload["city"] = results[0].address_components[resLength - 5].long_name;
                tempaddressPayload["state"] = results[0].address_components[resLength - 3].long_name;
                tempaddressPayload["country"] = results[0].address_components[resLength - 2].long_name;
                tempaddressPayload["pincode"] = pin;

                this.setState(
                  {
                    addressPayload: tempaddressPayload,
                    pinValidate: true,
                  },
                  () => this.handleGetAddress()
                );
              }
            }
          });
        }
      });
    }
  };

  // Get User Address
  handleGetAddress = () => {
    const { addressPayload } = this.state;

    let address = addressPayload.city + "," + " " + addressPayload.state + "," + " " + addressPayload.country;
    this.setState(
      {
        address: address,
        zipCode: addressPayload.pincode,
        deliveryModel: false,
      },
      () => this.handleDelivery()
    );
  };

  // Add to Favourite Module
  addToFavorite = async (product) => {
    const productServices = await import("../services/products");
    // const { pid, cpid } = Router.query || {};
    let { isFavouriteLocal, isFavouriteTouched } = this.state;

    isFavouriteLocal = isFavouriteTouched ? isFavouriteLocal : product && product.isFavourite;

    if (isUserLoggedIn()) {
      setCookie("backButton", "render");
      this.setState(
        {
          isFavouriteLocal: !isFavouriteLocal,
          isFavouriteTouched: true,
          lastFavId: product.childProductId,
        },
        async () => {
          let myIp = await getMyIP();

          let favoritePayload = {
            userid: getCookie("uid") || "5d3018c52121e9c0537bb9b5",
            productid: product.childProductId || "",
            ipaddress: myIp,
            latitude: getCookie("lat") ? parseFloat(getCookie("lat")) : "",
            longitude: getCookie("long") ? parseFloat(getCookie("long")) : "",
            cityid: getCookie("ucity"),
            countryid: getCookie("country") || "India",
          };

          if (isFavouriteLocal) {
            productServices
              .removeFromFavorite(favoritePayload)
              .then((data) => {
                this.props.dispatch({
                  type: SHOW_SNACKBAR,
                  data: {
                    message: "Removed from wishlist",
                    variant: "default",
                    vertical: "bottom",
                    horizontal: "left",
                    timeout: 3000,
                    open: true,
                  },
                });
              })
              .catch((err) => { });
          } else {
            productServices
              .addToFavorite(favoritePayload)
              .then((data) => {
                this.handleWishlistDataLayer();
                this.props.dispatch({
                  type: SHOW_SNACKBAR,
                  data: {
                    message: "Added to wishlist",
                    variant: "success",
                    vertical: "bottom",
                    horizontal: "left",
                    timeout: 3000,
                    open: true,
                  },
                });
              })
              .catch((err) => { });
          }
        }
      );
    } else {
      this.handleAuthOpen();
    }
  };
  handleWishlistDataLayer = () => {
    const { fbq, gtag } = window;
    if (fbq) {
      fbq("track", "AddToWishlist");
    }
  };

  // Function for input type
  handleChangeEmail = (name) => (event) => {
    let inputControl = event.target;
    let validate = requiredValidator(inputControl);
    this.setState({ [inputControl.name]: validate }, () => {
      this.checkIfFormValid();

      let tempPayload = this.state.signUpPayload;
      tempPayload[[name]] = inputControl.value;
      this.setState({
        signUpPayload: tempPayload,
      });
    });
  };

  // Checking Validation
  checkIfFormValid = () => {
    let isFormValid = false;
    isFormValid = this.state[EMAIL] == 1 ? true : false;
    this.setState({ isFormValid: isFormValid });
  };
  handleNotifyMe = (product) => {
    isUserLoggedIn() ? this.setState({ notifyModel: true, notifyproduct: product }) : this.handleAuthOpen();
  };
  handleCloseNotifyModel = () => {
    this.setState({ notifyModel: false });
  };
  componentDidMount() {
    this.setState({ tabsdata: true, ProductLoad: true });

    // attachListener(window, "scroll", this.handleScroll);

    this.setState(
      {
        isFavouriteLocal: this.state.ProductData?.isFavourite,
      },
      () => {
        if (this.state.ProductData?.isFavourite) {
          setCookie("backButton", "render");
        }
      }
    );

    // User to Get the Current Path URL
    this.setState(
      {
        productid: Router.query.pid,
        cpid: Router.query.cpid,
        fbShareUrl: window.location.href,
      },
      () => {
        this.createReviewDataInState();
      }
    );

    this.props.onRef ? this.props.onRef(this) : "";
    this.handleQuetions(0, 5);
  }
  handleTrigger = (trigger) => {
    this.setState({ trigger: trigger }, () => {
      this.handleQuetions();
    });
  };
  handleSearchFiter = (e) => {
    this.setState({ searchName: e.target.value }, () => {
      this.handleQuetions();
    });
  };

  handleCross = () => {
    this.setState({ searchName: "" });
  };
  handleShowLessModule = async () => {
    const questionServices = await import("../services/q-a");
    this.setState({ skip: 0, limit: 5 }, () => {
      let payload = {
        skip: this.state.skip,
        limit: this.state.limit,
        perentProductId: Router.query.cpid,
        trigger: this.state.trigger,
        searchName: this.state.searchName,
      };
      questionServices
        .productQuetions(payload)
        .then((res) => {
          this.setState({
            Quations: res.data.data,
            count: res.data.count,
            penCount: res.data.penCount,
            stopApi: false,
          });
        })
        .catch(() => {
          this.setState({ Quations: [], count: 0, penCount: 0 });
        });
    });
  };
  handleQuetions = async (scroll) => {
    const questionServices = await import("../services/q-a");
    let payload;
    if (scroll) {
      this.setState({ skip: 0, limit: this.state.limit + 5 }, () => {
        if (this.state.penCount >= this.state.limit) {
          payload = {
            skip: this.state.skip,
            limit: this.state.limit,
            perentProductId: Router.query.cpid,
            trigger: this.state.trigger,
            searchName: this.state.searchName,
          };
          questionServices
            .productQuetions(payload)
            .then((res) => {
              this.setState({
                Quations: res.data.data,
                count: res.data.count,
                penCount: res.data.penCount,
              });
            })
            .catch(() => {
              this.setState({ Quations: [], count: 0, penCount: 0 });
            });
        } else {
          this.setState({ stopApi: true });
        }
      });
    } else {
      payload = {
        skip: this.state.skip,
        limit: this.state.limit,
        perentProductId: Router.query.cpid,
        trigger: this.state.trigger,
        searchName: this.state.searchName,
      };
      questionServices
        .productQuetions(payload)
        .then((res) => {
          this.setState({
            Quations: res.data.data,
            count: res.data.count,
            penCount: res.data.penCount,
          });
        })
        .catch(() => {
          this.setState({ Quations: [], count: 0, penCount: 0 });
        });
    }
  };
  // Available Quantity Check Close Model
  handleCloseAvabileQuantity = () => {
    this.setState({
      availableQuantity: false,
    });
  };

  createReviewDataInState = () => {
    let reviewData = {};

    this.props.reviewData &&
      this.props.reviewData.userReviews &&
      this.props.reviewData.userReviews.map((review, reviewIndex) => {
        reviewData[[review.reviewId]] = {
          likes: review.likes,
          disLikes: review.disLikes,
        };
      });

    this.setState({ reviewDataInState: reviewData });
  };

  // Close Cart Model
  handleCartClose = () => {
    this.setState({ CartError: false });
  };

  handleAccrodianChange = (panel) => (event, expanded) => {
    this.setState({
      expanded: expanded ? panel : false,
    });
  };

  // Color Select Module
  handleColorSelection = (id, childProductId, ProductData) => {
    const { parentProductId, productName } = ProductData;

    this.setState({ activeColor: id, currentid: childProductId }, () => { });

    Router.push(
      `/product/${decodeURIComponent(productName)
        .replace("/", "-")
        .replace(/\//g, "-")
        .replace("0.5%", "")
        .replace("&", "")
        .replace(/ /g, "-")
        .replace("%", "")
        .replace("10%", "")
        .replace(/#/g, "%23")}?pid=${childProductId}&cpid=${parentProductId}`
    );
  };

  // Size Select Module
  handleSizeSelection = (childProductId, ProductData) => {
    const { parentProductId, productName, unitId } = ProductData;
    this.setState({ currentImage: null }, () => {
      this.props.getDetailedProductData(childProductId, parentProductId);
    });
  };

  // Zip Code CHeck
  handlePinCode = (e) => {
    this.setState({
      zipCode: e.target.value,
      btndisable: e.target.value && e.target.value.length > 0 ? false : true,
    });
  };

  // ZipCode Check API Call
  handleDelivery = async () => {
    const { ProductData } = this.state;
    let StoreCode = ProductData && ProductData.supplier && ProductData.supplier.postCode;
    this.setState({ loading: true });
    const checkZipcodeServices = await import("../services/servicheck");
    checkZipcodeServices.checkZipcode(StoreCode.replace(" ", ""), this.state.zipCode).then((res) => {
      if (res.status == 200) {
        this.setState({
          loading: false,
          partner: res?.data?.data?.estimateDays,
          error: "",
        });
      } else {
        this.setState({
          loading: false,
          partner: [],
          // error: res.data.message,
          error: "Delivery pincode not serviceable",
        });
      }
    });
  };

  // Function for the Select DropDown
  handleChange = (event) => {
    this.setState({ [event.target.name]: event.target.value });
  };

  // Setup the main image based on the hovered Image
  handleThumbnailHover = (url, thumbsIndex) => {
    this.setState({ hover: thumbsIndex, currentImage: url });
    let element = document.getElementById("imageZoom");
    element?.classList.remove("fade-in-hello");
    setTimeout(() => {
      element?.classList.add("fade-in-hello");
    }, 10);
  };

  // Addto Cart Module
  addToCart = (event, operationType, Product, myCart, newQuantity, callback, currentQty) => {
    console.log('newQuantity =>', newQuantity);
    console.log('currentQty =>', currentQty);

    if (currentQty && currentQty.value > 0) {
      Router.push("/cart");
      // this.setState({ cartOpen: !this.state.cartOpen });
      return;
    }

    const { selectedSizeVariant, selectedColorVariant } = this.state;

    let pdpProdData = {
      ...Product,
      childProductId: selectedSizeVariant ? selectedSizeVariant.childProductId : selectedColorVariant ? selectedColorVariant.childProductId : Product.childProductId,
      unitId: selectedSizeVariant ? selectedSizeVariant.unitId : selectedColorVariant ? selectedColorVariant.unitId : Product.unitId,
    };

    let { userProfileData } = this.props;

    let isDistributor = getUserType(userProfileData) == DISTRIBUTOR_TYPE && Product.mouData && Product.mouData.mouQty ? true : false;

    let finalQty = isDistributor ? Product.mouData.mouQty : 1;

    manageUserCart(event, 0, pdpProdData, myCart, finalQty, this.props.dispatch, "PDP");
  };

  // Notify Me API Call Login User
  handleNotifyUserLogIn = async () => {
    const productServices = await import("../services/products");
    const notificationActions = await import("../lib/notifications/handle-notifications");
    const { userProfileData } = this.props;

    let payload = {
      childproductId: getParameterByName("pid"),
      parentproductId: getParameterByName("cpid"),
      email: userProfileData && userProfileData.email ? userProfileData.email : "",
    };

    productServices
      .stockNotify(payload)
      .then(() => {
        this.handleCloseNotifyModel();
        let options = {
          body: `We'll notify you once the ${this.state.notifyproduct.productName} available! Stay Tuned.`,
          icon: DESK_LOGO,
          image: this.state.notifyproduct.images && this.state.notifyproduct.images[0] ? this.state.notifyproduct.images[0].small : "/images/app_images/main_logo.png",
          dir: "ltr",
          lang: "en-US", // BCP 47,
          vibrate: [100, 50, 200],
          badge: DESK_LOGO,
        };
        notificationActions.showNotification(options);
        this.props.dispatch({
          type: SHOW_SNACKBAR,
          data: {
            message: "Thank you for showing your interest in this product , we will send you an email as soon as this product is back in stock.",
            variant: "success",
            vertical: "bottom",
            horizontal: "left",
            timeout: 3000,
            open: true,
          },
        });
      })
      .catch((err) => {
        this.handleCloseNotifyModel();

        let options = {
          body: `We'll notify you once the ${this.state.notifyproduct.productName} available! Stay Tuned.`,
          icon: DESK_LOGO,
          image: this.state.notifyproduct.images && this.state.notifyproduct.images[0] ? this.state.notifyproduct.images[0].small : "/images/app_images/main_logo.png",
          dir: "ltr",
          lang: "en-US", // BCP 47,
          vibrate: [100, 50, 200],
          badge: DESK_LOGO,
        };
        notificationActions.showNotification(options);
      });
  };
  handleAddItemCart = (data, action, modifyOperator, qty, addOns, isChildUpdate, status) => {
    const { restaurantData, myCart } = this.props;
    if (qty === this.state.ProductData.maxQuantityPerUser) {
      this.props.dispatch({
        type: SHOW_SNACKBAR,
        data: {
          message: `You cannot order more than ${this.state.ProductData.maxQuantityPerUser} items per order for this product`,
          variant: "error",
          vertical: "bottom",
          horizontal: "left",
          timeout: 3000,
          open: true,
        },
      });
    } else if (qty === this.state.ProductData.availableQuantity) {
      this.props.dispatch({
        type: SHOW_SNACKBAR,
        data: {
          message: `Only ${this.state.ProductData.availableQuantity} units of this product is in stock , so you cannot order more than ${this.state.ProductData.availableQuantity} units`,
          variant: "error",
          vertical: "bottom",
          horizontal: "left",
          timeout: 3000,
          open: true,
        },
      });
    }

    let newQty = 1;
    if (action == 2) {
      if (modifyOperator == 0) {
        newQty = qty - 1;
      } else {
        newQty = qty + 1;
      }
      this.state.totalFreeTicket = newQty * this.props.productDetail.data[0].numberOfFreeTickets;

    }
    let payload = {
      storeCategoryId: STORE_CATEGORY_ID,
      productId: data.childProductId,
      centralProductId: data.parentProductId,
      unitId: data.unitId,
      storeId: data.supplier.id,
      action: newQty == 0 ? 3 : action,
      newQuantity: newQty,
      storeTypeId: 1,
      typeOfCart: 1,
      cartType: 2,
      offers: data.offers,
      cartStatus: status,
    };
    if (data && data.addToCartOnId != undefined) {
      payload.addToCartOnId = data && data.addToCartOnId.toString();
    }

    if (addOns && (action == 1 || action == 5)) {
      payload.newAddOns = addOns;
    }

    if (action == 5 && this.state.customItem && this.state.customItem.addOnId && this.state.customItem.addOnId.addToCartOnId && this.state.customItem.addOnId.addToCartOnId != "") {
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
  };
  // Notify Me API Call
  handleNotifyUser = async () => {
    const productServices = await import("../services/products");
    const notificationActions = await import("../lib/notifications/handle-notifications");
    let payload = {
      childproductId: getParameterByName("pid"),
      parentproductId: getParameterByName("cpid"),
      email: this.state.signUpPayload && this.state.signUpPayload ? this.state.signUpPayload.email : "",
    };

    productServices
      .stockNotify(payload)
      .then(() => {
        this.handleCloseNotifyModel();
        let options = {
          body: `We'll notify you once the ${this.state.notifyproduct.productName} available! Stay Tuned.`,
          icon: DESK_LOGO,
          image: this.state.notifyproduct.images && this.state.notifyproduct.images[0] ? this.state.notifyproduct.images[0].small : "/images/app_images/main_logo.png",
          dir: "ltr",
          lang: "en-US", // BCP 47,
          vibrate: [100, 50, 200],
          badge: DESK_LOGO,
        };
        notificationActions.showNotification(options);
      })
      .catch((err) => {
        this.handleCloseNotifyModel();

        let options = {
          body: `We'll notify you once the ${this.state.notifyproduct.productName} available! Stay Tuned.`,
          icon: DESK_LOGO,
          image: this.state.notifyproduct.images && this.state.notifyproduct.images[0] ? this.state.notifyproduct.images[0].small : "/images/app_images/main_logo.png",
          dir: "ltr",
          lang: "en-US", // BCP 47,
          vibrate: [100, 50, 200],
          badge: DESK_LOGO,
        };
        notificationActions.showNotification(options);
      });
  };

  handleBuyNow = (ProductData, event) => {
    const { cartProducts, myCart } = this.props;
    const { selectedSizeVariant, selectedColorVariant } = this.state;
    let currentProductQty =
      cartProducts && inCartPDP(selectedSizeVariant ? selectedSizeVariant.unitId : selectedColorVariant ? selectedColorVariant.unitId : "", cartProducts) >= 0
        ? cartProducts[inCartPDP(selectedSizeVariant ? selectedSizeVariant.unitId : selectedColorVariant ? selectedColorVariant.unitId : "", cartProducts)].quantity
        : 0;

    if (currentProductQty > 0) {
      // Router.push("/shipping-address");
      Router.push("/cart");
      // this.setState({ cartOpen: !this.state.cartOpen });
    } else {
      manageUserCart(event, 0, ProductData, myCart, 1, this.props.dispatch);

      setTimeout(() => {
        Router.push("/cart");
        // this.setState({ cartOpen: !this.state.cartOpen });
        // Router.push("/shipping-address");
      }, 150);
    }
  };
  handleScrollToView = () => {
    var elem = document.getElementById("ratingSection");
    elem.scrollIntoView();
  };
  handleLikeDislike = async (type, reviewId) => {
    let payload = {
      reviewId: reviewId,
    };

    let reviewDataInState = Object.assign({}, this.state.reviewDataInState);

    switch (type) {
      case 0:
        if (!reviewDataInState[[reviewId]]["disliked"]) {
          payload["dislike"] = true;
          reviewDataInState[[reviewId]]["disLikes"] = reviewDataInState[[reviewId]]["disLikes"] + 1;
          reviewDataInState[[reviewId]]["disliked"] = true;

          if (reviewDataInState[[reviewId]]["liked"]) {
            reviewDataInState[[reviewId]]["likes"] = reviewDataInState[[reviewId]]["likes"] - 1;
            reviewDataInState[[reviewId]]["liked"] = false;
          }
        }
        break;
      case 1:
        if (!reviewDataInState[[reviewId]]["liked"]) {
          payload["like"] = true;
          reviewDataInState[[reviewId]]["likes"] = reviewDataInState[[reviewId]]["likes"] + 1;
          reviewDataInState[[reviewId]]["liked"] = true;

          if (reviewDataInState[[reviewId]]["disliked"]) {
            reviewDataInState[[reviewId]]["disLikes"] = reviewDataInState[[reviewId]]["disLikes"] - 1;
            reviewDataInState[[reviewId]]["disliked"] = false;
          }
        }
        break;
    }

    this.setState({ reviewDataInState: reviewDataInState }, () => { });
    const { likeDislikeReview } = await import("../services/post-review");
    likeDislikeReview(payload);
  };

  setupDefaultVariants = (ProductData) => {
    let selectedColorVariant;
    let selectedSizeVariant;

    let finalUnitsArray = ProductData ? (ProductData.variants && ProductData.variants.length > 0 ? ProductData.variants : ProductData.linkToUnit || []) : null;
    finalUnitsArray &&
      finalUnitsArray.map((variant, variantIndex) => {
        if (variant.isPrimary) {
          selectedColorVariant = variant;

          if (variant.sizeData && variant.sizeData.length > 0) {
            variant.sizeData.map((size, sizeIndex) => {
              if (size.isPrimary) {
                selectedSizeVariant = size;
              }
            });
          }
        }
      });

    this.setState({
      selectedColorVariant: selectedColorVariant,
      selectedSizeVariant: selectedSizeVariant,
    });
  };

  // Change Quantity Module
  handleQtyChange = (event, product) => {
    const { selectedSizeVariant, selectedColorVariant } = this.state;
    let pdpProdData = {
      ...product,
      childProductId: selectedSizeVariant ? selectedSizeVariant.childProductId : selectedColorVariant ? selectedColorVariant.childProductId : product.childProductId,
      unitId: selectedSizeVariant ? selectedSizeVariant.unitId : selectedColorVariant ? selectedColorVariant.unitId : product.unitId,
    };

    if (event.target.value == "remove") {
      manageUserCart(null, 3, pdpProdData, this.props.myCart, 0, this.props.dispatch);
    } else {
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
        manageUserCart(null, 3, pdpProdData, this.props.myCart, newQty, this.props.dispatch); // calling function to update the cart for the product\

        this.setState({ isQtyChanged: true });
      }
    }
  };

  getProductData = () => {
    let pdpData = this.props.productDetail && this.props.productDetail.data ? this.props.productDetail.data[0] : this.props.productDetail ? this.props.productDetail[0] : {};
    return pdpData;
  };

  //Function to close exceed quantity model
  handleExceedQty = () => {
    const ProductData = this.getProductData();
    const { myCart, currentProductQty } = this.props;
    this.setState({ exceedQty: false }, (event) => this.addToCart(event, 0, ProductData, myCart, 1, this.props.dispatch, currentProductQty));
  };

  handleCloseExceedQty = () => {
    this.setState({ exceedQty: false });
  };

  //substite data change
  handleProductData = (product) => {
    this.setState(
      {
        replacementData: product,
        substituteProduct: false,
      },
      () => this.handleExceedQty()
    );
  };

  // Function to open a Model
  handleClickOpen = () => {
    this.handleAuthOpen();
  };

  // Function to open a Model
  handleAuthOpen = () => {
    this.AuthRef.openAuthmodal();
  };

  // Function to close a Model
  handleAuthClose = () => {
    this.AuthRef.closeAuthmodal();
  };

  //opens exceed quantity modal
  handleExeedQty = () => {
    this.setState({ exceedQty: true });
  };

  handleClosesubstituteProduct = () => {
    this.setState({
      substituteProduct: false,
    });
  };

  handleOpensubstituteProduct = () => {
    this.setState({
      substituteProduct: true,
    });
  };

  // Open / Close Cart Drawer Module
  handleCart = () => {
    this.setState({ cartOpen: !this.state.cartOpen });
    Router.push("/cart");
  };

  render() {
    const { classes, reviewData, myCart, cartProducts, locale, userProfileData, substituteData } = this.props;
    const { currentImage, isQtyChanged, isFavouriteLocal, Quations } = this.state;

    let { availableColors, ProductImges, selectedSizeVariant, selectedColorVariant } = this.state;

    let ProductData = this.getProductData();
    let currencySymbol = ProductData ? ProductData.currencySymbol : DEFAULT_CURRENCY;
    ProductImges = ProductData ? ProductData.colors : ProductImges;

    availableColors = ProductData && ProductData.colors && ProductData.colors.length > 0 ? ProductData.colors : null;

    let minQty = ProductData && ProductData.mouData && ProductData.mouData.mouQty ? ProductData.mouData.mouQty : 1;

    let outOfStock = ProductData ? ProductData.outOfStock : false;
    const { TotalStarRating, TotalNoOfReviews, attributeRating } = this.props.reviewData || {};

    let isReviewsAvailable = reviewData && reviewData.penCount && reviewData.penCount > 0 ? true : null;

    let isDistributor = getUserType(userProfileData) == DISTRIBUTOR_TYPE;

    // get attributes from cart products
    let currentProductQty = getCartProductQtyPDP(cartProducts, ProductData, selectedColorVariant, selectedSizeVariant);

    let currentProductQtyUnit = getCartProductUnitPDP(cartProducts, isDistributor, ProductData, selectedColorVariant, selectedSizeVariant);

    let CartQtyOptionsDist = [...CartQtyOptions, ...getExtraQuantity(minQty)];

    const addToCartBtn =
      currentProductQty <= 0 ? (
        <Button variant="contained" color="#000" className={classes.buttoncart} onClick={(event) => this.addToCart(event, 0, ProductData, myCart, 1, this.props.dispatch, currentProductQty)}>
          <Wrapper>
            {/* <Image src={ADD_TO_CART_ICON} style={{ marginRight: "10px", height: "1.053vw" }} /> */}
            {locale?.addToCart}
          </Wrapper>
        </Button>
      ) : (
        <Button variant="contained" color="#000" className={classes.buttoncart} onClick={this.handleCart}>
          {locale?.goToCart}
        </Button>
      );

    const showSellerInfo = (supplier) => {
      setCookie("storeId", supplier.id);
      Router.push(`/store/${supplier.supplierName}/${supplier.id}`);
    };

    console.log('this.props.productDetail =>', this.props.productDetail);



    return (
      <Wrapper>
        <>
          <ProductStickyHeader addToCartBtn={addToCartBtn} ProductData={ProductData} currencySymbol={currencySymbol} outOfStock={outOfStock} currentProductQty={currentProductQty} handleAddItemCart={this.handleAddItemCart} />

          {/* Body Module */}
          <div className="pdpWrapper">
            <div className={`col-12 ProductContainer `}>
              <div className="col-12 product_sidecontainer header_top_section">
                <div className="m-0 row">
                  <div className={`${classes.breadCrumbsRoot}  breadCrumCustom`}>
                    {this.state.ProductLoad ? (
                      <Paper elevation={0} className={classes.paper}>
                        <Breadcrumbs separator={<NavigateNextIcon fontSize="small" />} aria-label="breadcrumb">
                          <CustomLink color="inherit" href={"/"}>
                            {locale?.homePage}
                          </CustomLink>

                          <CustomLink color="inherit" href={"/merchandise"}>
                            {locale?.MERCHANDISE}
                          </CustomLink>

                          <CustomLink color="inherit" href={"#"}>
                            {ProductData?.productName?.replace(/%26/g, "&")}
                          </CustomLink>
                        </Breadcrumbs>
                      </Paper>
                    ) : (
                      ""
                    )}
                  </div>
                </div>
              </div>

              <div className="row genral_space product_sidecontainer">
                {/* Product Left Side Img Module */}
                <div className="col-5 col-sm-12 col-md-5 col-lg-6 col-xl-6 col-position-relative" style={{ maxWidth: "48%", background: "#f7f8fe" }}>
                  <ProductImageSection
                    imgThumbs={ProductData ? (ProductData.images && ProductData.images.length > 0 ? ProductData.images : ProductData.mobileImage) : this.state.imgThumbs}
                    ProductMainImg={
                      ProductData && ProductData.images && ProductData?.images.length > 0
                        ? (ProductData && ProductData?.images?.[0] && ProductData?.images?.[0]?.extraLarge) || (ProductData && ProductData?.images?.[0] && ProductData?.images?.[0]?.image) || "/images/dummy/pdp-main.jpeg"
                        : (ProductData && ProductData?.mobileImage?.[0] && ProductData?.mobileImage?.[0]?.extraLarge) || (ProductData && ProductData?.mobileImage?.[0] && ProductData?.mobileImage?.[0]?.image) || "/images/dummy/pdp-main.jpeg"
                    }
                    alt={ProductData && ProductData?.images && ProductData?.images?.[0] && ProductData?.images?.[0].altText ? ProductData?.images?.[0].altText : ""}
                    ProductThumbImg={this.state.ProductThumbImg}
                    mouseOnThumbs={this.handleThumbnailHover}
                    hover={this.state.hover}
                    currentImage={currentImage}
                    addToCart={this.addToCart}
                    product={ProductData}
                    locale={locale}
                    handleAuthOpen={this.props.handleAuthOpen}
                    ProductLoad={this.state.ProductLoad}
                    addToCartBtn={addToCartBtn}
                    isQtyChanged={isQtyChanged}
                    handleBuyNow={this.handleBuyNow}
                    currentProductQty={currentProductQty}
                  />
                </div>

                {/* Product Right Side Detail Module */}
                <div className="col-7 col-sm-12 col-md-7 col-lg-6 col-xl-6 product_info">
                  {/* Product Header Module */}
                  <div className="">
                    <div className="pb-2 row justify-content-between align-items-center">
                      <div className="col-10">
                        {/* By Module */}
                        {ProductData && ProductData.brandName ? (
                          <p className="subField">
                            <span className="d-block sellerName">{ProductData ? ProductData.brandName : ""}</span>
                          </p>
                        ) : (
                          ""
                        )}
                        <h1
                          className="m-0  product_heading_text"
                          style={{
                            lineHeight: "23px",
                            fontSize: "1.317vw",
                            fontWeight: 600,
                          }}
                        >
                          {ProductData && ProductData ? ProductData.productName : ""}
                        </h1>
                        {(reviewData && reviewData.TotalStarRating > 0) || (reviewData && reviewData.TotalNoOfReviews > 0) ? (
                          <Scroll.Link to={`ratingSection`} smooth={true} offset={-250} duration={1000} style={{ display: "block" }}>
                          </Scroll.Link>
                        ) : (
                          ""
                        )}
                      </div>
                      <div className="col-2 Product_Share pr-0 text-right">
                        <div style={{ paddingRight: "1vw" }} className="popoverSocialIcon">
                          <PopperMenu
                            initiator={
                              <Wrapper>
                                <Image
                                  className="mr-2"
                                  src={NEW_SHARE}
                                  style={{
                                    cursor: "pointer",
                                    width: "3.292vw",
                                  }}
                                  priority
                                />
                              </Wrapper>
                            }
                          >
                            <div className="social-share-menu">
                              <FacebookProvider appId={FB_APP_ID}>
                                <ShareButton style={{ background: "red" }} href={this.state.fbShareUrl}>
                                  <FacebookIcon size={32} round={true} />
                                </ShareButton>
                              </FacebookProvider>
                              <EmailShareButton
                                subject={`Hey check this product out on ${APP_NAME}`}
                                body={ProductData?.productName}
                                url={ProductData?.shareLink?.replace("website-donrifa.wuju.co", "website-donrifa.wuju.co")}
                                style={{
                                  display: "block",
                                  margin: "5px 12px",
                                }}
                              >
                                <EmailIcon size={32} round={true} />
                              </EmailShareButton>
                              <WhatsappShareButton
                                separator={`--`}
                                title={ProductData?.productName}
                                url={ProductData?.shareLink?.replace("website-donrifa.wuju.co", "website-donrifa.wuju.co")}
                                style={{
                                  display: "block",
                                  margin: "5px 12px",
                                }}
                              >
                                <WhatsappIcon size={32} round={true} />
                              </WhatsappShareButton>
                            </div>
                          </PopperMenu>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Product Price Module */}
                  <PriceData ProductData={ProductData} currencySymbol={currencySymbol} userProfileData={userProfileData} locale={locale} />
                  <p className="m-0 ProductHeader" style={{ fontSize: "0.724vw", color: "#808080" }}>
                    {locale?.AllTex}
                  </p>
                  {outOfStock ? (
                    <div className="soldOutSection">
                      <h4>{locale?.soldOut}</h4>
                      <p>{locale?.currentlyOutOfStock}</p>
                    </div>
                  ) : (
                    ""
                  )}

                  {/* Product Offer Module */}
                  <div className="ProductOffer">
                    <div className="row">
                      <div className="col-12">
                        {ProductData && ProductData.allOffers && ProductData.allOffers.length > 0
                          ? ProductData.allOffers.map((offerTitle, offerIndex) => (
                            <p key={offerIndex} className="mb-2">
                              <i className="mr-2 fas fa-percent" />
                              <b className="Offer_discount">{locale?.specialPrice}</b>
                              <span className="pl-1">{offerTitle.name}</span>
                            </p>
                          ))
                          : ""}
                      </div>
                    </div>
                  </div>

                  {ProductData && ProductData.numberOfFreeTickets > 0 ?
                    <div className="col-12 d-flex px-0 align-items-center">
                      <div className="price">
                        {ProductData?.numberOfFreeTickets}
                      </div>
                      <div className="px-2 goal">{locale?.FreeTicket}</div>
                    </div> : ''}

                  {/* Product Variants */}
                  {(ProductImges && ProductImges.length > 0 && ProductData) || (ProductData && ProductData.variants && ProductData.variants.length > 0) ? (
                    <Variations
                      isFavouriteLocal={isFavouriteLocal}
                      isFavouriteFromPdp={true}
                      addToFavorite={this.addToFavorite}
                      ProductImges={ProductImges}
                      handleColorSelection={this.handleColorSelection}
                      handleSizeSelection={this.handleSizeSelection}
                      apiCalling={this.props.apiCalling}
                      handleThumbnailHover={this.handleThumbnailHover}
                      currentImage={currentImage}
                      // activeCapacity={activeCapacity}
                      productName={ProductData.productName}
                      ProductData={ProductData}
                      setupDefaultVariants={this.setupDefaultVariants}
                      locale={locale}
                      addToCartBtn={addToCartBtn}
                      cartProducts={this.props.cartProducts}
                    />
                  ) : (
                    ""
                  )}

                  {/* Product HighLights Module */}
                  {ProductData && ProductData.highlight && ProductData.highlight.length > 0 ? <HighLights highlights={ProductData.highlight} /> : ""}

                  {/* Product overviewData */}
                  {ProductData && ProductData.overviewData && ProductData.overviewData.length > 0 ? <OverViewIndex overviewData={ProductData.overviewData} /> : ""}

                  {/* Product Seller Module */}
                  {/* <ChooseSellers
                    ProductData={ProductData}
                    addToCart={this.handleBuyNow}
                    cpid={this.props.cpid}
                    pid={this.props.pid}
                  /> */}
                  <div className="add_cartbtn py-3">
                    {ProductData && ProductData.isStoreClose ? (
                      ""
                    ) : this.state.ProductLoad ? (
                      ProductData && ProductData.outOfStock ? (
                        <div className="row">
                          <div className="col-6 text-center">
                            <Button variant="contained" color="secondary" className={classes.notifyBtn} style={{ width: "100%" }} onClick={() => this.handleNotifyMe(ProductData)}>
                              {locale?.notifyMe}
                            </Button>
                            <p className="notifyMsg">{locale?.notifyStockMsg}</p>
                          </div>
                        </div>
                      ) : (
                        <div className="row m-0 align-items-center d-flex">
                          {currentProductQty && currentProductQty.value > 0 ? (
                            <div className="quantity_module col-6 px-5">
                              <div className="Minus" onClick={() => this.handleAddItemCart(
                                ProductData,
                                2,
                                0,
                                currentProductQty.value,
                                false,
                                false,
                                "removedcart"
                              )}>
                                {" "}
                                -{" "}
                              </div>
                              <div className="number">{currentProductQty.value}</div>
                              <div className="Plus" onClick={() => this.handleAddItemCart(ProductData, 2, 1, currentProductQty.value)}>
                                +
                              </div>
                            </div>
                          ) : (
                            ""
                          )}

                          <div className={currentProductQty && currentProductQty.value > 0 ? "col-6" : "col-5 pl-0"}>{addToCartBtn}</div>
                          {/* Fav button */}
                          {/* <div className="col-5 px-0 product_btn">
                            <Button
                              variant="contained"
                              color="secondary"
                              className={classes.productBtn}
                              onClick={this.addToFavorite.bind(
                                this,
                                ProductData
                              )}
                            >
                              {isFavouriteLocal ? (
                                <a
                                  className="favoriteBtn"
                                >
                                  <img
                                    src={FAVED_PRODUCT}
                                    style={{ width: "1.317vw" }}
                                  />
                                </a>
                              ) : (
                                <a
                                  className="favoriteBtn"
                                >
                                  <img
                                    src={FAV_PRODUCT}
                                    style={{ width: "1.317vw" }}
                                  />
                                </a>
                              )}
                              <p
                                className="m-0 pl-2"
                                style={{
                                  color: "black",
                                  // fontWeight: "700",
                                  fontSize: "0.856vw",
                                }}
                              >
                                {locale?.WishList}
                              </p>
                            </Button>
                          </div> */}
                        </div>
                      )
                    ) : (
                      ""
                    )}
                  </div>

                  {/* Check Delivery Module */}
                  {/* <div className="col-12 border-top my-3 pt-2">
                    <div className="row">
                      Delivery Module new Code
                      <div className="col-6 pl-0 border-right ">
                        <div className="d-flex justify-content-between align-items-center">
                          <h5 className="delivery_header mt-2 mb-3">
                            Delivery Option
                          </h5>
                          {this.state.address ? (
                            <div
                              style={{
                                color: THEME_COLOR,
                                fontWeight: "600",
                                cursor: "pointer",
                              }}
                              onClick={this.handleDeliveryModel}
                            >
                              Change
                            </div>
                          ) : (
                            ""
                          )}
                        </div>

                        <div className="d-flex align-items-center">
                          <img
                            src={location_symbol}
                            style={{ width: "0.658vw" }}
                          />
                          <div
                            className="location pl-2"
                            onClick={
                              this.state.address
                                ? ""
                                : this.handleDeliveryModel
                            }
                          >
                            {this.state.address
                              ? this.state.address
                              : "Select Delivery Location"}
                          </div>
                        </div>
                        {this.state.error ? (
                          <div className="courier_data pt-2">
                            <p>{this.state.error}</p>
                          </div>
                        ) : this.state.partner ? (
                          <div className="courier_data pt-2">
                            <p>
                              Estimated delivery {this.state.partner} Days
                            </p>
                          </div>
                        ) : (
                          <p className="pincode_text pt-2">
                            Please enter PIN code to check delivery time &
                            Pay on delivery Availability
                          </p>
                        )}
                      </div>
                      DeliveryOption With Zipcode Cheker old Code 
                      <div className="col-6 pl-0 border-right ">
                        <div className="zone_input py-2 position-relative">
                          <input
                            type="tel"
                            placeholder="Enter a PIN code"
                            onChange={(e) => this.handlePinCode(e)}
                            onKeyPress={NumberValidator}
                          />

                          {this.state.loading ? (
                            <div className="loader">
                              <CircularProgress size={20} />
                            </div>
                          ) : (
                            <Button
                              className="zipcode_btn"
                              disabled={this.state.btndisable}
                              onClick={this.handleDelivery}
                            >
                              Check
                            </Button>
                          )}
                        </div>

                        {this.state.error ? (
                          <div className="courier_data">
                            <p>{this.state.error}</p>
                          </div>
                        ) : this.state.partner ? (
                          <div className="courier_data">
                            <p>
                              Estimated delivery by{" "}
                              {this.state.partner.etd}
                            </p>
                            <p>Pay on delivery available</p>
                          </div>
                        ) : (
                          <p className="pincode_text">
                            Please enter PIN code to check delivery time &
                            Pay on delivery Availability
                          </p>
                        )}
                      </div>
                      Shipping Details
                      <div className="col-6">
                        <h5 className="delivery_header mt-2 mb-3">
                          Shipping Details
                        </h5>
                        {(ProductData &&
                          ProductData.returnPolicy &&
                          ProductData.returnPolicy.isReturn == true && ProductData.returnPolicy.noofdays > 0) ? (
                          <div className="shipping_details">
                            <img src={GREEN_TICK} alt="Grren-Icon" />
                            <span className="mx-2">
                              Can be returned{" "}
                              {ProductData.returnPolicy &&
                                ProductData.returnPolicy.noofdays}{" "}
                              days after delivery
                            </span>
                          </div>
                        ) : (
                          <div className="shipping_details">
                            <img src={GREEN_TICK} alt="Grren-Icon" />
                            <span className="mx-2">
                              Seller does not accept returns for this product.
                            </span>
                          </div>
                        )}
                        {ProductData && ProductData.caseOnDelivery ?
                          <div className="shipping_details">
                            <img src={GREEN_TICK} alt="Grren-Icon" />
                            <span className="mx-2">
                              Cash on delivery available
                            </span>
                          </div>
                          : ""}
                      </div>
                    </div>
                  </div> */}
                </div>
              </div>

              {/* Tabs Module */}
              <div className="row product_sidecontainer">
                <div
                  className="col-12 pdpTabs pt-2"
                  style={{
                    backgroundColor: WHITE_COLOR,
                    padding: "0px 30px",
                  }}
                >
                  <h5 className="pdcsection">{locale?.PRODUCTDESCRIPTION}</h5>
                  <div className={`${this.state.moreDetails ? "" : "line-clampCss"} px-0 py-3 col-12 ProductMoreDetail`}>
                    {ProductData && ProductData?.detailDesc && ProductData?.detailDesc?.length > 1 && (
                      <Wrapper>
                        <h6 className="m-0">{parseStringToHtml(ProductData.detailDesc)}</h6>
                        {ProductData?.attributes?.length > 0 || ProductData.htmlAttributes[0] ? (
                          this.state.moreDetails && (
                            <Wrapper>
                              <Wrapper>
                                {ProductData && ProductData.attributes && ProductData.attributes.length > 0 && (
                                  <Wrapper>
                                    <h6 className="specification">
                                      {locale.Specifications}
                                      {":"}
                                    </h6>
                                    <ProductSpecifications ProductData={ProductData} />
                                  </Wrapper>
                                )}
                                {ProductData && ProductData.htmlAttributes && ProductData.htmlAttributes[0]
                                  ? ProductData?.htmlAttributes[0]?.innerAttributes.map((data) => (
                                    <Wrapper>
                                      <h6 className="specification">
                                        {data.name}
                                        {":"}
                                      </h6>
                                      {ProductData && ProductData.htmlAttributes && ProductData.htmlAttributes[0] ? ProductData.htmlAttributes[0].innerAttributes.map((data) => <ProductSpecificationsMedicine ProductData={data.value} />) : ""}
                                    </Wrapper>
                                  ))
                                  : ""}
                              </Wrapper>
                            </Wrapper>
                          )

                        ) : (
                          ""
                        )}
                      </Wrapper>
                    )}

                  </div>
                  <Wrapper>
                    {ProductData?.attributes?.length > 0 || ProductData?.htmlAttributes?.[0] ? (
                      <span className="AllDetailsP" onClick={this.openAllDetails}> {this.state.moreDetails ? (locale?.HideDetails) : (locale?.alldetails)}</span>
                    ) : ""}
                  </Wrapper>
                </div>
              </div>

              {/* <div className="row product_sidecontainer">
                <div
                  className="col-12 pdpTabs"
                  style={{
                    backgroundColor: WHITE_COLOR,
                    padding: "0px 30px",
                  }}
                >
                  {this.state.tabsdata === true ? (
                    <div>
                      <PdpTabs
                        ProductData={ProductData}
                        reviewData={reviewData}
                        handleAuthOpen={this.props.handleAuthOpen}
                        productid={this.state.productid}
                        locale={locale}
                        substituteData={substituteData}
                      />
                    </div>
                  ) : (
                    " "
                  )}
                </div>
              </div> */}
              {ProductData?.supplier && (
                <div className="row product_sidecontainer">
                  <div
                    className="col-12 pdpTabs pt-5"
                    style={{ backgroundColor: WHITE_COLOR, padding: "0px 30px" }}>
                    <h5 className="pdcsection">{locale?.SELLERINFORMATION}</h5>
                    <span style={{ color: THEME_COLOR, cursor: 'pointer' }} onClick={() => showSellerInfo(ProductData?.supplier)}>{ProductData?.supplier?.supplierName}</span>
                  </div>
                </div>
              )}

              <div className="row m-0 review_content product_sidecontainer">
                <QuationAnswer
                  productid={this.state.productid}
                  cpid={this.state.cpid}
                  handleQuetions={this.handleQuetions}
                  Quations={Quations}
                  userProfileData={userProfileData}
                  stopApi={this.state.stopApi}
                  handleShowLessModule={this.handleShowLessModule}
                  penCount={this.state.penCount}
                  handleTrigger={this.handleTrigger}
                  trigger={this.state.trigger}
                  searchName={this.state.searchName}
                  handleSearchFiter={this.handleSearchFiter}
                  handleCross={this.handleCross}
                  locale={locale}
                />
              </div>

              {/* Switch the variable to toogle the review and rating functionality */}
              {/* <div id="ratingSection">
                {DEFAULT_REVIEW_SUPPORT ? (
                  reviewData && reviewData.TotalNoOfRatings ? (
                    <div className="row review_content product_sidecontainer">
                      <div className="p-0 col-12">
                        <h5 className="rating_header">
                          {locale.RatingReview}
                        </h5>
                        <ProductReviews
                          reviewData={reviewData}
                          handleAuthOpen={this.props.handleAuthOpen}
                          productid={this.state.productid}
                          cpid={this.state.cpid}
                          locale={locale}
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="row review_content product_sidecontainer">
                      <div className="p-0 col-12">
                        <h5 className="rating_header">
                          {locale.Reviews}
                        </h5>
                        {!isReviewsAvailable ? (
                          isUserLoggedIn() ? (
                            <div className="py-3 row align-items-center">
                              <div className="text-left col-6">
                                <a className="firstReviewMsg text-left">
                                  {locale.firstReviewMsg}
                                </a>
                              </div>
                            </div>
                          ) : (
                            <div className="py-3 row align-items-center">
                              <a
                                onClick={this.props.handleAuthOpen}
                                className="text-left col-6 firstReviewMsg text-left"
                              >
                                {locale.firstReviewMsg}
                              </a>
                            </div>
                          )
                        ) : (
                          <a
                            onClick={this.props.handleAuthOpen}
                            className="firstReviewMsg text-left"
                          >
                            {locale.firstReviewMsg}
                          </a>
                        )}
                      </div>
                    </div>
                  )
                ) : (
                  ""
                )}
              </div> */}

              {/* Similar Product Module */}
              {this.props.SimiarProduct && this.props.SimiarProduct.length > 0 ? (
                <div className="row similar_container product_sidecontainer">
                  <div className="col-12 newArrivals px-0">
                    <div className="mx-auto row review_content">
                      <div className="p-0 col-12">
                        <h5 className="mb-4 rating_header">Similar Products</h5>
                        <div className="slider_btn">
                          <CustomSlider settings={productListSettings}>
                            {this.props.SimiarProduct &&
                              this.props.SimiarProduct.map((product, pListIndex) => (
                                <ProductGrid
                                  key={pListIndex}
                                  {...product}
                                  product={product}
                                  // similarItem={true}
                                  similarProductItem={true}
                                  recentCss={"col-12"}
                                />
                              ))}
                          </CustomSlider>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                ""
              )}
            </div>

            {/* Back to Top Button Module */}
            <ScrollUpButton />

            {/* SubFooter Module */}
            <div className="pt-5">
              <SubFooter footer={this.props.footer} show={true} />
            </div>
          </div>
        </>

        {this.state.notifyModel && (
          <Model open={this.state.notifyModel} onClose={this.handleCloseNotifyModel}>
            <div className="notify_content position-relative">
              <img src={CROSS} className="crossIconCss" onClick={this.handleCloseNotifyModel} alt=""/>

              <div className="col-12">
                <p className="m-0 notify_header">Get notified as soon as the product is available again</p>
              </div>

              {isUserLoggedIn() ? (
                <div className="text-center col-12 pt-3">
                  <div className="inputControlGroup">
                    <input className="notify_input" value={this.props.userProfileData && this.props.userProfileData.email ? this.props.userProfileData.email : ""} />
                  </div>
                </div>
              ) : (
                <div className="text-center col-12 pt-3">
                  <div className="inputControlGroup">
                    <input className="notify_input" placeholder="Please enter email address" onChange={this.handleChangeEmail("email")} name={EMAIL} />

                    {this.state[EMAIL] == 0 || this.state[EMAIL] == 2 ? <p className="m-0 err_email">{getMessage("Enter Valid Email")}</p> : ""}
                  </div>
                </div>
              )}

              {/* btn Module */}
              <div className="notify_btn">
                <div className="pt-2 col-12 text-center">
                  {isUserLoggedIn() ? (
                    <CircularProgressButton buttonText={locale?.Submit} className="m-0 notify_user" onClick={this.handleNotifyUserLogIn} />
                  ) : (
                    <CircularProgressButton buttonText={locale?.Submit} className="m-0 notify_user" onClick={this.handleNotifyUser} disabled={!this.state.isFormValid} />
                  )}
                </div>
              </div>
            </div>
          </Model>
        )}
        {/* Error Show Single Store item in Cart */}
        {this.state.CartError && (
          <Model open={this.state.CartError} onClose={this.handleCartClose}>
            <div className="Chart_cotainer">
              <div className="col-12 text-center py-3">
                <h5 className="sucess_text">{locale?.singleStoreAllow}</h5>
                <button onClick={this.handleCartClose} className="email_close">
                  {locale?.CLOSE_BTN}
                </button>
              </div>
            </div>
          </Model>
        )}

        {/* Model to open when quantity exceeded than stock quantity */}
        {this.state.exceedQty && (
          <Model open={this.state.exceedQty} onClose={this.handleCloseExceedQty}>
            <ExceedQuantity ProductData={ProductData} handleExceedQty={this.handleExceedQty} handleCloseExceedQty={this.handleCloseExceedQty} handleOpensubstituteProduct={this.handleOpensubstituteProduct} />
          </Model>
        )}

        {/* Replacement Module */}
        {this.state.substituteProduct && (
          <Model open={this.state.substituteProduct} onClose={this.handleClosesubstituteProduct}>
            <SubstituteProduct
              handleClosesubstituteProduct={this.handleClosesubstituteProduct}
              handleOpensubstituteProduct={this.handleOpensubstituteProduct}
              ProductData={ProductData}
              substitute={this.state.substitute}
              handleProductData={this.handleProductData}
            />
          </Model>
        )}

        {/* Model dialogs Product Available not Avaible */}
        {this.state.availableQuantity && (
          <Model open={this.state.availableQuantity} onClose={this.handleCloseAvabileQuantity}>
            <div className="AvaQuantity_container_web">
              <div className="col-12 text-center">
                <p className="notAvailble_web">
                  Only {this.state.availableproductQuantity} {this.state.productUnits} of this product are in stock , so you cannot order more than {this.state.availableproductQuantity} {this.state.productUnits}.
                </p>
                <button onClick={this.handleCloseAvabileQuantity} className="close_quntityModel">
                  Close
                </button>
              </div>
            </div>
          </Model>
        )}

        {/* Delivery Check Model */}
        {this.state.deliveryModel && (
          <Model open={this.state.deliveryModel} onClose={this.handleDeliveryModel}>
            <DeliveryOption onClose={this.handleDeliveryModel} handlePinModule={this.handlePinModule} handlePinCodeModule={this.handlePinCodeModule} />
          </Model>
        )}

        {/* Login Model */}
        <Authmodals onRef={(ref) => (this.AuthRef = ref)} />

        {/* Cart Drawer Module */}
        {this.state.cartOpen && (
          <CartDrawer open={this.state.cartOpen} onClose={this.handleCart}>
            <CartIndex myCart={this.props.myCart} onClose={this.handleCart} cartProducts={cartProducts} />
          </CartDrawer>
        )}

        <style jsx>{`
          :global(.breadCrumCustom > div) {
            background: transparent !important;
          }
          // .line-clampCss{
          //   display: -webkit-box;
          //   -webkit-line-clamp: 3!important;
          //   -webkit-box-orient: vertical;
          //   overflow: hidden;
          //   -o-text-overflow: ellipsis;
          //   text-overflow: ellipsis;
          // }
          .specification {
            color:${BLACK_COLOR};

          }
          .product_info {
            background: #F7F8FE;
          }
          .product_heading_text{
            font-family:${FONT_FAMILY_LIGHT}
          }
          .breadCrumCustom {
            padding-bottom: 10px;
          }
          .firstReviewMsg {
            font-size: 1.053vw;
            display: block;
          }
          .price {
            // font-weight: bold;
            font-family: ${FONT_FAMILY};
            font-size: 17px;
          }
             .goal {
            // font-weight: bold;
            color: #9599b9;
            font-size: 17px;
          }
          .stockLabel {
            margin-right: 2px;
            font-weight: 400;
            color: #000;
            font-size: 12px;
          }
          .totalReviewLabel {
            color: #171717 !important;
            font-size: 0.79vw !important;
            padding-top: 2px !important;
          }
          .close_quntityModel {
            height: 35px;
            border: none;
            padding: 1px 15px;
            border-radius: 3px;
            font-size: 12px;
            color: ${WHITE_COLOR};
            background: ${THEME_COLOR};
            width: auto !important;
            margin-top: 15px !important;
          }

          :global(.cartDropDown .MuiInput-underline:before) {
            left: 19px !important;
            right: 19px !important;
          }

          :global(.cartDropDown .MuiInput-underline:after) {
            left: 19px !important;
            right: 19px !important;
          }

          .notAvailble_web {
            margin: 0;
            font-size: 1.053vw;
          }

          .shoppingListBtn {
            font-size: 12px !important;
            border: 1px solid gray !important;
            border-radius: 20px !important;
            position: absolute;
            right: 0;
            z-index: 10;
          }

          :global(.widget-svg) {
            width: 20px !important;
            height: 20px !important;
          }

          :global(.star-container) {
            padding: 0 !important;
          }

          :global(.subField) {
            font-size: 0.922vw !important;
            height: 1.646vw;
            margin: 0;
            display: flex;
            align-items: center;
            // font-weight: 500;
          }
          .prdouct_rating {
            margin: 0;
            font-size: 0.922vw;
            // font-weight: 500;
          }

          .totalReviewLabel {
            font-size: 13px;
            // font-weight: 500;
          }
          .delivery_header {
            font-weight: 600;
            font-size: 1.053vw;
            color: ${BLACK_COLOR};
            margin: 0;
          }

          .zone_input input {
            position: relative;
            padding: 10px 19px;
            width: 100%;
            height: 40px;
            font-size: 13px;
            border: 1px solid #bfc0c6;
            border-radius: 24px;
          }
          :globle(.zipcode_btn) {
            border: none !important;
            position: absolute !important;
            top: 13px;
            right: 0;
            font-size: 11px !important;
            //font-weight: 600 !important;
            cursor: pointer !important;
            color: ${THEME_COLOR} !important;
          }

          :globle(.loader) {
            position: absolute;
            right: 10px;
            bottom: 13px;
          }

          .courier_data > p {
            font-size: 13px;
            // font-weight: 500;
            margin-bottom: 5px;
          }

          :global(.blur-light) {
            filter: blur(2px);
            pointer-events: none;
          }

          .review_content {
            background-color: rgb(255, 255, 255);
            padding: 0px 30px;
            margin-top: 25px !important;
          }

          .popoverSocialIcon :global(.MuiPopover-paper){
            margin-top: 20px;
          }
        
          .shipping_details {
            padding-bottom: 7px;
          }
          .AllDetailsP  {
            font-size: 15px;
            text-decoration: none;
            font-family:${FONT_FAMILY2};
            cursor:pointer;
            color: ${THEME_COLOR};
            text-transform: uppercase;
          }
          .shipping_details img {
            width: 1.646vw;
          }
          .shipping_details span {
            font-size: 0.79vw;
          }
          :global(.headerCartOption button) {
            padding: 7px 20px !important;
          }

          .rating_header {
            border-bottom: 0.3px solid #e0e0e0;
            font-size: 1.317vw;
            font-weight: 600;
            padding-bottom: 25px;
          }
          .header_top_section{
            background:#f7f8fe;
          }

          .firstReviewMsg:hover {
            cursor: pointer;
          }

          .pdpTabs :global(.userRatingSec .write_review):hover {
            cursor: pointer;
          }

          .pdpTabs :global(.userRatingSec .attrRatingName) {
            font-size: 12px;
            text-align: center;
          }

          .pdpTabs :global(.userRatingSec .review_uname) {
            font-size: 12px;
            text-transform: capitalize;
          }

          .pdpTabs {
            border-bottom:1px solid #DADADA;
          }

          .sucess_text {
            font-size: 17px;
            font-weight: 400;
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

          .product_rating span:nth-child(1) {
            font-size: 30px;
          }

          .AvaQuantity_container_web {
            width: 365px;
            height: fit-content;
            padding: 15px;
          }

          .product_rating p {
            font-size: 0.922vw;
          }

          .review_more {
            font-size: 13px;
            color: ${THEME_COLOR};
            // font-weight: 500;
            cursor: pointer;
          }

          :global(.write_review button) {
            color: ${BLACK_COLOR};
            font-size: 12px;
            cursor: pointer;
            padding: 7px 17px;
            border: solid;
            border-radius: 1px;
            background: ${WHITE_COLOR};
          }

          .review_uname span {
            color: #7b7b7b;
            font-size: 0.922vw;
          }

          :global(.slider_btn > div > .slick-prev) {
            display: block;
            background: rgb(255, 255, 255);
            border-radius: 50%;
            height: 40px;
            width: 40px;
            right: 5px;
            left: 5px;
            top: 35%;
          }

          :global(.slider_btn > div > .slick-prev:before) {
            border-bottom: 3px solid;
            border-left: 3px solid;
            -webkit-transform: rotate(45deg);
            -ms-transform: rotate(45deg);
            transform: rotate(45deg);
            left: 15px;
            width: 12px;
            height: 12px;
            position: absolute;
            top: 15px;
            color: rgb(0, 0, 0) !important;
            content: "" !important;
            opacity: inherit !important;
          }

          :global(.slider_btn > div > .slick-next) {
            display: block;
            background: rgb(255, 255, 255);
            border-radius: 50%;
            height: 40px;
            width: 40px;
            right: 5px;
            top: 35%;
          }
          .pdcsection {
            font-family:${FONT_FAMILY_IM};
          }

          :global(.slider_btn > div > .slick-next:before) {
            border-bottom: 3px solid;
            border-left: 3px solid;
            -webkit-transform: rotate(-135deg);
            -ms-transform: rotate(-135deg);
            transform: rotate(-135deg);
            right: 18px;
            width: 12px;
            height: 12px;
            position: absolute;
            top: 15px;
            color: rgb(0, 0, 0) !important;
            content: "" !important;
            opacity: inherit !important;
          }

          .rating_name {
            text-align: center;
            padding-top: 10px;
            // font-weight: 500;
            font-size: 0.922vw;
          }

          .user_review {
            background: green;
            color: #fff;
            font-size: 11px;
            border-radius: 28px;
            padding: 3px 10px;
          }
          .Products_down {
            box-shadow: 0 0 10px -1px rgba(0, 0, 0, 0.3);
            border: 1px solid #d1d1d1;
            cursor: pointer;
          }

          :global(.err_email label) {
            margin: 0;
            margin-top: 20px;
          }

          .notify_content {
            padding: 40px 20px 20px 20px;
            width: 30vw;
          }

          .crossIconCss {
            position: absolute;
            right: 15px;
            top: 15px;
          }

          .notify_header {
            font-size: 0.922vw;
            // font-weight: 500;
          }

          .notify_btn {
            padding-top: 25px;
          }

          :global(.notify_btn button) {
            width: 100%;
          }
          .location {
            color: ${THEME_COLOR};
            font-size: 0.856vw;
            cursor: pointer;
            text-overflow: ellipsis;
            white-space: nowrap;
            overflow: hidden;
            width: 90%;
          }
          :global(.selected_border) {
            border: 1px solid ${THEME_COLOR};
          }

          :global(.magnifier > model-viewer) {
            width: 100%;
            height: 110%;
          }

          .notify_input {
            width: 100%;
            text-align: left;
            font-size: 15px;
            padding: 0 15px;
            height: 35px;
            border: 1.3px solid #d1d1d1;
            border-radius: 4px;
          }

          .favoriteBtn {
            font-size: 20px;
            box-shadow: 0 1px 4px 0 rgba(0, 0, 0, 0.1);
            border-radius: 50%;
            display: flex;
            align-items: center;
            height: 2.37vw;
            width: 2.37vw;
            justify-content: center;
          }

          .favoriteBtn i {
            color: #cccccc;
          }

          .favoriteBtn:hover {
            cursor: pointer;
          }

          .Product_favorite {
            position: absolute;
            top: 0;
            right: 0px;
            padding-left: 30px;
          }

          .notifyMsg {
            font-size: 12px;
            color: #999;
            text-align: center;
          }

          .thumbs-link {
            height: 75px !important;
            width: auto !important;
            max-width: 75px !important;
            display: block;
            margin-bottom: 10px;
            border: 1px solid #e0e0dd;
            display: flex;
            justify-content: center;
            align-items: center;
          }
          :global(.genral_space) {
            background:#f7f8fe;
            padding: 30px 0 0px 0;
          }

          .breadCrumCustom :global(a) {
            font-size: 0.79vw;
            color: inherit;
          }

          .breadCrumCustom :global(p) {
            font-size: 0.79vw;
          }

          :global(.pre_filed) {
            font-size: 13px;
            color: green;
            // font-weight: 500;
            text-transform: capitalize;
          }

          :global(.bg_rx) {
            background: #98fb98;
            padding: 0 15px;
            width: 120px;
            display: flex;
            justify-content: center;
          }
          .idproofLable {
            width: 150px !important;
          }
          .mainPrice {
            color: ${MAROON_COLOR} !important;
            font-size: 20px !important;
            font-weight: 500 !important;
            text-decoration: none !important;
            font-family:${FONT_FAMILY}
          }

          .ProductContainer {
            background: #ffffff;
            padding: 0;
            // margin-top: 0.163vw;
          }

          .product_sidecontainer {
            // margin: 0px 1.975vw;
            // background: #F7F8FE;
            padding:20px 0 0 20px;
          }

          .Product_star > i {
            color: #fac917;
            font-size: 12px;
          }

          .Product_star span {
            color: ${GREY_VARIANT_1} !important;
            font-weight: normal;
            font-size: 13px;
          }

          .ProductDetail > div > div:nth-child(2) > i {
            font-size: 19px;
          }

          .ProductHeader {
            border-bottom: 0.3px solid #e2e2e2;
          }

          .ProductHeader :global(.sellerName) {
            color: ${THEME_COLOR};
            font-weight: 600;
            font-size: 0.922vw;
            text-transform: uppercase;
          }

          .ProductHeader :global(.byField) {
            color: ${DARK_GREY};
            font-weight: 100;
          }

          .ProductHeader > div > div > span span {
            text-transform: intial;
            color: #7f7f7f;
          }

          .ProductHeader > div > div h5 {
            text-transform: uppercase;
            color: #7f7f7f;
            font-size: 0.922vw;
          }

          .ProductHeader > div > div p {
            font-size: 1.185vw;
            // font-weight: 500;
          }

          .Product_Share {
            font-size: 0.922vw;
            margin: 0;
            color: #707070;
            cursor: pointer;
          }

          .ProductPrice > div > div > p:nth-child(1) {
            font-size: 12px;
            margin: 0;
            color: ${DARK_GREY};
          }

          .ProductPrice > div > div > p:nth-child(1) span {
            font-size: 13px;
            margin: 0;
            text-decoration: line-through;
            color: ${DARK_GREY};
          }

          .ProductPrice > div > div > p:nth-child(2) {
            color: ${DARK_GREY};
            font-size: 0.922vw;
            margin: 0;
          }

          .ProductPrice > div > div > p:nth-child(2) span {
            color: #ba3f20;
            font-size: 20px;
            // font-weight: 500;
          }

          .ProductPrice > div > div > p:nth-child(3) {
            color: ${DARK_GREY};
            font-size: 13px;
            margin: 0;
          }

          .ProductPrice > div > div > p:nth-child(3) span {
            font-size: 13px;
            color: ${DARK_GREY};
            padding-left: 10px;
          }

          .ProductColor > div > div:nth-child(1) p {
            color: #6c6c6c;
            padding-top: 5px;
            font-size: 0.922vw;
          }

          .ProductCapacity > div > div:nth-child(1) p {
            color: #6c6c6c;
            font-size: 0.922vw;
            padding-top: 5px;
          }

          .Offer_discount {
            color: #000000 !important;
            font-weight: 500 !important;
          }

          .ProductMoreDetail h6 {
            color: ${BLACK_COLOR};
            font-weight: 400;
            letter-spacing: 0.3px;
            font-size: 0.922vw;
            line-height: 1.6;
            font-family: ${FONT_FAMILY_LIGHT};
          }
          :global(li:last-child a) {
            //font-weight: 600 !important;
          }
          .ProductMoreDetail > ul > li {
            color: #7d7d7d;
            font-weight: 600;
            letter-spacing: 0.3px;
            font-size: 1.053vw;
            line-height: 1.6;
          }

          .ProductMoreDetail_Spec > div:nth-child(1) > p {
            color: #7d7d7d;
          }

          .Productexpansiondata > div > div:nth-child(1) p {
            color: #878787;
            // font-weight: 500;
            font-size: 1.053vw;
          }

          .Productexpansiondata > div > div:nth-child(2) p {
            // font-weight: 500;
            font-size: 1.053vw;
          }

          .pincode_text {
            font-size: 0.79vw;
          }
          .userRatingSec {
            height: 30px;
          }

          .pdpTabs :global(.userRatingSec .great) {
            background: green;
            color: #fff;
            padding: 5px 8px;
            font-size: 12px;
            border-radius: 3px;
          }

          .pdpTabs :global(.userRatingSec .good) {
            background: ${GREEN_COLOR};
            color: #fff;
            padding: 5px 8px;
            font-size: 12px;
            border-radius: 3px;
          }

          .pdpTabs :global(.userRatingSec .average) {
            background: ${DULL_ORANGE};
            color: #fff;
            padding: 5px 8px;
            font-size: 12px;
            border-radius: 3px;
          }

          .pdpTabs :global(.userRatingSec .worst) {
            background: ${DULL_RED};
            color: #fff;
            padding: 5px 8px;
            font-size: 12px;
            border-radius: 3px;
          }

          .pdpTabs :global(.userRatingSec) {
            font-family: ${FONT_FAMILY};
          }

          .pdpTabs :global(.userRatingSec .userReviewDesc) {
            font-size: 0.922vw;
          }

          .ratingSec :global(span) {
            font-size: 0.922vw;
            color: ${DULL_YELLOW};
          }

          :global(.MuiBreadcrumbs-li) {
            display: flex;
            font-family: ${FONT_FAMILY};
          }
          .Minus{
            font-size:1.977vw;
            color:${THEME_COLOR};
            cursor:pointer;
        }
        .Plus{
            font-size:1.977vw;
            color:${THEME_COLOR};
            cursor:pointer;
        }
        .number{
            font-size: 1.053vw;
        }
        .quantity_module{
            display: flex;
            justify-content: space-between;
            width: 9.875vw;
            border: 1px solid #999;
            align-items: center;
            border-radius: 4px;
         
        }
          :global(.social-share-menu) {
            min-width: 100px;
            min-height: 60px;
            padding: 10px 0;
            display: flex;
            justify-content: center;
          }
          :global(.shopping-list-menu) {
            width: max-content;
            min-height: 60px;
            padding: 10px 0;
            display: flex;
            justify-content: center;
            flex-direction: column;
            font-family: ${FONT_FAMILY};
          }

          :global(.social-share-menu button) {
            background: transparent;
            border: none;
          }

          :global(.social-share-menu:hover) {
            cursor: pointer;
          }

          @media only screen and (min-width: 600px) and (max-width: 980px) {
            .cart_btn {
              margin-top: 4px !important;
            }
          }
          @media only screen and (min-width: 600px) and (max-width: 1200px) and (orientation: landscape) {
            .headerCartOption {
              width: 15vw;
            }
            .ProductAddCart {
              top:  ${getCookie("catId") ? `12.5vh` : `12.5vh`};
            }
          }
        `}</style>
      </Wrapper>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    locale: state.locale,
    userProfileData: state.userProfileData,
    updateCartAlreadyData: state.updateCartAlreadyData,
  };
};

export default connect(mapStateToProps, null)(withStyles(styles)(ProductWeb));
