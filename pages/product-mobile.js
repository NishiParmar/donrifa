import React from "react";
import _JSXStyle from "styled-jsx/style";
import Router from "next/router";
import { Link } from "react-scroll";
import dynamic from "next/dynamic";
import Head from "next/head";
const ChooseModel = dynamic(() => import("../containers/pdp-sections/mobile/choose-model"),{ ssr: false });

// Material-UI Components
import { withStyles } from "@material-ui/core/styles";
const Drawer = dynamic(() => import("@material-ui/core/Drawer"),{ ssr: false });

// Imported Components
const MainDrawer = dynamic(() => import("../components/Drawer/Drawer"),{ ssr: false });
const RightDrawer = dynamic(() => import("../components/Drawer/rightDrawer"),{ ssr: false });
const BottomDrawer = dynamic(() => import("../components/Drawer/bottom-drawer"),{ ssr: false });

import { attachListener } from "../lib/eventManagement";
import { SCROLL } from "../listeners/listener";
import { convertToFloat } from "../lib/math/convertToFloat";
const ProductOtherDetails = dynamic(() => import("./product-otherdeatils"),{ ssr: false });
const SellerAbout = dynamic(() => import("../containers/pdp-sections/mobile/seller-about"),{ ssr: false });
const Imgzoom = dynamic(() => import("../pages/Imgzoom"),{ ssr: false });

import ProductMobileCard from "../containers/product-card/product-card-mobile";
import QuationAnswer from "../containers/pdp-sections/QuationAnswer";
const SearchPage = dynamic(() => import("./search"),{ ssr: false });

// API Contant
import {
  STAR,
  Ecom_Cart,
  WHITE_COLOR,
  THEME_COLOR,
  BLACK_COLOR,
  DEFAULT_REVIEW_SUPPORT,
  APP_NAME,
  FAVED_PRODUCT,
  GREEN_TICK,
  Ecom_Star,
  Chevron_Left,
  PLACE_HOLDER,
  IS_ORDER,
  FONT_FAMILY,
  tabletWidth,
  mobileWidth,
  website_logo,
  Ecom_NewSearch,
  HOMEICON,
  Header_Heart,
  NewShare,
  MOBILE_LEFTARROW_LIGHT,
  BebasNeue_REGULAR,
  FONT_FAMILY3_BOLD,
  FONT_FAMILY2,
} from "../lib/config";

// Imported Components
import Wrapper from "../hoc/wrapper";
import CustomSlider from "../components/slider/slider";
import CustomLink from "../components/link/link";
import CustomizedBadges from "../components/badge/badge";
import PriceDataMobile from "../containers/pdp-sections/price-data-mobile";
import PdpFooter from "../containers/pdp-sections/mobile/pdp-footer";
const Varients = dynamic(() => import("../containers/pdp-sections/mobile/varient"),{ ssr: false });
const ShopeTheLook = dynamic(() => import("../containers/pdp-sections/mobile/shopeTheLook"),{ ssr: false });
const MobileLoader = dynamic(() => import("../containers/mobile-progress/mobile-loader"),{ ssr: false });

import { isUserLoggedIn } from "../lib/user-actions/isUserLoggedIn";
import { getParameterByName } from "../lib/url/getQueryParameterValue";
import { getMyIP } from "../lib/platform/user-platform-data";
import { getCookie, setCookie } from "../lib/session";
const MobileLogin = dynamic(() => import("../pages/user"),{ ssr: false });
import { GoBackURL } from "../lib/redirection/redirection";

// Actions
import { getCartAction } from "../redux/actions/cart/cart";

// Fixtures
import { CART_URL } from "../fixtures/path/path";
import { parseStringToHtml } from "../lib/parsers/html-parser";
const NotifyModel = dynamic(() => import("../containers/pdp-sections/mobile/notify-model"),{ ssr: false });
import { connect } from "react-redux";
import { SHOW_SNACKBAR } from "../redux/actions/actionTypes";
import Country_select from "../containers/header/Country-select";

let mobileSettings = {
  slidesToShow: 1,
  dots: true,
  lazyLoad: true,
  initialSlide: 0,
  infinite: true,
  // autoplay: true,
  speed: 500,
  slidesToScroll: 1,
  adaptiveHeight: true,
  arrows: true,
};

let singleImage = {
  slidesToShow: 1,
  dots: false,
  lazyLoad: true,
  initialSlide: 0,
  infinite: false,
  // autoplay: true,
  speed: 500,
  slidesToScroll: 1,
  adaptiveHeight: true,
  arrows: false,
};

const productListSettings = {
  dots: false,
  infinite: false,
  arrows: true,
  speed: 500,
  slidesToShow: 2.5,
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
    borderRadius: "2px",
    fontSize: "12px",
    fontWeight: 500,
    fontFamily: FONT_FAMILY,
  },
  buttoncart: {
    margin: "0",
    padding: "12px 20px",
    background: THEME_COLOR,
    boxShadow: "none !important",
    fontFamily: FONT_FAMILY,
    fontWeight: 400,
    borderRadius: "24px",
    fontSize: "14px",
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
    height: "45px",
    boxShadow: "none !important",
    fontSize: "14px",
    fontFamily: FONT_FAMILY,
    borderRadius: "24px",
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
    borderRadius: "24px",
    boxShadow: "none !important",
    fontSize: "14px",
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
  breadcomeroot: {
    justifyContent: "center",
    flexWrap: "wrap",
  },
  formControl: {
    margin: 0,
    minWidth: 120,
  },
  selectEmpty: {
    marginTop: 0,
  },
  root: {
    display: "flex",
    flexWrap: "wrap",
  },
  formControl: {
    margin: 0,
    minWidth: 155,
  },
  selectEmpty: {
    marginTop: 0,
    border: "1px solid",
    padding: "0 20px",
  },
  list: {
    width: 250,
  },
  fullList: {
    width: "auto",
  },
});

class ProductMobile extends React.Component {
  state = {
    ProductData: this.props.productDetail && this.props.productDetail.data ? this.props.productDetail.data[0] : "",
    pageloaded: false,
    variantsDrawer: false,
    ProductDeatils: false,
    ProductName: false,
    btndisable: true,
    loading: false,
    ProductLoad: "",
    shopeLook: false,
    trigger: 2,
    searchName: "",
    skip: 0,
    limit: 5,
    searchFilter: false,
    SortFilter: false,
    moreAns: false,
    deliveryModel: false,
    isSearch: false,
    notifyModel: false,
    countryDrawer:false
  };

