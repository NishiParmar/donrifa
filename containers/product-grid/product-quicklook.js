import React from "react";
import _JSXStyle from "styled-jsx/style";
import { connect } from "react-redux";
import dynamic from "next/dynamic";

// Wrapper Module
import Wrapper from "../../hoc/wrapper";

// Img && Color
import {
  THEME_COLOR,
  DEFAULT_CURRENCY,
  FONT_FAMILY,
  ADD_TO_CART_ICON,
  DULL_RED,
  WHITE_COLOR,
  DISTRIBUTOR_TYPE,
  BLACK_COLOR,
  Ecom_Yellow_Star,
  FAVED_PRODUCT,
  FAV_PRODUCT,
  NEW_SHARE,
  WHITE_CROSS,
  STORE_CATEGORY_ID,
  DEFAULT_COUNTRY,
} from "../../lib/config";
import {
  FacebookIcon,
  EmailIcon,
  WhatsappIcon,
  WhatsappShareButton,
} from "react-share";
// Material-UI Components
import { withStyles } from "@material-ui/core/styles";
import Button from "@material-ui/core/Button";
const MenuItem = dynamic(() => import("@material-ui/core/MenuItem"));
const FormControl = dynamic(() => import("@material-ui/core/FormControl"));
const Select = dynamic(() => import("@material-ui/core/Select"));
const PopperMenu = dynamic(() => import("../../components/poper-menu/poper-menu"),{ ssr: false });
const CartDrawer = dynamic(() => import("../../components/Drawer/Drawer"),{ ssr: false });
const CartIndex = dynamic(() => import("../../containers/cart/Cart-Drawer"),{ ssr: false });
const NotifyModel = dynamic(() => import("../pdp-sections/mobile/notify-model"),{ ssr: false });
const Model = dynamic(() => import("../../components/model/model"),{ ssr: false });
// Imported Components
import PriceData from "../pdp-sections/price-data";
import Variations from "../pdp-sections/variants";
import {
  getCartProductQtyPDP,
  getCartProductUnitPDP,
} from "../../lib/cart/getCartProductData";
import { manageUserCart } from "../../lib/cart/cart-operation";
import { getUserType } from "../../lib/user-actions/getUserType";
import Authmodals from "../../containers/authmodals/index";
import ProductImageSection from "../../components/ProductPDP/ImgSection";
// Services Components
import { convertToFloat } from "../../lib/math/convertToFloat";
import { isUserLoggedIn } from "../../lib/user-actions/isUserLoggedIn";
import { getMyIP } from "../../lib/platform/user-platform-data";
import { getCookie } from "../../lib/session";
import { handleFBShare, handleEmailShare } from "../../lib/share/handleShare";
import Image from "../../components/image/image";
import ChooseSellers from "../pdp-sections/choose-sellers";
import { parseStringToHtml } from "../../lib/parsers/html-parser";
import { addToCartAction } from "../../redux/actions/cart/cart";
import { SHOW_SNACKBAR } from "../../redux/actions/actionTypes";
import { analytics_addToCart } from "../../components/Pixel/Google-Analytics"