  handleOpenModel = () => {
    this.setState({ deliveryModel: true });
  };

  handleCloseModel = () => {
    this.setState({ deliveryModel: false });
  };

  handlePinModule = (data) => {
    this.setState({ zipCode: data.pincode, address: data.addLine1, deliveryModel: false }, () => this.handleDelivery());
  };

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

  handleGetAddress = () => {
    const { addressPayload } = this.state;
    let address = addressPayload.city + "," + addressPayload.state + "," + addressPayload.country;
    this.setState(
      {
        address: address,
        zipCode: addressPayload.pincode,
        deliveryModel: false,
      },
      () => this.handleDelivery()
    );
  };
  handleDetectLocation = async () => {
    let myIp = await getMyIP();
    this.setState({ userIpAddress: myIp }, () => {
      this.handleIpLocation();
    });
  };

  handleIpLocation = async () => {
    const getLocationServices = await import("../services/address");
    getLocationServices
      .getLocation(this.state.userIpAddress)
      .then((data) => {
        this.setState(
          {
            UserLocation: data && data.data && data.data.data,
          },
          () => this.handleGetAnother()
        );
      })
      .catch((err) => {
        this.setState({});
      });
  };

  handleGetAnother = () => {
    const { UserLocation } = this.state;
    let address = UserLocation.city + "," + UserLocation.region + "," + UserLocation.country;
    this.setState({ zipCode: UserLocation.postal, address: address, deliveryModel: false }, () => this.handleDelivery());
  };

  handleSearch = () => {
    this.setState({ searchFilter: !this.state.searchFilter });
  };

  handleSort = () => {
    this.setState({ SortFilter: !this.state.SortFilter });
  };

  componentDidUpdate = (prevProps) => {
    if (prevProps.productDetail !== this.props.productDetail) {
      this.setState({
        ProductData: this.props.productDetail && this.props.productDetail.data ? this.props.productDetail.data[0] : "",
      });
    }
  };

  componentDidMount = () => {
     if (!getCookie("C_id")) {
      this.setState({ countryDrawer: true });
      return; // stop PDP load until country chosen (optional)
    }
    this.setState({
      pageloaded: true,
      productid: Router.query.pid,
      cpid: Router.query.cpid,
      ProductLoad: true,
    });
   
    setCookie(IS_ORDER, true);

    this.props.dispatch(getCartAction()); // Get Cart Action
    attachListener(window, SCROLL, this.handleScroll);
    this.props.onRef ? this.props.onRef(this) : "";
    this.handleQuetions(0, 5);
  };

  handleTrigger = (trigger) => {
    this.setState({ trigger: trigger }, () => {
      this.handleQuetions();
    });
  };

  handleOpenCloseModule = () => {
    this.setState({ moreAns: !this.state.moreAns });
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
    const productQuetionsServices = await import("../services/q-a");
    this.setState({ skip: 0, limit: 5 }, () => {
      let payload = {
        skip: this.state.skip,
        limit: this.state.limit,
        perentProductId: Router.query.cpid,
        trigger: this.state.trigger,
        searchName: this.state.searchName,
      };
      productQuetionsServices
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
    const productQuetionsServices = await import("../services/q-a");

    let payload;
    if (scroll) {
      this.setState({ skip: 0, limit: this.state.limit }, () => {
        if (this.state.penCount >= this.state.limit) {
          payload = {
            skip: this.state.skip,
            limit: this.state.limit,
            perentProductId: Router.query.cpid,
            trigger: this.state.trigger,
            searchName: this.state.searchName,
          };
          productQuetionsServices
            .productQuetions(payload)
            .then((res) => {
              this.setState({
                Quations: res.data.data,
                count: res.data.count,
                penCount: res.data.penCount,
                limit: this.state.limit + 3,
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
      productQuetionsServices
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
  componentWillUnmount() {
    window.removeEventListener(SCROLL, this.handleScroll);
  }

  // Add Event Lister
  handleScroll = () => {
    if (window.scrollY > 150) {
      this.setState({ ProductName: true });
    } else {
      this.setState({ ProductName: false });
    }
  };

  // Getting Sizze Chart Status from Child to Parnet
  handleSizeChart = (status) => {
    this.setState({
      SizeChart: status,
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
    checkZipcodeServices.checkZipcode(StoreCode, this.state.zipCode).then((res) => {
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

  // Show Product Varient Details Module
  getValueOfPrimaryUnit = (variant) => {
    let selectedIndex = variant && variant.sizeData && variant.sizeData.findIndex((unit) => unit.isPrimary);
    return selectedIndex >= 0 ? variant.sizeData[selectedIndex].size : "";
  };

  // Open/Close Variant Drawer
  handleVarietDrawer = () => {
    this.setState({
      variantsDrawer: !this.state.variantsDrawer,
    });
  };

  // Setup Default Varients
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

  // Size Selection
  handleSizeSelection = (id, childProductId, ProductData) => {
    if (ProductData) {
      const { parentProductId, productName, unitId } = ProductData;
      this.setState({ activeCapacity: id, currentImage: null }, () => {
        this.props.getDetailedProductData(childProductId, parentProductId);
        // window.history.replaceState(
        //   "",
        //   "",
        //   `/product/${decodeURIComponent(
        //     productName
        //   )}?pid=${childProductId}&cpid=${parentProductId}`
        // );
      });
    } else {
      const { parentProductId, productName, unitId } = childProductId;
      this.setState({ currentImage: null }, () => {
        this.props.getDetailedProductData(id, parentProductId);
        // window.history.replaceState(
        //   "",
        //   "",
        //   `/product/${decodeURIComponent(
        //     productName
        //   )}?pid=${childProductId}&cpid=${parentProductId}`
        // );
      });
    }
  };

  // handleSizeSelection = (childProductId, ProductData) => {
  // // handleSizeSelection = (id, childProductId, ProductData) => {
  //   const { parentProductId, productName, unitId } = ProductData;
  //   this.setState({
  //     // activeCapacity: id,
  //     currentImage: null
  //   }, () => {
  //     this.props.handleVarient(childProductId, parentProductId);
  //   });
  // };

  // Color Selection
  handleColorSelection = (id, childProductId, ProductData) => {
    const { parentProductId, productName } = ProductData;
    this.setState({ activeColor: id, currentid: childProductId }, () => { });

    Router.push(`/product/${decodeURIComponent(productName)}?pid=${childProductId}&cpid=${parentProductId}`);
  };

  showSnackbar = (message, type, timeout) => {
    this.props.dispatch({
      type: SHOW_SNACKBAR,
      data: {
        message: message,
        variant: type,
        timeout: 3000,
        horizontal: "left",
        vertical: "bottom",
        open: true,
      },
    });
  };

  // Show More/Less Dec Module
  viewMore = () => {
    this.setState({ show: !this.state.show });
  };

  // Open/Close Product All Details Drawer
  handleProductDrawer = () => {
    this.setState({ ProductDeatils: !this.state.ProductDeatils });
  };

  // Open/Close About Seller Drawer Function
  handleSellerAbout = () => {
    this.setState({ aboutSeller: !this.state.aboutSeller });
  };

  // Open/Close shope the look Drawer Function
  handleShopetheLook = () => {
    this.setState({ shopeLook: !this.state.shopeLook });
  };

  // Route for PDP
  handleRoute = (route) => {
    if (route === "home") {
      window.location.href = "/";
    } else {
      if (!getCookie("catId")) {
        window.location.href = "/";
      } else {
        GoBackURL();
      }
    }
  };

  // Open/Close substitute Module
  handlesubstituteProduct = () => {
    this.setState({
      substituteProduct: !this.state.substituteProduct,
    });
  };

  // Toggle Img Viwer Drawer
  toggleDrawer = (side, open) => () => {
    this.setState({
      imageViewer: open,
    });
  };

  // Add to Favourite API Call
  addToFavorite = async (product) => {
    const productServices = await import("../services/products");
    const { isFavourite } = this.state.ProductData;
    const isFavouriteFromAPI = isFavourite;

    let { isFavouriteLocal, isFavouriteTouched } = this.state;

    isFavouriteLocal = isFavouriteTouched ? isFavouriteLocal : isFavouriteFromAPI;

    if (isUserLoggedIn()) {
      this.setState(
        {
          isFavouriteLocal: !isFavouriteLocal,
          isFavouriteTouched: true,
          lastFavId: getParameterByName("pid") || product.childProductId,
        },
        async () => {
          let myIp = await getMyIP();

          let favoritePayload = {
            userid: getCookie("uid"),
            productid: getParameterByName("pid") || product.childProductId || "",
            ipaddress: myIp,
            latitude: getCookie("lat") ? parseFloat(getCookie("lat")) : "",
            longitude: getCookie("long") ? parseFloat(getCookie("long")) : "",
            cityid: "",
            countryid: "",
          };

          if (isFavouriteLocal) {
            productServices
              .removeFromFavorite(favoritePayload)
              .then((data) => { })
              .catch((err) => { });
          } else {
            productServices
              .addToFavorite(favoritePayload)
              .then((data) => {
                this.handleWishlistDataLayer();
              })
              .catch((err) => { });
          }
        }
      );
    } else {
      this.handleAuthLogin();
    }
  };
  handleWishlistDataLayer = () => {
    const { fbq, gtag } = window;
    if (fbq) {
      fbq("track", "AddToWishlist");
    }
  };

  // Open Model
  openModel = () => {
    this.setState({ notifyModel: true });
  };

  // Close Model
  closeModel = () => {
    this.setState({ notifyModel: false });
  };

  showSellerInfo = (supplier) => {
    // this.setState({ sellerInfo: true, supplier: supplier });
    setCookie("storeId", supplier.id);
    setCookie("cpid", supplier.childProductId);
    Router.push(`/store/${supplier.supplierName}/${supplier.id}`);
  };

  // Open / Close Auth Model
  handleAuthLogin = () => {
    this.setState({ authOpen: !this.state.authOpen });
  };

  // on Sharing updating variable
  getProductData = () => {
    let pdpData = this.props.productDetail && this.props.productDetail.data ? this.props.productDetail.data[0] : this.props.productDetail ? this.props.productDetail[0] : {};
    return pdpData;
  };

  // Share Product Module
  handleShareProduct = () => {
    const { productName } = this.getProductData() || {};

    if (navigator.share) {
      navigator
        .share({
          title: productName || APP_NAME,
          text: `Hey check this product out on ${APP_NAME}`,
          url: window.location.href,
        })
        .then(() => { });
    } else {
    }
  };
  handleSearchDrawer = () => {
    this.setState({
      isSearch: !this.state.isSearch,
    });
  };

  handleCountry = () => {
        this.setState({
            ...this.state,
            countryDrawer: !this.state.countryDrawer,
        });
  };

  render() {
    const { ProductData, selectedColorVariant, selectedSizeVariant, partner, Quations , isMobile } = this.state;
    const { mobileLoading, cartProducts, reviewData, myCart, userProfileData, dispatch, locale, classes, SimiarProduct } = this.props;
    const { TotalNoOfRatings, TotalStarRating } = reviewData || {};
    let { isFavouriteLocal } = this.state;

    const APIvariants = ProductData && ProductData.variants;
console.log('this.state =>',this.state);

    return (
      <Wrapper>
        <Wrapper>
           {!getCookie("C_id") && (
          <MainDrawer
            onClose={this.handleCountry}
            open={this.state.countryDrawer}
            anchor="bottom"
          >
            <Country_select isMobile={isMobile} close={this.handleCountry} locale={locale} />
          </MainDrawer>
        )}
        <Head>
          <link rel="stylesheet" type="text/css" charSet="UTF-8" href="https://cdnjs.cloudflare.com/ajax/libs/slick-carousel/1.6.0/slick.min.css" />

          <link rel="stylesheet" type="text/css" href="https://cdnjs.cloudflare.com/ajax/libs/slick-carousel/1.6.0/slick-theme.min.css" />
        </Head>

        {mobileLoading && (
          <div className="mobile-loader-container">
            <MobileLoader />{" "}
          </div>
        )}

        {/* Body Module */}
        {this.state.pageloaded && (
          <div className="MobileContainer">
            <div className=" Product_detailheader position-relative">
              {/* Product Header */}
              <div className="col-12 py-3 sticky_header">
                <div className="row align-items-center">
                  <div className="col-auto text-left d-flex align-items-center">
                    <a className="pr-3" onClick={this.handleRoute}>
                      <img
                        src={!getCookie("catId") ? website_logo : MOBILE_LEFTARROW_LIGHT}
                        width={!getCookie("catId") ? "80px" : "18px"}
                        alt=""
                      // onClick={GoBackURL}
                      />
                    </a>
                    <a onClick={() => this.handleRoute("home")}>
                      <img
                        src={HOMEICON}
                        width={"18px"}
                        alt=""
                      // onClick={GoBackURL}
                      />
                    </a>
                  </div>
                  <div className="col p-0">{this.state.ProductName ? !getCookie("catId") ? "" : <h4 className="m-0 scroll_pname">{ProductData && ProductData.productName}</h4> : ""}</div>
                  <div className="col-3 text-right pl-0 pdp_icon ">
                    <div className="justify-content-end" onClick={this.handleSearchDrawer}>
                      <h6 className="m-0 search_icon pr-3">
                        <img src={Ecom_NewSearch} width="20px" height="20px" alt="Search" />
                      </h6>
                    </div>
                    {/* {isFavouriteLocal ? (
                      <a
                        className="favoriteBtn pr-3"
                        onClick={this.addToFavorite.bind(this, ProductData)}
                        style={{
                          color: THEME_COLOR,
                        }}
                      >
                        <img src={FAVED_PRODUCT} style={{ height: "18px", width: "18px" }} />
                      </a>
                    ) : (
                      <a className="favoriteBtn pr-3" onClick={this.addToFavorite.bind(this, ProductData)}>
                        <img src={Header_Heart} style={{ height: "18px", width: "18px" }} />
                      </a>
                    )} */}

                    <div onClick={this.handleShareProduct} className="pr-3">
                      <img src={NewShare} width="15px" alt=""/>
                    </div>

                    <CustomLink href={`/${CART_URL}`}>
                      <a>
                        <CustomizedBadges boxMargin={"0"} classNames="p-0 m-0" buttonStyle={{ padding: "0" }} badgeContent={cartProducts && cartProducts.length > 0 ? cartProducts.length : 0}>
                          <img src={Ecom_Cart} width="20px" height="20px" alt=""/>
                        </CustomizedBadges>
                      </a>
                    </CustomLink>
                  </div>
                </div>
              </div>

              {/* Slider Module */}
              <div className="col-12 px-0 pb-2 slider_btn">
                {ProductData && ProductData.images && ProductData.images.length == 1 ? (
                  <CustomSlider settings={singleImage}>
                    {ProductData && ProductData.images
                      ? ProductData.images.map((item, index) => (
                        <div key={index}>
                          <img
                            src={item.large || item.medium}
                            alt={item.altText}
                            height="450px"
                            width="100%"
                            className="product_singleslider"
                            onError={(e) => {
                              e.target.onerror = null;
                              e.target.src = PLACE_HOLDER;
                            }}
                            onClick={this.toggleDrawer("top", true)}
                          />
                        </div>
                      ))
                      : ""}
                  </CustomSlider>
                ) : (
                  <CustomSlider settings={mobileSettings}>
                    {ProductData && ProductData.images
                      ? ProductData.images.map((item, index) => (
                        <div key={index}>
                          <img
                            src={item.large || item.medium}
                            alt={item.altText}
                            width="100%"
                            className="product_slider"
                            onError={(e) => {
                              e.target.onerror = null;
                              e.target.src = PLACE_HOLDER;
                            }}
                            onClick={this.toggleDrawer("top", true)}
                          />
                        </div>
                      ))
                      : ""}
                  </CustomSlider>
                )}
              </div>

              {/* breadcrumb */}
              {/* <div className="col-12 product_sidecontainer">
                  <div className="m-0 row">
                    <div
                      className={`${classes.breadCrumbsRoot}  breadCrumCustom`}
                    >
                      {this.state.ProductLoad ? (
                        <Paper
                          elevation={0}
                          className={classes.paper}
                        >
                          <Breadcrumbs
                            separator={
                              <NavigateNextIcon
                                fontSize="small"
                                style={{ fontSize: "16px" }}
                              />
                            }
                            aria-label="breadcrumb"
                          >
                            <Link color="inherit" href={"/"}>
                              {locale.homePage}
                            </Link>
                            {ProductData &&
                              ProductData.categoryPath &&
                              ProductData.categoryPath.length > 0 ? (
                              ProductData.categoryPath.map(
                                (data, index) => (
                                  <Link
                                    key={index}
                                    color="inherit"
                                    href={`/${data.path.replace(
                                      /&/g,
                                      "%26"
                                    )}`}
                                  >
                                    {data.name.replace(/%26/g, "&")}
                                  </Link>
                                )
                              )
                            ) : (
                              <Link color="inherit">
                                {ProductData && ProductData
                                  ? ProductData.productName
                                  : ""}
                              </Link>
                            )}
                          </Breadcrumbs>
                        </Paper>
                      ) : (
                        ""
                      )}
                    </div>
                  </div>
                </div> */}

              {/* Product Name & Brand Name Module */}
              <div className="col-12 product_name">
                <p className="mb-1">{ProductData && ProductData.brandName}</p>
                <h1 className="mb-1">{ProductData && ProductData.productName}</h1>
              </div>

              {/* Rating Module */}
              <div className="col-12">
                {DEFAULT_REVIEW_SUPPORT ? (
                  convertToFloat(TotalStarRating, 1) >= 0.0 ? ( // convertToFloat(TotalStarRating, 1) > 0.0 ? (
                    <div className="my-2">
                      <Link to={`ratingSection`} smooth={true} offset={-170} duration={300} spy={true}>
                        <span className="product_rating">
                          {convertToFloat(TotalStarRating, 1)}
                          <img src={STAR} width="17px" height="17px" className="ml-2 pb-1" alt=""/>
                        </span>

                        <span className="line_color ">|</span>
                        <span className="product_review">{TotalNoOfRatings} {locale?.Ratings}</span>
                      </Link>
                    </div>
                  ) : (
                    <div className="my-2">
                      <span className="no-rating-message">{locale?.NoRatings}</span>
                    </div>
                  )
                ) : (
                  ""
                )}
              </div>

              {/* Price Module */}
              <div className="col-12 pb-2">
                <PriceDataMobile finalPriceList={ProductData && ProductData.finalPriceList} ProductData={ProductData} />
              </div>

              {/* Line Module */}
              <div className="col-12 product_line" />

              {/* Product Varient Module */}
              {APIvariants && APIvariants.length > 0 ? <div className="border-top" /> : ""}

              {/* Product Varient Module */}
              {APIvariants && APIvariants.length > 0
                ? APIvariants.map((variant, dataIndex) => (
                  <Wrapper>
                    <div key={dataIndex} className="col-12 py-3 border-bottom" onClick={this.handleVarietDrawer}>
                      <div className="row align-items-center">
                        <div className="col-6 text-left">
                          <h6 className="varient">{variant.keyName}</h6>
                        </div>
                        <div className="col-6 text-right">
                          <p className="m-0 default_variant">
                            <span className="mx-3">{this.getValueOfPrimaryUnit(variant)}</span>
                            <img src={Chevron_Left} width="6px" alt=""/>
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Line Module */}
                    <div className="col-12 product_line" />
                  </Wrapper>
                ))
                : ""}

              {/* Description Module */}
              {ProductData.detailDesc && (
                <Wrapper>
                  <div className="col-12 py-2">
                    <h6 className="product_header my-2">{locale?.description}</h6>
                    <p className="m-0 product_dec">
                      <div className="position-relative">
                        <span className={this.state.show ? "recPrice" : "more_dec "}>{parseStringToHtml(ProductData.detailDesc)}</span>
                        {ProductData && ProductData.detailDesc && ProductData.detailDesc.split("").length > 100 && (
                          <div className="row col-12">
                            <div className="col-6 text-left p-0">
                              {this.state.show ? (
                                <span className="viewMore" onClick={() => this.viewMore(ProductData.detailDesc)}>
                                  {locale?.ViewLess}
                                </span>
                              ) : (
                                <span className="viewMore" onClick={() => this.viewMore(ProductData.detailDesc)}>
                                  {locale?.ViewMore}
                                </span>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    </p>
                  </div>
                  {/* Line Module */}
                  <div className="col-12 product_line" />
                </Wrapper>
              )}

              {/* Highlight Module */}
              {ProductData && ProductData.highlight && ProductData.highlight.length > 0 ? (
                <Wrapper>
                  <div className="col-12 pt-2">
                    <h6 className="product_header my-2">{locale?.Highlight}</h6>
                    {ProductData.highlight ? (
                      <div className="col-12 py-2 mt-2">
                        <ul className="product_highlites">{ProductData.highlight && ProductData.highlight.map((highlight, hlghIndex) => <li key={"high-" + hlghIndex}>{highlight}</li>)}</ul>
                      </div>
                    ) : (
                      ""
                    )}
                  </div>
                  {/* Line Module */}
                  <div className="col-12 product_line" />
                </Wrapper>
              ) : (
                ""
              )}

              {/* Product Specifications */}
              {ProductData && ProductData.attributes && ProductData.attributes.length > 0
                ? ProductData.attributes.map((attribute, attributeIndex) =>
                  attributeIndex < 1 && attribute.innerAttributes && attribute.innerAttributes.length > 0 ? (
                    <Wrapper>
                      <div className="col-12 py-2" key={"attr-" + attributeIndex}>
                        <h6 className="product_header my-2">{attribute.name} : </h6>
                        {attribute.innerAttributes && attribute.innerAttributes.length > 0
                          ? attribute.innerAttributes.map((innerAttribute, innerAttrindex) =>
                            innerAttrindex <= 3 ? (
                              <div className="row py-2" key={"inner-attr-" + innerAttrindex}>
                                <div className="col-6">
                                  <p className="m-0 att_name">{innerAttribute.name} :</p>
                                </div>
                                <div className="col-6">
                                  <p className="m-0 att_value">{innerAttribute.value}</p>
                                </div>
                              </div>
                            ) : (
                              ""
                            )
                          )
                          : ""}
                      </div>
                      {/* Line Module */}
                      <div className="col-12 product_line" />
                    </Wrapper>
                  ) : (
                    ""
                  )
                )
                : " "}
              {ProductData && ProductData.attributes && ProductData.attributes.length > 0 ? (
                <Wrapper>
                  {/* Product All Details Module */}
                  <div className="col-12 py-3" onClick={this.handleProductDrawer}>
                    <div className="row align-items-center">
                      <div className="col-6 text-left">
                        <h6 className="product_header">{locale?.alldetails}</h6>
                      </div>
                      <div className="col-6 text-right">
                        <p className="m-0">
                          <img src={Chevron_Left} width="6px" alt=""/>
                        </p>
                      </div>
                    </div>
                  </div>
                  {/* Line Module */}
                  <div className="col-12 product_line" />
                </Wrapper>
              ) : (
                ""
              )}
              {/* Seller Information */}
              {ProductData?.supplier?.supplierName &&

                <Wrapper>
                  <div className="col-12 py-2">
                    <h5 className="product_header my-2">
                      Seller Information
                    </h5>
                    <p className="m-0 seller_name pb-2">
                      <p
                        onClick={this.showSellerInfo.bind(
                          this,
                          ProductData.supplier
                        )}
                        className="storeName_wrapper"
                      >
                        {ProductData?.supplier?.supplierName}
                      </p>

                      {/* <span className="seller_rating">
                        {ProductData && ProductData.supplier
                          ? convertToFloat(ProductData.supplier.rating, 1)
                          : 0.0}{" "}
                        <img
                          src={Ecom_Star}
                          className="pb-1 ml-1"
                          width="10px"
                        />
                      </span>
                      <span className="infoIcon">
                        <InfoOutlinedIcon
                          onClick={this.handleSellerAbout}
                          width="18px"
                        />
                      </span> */}
                    </p>

                    {/* {ProductData && ProductData.sellerCount >= 2 ? (
                      <CustomLink
                        href={`/seller?pid=${this.props.pid}&cpid=${this.props.cpid}`}
                        as={`/seller?pid=${this.props.pid}&cpid=${this.props.cpid}`}
                      >
                        <div className="row align-items-center border-top product_seller_count">
                          <div className="col-6 text-left pl-1">
                            <p className="m-0">
                              View {ProductData.sellerCount} more Sellers
                            </p>
                          </div>
                          <div className="col-6 text-right">
                            <p className="m-0">
                              <img src={Chevron_Left} width="6px" />
                            </p>
                          </div>
                        </div>
                      </CustomLink>
                    ) : (
                      ""
                    )} */}
                  </div>
                  {/* Line Module */}
                  <div className="col-12 product_lineto" />
                </Wrapper>
              }

              {/* shope the look sections */}
              {/* <div className="col-12 py-2">
                  <div
                    className="d-flex align-items-center productInfo"
                    onClick={this.handleShopetheLook}
                  >
                    <div className="col-auto p-0 shopeImageSection">
                      <Image src={MAIN_BANNER} width="100%" className="" />
                    </div>
                    <div className="col font-weight-bold px-2">
                      Shop the whole outfit
                    </div>
                    <div className="col-auto p-0">
                      <ChevronRightIcon />
                    </div>
                  </div>
                </div>
                <div className="col-12 product_line" /> */}

              {/* Delivery fees Check Module */}
              {/* <div className="col-12 pt-3">
                  <div className="d-flex justify-content-between align-items-center">
                    <h5 className="delivery_header my-2">Delivery To</h5>
                    {this.state.address ? (
                      <div
                        style={{
                          color: THEME_COLOR,
                          fontWeight: "600",
                          cursor: "pointer",
                        }}
                        onClick={this.handleOpenModel}
                      >
                        Change
                      </div>
                    ) : (
                      ""
                    )}
                  </div>

                  <div className="d-flex align-items-center">
                    <img src={location_symbol} width={10} />
                    <div
                      className="location pl-2"
                      onClick={this.state.address ? "" : this.handleOpenModel}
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
                  ) : partner ? (
                    <div className="courier_data pt-2">
                      <p> Estimated delivery {this.state.partner} Days</p>
                    </div>
                  ) : (
                    <p className="pincode_text pt-2">
                      Please enter PIN code to check delivery time & Pay on
                      delivery Availability
                    </p>
                  )}
                </div> */}
              {/* Line Module */}
              <div className="col-12 product_line" />

              {/* Shipping Details Check Module */}
              {/* <div className="col-12 py-2">
                <h5 className="product_header my-2 pb-2">Shipping Details</h5>
                {ProductData &&
                  ProductData.exchangePolicy &&
                  ProductData.exchangePolicy.isExchange == true ? (
                    <div className="shipping_details">
                      <img src={GREEN_TICK} />
                      <span className="mx-2">
                        Can be exchanged in{" "}
                        {ProductData.exchangePolicy &&
                          ProductData.exchangePolicy.noofdays}{" "}
                        days
                      </span>
                    </div>
                  ) : (
                    ""
                  )}

                {ProductData &&
                  ProductData.returnPolicy &&
                  ProductData.returnPolicy.isReturn == true ? (
                  <div className="shipping_details">
                    <img src={GREEN_TICK} />
                    <span className="mx-2">
                      Can be returned{" "}
                      {ProductData.returnPolicy &&
                        ProductData.returnPolicy.noofdays}{" "}
                      days after delivery
                    </span>
                  </div>
                ) : (
                  ""
                )}
                {ProductData && ProductData.caseOnDelivery ?
                  <div className="shipping_details">
                    <img src={GREEN_TICK} />
                    <span className="mx-2">Cash on delivery available</span>
                  </div>
                  : ""}
              </div> */}

              {/* Line Module */}
              <div className="col-12 product_line" />
              <div className="footer_spacing">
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
                  handleCross={this.handleCross}
                  handleSearchFiter={this.handleSearchFiter}
                  isMobile={true}
                  handleSearch={this.handleSearch}
                  handleSort={this.handleSort}
                  searchFilter={this.state.searchFilter}
                  SortFilter={this.state.SortFilter}
                  searchName={this.state.searchName}
                  handleOpenCloseModule={this.handleOpenCloseModule}
                />
              </div>
              {/* Rating & Review Information */}
              {/* <div id="ratingSection" className={this.props.SimiarProduct && this.props.SimiarProduct.length > 0 ? "col-12 py-3" : "col-12 py-3 footer_spacing"}>
                <div className="row align-items-center">
                  <div className="col-6 text-left">
                    <h6 className="product_header my-2">{locale?.RatingsReviews}</h6>
                  </div>
                </div>

                {TotalNoOfRatings > 0 ? (
                  <ProductReviews reviewData={reviewData} handleAuthOpen={this.handleAuthLogin} pid={this.props.pid} cpid={this.props.cpid} locale={locale} />
                ) : (
                  <div>
                    <p className="m-0 no_Reviewyet">{locale?.NoReviews}</p>
                  </div>
                )}
              </div> */}

              {/* Footer Module */}
              <div className="product_fotter">
                <PdpFooter
                  onRef={(ref) => (this.CartFooter = ref)}
                  ProductData={ProductData}
                  myCart={myCart}
                  cartProducts={cartProducts}
                  dispatch={dispatch}
                  locale={locale}
                  outOfStock={ProductData && ProductData.outOfStock}
                  selectedSizeVariant={selectedSizeVariant}
                  selectedColorVariant={selectedColorVariant}
                  setupDefaultVariants={this.setupDefaultVariants}
                  variantsDrawer={this.state.variantsDrawer}
                  handlesubstituteProduct={this.handlesubstituteProduct}
                  handleVarietDrawer={this.handleVarietDrawer}
                  closeVariantsDrawer={this.handleVarietDrawer}
                  substitute={this.state.substitute}
                  isMobile={true}
                  APIvariants={APIvariants}
                  opennotifyModel={this.openModel}
                  authOpen={this.state.authOpen}
                />
              </div>

              {/* Line Module */}
              <div className="col-12 product_line" />

              {/* People Also Viewed */}
              {this.props.SimiarProduct && this.props.SimiarProduct.length > 0 ? (
                <div className="col-12 py-2 mb-2 footer_spacing">
                  <div className="row align-items-center">
                    <div className="col">
                      <h5 className="product_header mt-2 mb-4">{locale?.PeopleView}</h5>
                    </div>
                  </div>

                  <div className="slider_btn">
                    <CustomSlider settings={productListSettings}>
                      {this.props.SimiarProduct &&
                        this.props.SimiarProduct.map((product, pListIndex) => (
                          <ProductMobileCard isMobileView={true} key={"plist-" + pListIndex} className="col-12 px-1" {...product} productLoading={false} product={product} isApiCalling={false} similarView={true} />
                        ))}
                    </CustomSlider>
                  </div>
                </div>
              ) : (
                ""
              )}
            </div>
          </div>
        )
        }

        {/* Img Drawer */}
        {
          this.state.imageViewer && (
            <Drawer open={this.state.imageViewer} onClose={this.toggleDrawer("top", false)}>
              <div tabIndex={0} role="button">
                <Imgzoom ProductData={ProductData} onClose={this.toggleDrawer} handleShareProduct={this.handleShareProduct} />
              </div>
            </Drawer>
          )
        }

        {/* Notify Model */}
        {
          this.state.notifyModel && (
            <BottomDrawer open={this.state.notifyModel} onClose={this.closeModel}>
              <div>
                <NotifyModel showSnackbar={this.showSnackbar} userProfileData={userProfileData} closeModel={this.closeModel} ProductData={ProductData} />
              </div>
            </BottomDrawer>
          )
        }

        {/* shope the look Drawer */}
        {
          this.state.shopeLook && (
            <RightDrawer onClose={this.handleShopetheLook} onOpen={this.handleShopetheLook} open={this.state.shopeLook}>
              <ShopeTheLook onClose={this.handleShopetheLook} cartProducts={cartProducts} />
            </RightDrawer>
          )
        }

        {
          this.state.deliveryModel && (
            <BottomDrawer open={this.state.deliveryModel} onClose={this.handleCloseModel}>
              <ChooseModel
                onClose={this.handleCloseModel}
                handlePinModule={this.handlePinModule}
                handlePinCodeModule={this.handlePinCodeModule}
                // handleDetectLocation={this.handleDetectLocation}
                handleAuthLogin={this.handleAuthLogin}
              />
            </BottomDrawer>
          )
        }
        {/* Varients Drawer */}
        {
          this.state.variantsDrawer && (
            <BottomDrawer onClose={this.handleVarietDrawer} open={this.state.variantsDrawer}>
              <div className="height-auto">
                <Varients
                  ProductData={ProductData}
                  myCart={myCart}
                  cartProducts={cartProducts}
                  userProfileData={userProfileData}
                  dispatch={dispatch}
                  locale={locale}
                  variants={APIvariants}
                  onClose={this.handleVarietDrawer}
                  selectedColorVariant={selectedColorVariant}
                  selectedSizeVariant={selectedSizeVariant}
                  getValueOfPrimaryUnit={this.getValueOfPrimaryUnit}
                  handleSizeSelection={this.handleSizeSelection}
                  handleColorSelection={this.handleColorSelection}
                  pid={this.props.pid}
                  cpid={this.props.cpid}
                  handleSizeChart={this.handleSizeChart}
                />
              </div>
            </BottomDrawer>
          )
        }

        {/* Product All Details Drawer */}
        {
          this.state.ProductDeatils && (
            <MainDrawer onClose={this.handleProductDrawer} onOpen={this.handleProductDrawer} open={this.state.ProductDeatils}>
              <ProductOtherDetails onClose={this.handleProductDrawer} ProductData={this.state.ProductData} authOpen={this.state.authOpen} locale={locale} />
            </MainDrawer>
          )
        }

        {
          this.state.isSearch && (
            <BottomDrawer open={this.state.isSearch} onClose={this.handleSearchDrawer}>
              <SearchPage isCalledAsComponent={true} onClose={this.handleSearchDrawer} />
            </BottomDrawer>
          )
        }
        {/* Seller About Drawer */}
        {
          this.state.aboutSeller && (
            <BottomDrawer onClose={this.handleSellerAbout} open={this.state.aboutSeller}>
              <SellerAbout onClose={this.handleSellerAbout} ProductData={this.state.ProductData} authOpen={this.state.authOpen} showSellerInfo={this.showSellerInfo} />
            </BottomDrawer>
          )
        }
       
        {/* Login Drawer */}
        {
          this.state.authOpen && (
            <BottomDrawer onClose={this.handleAuthLogin} open={this.state.authOpen}>
              <MobileLogin isCalledAsComponent={true} onClose={this.handleAuthLogin} pdpLogin={true} />
            </BottomDrawer>
          )
        }
        </Wrapper>
        <style jsx>{`
          .Product_detailheader {
            background: ${WHITE_COLOR};
          }
          :global(.more_dec ul) {
            padding-left:16px !important;
          }
          :global(.recPrice ul){
            padding-left:16px !important;
          }
          .sticky_header {
            position: sticky;
            top: 0;
            z-index: 99;
            background: ${WHITE_COLOR};
            box-shadow: rgba(0, 0, 0, 0.05) 0px 4px 2px;
          }

          .product_seller_count {
            padding: 10px;
          }
          .delivery_header {
            font-family: clanpro-medium;
            font-family: ${FONT_FAMILY};
            font-size: 18px;
          }

          .shopeImageSection {
            width: 60px;
          }

          .product_line {
            background: #f7f8ff;
            height: 2px;
          }
          .product_lineto {
            background: #f7f8ff;
            height: 8px;
          }
          .line_color {
            color: #dadada;
            padding: 0px 6px 0px 6px;
          }

          .seller_name {
            color: ${THEME_COLOR};
            // font-weight: 500;
            text-overflow: ellipsis;
            white-space: nowrap;
            overflow: hidden;
            align-items: center;
            display: flex;
          }

          .scroll_pname {
            display: -webkit-box;
                -webkit-line-clamp: 1;
                -webkit-box-orient: vertical;
                overflow: hidden;
                font-size: 18px;
                font-family:${FONT_FAMILY3_BOLD};
          }

          .seller_rating {
            background: ${THEME_COLOR};
            color: ${WHITE_COLOR};
            padding: 3px 10px;
            border-radius: 50px;
            font-size: 10px;
            margin: 0px 15px;
          }
          .storeName_wrapper {
            // text-overflow: ellipsis;
            // white-space: nowrap;
            // overflow: hidden;
            // max-width: 200px !important;
            margin: 0;
          }
          .location {
            color: ${THEME_COLOR};
            font-size: 13px;
            cursor: pointer;
            text-overflow: ellipsis;
            white-space: nowrap;
            overflow: hidden;
            width: 99%;
            font-family: "clanpro-medium";
            //font-weight: 700;
          }
          :global(.slider_btn > div > .slick-prev) {
            display: block;
            background: rgb(255, 255, 255);
            border-radius: 50%;
            height: 40px;
            width: 40px;
            right: 5px;
            left: 5px;
          }
          :global(.breadCrumCustom > div) {
            background: transparent !important;
          }
          :global(.slider_btn .slick-dots) {
            bottom: auto !important;
            width: initial !important;
            margin: 0;
            position: inherit;
            list-style: none;
            text-align: center;
            // top: 0px;
            // left: 0px !important;
          }
          :global(.slider_btn .slick-dots li) {
            position: relative;
            display: inline-block;
            width: 13px !important;
            height: 13px !important;
            margin: 0 5px;
            padding: 0;
            cursor: pointer;
          }
          :global(.slick-dots li button:before) {
            color: ${THEME_COLOR}!important;
            content: "○" !important;
            font-size: 15px;
          }
          :global(.slick-dots li.slick-active button:before) {
            color: ${THEME_COLOR}!important;
            content: "●" !important;
          }
          .breadCrumCustom {
            padding-bottom: 10px;
          }

          .breadCrumCustom :global(a) {
            font-size: 12px;
            color: black;
          }

          .breadCrumCustom :global(p) {
            font-size: 12px;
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
          }

          @media only screen and (max-width: 670px) {
            :global(.slider_btn > div > .slick-arrow) {
              display: none !important;
            }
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
          .zone_input {
            position: relative;
          }
          .zone_input input {
            position: relative;
            padding: 10px;
            width: 100%;
            border-radius: 33px;
            height: 40px;
            font-size: 14px;
            border: 1px solid #bfc0c6;
          }

          :globle(.zipcode_btn) {
            background-color: rgb(255, 255, 255);
            border: none;
            position: absolute;
            // top: ${this.state.partner ? "43%" : "37%"};
            // right: 25px;
            top: 19px;
            right: 11px;
            font-size: 13px;
            // font-weight: 500;
          }

          :globle(.txtEnable_btn) {
            color: ${THEME_COLOR};
          }

          :globle(.txtDisable_btn) {
            color: ${THEME_COLOR}ba;
          }

          :globle(.loader) {
            position: absolute;
            right: 20px;
            bottom: 25px;
          }

          .courier_data > p {
            font-size: 12px;
            // font-weight: 500;
            margin-bottom: 10px;
          }

          .shipping_details {
            padding-bottom: 7px;
          }

          :global(.pdp-footer) {
            position: fixed;
            bottom: 0px;
            right: 0;
            left: 0;
            width: 100%;
            display: flex;
            background: ${WHITE_COLOR};
            // height: 50px;
            padding: 10px 15px;
            align-items: center;
            justify-content: center;
            z-index: ${this.state.searchFilter ||
            this.state.SortFilter ||
            this.state.authOpen ||
            this.state.chartDrawer ||
            this.state.ProductDeatils ||
            this.state.aboutSeller ||
            this.state.SizeChart ||
            this.state.imageViewer ||
            this.state.moreAns ||
            this.state.shopeLook ||
            this.state.deliveryModel ||
            this.state.isSearch ||
            this.state.notifyModel
            ? "99"
            : "1301"
          };
            box-shadow: 0px 0 10px rgba(0, 0, 0, 0.3);
          }

          .product_highlites {
            padding-left: 0px;
          }

          .product_highlites li {
            font-size: 12px;
            font-weight: 400;
            margin-bottom: 5px;
          }

          .product_rating {
            color: rgb(0, 0, 0);
            padding: 2px 0px;
            font-size: 15px;
            font-family: "clanpro-medium";
            //font-weight: 600;
          }

          .att_name {
            color: rgb(123, 123, 123);
            font-size: 13px;
          }

          .footer_spacing {
            margin-bottom: 70px !important;
          }

          .att_value {
            color: ${BLACK_COLOR};
            font-weight: 400;
            font-size: 14px;
          }

          .product_review {
            //font-weight: 700;
            font-size: 14px;
            color: rgb(0, 0, 0);
            font-family: "clanpro-medium";
          }

          .more_dec {
            font-size: 12px;
            display: -webkit-box;
            -webkit-line-clamp: 3;
            -webkit-box-orient: vertical;
            overflow: hidden;
          }

          .viewMore {
            text-transform: uppercase;
            font-family:${FONT_FAMILY2};
            color: ${THEME_COLOR};
            background: none !important;
            cursor: pointer;
            padding-left: 0 !important;
          }

          .viewMore:active {
            background: transparent !important;
            color: #541871 !important;
          }

          .product_dec {
            color: rgb(125, 125, 125);
            // font-weight: 500;
            letter-spacing: 0.3px;
            font-size: 12px;
            line-height: 1.6;
          }

          .product_header {
            font-family: ${FONT_FAMILY2};
            font-size: 18px;
            color: ${BLACK_COLOR};
            margin: 0;
            text-transform: capitalize;
          }
          .varient {
            font-family: ${FONT_FAMILY};
            font-size: 15px;
            font-family: "clanpro-medium";
          }

          .default_variant span {
            color: ${THEME_COLOR};
            text-transform: capitalize;
            font-family: ${FONT_FAMILY};
            font-size: 14px;
            font-family: "clanpro-medium";
          }

          .pdp_icon {
            display: flex;
            justify-content: end;
            padding-right: 18px;
          }

          .product_slider {
            object-fit: cover;
            object-position: top center;
          }

          @media screen and (max-width: ${tabletWidth}) {
            .product_slider {
              height: 1024px;
            }
          }

          @media screen and (max-width: ${mobileWidth}) {
            .product_slider {
              height: 450px;
            }
          }

          .product_singleslider {
            object-fit: contain;
          }

          .product_name > p {
            font-size: 16px;
            font-family: ${FONT_FAMILY};
            color: ${THEME_COLOR};
            font-family: "clanpro-medium";
          }

          .product_name > h1 {
            font-size: 17px;
            //font-weight: 600;
            font-family: "clanpro-medium";
          }

          .favoriteBtn i {
            color: #cccccc;
          }

          .favoriteBtn:hover {
            cursor: pointer;
          }

          .MobileContainer {
            background: #f8f8f8;
          }
        `}</style>
      </Wrapper >
    );
  }
}
const mapStateToProps = (state) => {
  return {
    locale: state.locale,
  };
};
export default connect(mapStateToProps)(withStyles(styles)(ProductMobile));