const styles = (theme) => ({
  root: {
    display: "flex",
    flexWrap: "wrap",
  },
  formControl: {
    margin: 0,
    width: 120,
    "&:focus": {
      outline: "none",
    },
  },
  selectEmpty: {
    marginTop: 0,
    border: "1px solid",
    textAlign: "center",
    height: "40px",
    borderRadius: "4px",
  },
  notifyBtn: {
    margin: "0",
    padding: "12px 25px",
    background: THEME_COLOR,
    borderRadius: "1px",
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
  productBtn: {
    margin: "0",
    padding: "7px 30px",
    background: WHITE_COLOR,
    border: `1px solid #3e3a3a`,
    color: THEME_COLOR,
    width: "11.192vw",
    height: "2.962vw",
    boxShadow: "none !important",
    fontSize: "0.922vw",
    fontFamily: FONT_FAMILY,
    borderRadius: "24px",
    "&:hover": {
      background: WHITE_COLOR,
      opacity: 0.8,
      transition: "0.3s",
    },
  },
  buttoncart: {
    margin: "0",
    padding: "7px 15px",
    background: THEME_COLOR,
    width: "11.192vw",
    height: "2.962vw",
    boxShadow: "none !important",
    fontSize: "0.922vw",
    borderRadius: "24px",
    fontFamily: FONT_FAMILY,
    "&:hover": {
      background: THEME_COLOR,
      opacity: 0.8,
      transition: "0.3s",
    },
  },
});

class QuickProductLook extends React.Component {
  state = {
    ProductImges: [],
    // activeCapacity: null,
    ProductLoad: true,
    imgThumbs: [],
    isFavouriteLocal: false,
    notifyModel: false,
    ProductThumbImg:
      this.props.productData &&
        this.props.productData.images &&
        this.props.productData.images[0]
        ? this.props.productData.images[0]
        : "",
    selectedImg: true,
  };

  componentDidMount() {
    const { productData } = this.props;
    this.setState({
      isFavouriteLocal: productData.isFavourite,
    });
    // this.setupDefaultVariants(productData);
  }
  componentDidUpdate(prevProps) {
    // if (prevProps.productData?.isFavourite != this.props.productData?.isFavourite) {
    //   this.setState({
    //     isFavouriteLocal: this.props.productData?.isFavourite
    //   });
    // }
    if (prevProps.productData?.childProductId != this.props.productData?.childProductId) {
      this.setupDefaultVariants(this.props.productData)
    }
  }
  // Color Change API Call
  handleColorSelection = (id, childProductId, ProductData) => {
    const { parentProductId, productName } = ProductData;
    this.setState({ activeColor: id, currentid: childProductId }, () => {
      this.props.handleVarient(childProductId, parentProductId);
    });
  };

  // Size Change API Call
  handleSizeSelection = (childProductId, ProductData) => {
    // handleSizeSelection = (id, childProductId, ProductData) => {
    const { parentProductId, productName, unitId } = ProductData;
    this.setState({ 
      // activeCapacity: id,
      currentImage: null
    }, () => {
      this.props.handleVarient(childProductId, parentProductId);
    });
  };

  // Setup the main image based on the hovered Image
  handleThumbnailHover = (url) => {
    this.setState({ currentImage: url });
  };

  setupDefaultVariants = (ProductData) => {
    let selectedColorVariant;
    let selectedSizeVariant;

    let finalUnitsArray = ProductData
      ? ProductData.variants && ProductData.variants.length > 0
        ? ProductData.variants
        : ProductData.linkToUnit || []
      : null;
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

  // Open / Close Notify Model
  handleModel = (selectedProduct) => {
    this.setState({
      notifyModel: !this.state.notifyModel,
      selectedProduct: selectedProduct,
    });
  };

  showSnackbar = (message, type, timeout, horizontal, vertical) => {
    this.props.dispatch({
      type:SHOW_SNACKBAR,
      data:{
        message: message,
        variant: type,
        timeout: 3000,
        horizontal: "left",
        vertical: "bottom",
        open:true,
      }
    });
  };


  // Addto Cart Module
  addToCart = (
    event,
    operationType,
    Product,
    myCart,
    newQuantity,
    callback,
    currentQty
  ) => {
    if (currentQty && currentQty.value > 0) {
      // Router.push("/cart");
      return;
    }

    const { selectedSizeVariant, selectedColorVariant } = this.state;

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

    let { userProfileData } = this.props;

    let isDistributor =
      getUserType(userProfileData) == DISTRIBUTOR_TYPE &&
        Product.mouData &&
        Product.mouData.mouQty
        ? true
        : false;

    let finalQty = isDistributor ? Product.mouData.mouQty : 1;

    manageUserCart(
      event,
      0,
      pdpProdData,
      myCart,
      finalQty,
      this.props.dispatch,
      "PDP"
    );
  };
  handleAddItemCart = (
    data,
    action,
    modifyOperator,
    qty,
    addOns,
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
      productId: data.childProductId,
      centralProductId:
        data.parentProductId,
      unitId: data.unitId,
      storeId: data.supplier.id,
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
  // Change Qunatity Module and Remove Module
  handleQtyChange = (event, product) => {
    const { selectedSizeVariant, selectedColorVariant } = this.state;

    let pdpProdData = {
      ...product,
      childProductId: selectedSizeVariant
        ? selectedSizeVariant.childProductId
        : selectedColorVariant
          ? selectedColorVariant.childProductId
          : product.childProductId,
      unitId: selectedSizeVariant
        ? selectedSizeVariant.unitId
        : selectedColorVariant
          ? selectedColorVariant.unitId
          : product.unitId,
    };

    if (event.target.value == "remove") {
      manageUserCart(
        null,
        3,
        pdpProdData,
        this.props.myCart,
        0,
        this.props.dispatch
      );
    } else {
      event ? event.preventDefault() : "";
      event ? event.stopPropagation() : "";

      let newQty = event.target.value;
      manageUserCart(
        null,
        3,
        pdpProdData,
        this.props.myCart,
        newQty,
        this.props.dispatch
      ); // calling function to update the cart for the product\

      this.setState({ isQtyChanged: true });
    }
  };
  // Add to Favourite Module
  addToFavorite = async (product) => {
    const productServices = await import('../../services/products');
    // const { pid, cpid } = Router.query || {};
    let { isFavouriteLocal, isFavouriteTouched } = this.state;

    // isFavouriteLocal = isFavouriteTouched
    //   ? isFavouriteLocal
    //   : product && product.isFavourite;
    isFavouriteLocal = product && product.isFavourite;

    if (isUserLoggedIn()) {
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
            productid:
              product.childProductId || "",
            ipaddress: myIp,
            latitude: getCookie("lat") ? parseFloat(getCookie("lat")) : "",
            longitude: getCookie("long") ? parseFloat(getCookie("long")) : "",
            cityid: getCookie("ucity"),
            countryid: getCookie("country") || DEFAULT_COUNTRY,
          };

          if (isFavouriteLocal) {
            productServices.removeFromFavorite(favoritePayload)
              .then((data) => {
                this.props.dispatch({
                  type:SHOW_SNACKBAR,
                  data:{
                    message: "Removed from wishlist",
                    variant: "default",
                    timeout: 3000,
                    horizontal: "left",
                    vertical: "bottom",
                    open:true,
                  }
                });
                this.setState(
                  () => {
                    this.props.handleVarient(product.childProductId, product.parentProductId);
                  }
                );
                this.props.setlocalFavOption(!isFavouriteLocal);
              })
              .catch((err) => { });
          } else {
            productServices.addToFavorite(favoritePayload)
              .then((data) => {
                this.handleWishlistDataLayer();
                this.props.dispatch({
                  type:SHOW_SNACKBAR,
                  data:{
                    message: "Added to wishlist",
                    variant: "success",
                    timeout: 3000,
                    horizontal: "left",
                    vertical: "bottom",
                    open:true,
                  }
                });
                this.setState(
                  () => {
                    this.props.handleVarient(product.childProductId, product.parentProductId);
                  }
                );
                this.props.setlocalFavOption(!isFavouriteLocal);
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
    const  { fbq, gtag } = window;
    if(fbq){
      fbq('track', 'AddToWishlist');
    }
  }
  // Open / Close Cart Drawer Module
  handleCart = () => {
    this.setState({ cartOpen: !this.state.cartOpen });
    // Router.push('/cart')
  };

  // Setup the main image based on the hovered Image
  mouseOnThumbs = (url) => {
    this.setState({ currentImage: url });
  };

  // Auth Model
  handleAuthOpen = () => {
    this.AuthRef.openAuthmodal();
  };

  render() {
    const {
      productData,
      productreview,
      userProfileData,
      locale,
      classes,
      cartProducts,
      myCart,
    } = this.props;

    const {
      currentImage,
      // activeCapacity,
      selectedColorVariant,
      selectedSizeVariant,
      ProductLoad,
      isQtyChanged,
      isFavouriteLocal
    } = this.state;
    let currencySymbol = productData
      ? productData.currency
      : DEFAULT_CURRENCY;

    let { ProductImges } = this.state;
    ProductImges = productData ? productData.colors : ProductImges;

    let minQty =
      productData && productData.mouData && productData.mouData.mouQty
        ? productData.mouData.mouQty
        : 1;

    // get attributes from cart products
    let currentProductQty = getCartProductQtyPDP(
      cartProducts,
      productData,
      selectedColorVariant,
      selectedSizeVariant
    );

    let currentProductQtyUnit = getCartProductUnitPDP(
      cartProducts,
      false,
      productData,
      selectedColorVariant,
      selectedSizeVariant
    );

    // Get Cart Quntity Dropdown Module
    const cartQtyDropDown = (
      <FormControl className={classes.formControl}>
        <Select
          value={currentProductQty.value}
          onChange={(event) => this.handleQtyChange(event, productData)}
          displayEmpty
          name="Product"
          className={classes.selectEmpty}
        >
          {productData && productData.maxQuantity
            ? productData.maxQuantity.map((cartQty, cartIndex) =>
              cartIndex + 1 >= minQty ? (
                <MenuItem value={cartQty}>
                  {cartQty} {currentProductQtyUnit}
                </MenuItem>
              ) : (
                ""
              )
            )
            : ""}
          <MenuItem
            value="remove"
            style={{ background: DULL_RED, color: WHITE_COLOR }}
            key={"cart-qty-desk-remove"}
          >
            Remove
          </MenuItem>{" "}
        </Select>
      </FormControl>
    );
    
    // ADD TO CART Button Module
    const addToCartBtn =
      currentProductQty <= 0 ? (
        <Button
          variant="contained"
          color="secondary"
          className={classes.buttoncart}
          onClick={(event) =>{
            analytics_addToCart(productData)
              this.addToCart(
                event,
                0,
                productData,
                myCart,
                1,
                this.props.dispatch,
                currentProductQty
              )
            }
          }
        >
          <Wrapper>
            <img
              src={ADD_TO_CART_ICON}
              alt=""
              style={{ marginRight: "4px", height: "1.053vw" }}
            />
            {locale.addToCart}
          </Wrapper>
        </Button>
      ) : (
        <Button
          variant="contained"
          color="secondary"
          className={classes.buttoncart}
          onClick={this.handleCart}
        >
          <img
            src={ADD_TO_CART_ICON}
            height="16px"
            style={{ marginRight: "4px", height: "1.053vw" }}
            alt=""
          />
          {locale.goToCart}
        </Button>
      );

    return (
      <Wrapper>
        <div className="close_btnproduct">
          <Image src={WHITE_CROSS}
            width="16px"
            alt="cross-img"
            onClick={this.props.onClose}
            priority
          />
        </div>

        <div className="product_container">
          <div className="row">
            {/* Left Side */}
            <div
              className="pr-0 col-5 col-sm-12 col-md-5 col-lg-6 col-xl-6 col-position-relative"
              style={{ maxWidth: "48%" }}
            >
              <ProductImageSection
                productquick={true}
                imgThumbs={
                  productData ? productData.images : this.state.imgThumbs
                }
                ProductMainImg={
                  productData && productData.images && productData.images[0]
                    ? (productData &&
                      productData.images[0] &&
                      productData.images[0].extraLarge) ||
                    (productData &&
                      productData.images[0] &&
                      productData.images[0].image) ||
                    "/images/dummy/pdp-main.jpeg"
                    : ""
                }
                alt={
                  productData &&
                    productData.images &&
                    productData.images[0] &&
                    productData.images[0].altText
                    ? productData.images[0].altText
                    : ""
                }
                ProductThumbImg={this.state.ProductThumbImg}
                mouseOnThumbs={this.handleThumbnailHover}
                currentImage={currentImage}
                addToCart={this.addToCart}
                product={productData}
                locale={locale}
                handleAuthOpen={this.handleAuthOpen}
                ProductLoad={this.state.ProductLoad}
                addToCartDropdown={cartQtyDropDown}
                addToCartBtn={addToCartBtn}
                isQtyChanged={isQtyChanged}
                currentProductQty={currentProductQty}
                QuickView={true}
                selectedImg={this.state.selectedImg}
              />
            </div>

            {/* Right Side */}
            <div className="col-7 col-sm-12 col-md-7 col-lg-6 col-xl-6 px-0 position-relative">
              <div className="d-flex justify-content-between align-items-center">
                <div className="">
                  <p className="brand_name m-0">{productData?.brandName}</p>
                  <h1 className="product_name m-0">{productData?.productName}</h1>
                </div>
                <div className="col-2 Product_Share pr-0 text-right">
                  <div style={{ paddingRight: "1vw" }} className="popoverSocialIcon">
                    <PopperMenu
                      initiator={
                        <Wrapper>
                          <Image
                            className="mr-2"
                            src={NEW_SHARE}

                            style={{ cursor: "pointer", width: "3.292vw" }}
                            priority
                          />

                        </Wrapper>
                      }
                    >
                      <div className="social-share-menu">
                        <a
                          onClick={handleFBShare}
                          title="Share on Facebook"
                          style={{
                            display: "block",
                            margin: "5px 12px",
                          }}
                        >
                          <FacebookIcon size={32} round={true} />
                        </a>

                        <a
                          onClick={handleEmailShare.bind(
                            this,
                            productData
                          )}
                          title="Share with Email"
                          style={{
                            display: "block",
                            margin: "5px 12px",
                          }}
                        >
                          <EmailIcon size={32} round={true} />
                        </a>
                        <WhatsappShareButton
                          separator={`--`}
                          title={productData?.productName}
                          url={productData?.shareLink?.replace(
                            "meola.newkommerce.com",
                            "website.emporium.ae"
                          )}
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
              {/* {reviewData && reviewData.TotalStarRating > 0 || reviewData && reviewData.TotalNoOfReviews > 0 ?

                <div
                  className="mt-1 d-flex align-items-center"
                  style={{ cursor: "pointer" }}
                >
                  {reviewData && reviewData.TotalStarRating > 0 ?
                    <p className="prdouct_rating">
                      {convertToFloat(
                        reviewData && reviewData.TotalStarRating
                          ? reviewData.TotalStarRating
                          : 0.0,
                        1
                      )}{" "}
                      <img
                        src={Ecom_Yellow_Star}
                        className="ml-1 mb-1"
                        style={{ width: "0.856vw" }}
                      />
                    </p>
                    : ""}
                  {reviewData && reviewData.TotalNoOfReviews > 0 ?
                    <span className="ml-2 pl-2 totalReviewLabel border-left">
                      {reviewData && reviewData.TotalNoOfReviews
                        ? reviewData.TotalNoOfReviews
                        : 0}{" "}
                      Reviews
                    </span>
                    : ""}
                </div>

                : ""} */}
              {productreview && productreview.TotalStarRating > 0 && productreview && productreview.TotalNoOfRatings > 0 ?
                <div className="mt-1 d-flex align-items-center">
                  <p className="prdouct_rating">
                    {convertToFloat(
                      productreview && productreview.TotalStarRating
                        ? productreview.TotalStarRating
                        : 0.0,
                      1
                    )}{" "}
                    <img src={Ecom_Yellow_Star} className="ml-1 mb-1" width="13px" alt=""/>
                  </p>
                  <span className="ml-2 pl-2 totalReviewLabel border-left">
                    {productreview && productreview.TotalNoOfRatings
                      ? productreview.TotalNoOfRatings
                      : 0}{" "}
                    Reviews
                  </span>
                </div>
                : ""}
              {/* Detail Desc and Dec Module */}
              {productData && productData.detailDesc ? (
                <p className="product_dec">{parseStringToHtml(productData.detailDesc)}</p>
              ) : (
                ""
              )}
              <a
                href={this.props.handlePdpRoute(productData)}
                className="d-flex align-items-center border-bottom pb-2"
                style={{ color: THEME_COLOR, cursor: "pointer", fontSize: "0.79vw" }}
              >

                <span>See product details</span>
              </a>
              {/* <p className="m-0" style={{ color: THEME_COLOR, cursor: "pointer" }} onClick={() => this.props.handlePdpRoute(productData)}> See product details</p> */}
              {/* Price Module */}
              <div className=" mb-2 pt-2">
                <PriceData
                  ProductData={productData}
                  currencySymbol={currencySymbol}
                  userProfileData={userProfileData}
                  locale={locale}
                />
                <p className="m-0" style={{ fontSize: "0.724vw" }}>inclusive of all taxes</p>
              </div>

              {/* Seller Section */}

              <ChooseSellers
                ProductData={productData}
                addToCart={this.handleBuyNow}
                cpid={this.props.cpid}
                pid={this.props.pid}
              />
              {/* Varient Module */}
              <div>
                {(ProductImges && ProductImges.length > 0 && productData) ||
                  (productData &&
                    productData.variants &&
                    productData.variants.length > 0) ? (
                  <Variations
                    ProductImges={ProductImges}
                    handleColorSelection={this.handleColorSelection}
                    handleSizeSelection={this.handleSizeSelection}
                    handleThumbnailHover={this.handleThumbnailHover}
                    currentImage={currentImage}
                    // activeCapacity={activeCapacity}
                    productName={productData.productName}
                    ProductData={productData}
                    setupDefaultVariants={this.setupDefaultVariants}
                    locale={locale}
                    cartProducts={this.props.cartProducts}
                  />
                ) : (
                  ""
                )}
              </div>

              {/* Btn Module */}
              <div className="add_cartbtn mt-3">
                {productData && productData.isStoreClose ? (
                  ""
                ) : ProductLoad ? (
                  productData && productData.outOfStock ? (
                    <div className="row">
                      <div className="col-10 text-center">
                        <Button
                          variant="contained"
                          color="secondary"
                          className={classes.notifyBtn}
                          style={{ width: "100%" }}
                            onClick={this.handleModel.bind(
                              this,
                              productData
                          )}
                          // onClick={this.handleNotifyMe.bind(
                          //   this,
                          //   productData
                          // )}
                        >
                          {locale.notifyMe}
                        </Button>
                        <p className="notifyMsg">{locale.notifyStockMsg}</p>
                      </div>
                    </div>
                  ) : (
                    <div className="row align-items-center">
                      {currentProductQty && currentProductQty.value > 0 ? (
                        // <div className="pr-0 col-3">
                        //   <form className={classes.root} autoComplete="off">
                        //     {cartQtyDropDown}
                        //   </form>
                        // </div>
                        <div className="quantity_module">
                          <div
                            className="Minus"
                            onClick={() =>
                              this.handleAddItemCart(
                                productData,
                                2,
                                0,
                                currentProductQty.value
                              )
                            }
                          >
                            {" "}
                            -{" "}
                          </div>
                          <div className="number">
                            {currentProductQty.value}
                          </div>
                          <div
                            className="Plus"
                            onClick={() =>
                              this.handleAddItemCart(
                                productData,
                                2,
                                1,
                                currentProductQty.value
                              )
                            }
                          >
                            +
                          </div>
                        </div>
                      ) : (
                        ""
                      )}

                      <div
                        className={
                          currentProductQty && currentProductQty.value > 0
                            ? "col-auto pl-0"
                            : "col-auto"
                        }
                      >
                        {addToCartBtn}
                      </div>
                      <div className="col-auto px-0 product_btn">
                        {this.props.localFavOptionenable ? (
                          <Button
                            variant="contained"
                            color="secondary"
                            className={classes.productBtn}
                            onClick={this.addToFavorite.bind(this, productData)}
                            >

                            {this.props.localFavOption ? (
                              <a
                                className="favoriteBtn"
                                
                              >
                                <img src={FAVED_PRODUCT} style={{ width: "1.317vw" }} alt=""/>
                              </a>
                            ) : (
                              <a
                                className="favoriteBtn"
                              >
                                <img src={FAV_PRODUCT} style={{ width: "1.317vw" }} alt=""/>
                              </a>
                            )}
                            <p className="m-0 pl-2" style={{ color: "black", fontWeight: "700" }}>WISHLIST</p>
                          </Button>
                        ) : (
                          <Button
                            variant="contained"
                            color="secondary"
                            className={classes.productBtn}
                            onClick={this.addToFavorite.bind(this, productData)}
                          >
                            {productData.isFavourite ? (
                              <a
                                className="favoriteBtn"
                              >
                                <img src={FAVED_PRODUCT} style={{ width: "1.317vw" }} alt=""/>
                              </a>
                            ) : (
                              <a
                                className="favoriteBtn"
                              >
                                <img src={FAV_PRODUCT} style={{ width: "1.317vw" }} alt=""/>
                              </a>
                            )}
                            <p className="m-0 pl-2" style={{ color: "black", fontWeight: "700" }}>WISHLIST</p>
                          </Button>
                        )}
                      </div>
                    </div>
                  )
                ) : (
                  ""
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Cart Drawer Module */}
        {this.state.cartOpen && <CartDrawer open={this.state.cartOpen} onClose={this.handleCart}>
          <CartIndex
            myCart={this.props.myCart}
            onClose={this.handleCart}
            cartProducts={cartProducts}
          />
        </CartDrawer>}

        {/* Web Auth Model */}
        <Authmodals onRef={(ref) => (this.AuthRef = ref)} />
         {/* Notify Me Model */}
         {this.state.notifyModel && <Model open={this.state.notifyModel} onClose={this.handleModel}>
          <NotifyModel
            userProfileData={this.props.userProfileData}
            closeModel={this.handleModel}
            ProductData={this.state.selectedProduct}
            addTocart="a"
            showSnackbar={this.showSnackbar}
            // showSnackbar={this.props.showSnackbar}
          />
        </Model>}
        <style jsx>{`
          .product_container {
            width: 75vw;
            height: auto;
            padding: 30px 20px;
          }

          .add_cartbtn {
            // position: absolute;
            // bottom: 0;
            width: 100%;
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

          .popoverSocialIcon :global(.MuiPopover-paper){
            margin-top: 20px;
          }

          .product_dec {
            margin: 15px 0 7px;
            font-size: 0.856vw;
            display: -webkit-box;
            -webkit-line-clamp: 3;
            -webkit-box-orient: vertical;
            overflow: hidden;
            text-overflow: ellipsis;
          }
          .product_dec :global(ul) {
            padding-left:15px!important;
          }

          .product_smallimg {
            list-style: none;
            padding: 0;
            margin: 0;
            cursor: pointer;
          }

          .product_name {
            font-size: 1.251vw;
            //font-weight: 700;
            display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
          text-overflow: ellipsis;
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
            justify-content: space-around;
            width: 9.875vw;
            border: 1px solid #999;
            height: 45px;
            align-items: center;
            border-radius: 24px;
            margin-right: 16px;
        }
          .close_btnproduct {
            position: absolute;
            right: -25px;
            z-index: 9999;
            cursor: pointer;
          }

          :global(.product_btn > button) {
            width: 100%;
          }

          .product_btn a {
            color: ${BLACK_COLOR} !important;
            text-decoration: none;
          }

          .main_img {
            height: 430px !important;
            max-height: 430px !important;
            right: 0;
            max-width: 100% !important;
            transition: opacity 0.5s linear;
            opacity: 1;
            margin: auto;
            z-index: 0;
            width: 100%;
            object-fit: contain;
          }

          .brand_name {
            font-size: 0.922vw;
            text-transform: uppercase;
            color: ${THEME_COLOR};
          }

          .product_smallimg > li {
            margin-bottom: 10px;
          }

          :global(.MuiDialog-paperWidthSm) {
            max-width: inherit !important;
            overflow-y: inherit !important;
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

export default connect(
  mapStateToProps,
  null
)(withStyles(styles)(QuickProductLook));
