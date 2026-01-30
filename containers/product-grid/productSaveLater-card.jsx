import React, { useState, useEffect } from "react";
import _JSXStyle from "styled-jsx/style";
import { connect } from "react-redux";
import dynamic from "next/dynamic";
import Rating from "react-rating";
import { useDispatch } from "react-redux";

// Wrapper Components
import Wrapper from "../../hoc/wrapper";

// Assets && Color
import {
  WHITE_COLOR,
  THEME_COLOR,
  PLACE_HOLDER,
  PLACE_HOLDER2,
  Ecom_Yellow_Star,
  Ecom_Copy,
  CROSS_PLP_ICON,
  CORRECT_PLP_ICON,
  BLACK_COLOR,
  GREY_VARIANT_5,
  GREY_VARIANT_9,
  Selected_Heart,
  DeleteIcon,
} from "../../lib/config";

// Imported Components
import CustomLink from "../../components/link/link";
import AddCartButton from "../cart/buttons/add-to-cart";
import { inCartPDP } from "../../lib/cart/inCart";
import { isUserLoggedIn } from "../../lib/user-actions/isUserLoggedIn";
// import "../../public/scss/product-list.scss";
import Snackbar from "../../components/snackbar-new/snackbar";
import { convertToFloat } from "../../lib/math/convertToFloat";
import { getDiscount } from "../../lib/product/product";
const Model = dynamic(() => import("../../components/model/model"));
const NotifyModel = dynamic(() => import("../pdp-sections/mobile/notify-model"));
import Fade from "react-reveal/Fade";
import { itemAddedtoCart, productStock } from "../../redux/actions/cart/cart";
import Button from "../../components/button/button";
import { manageUserCart } from "../../lib/cart/cart-operation";
const CircularProgress =  dynamic(() => import("@material-ui/core/CircularProgress"));
import { getProduct } from "../../services/products";
const QuickProductLook =  dynamic(() => import("./product-quicklook"));
import { analytics_addToCart } from "../../components/Pixel/Google-Analytics";

const ProductSaveLaterGrid = (props) => {
  const {
    name,
    childProductId,
    centralProductId,
    TotalStarRating,
    images,
    brandName,
    cardStyle,
    finalPriceList,
    currencyCode,
    discountType,
    showRemoveIcon,
    onRemove,
    product,
    modelImage,
    hightlight,
    similarItem,
    colourCount,
    colourData,
    recentView,
    detailDescription,
    variantData,
    tabwidth,
    handleMoveToCart,
    handleDeleteProduct
  } = props;




  let webSetting = {
    slidesToShow: 1,
    dots: true,
    lazyLoad: false,
    initialSlide: 0,
    infinite: true,
    autoplay: true,
    speed: 500,
    slidesToScroll: 1,
    adaptiveHeight: true,
    arrows: true,
    pauseOnHover: false,
  };

  const dispatch = useDispatch();
  let showPrice = true || isUserLoggedIn();
  const [notifyModel, setModel] = useState(false);
  const [isVariant, setIsVariant] = useState(false);
  const [selectVarient, setSelectVarient] = useState(false);
  const [productVarient, setProductVarient] = useState(product);
  const [slider, setSlider] = useState(false);
  const [sizeVarient, setSizeVarient] = useState([]);
  const [isDisabled, setisDisabled] = useState(true);
  const [btnText, setbtnText] = useState("ADD TO CART");
  const [itemAddedCart, setitemAddedCart] = useState({});
  const [showColor, setshowColor] = useState(false);
  const [isFavouriteLocal, setIsFavouriteLocal] = useState(false);
  const [showProduct, setshowProduct] = useState(false);
  const [productData, setproductData] = useState({});
  const [productreview, setproductreview] = useState({});
  const [loader, setloader] = useState(false);
  const [notifyProduct, setnotifyProduct] = useState({});

  useEffect(() => {
    checkProductQuntity();
  }, [productVarient["childProductId"]]);

  useEffect(() => {
    checkProductQuntity();
  }, [props.cartProducts]);

  // Close Product Added to cart Sucess Module
  const closeSuccessCart = () => {
    dispatch(itemAddedtoCart(false));
  };

  // Check Product in cart or not
  const checkProductQuntity = () => {
    let productQty = {};

    inCartPDP(productVarient["childProductId"], props.cartProducts) >= 0
      ? (productQty =
        props.cartProducts[
          inCartPDP(productVarient["childProductId"], props.cartProducts)
        ]?.quantity)
      : {};

    setitemAddedCart(productQty);
  };

  const handleModel = (product) => {
    setnotifyProduct(product);
    setModel(!notifyModel);
  };

  // Get Varients Details if it is avaiable and open drawer
  const handleVariants = (varients) => {
    setIsVariant((variant) => !variant);
    setSizeVarient(varients);
  };

  // Close Varient Module
  const closeVarient = () => {
    setIsVariant(false);
  };

  useEffect(() => {
    if (isVariant == true) {
      sizeVarient?.length > 0 &&
        sizeVarient.map((data, index) => {
          // data.childProductId == childProductId
          index == 0 ? handleSelectVarient(data) : "";
        });
    }
  }, [isVariant]);

  // Select Varient Module from drawer
  const handleSelectVarient = (data) => {
    setSelectVarient(data?.size);
    setProductVarient({ ...productVarient, ...data });
    setisDisabled(false);
  };

  // Function for the Notification (Snakbar)
  const handleSnackbarClose = () => {
    dispatch(productStock(false));
  };

  // Show Hover in/out Slider Module
  const handleQuickView = () => {
    // setloader(true);
    setSlider(true);

    // setTimeout(() => {
    //   setloader(false);
    // }, 500);
  };

  // Close Hover in/out Slider Module
  const closeQuickView = () => {
    setSlider(false);
  };

  // PDP Path
  const handlePdpRoute = (data) => {
    return (
      `/product/${data.name
        ?.replace(/\//g, "-")
        .replace(/#/g, "%23")}?pid=${data.childProductId}`
        .replace(/%20/g, "")
        .replace(/,/g, "")
        .replace(/ /g, "-") + `&cpid=${data.centralProductId}`
    );
  };

  // ADD TO CART Module
  const addToCart = (
    event,
    operationType,
    product,
    myCart,
    newQty,
    callback
  ) => {
    event.preventDefault();
    event.stopPropagation();

    let finalQty =
      product.mouData && product.mouData.mouQty ? product.mouData.mouQty : 1;

    if (itemAddedCart?.value > 0) {
      manageUserCart(event, 1, product, myCart, itemAddedCart?.value, callback);
    } else {
      manageUserCart(event, operationType, product, myCart, finalQty, callback);
    }

    handleSelectVarient({});
    setbtnText("ADDED TO CART");
    setisDisabled(true);

    setTimeout(() => {
      setbtnText("ADD TO CART");
      handleVariants("");
      // dispatch(itemAddedtoCart(false));
    }, 1100);
  };


  // Close Color module onHover
  const closeColor = () => {
    setshowColor(false);
  };

  // Show Color module onHover with Product data
  const handlesetColor = (product) => {
    setshowColor(true);
  };
  // const setupDefaultVariants = (ProductData) => {
  //   let selectedColorVariant;
  //   let selectedSizeVariant;

  //   let finalUnitsArray = ProductData
  //     ? ProductData.variants && ProductData.variants.length > 0
  //       ? ProductData.variants
  //       : ProductData.linkToUnit || []
  //     : null;

  //   finalUnitsArray &&
  //     finalUnitsArray.map((variant, variantIndex) => {
  //       if (variant.isPrimary) {
  //         selectedColorVariant = variant;

  //         if (variant.sizeData && variant.sizeData.length > 0) {
  //           variant.sizeData.map((size, sizeIndex) => {
  //             if (size.isPrimary) {
  //               selectedSizeVariant = size;
  //             }
  //           });
  //         }
  //       }
  //     });

  //   // this.setState({
  //   //   selectedColorVariant: selectedColorVariant,
  //   //   selectedSizeVariant: selectedSizeVariant,
  //   // });
  //   setSelectedColorVariant(selectedColorVariant);
  //   setSelectedSizeVariant(selectedSizeVariant);

  // };
  // PDP Page API Call and Show a Model
  const handleQuickModel = async (product) => {
    const getProductServices = await import("../../services/products")
    getProductServices.getProduct(product._id, product.centralProductId)
      .then((data) => {
        setshowProduct(true);
        setproductData(
          data &&
            data.data &&
            data.data.data &&
            data.data.data.productData &&
            data.data.data.productData.data &&
            data.data.data.productData.data[0]
            ? data.data.data.productData.data[0]
            : {}
        );
        setproductreview(
          data && data.data && data.data.data && data.data.data.review
            ? data.data.data.review
            : {}
        );
      })
      .catch((err) => {
        setshowProduct(false);
        setproductData({});
        setproductreview({});
      });
  };

  // Close Product Quick Look
  const closeproductView = () => {
    setshowProduct(false);
  };

  // Color PDP Path
  const handleColorRoute = (data) => {
    return (
      `/product/${name?.replace(/\//g, "-").replace(/#/g, "%23")}?pid=${data.childProductId
        }`
        .replace(/%20/g, "")
        .replace(/,/g, "")
        .replace(/ /g, "-") + `&cpid=${data.centralProductId}`
    );
  };

  // Change Color and Varient get New Data & Render in UI module
  const handleVarient = (childProductId, centralProductId) => {
    getProduct(childProductId, centralProductId)
      .then((data) => {
        setproductData(
          data &&
            data.data &&
            data.data.data &&
            data.data.data.productData &&
            data.data.data.productData.data &&
            data.data.data.productData.data[0]
            ? data.data.data.productData.data[0]
            : {}
        );
        setproductreview(
          data && data.data && data.data.data && data.data.data.review
            ? data.data.data.review
            : {}
        );
      })
      .catch((err) => {
        setproductData({});
        setproductreview({});
      });
  };

  const isVarient = selectVarient ? false : product.variantCount;
  const isTabView = tabwidth > 1000 && tabwidth < 1280 ? true : false;
    
  
  return (
    <Wrapper>
      {/* Table View Module */}
      {props.arrowView ? (
        <div className="col-12 my-4 pb-4 border-bottom">
          <div className="row">
            <div className="col-3 cursor_pointer">
              <CustomLink
                href={`/product/${name
                  ?.replace(/\//g, "-")
                  .replace(
                    /#/g,
                    "%23"
                  )}?pid=${childProductId}&cpid=${centralProductId}`}
                as={
                  `/product/${name
                    ?.replace(/\//g, "-")
                    .replace(/#/g, "%23")}?pid=${childProductId}`
                    .replace(/%20/g, "")
                    .replace(/,/g, "")
                    .replace(/ /g, "-") + `&cpid=${centralProductId}`
                }
              >
                <img
                  src={PLACE_HOLDER
                  }
                  width="100%"
                  height="100%"
                  style={{
                    objectFit: "contain",
                  }}
                  alt=""
                />
              </CustomLink>
            </div>
            <div className="col-6">
              <div className="brand_name cursor_pointer">{brandName}</div>
              <CustomLink
                href={`/product/${name
                  ?.replace(/\//g, "-")
                  .replace(
                    /#/g,
                    "%23"
                  )}?pid=${childProductId}&cpid=${centralProductId}`}
                as={
                  `/product/${name
                    ?.replace(/\//g, "-")
                    .replace(/#/g, "%23")}?pid=${childProductId}`
                    .replace(/%20/g, "")
                    .replace(/,/g, "")
                    .replace(/ /g, "-") + `&cpid=${centralProductId}`
                }
              >
                <h6 className="product_name cursor_pointer my-1">
                  {name}
                </h6>
              </CustomLink>
              <div className="arrow_rating">
                <Rating
                  emptySymbol="fa fa-star-o fa-2x"
                  fullSymbol="fa fa-star fa-2x"
                  initialRating={TotalStarRating ? TotalStarRating : 0}
                  readonly={"true"}
                />
                <span>
                  {convertToFloat(TotalStarRating ? TotalStarRating : 0, 1)}
                </span>
              </div>
              <div className="my-2">
                {/* <Button className="quick_btn">Quick View</Button> */}
                <Button
                  className="similiar_btn"
                  onClick={() => props.handleSimilarProduct(centralProductId)}
                >
                  Similar Products
                </Button>
              </div>

              {hightlight && hightlight.length > 0 ? (
                hightlight.map((data, index) => (
                  <div className="product_dec">
                    <p key={index}>- {data}</p>{" "}
                  </div>
                ))
              ) : (
                <div className="product_dec">
                  <p>- {detailDescription}</p>{" "}
                </div>
              )}
            </div>

            <div className="col-3">
              <div className="row justify-content-end">
                <div className="col-12">
                  <div className="product_Mprice">
                    {currencyCode}{" "}
                    {convertToFloat(finalPriceList?.finalTotal, 2)}
                  </div>
                  {convertToFloat(finalPriceList?.offerDiscount, 2) > 0 ? (
                    <div>
                      {convertToFloat(finalPriceList?.offerDiscount, 2) > 0 ? (
                        <span className="product_Mbase">
                          {currencyCode}{" "}
                          {convertToFloat(finalPriceList?.unitPrice, 2)}
                        </span>
                      ) : (
                        ""
                      )}
                      <span className="product_Mdiscount">
                        {getDiscount(
                          finalPriceList,
                          currencyCode,
                          discountType
                        ) ? (
                          <p className="itemofferTag">
                            (
                            {getDiscount(
                              finalPriceList,
                              currencyCode,
                              discountType
                            )}
                            ){" "}
                          </p>
                        ) : (
                          ""
                        )}
                      </span>
                    </div>
                  ) : (
                    ""
                  )}

                  <div className="pt-2">
                    <AddCartButton
                      childProductId={childProductId}
                      parentProductId={centralProductId}
                      product={{
                        ...product,
                        ...productVarient,
                        variantCount: isVarient,
                      }}
                      handleVariants={handleVariants}
                      handleSelectVarient={handleSelectVarient}
                      itemAddedCart={itemAddedCart}
                      gridView={true}
                      showRemoveIcon={props.showRemoveIcon}
                      handleWishList={props.handleWishList}
                    />
                  </div>

                  {/* Varient Drawer Module */}
                  {isVariant ? (
                    <Fade bottom>
                      <div className="variant_data_container_table">
                        <div className="variant_data col-12">
                          <div className="varient_header border-bottom">
                            <h6>Select Size</h6>
                          </div>
                          {sizeVarient && sizeVarient.length > 0
                            ? sizeVarient.map((data, index) => (
                              <div
                                className="row border_bottom align-items-center"
                                key={index}
                                onClick={
                                  data.outOfStock
                                    ? ""
                                    : () => handleSelectVarient(data)
                                }
                              >
                                <div
                                  className={
                                    data.outOfStock ? "col-4" : "col-9"
                                  }
                                >
                                  <p
                                    className={
                                      selectVarient == data.size
                                        ? "Svarient_size"
                                        : "varient_size"
                                    }
                                  >
                                    {data.size}
                                  </p>
                                </div>
                                <div
                                  className={
                                    data.outOfStock
                                      ? "col-8 pl-0 text-right"
                                      : "col-3 text-right"
                                  }
                                >
                                  {data.outOfStock ? (
                                    <Wrapper>
                                      <span className="product_soldout">
                                        Sold Out
                                      </span>
                                      <span
                                        className="product_notifyme"
                                        onClick={() => handleModel(product)}
                                      >
                                        Notify Me
                                      </span>
                                    </Wrapper>
                                  ) : selectVarient == data.size ? (
                                    <img
                                      src={CORRECT_PLP_ICON}
                                      width="20px"
                                      alt="Checked Icon"
                                      className="checked_icon"
                                    />
                                  ) : (
                                    ""
                                  )}
                                </div>
                              </div>
                            ))
                            : ""}
                        </div>

                        {/* btn Module */}
                        <div
                          className="col-12 text-center my-3 varient_drawer"
                        // onClick={handleVariants}
                        >
                          <Button
                            className="varient_btn"
                            disabled={isDisabled}
                            style={{ opacity: isDisabled ? "0.5" : "1" }}
                            onClick={(event) =>
                              addToCart(
                                event,
                                0,
                                productVarient,
                                props.myCart,
                                1,
                                props.dispatch
                              )
                            }
                          >
                            {props.cartLoading &&
                              props.addCartProductId ==
                              product.centralProductId ? (
                              <CircularProgress size={24} />
                            ) : (
                              btnText
                            )}
                          </Button>

                          <img
                            src={CROSS_PLP_ICON}
                            width="30px"
                            className="ml-2"
                            onClick={closeVarient}
                            alt=""
                          />
                        </div>
                      </div>
                    </Fade>
                  ) : (
                    ""
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div
          className={
            similarItem
              ? props.extraClass
                ? props.extraClass
                : "col-6"
              : props.recentCss
                ? "boxIneerCsss product_item"
                : " product_item"
          }
          style={cardStyle ? { ...cardStyle } : {}}
        >
          {/* {showRemoveIcon ? (
            <a
              style={{
                position: "absolute",
                right: "15px",
                top: "15px",
                zIndex: 9,
                color: RED_COLOR,
                fontSize: "22px",
              }}
              title={"Remove product from wishlist"}
              className={"removeWishlist"}
              onClick={() => onRemove(product)}
            >
              <i className="fa fa-minus-circle" aria-hidden="true"></i>
            </a>
          ) : (
            ""
          )} */}

          {/* Card View Module */}
          <div className="itemProductInner">
            <div className="product_card">
              <div>
                <div
                  className="product_image"
                  onMouseOver={
                    recentView
                      ? ""
                      : !props.isMobileView
                        ? images
                          ? (e) => handleQuickView(e, product)
                          : ""
                        : ""
                  }
                  onMouseLeave={
                    recentView
                      ? ""
                      : !props.isMobileView
                        ? images
                          ? closeQuickView
                          : ""
                        : ""
                  }
                >
                  {slider ? (
                    <div className="slick_bannerArrow">
                      {loader ? (
                        <div className="slider_loading">
                          <CircularProgress
                            size={24}
                            style={{ color: WHITE_COLOR }}
                          />
                        </div>
                      ) : (
                        ""
                      )}

                      {/* <CustomSlider settings={webSetting}>
                        {images &&
                          images.map((item, index) => (
                            <a href={handlePdpRoute(product)}>
                              <img
                                key={index}
                                src={
                                  item
                                    ? item.extraLarge ||
                                      item.large ||
                                      item.medium ||
                                      PLACE_HOLDER2
                                    : PLACE_HOLDER2
                                }
                                onError={(e) => {
                                  e.target.onerror = null;
                                  e.target.src = PLACE_HOLDER2;
                                }}
                                alt={item ? item.altText : name}
                                width={"100%"}
                                height={"330px"}
                              />
                            </a>
                          ))}
                        {
                        modelImage &&
                        modelImage[0] &&
                        modelImage[0].extraLarge != images &&
                        images[0] &&
                        images[0].extraLarge ? (
                          <a href={handlePdpRoute(product)}>
                            <img
                              key={""}
                              src={PLACE_HOLDER2}
                              onError={(e) => {
                                e.target.onerror = null;
                                e.target.src = PLACE_HOLDER2;
                              }}
                              alt={name}
                              width={"100%"}
                              height={"330px"}
                            />
                          </a>
                        ) : (
                          ""
                        )}
                      </CustomSlider> */}
                      <CustomLink
                        href={`/product/${name
                          ?.replace(/\//g, "-")
                          .replace(
                            /#/g,
                            "%23"
                          )}?pid=${childProductId}&cpid=${centralProductId}`}
                        as={
                          `/product/${name
                            ?.replace(/\//g, "-")
                            .replace(/#/g, "%23")}?pid=${childProductId}`
                            .replace(/%20/g, "")
                            .replace(/,/g, "")
                            .replace(/ /g, "-") + `&cpid=${centralProductId}`
                        }
                      >
                        {/* <a href={handlePdpRoute(product)}> */}
                        <img
                          src={
                            images
                              ? images.extraLarge ||
                              images.large ||
                              images.medium ||
                              PLACE_HOLDER2
                              : PLACE_HOLDER2
                          }
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = PLACE_HOLDER2;
                          }}
                          alt={images ? images.altText : name}
                          width={"100%"}
                          height={"330px"}
                        />
                        {/* </a> */}
                      </CustomLink>
                    </div>
                  ) : (
                    <CustomLink
                      href={`/product/${name
                        ?.replace(/\//g, "-")
                        .replace(
                          /#/g,
                          "%23"
                        )}?pid=${childProductId}&cpid=${centralProductId}`}
                      as={
                        `/product/${name
                          ?.replace(/\//g, "-")
                          .replace(/#/g, "%23")}?pid=${childProductId}`
                          .replace(/%20/g, "")
                          .replace(/,/g, "")
                          .replace(/ /g, "-") + `&cpid=${centralProductId}`
                      }
                    >
                      <a href={handlePdpRoute(product)}>
                        <img
                          src={
                            images
                              ? images.extraLarge ||
                              images.large ||
                              images.medium ||
                              PLACE_HOLDER2
                              : PLACE_HOLDER2
                          }
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = PLACE_HOLDER2;
                          }}
                          alt={images ? images.altText : name}
                          width={"100%"}
                          height={"330px"}
                        />
                      </a>
                    </CustomLink>
                  )}

                  {/* Rating Module */}
                  {TotalStarRating && TotalStarRating > 0 ?
                    <div className="product_rating_container">
                      <div className="d-flex align-items-center product_rating justify-content-center mt-2">
                        <p className="rating_module">
                          {" "}
                          {convertToFloat(
                            TotalStarRating ? TotalStarRating : 0,
                            1
                          )}
                        </p>
                        <img src={Ecom_Yellow_Star} className="ml-1" width={13} alt=""/>
                      </div>
                    </div>
                    : ""}
                  {/* Quick Look Model */}
                  {similarItem || recentView ? (
                    ""
                  ) : slider || isTabView ? (
                    <button
                      className="quick_btn"
                      onClick={() => handleQuickModel(product)}
                    >
                      Quick Look
                    </button>
                  ) : (
                    ""
                  )}

                  {/* Similar Item Module */}
                  {
                    props.storeProfile || similarItem || recentView ? "" :
                      <div
                        className="variants_container"
                        onClick={() =>
                          props.handleSimilarProduct(centralProductId)
                        }
                      >
                        <div className="variant_item">
                          <div className="d-flex justify-content-center align-items-center h-100">
                            <div className="variants_img d-flex align-items-center">
                              {props.loading &&
                                props.SelectedparentProductId == centralProductId ? (
                                <CircularProgress size={24} />
                              ) : (
                                <img src={Ecom_Copy} alt=""/>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                  }
                </div>

                <div
                  className="product_details"
                  onMouseOver={() => handlesetColor(product)}
                  onMouseLeave={closeColor}
                >
                  {/* brand Name Module */}
                  {brandName ? (
                    <p className="itemProductCategory">{brandName}</p>
                  ) : (
                    <p className="pb-4" />
                  )}

                  {/* Product Name Module */}

                  <a
                    href={`/product/${name
                      ?.replace(/\//g, "-")
                      .replace(
                        /#/g,
                        "%23"
                      )}?pid=${childProductId}&cpid=${centralProductId}`}
                    as={
                      `/product/${name
                        ?.replace(/\//g, "-")
                        .replace(/#/g, "%23")}?pid=${childProductId}`
                        .replace(/%20/g, "")
                        .replace(/,/g, "")
                        .replace(/ /g, "-") + `&cpid=${centralProductId}`
                    }
                    style={{ color: "black", textDecoration: "none" }}
                  >
                    <Wrapper>
                      <p className="itemName  w-100">
                        <span data-tip={name}>{name}</span>
                      </p>

                      {recentView
                        ? variantData && variantData.length > 0
                          ? variantData.map((varient, varientIndex) => (
                            <span className="cartProductAttrs">
                              <span className="attriName">
                                {varient.attrname}
                              </span>{" "}
                              : <span>{varient.value}</span>{" "}
                              {varientIndex < variantData.length - 1 ? (
                                <span className="roundSeperator"></span>
                              ) : (
                                ""
                              )}{" "}
                            </span>
                          ))
                          : ""
                        : ""}
                    </Wrapper>
                  </a>

                  {/* Price Module */}
                  {showPrice ? (
                    <div className="col-12">
                      <div className="row pt-1 align-items-center ProdcatHeight">
                        <div className="col-12 p-0">
                          <p className="m-0 product_price row">
                            <span className="col-auto p-0">
                              {currencyCode}{" "}
                              {convertToFloat(
                                finalPriceList?.taxableAmount,
                                2
                              )}{" "}
                            </span>
                            {convertToFloat(finalPriceList?.offerDiscount, 2) >
                              0 ? (
                              <span className="col-auto product_price_before px-2">
                                {currencyCode}
                                {convertToFloat(finalPriceList?.unitPrice, 2)}
                              </span>
                            ) : (
                              ""
                            )}

                            {/* <div className="col-auto p-0 webdiscount_price">
                                  {product?.offerDetails?.offerType == 0 ? (
                                    <span>
                                      {product?.offerDetails?.offerType == 0 &&
                                        product?.offerDetails?.offerValue > 0 ? (
                                        <span>
                                          Flat {currencyCode}{" "}
                                          {convertToFloat(
                                            product?.offerDetails?.offerValue,
                                            2
                                          )}
                                        </span>
                                      ) : (
                                        ""
                                      )}
                                    </span>
                                  ) : product?.offerDetails?.offerType > 0 &&
                                    parseFloat(product?.accounting?.unitPriceWithTax
                                    ) >
                                    parseFloat(
                                      product?.accounting?.finalTotal
                                    ) ? (
                                    <span>
                                      {product?.offerDetails?.offerValue}%
                                      off
                                    </span>
                                  ) : (
                                    ""
                                  )}
                            </div> */}

                            {/* {getDiscount(
                              finalPriceList,
                              currencyCode,
                              discountType
                            ) ? (
                              <div className="col-12 p-0">
                                <p className="itemofferTag">
                                  (
                                  {getDiscount(
                                    finalPriceList,
                                    currencyCode,
                                    discountType
                                  )}
                                  ){" "}
                                </p>
                              </div>
                            ) : (
                              ""
                            )} */}

                            <div className="webdiscount_price">
                              {product?.offerDetails?.offerType == 0 ? (
                                <span>
                                  {product?.offerDetails?.offerType == 0 &&
                                    product?.offerDetails?.offerValue > 0 ? (
                                    <span>
                                      Flat {currencyCode}{" "}
                                      {product.accounting.currencyCode}{" "}
                                      {convertToFloat(
                                        product?.offerDetails?.offerValue,
                                        2
                                      )}&nbsp;OFF
                                    </span>
                                  ) : (
                                    ""
                                  )}
                                </span>
                              ) : product?.offerDetails?.offerType > 0 &&
                                parseFloat(product?.accounting?.unitPriceWithTax) > parseFloat(product?.accounting?.subTotal) ? (
                                // product?.offerDetails?.offerValue > 0 ? (
                                <span>
                                  {product.accounting.currencyCode}{" "}
                                  {product?.offerDetails?.offerValue}%
                                  off
                                </span>
                              ) : (
                                ""
                              )}
                          </div>
                          </p>
                        </div>
                        <div className="col-3 pl-0 pr-1 d-flex justify-content-end">
                          {/* {showColor ? ( */}
                          {colourData && colourData.length > 0
                            ? colourData.map((data, index) => (
                              <a href={handleColorRoute(data)}>
                                <div
                                  key={index}
                                  style={{
                                    width: "0",
                                    height: "0",
                                    border: `1px solid #000`,
                                    borderRadius: "20px",
                                    background: data.rgb,
                                    padding: "5px",
                                    marginLeft: "7px",
                                  }}
                                />
                              </a>
                            ))
                            : ""}
                          {/* ) : (
                            <p className="total_color">
                              {colourCount == 0 ? "" : `${colourCount} Colors`}
                            </p>
                          )} */}
                        </div>
                      </div>
                    </div>
                  ) : (
                    ""
                  )}
                </div>

                {/* Cart Module */}
                {isVariant || recentView ? (
                  ""
                ) : (
                  <div className="col-12 p-0">
                    <div className="col-12 p-0 btn_module">
                      <div className="pr-2 w-100">
                        <div className="addBtnClass" onClick={() => {
                            analytics_addToCart(product)
                            handleMoveToCart(product)
                          }}>
                          MOVE TO CART
                        </div>
                      </div>
                      <div className="pl-2 delete_icon">
                        {!isUserLoggedIn() ? (
                          <img src={DeleteIcon} width="" height="" className="deleteLogo" alt=""/>
                        ) : isFavouriteLocal ? (
                          <img
                            src={Selected_Heart}
                            width=""
                            height=""
                            alt=""
                          />
                        ) : (
                          <img src={DeleteIcon} className="deleteLogo" height="" onClick={() => handleDeleteProduct(product)} alt=""/>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* Varient Drawer Module */}
                {isVariant ? (
                  <Fade bottom>
                    <div className="variant_data_container">
                      <div className="variant_data col-12">
                        <div className="varient_header border-bottom">
                          <h6>Select Size</h6>
                        </div>
                        {sizeVarient && sizeVarient.length > 0
                          ? sizeVarient.map((data, index) => (
                            <div
                              className="row border_bottom align-items-center"
                              key={index}
                              onClick={
                                data.outOfStock
                                  ? ""
                                  : () => handleSelectVarient(data)
                              }
                            >
                              <div
                                className={
                                  data.outOfStock ? "col-4" : "col-9"
                                }
                              >
                                <p
                                  className={
                                    selectVarient == data.size
                                      ? "Svarient_size"
                                      : "varient_size"
                                  }
                                >
                                  {data.size}
                                </p>
                              </div>
                              <div
                                className={
                                  data.outOfStock
                                    ? "col-8 pl-0 text-right"
                                    : "col-3 text-right"
                                }
                              >
                                {data.outOfStock ? (
                                  <Wrapper>
                                    <span className="product_soldout">
                                      Sold Out
                                    </span>
                                    <span
                                      className="product_notifyme"
                                      onClick={() => handleModel(product)}
                                    >
                                      Notify Me
                                    </span>
                                  </Wrapper>
                                ) : selectVarient == data.size ? (
                                  <img
                                    src={CORRECT_PLP_ICON}
                                    width="20px"
                                    alt="Checked Icon"
                                    className="checked_icon"
                                  />
                                ) : (
                                  ""
                                )}
                              </div>
                            </div>
                          ))
                          : ""}
                      </div>

                      {/* btn Module */}
                      <div
                        className="col-12 text-center my-3 varient_drawer"
                      // onClick={handleVariants}
                      >
                        <Button
                          className="varient_btn"
                          disabled={isDisabled}
                          style={{ opacity: isDisabled ? "0.5" : "1" }}
                          onClick={(event) =>
                            addToCart(
                              event,
                              0,
                              productVarient,
                              props.myCart,
                              1,
                              props.dispatch
                            )
                          }
                        >
                          {props.cartLoading &&
                            props.addCartProductId == product.centralProductId ? (
                            <CircularProgress size={24} />
                          ) : (
                            btnText
                          )}
                        </Button>

                        <img
                          src={CROSS_PLP_ICON}
                          width="30px"
                          className="ml-2"
                          onClick={closeVarient}
                          alt=""
                        />
                      </div>
                    </div>
                  </Fade>
                ) : (
                  ""
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Snakbar for Cart Error */}
      <Snackbar
        type={"error"}
        message={props.outOfstock}
        open={props.cartError}
        onClose={handleSnackbarClose}
      />

      {/* Snakbar for Cart Success */}
      <Snackbar
        type={"success"}
        message={props.outOfstock}
        open={props.cartSucess}
        onClose={closeSuccessCart}
      />

      {/* Notify Model */}
      <Model open={notifyModel} onClose={handleModel}>
        <NotifyModel
          userProfileData={props.userProfileData}
          closeModel={handleModel}
          ProductData={notifyProduct}
        />
      </Model>

      {/* Product Quick Look Model */}
      <Model open={showProduct} onClose={closeproductView}>
        <QuickProductLook
          onClose={closeproductView}
          productData={productData}
          productreview={productreview}
          userProfileData={props.userProfileData}
          locale={props.locale}
          handlePdpRoute={handlePdpRoute}
          handleVarient={handleVarient}
          cpid={centralProductId}
          pid={childProductId}
        />
      </Model>

      <style jsx>
        {`
          .product_rating_container {
            position: absolute;
            top: 0;
            right: 0;
            padding: 5px 10px 0 0;
          }

          .cartProductAttrs {
            margin: 0;
            font-size: 13px;
            text-transform: capitalize;
          }

          .delete_icon{
            border: 1px solid rgb(182, 184, 206);
            border-radius: 20px;
            padding: 8px 8px;
          }

          .deleteLogo{
            padding: 0px 3px;
            width: 17px;
          }

          .btn_module {
            display: flex;
            -webkit-box-align: center;
            align-items: center;
            justify-content: space-between;
          }

          .roundSeperator {
            height: 4px;
            width: 4px;
            background: ${GREY_VARIANT_5};
            display: inline-block;
            border-radius: 50%;
            margin: 2px;
          }
          .ProdcatHeight {
            height:49px;
          }

          :global(.addBtnClass) {
            background: none;
            border: 1px solid #B6B8CE;
            font-size: 0.79vw;
            border-radius: 20px;
            padding: 0.329vw 0.987vw;
            width: 100%;
            height: 2.436vw;
            display: flex;
            align-items: center;
            justify-content: center;
          }

          :global(.addBtnClass:focus) {
            outline: none !important;
          }

          .attriName {
            // font-weight: 500;
            color: ${GREY_VARIANT_9};
            font-size: 12px;
          }

          .brand_name {
            color: #888888;
            font-weight: 100;
            font-size: 12px;
          }

          .product_name {
            font-size: 18px;
            // font-weight: 500;
          }

          .arrow_rating {
            border-radius: 13px;
            font-size: 7px;
          }

          :global(.arrow_rating > span > span) {
            color: #fac917;
            margin-right: 5px;
          }

          .product_Mprice {
            font-size: 19px;
            // font-weight: 500;
            text-align: right;
          }

          .product_Mbase {
            text-decoration: line-through;
            font-size: 14px;
            color: #878787;
          }

          .product_Mdiscount {
            font-size: 14px;
          }
          .boxIneerCsss {
            flex: 0 0 20%;
          }
          .arrow_rating span {
            font-size: 14px;
            padding: 0 10px;
          }

          :global(.similiar_btn) {
            border: 1px solid ${THEME_COLOR};
            font-size: 12px;
            border-radius: 20px;
            padding: 5px 15px;
            width: auto;
            height: 37px;
            color: ${THEME_COLOR};
            background: ${WHITE_COLOR};
          }

          :global(.varient_btn) {
            background: ${THEME_COLOR};
            border: none;
            font-size: 12px;
            border-radius: 20px;
            padding: 5px 15px;
            width: 100%;
            height: 37px;
            color: white;
          }

          .slider_loading {
            position: absolute;
            top: 50%;
            left: 50%;
            z-index: 999;
          }
          :global(.slick_bannerArrow .slick-dots) {
            top: 0px !important;
            width: 100%;
            margin: 0;
            left: 0px;
            list-style: none;
            height: 25px;
            text-align: left !important;
          }
          :global(.slick_bannerArrow .slick-dots li) {
            position: relative;
            display: inline-block;
            width: 15px !important;
            height: 15px !important;
            margin: 0 !important;
            padding: 0;
            cursor: pointer;
          }
          .varient_drawer {
            display: flex;
            align-items: center;
            justify-content: space-around;
          }

          .varient_drawer img {
            cursor: pointer;
          }

          .variants_container {
            position: absolute;
            bottom: 0;
            right: 5px;
            padding-bottom: 10px;
          }

          .quick_btn {
            border-radius: 20px;
            padding: 5px 15px;
            height: 37px;
            color: ${BLACK_COLOR};
            background: ${WHITE_COLOR};
            position: absolute;
            bottom: 10px;
            width: 75%;
            left: 5px;
            border: 1px solid #c2c2c2;
            text-transform: uppercase;
            font-size: 0.856vw;
            //font-weight: 600;
          }

          .varient_header {
            font-size: 17px;
            // font-weight: 500;
            padding-top: 10px;
          }

          .total_color {
            color: #c2c2c2;
            font-size: 13px;
            text-align: center;
          }

          .cursor_pointer {
            cursor: pointer;
          }

          .product_soldout {
            color: red;
            font-size: 0.987vw;
          }

          .product_notifyme {
            margin-left: 10px;
            font-size: 0.987vw;
            text-decoration: underline;
          }

          .variant_data_container {
            position: absolute;
            bottom: -42px;
            right: 0;
            width: -webkit-fill-available;
            box-shadow: 0 3px 10px rgb(0 0 0 / 20%);
            border-radius: 10px;
            z-index: 999;
            background: ${WHITE_COLOR};
          }

          .variant_data_container_table {
            position: absolute;
            bottom: -25vh;
            right: 0px;
            width: -webkit-fill-available;
            box-shadow: rgb(0 0 0 / 20%) 0px 3px 10px;
            border-radius: 10px;
          }

          .product_dec p {
            margin: 10px 0;
            font-weight: 400;
            color: #555;
          }

          :global(.MuiPaper-elevation6) {
            box-shadow: none !important;
          }

          .variant_data {
            height: auto;
            // height: 195px;
            background-color: ${WHITE_COLOR};
          }

          .variant_item {
            width: 40px;
            height: 40px;
            background: ${WHITE_COLOR};
            box-shadow: 0 3px 10px rgb(0 0 0 / 0.2);
            border-radius: 50%;
          }

          .attributes {
          }

          .product_item {
            padding-left: 12px;
            padding-right: 12px;
            padding-top: 12px;
          }

          .webdiscount_price {
            font-size: 0.9vw;
            color: green;
          }

          .variants_img img {
            border-radius: initial !important;
          }

          :global(.slick_bannerArrow > div > .slick-prev) {
            background: transparent;
            border-radius: 50%;
            height: 25px;
            box-shadow: 0 3px 10px rgb(0 0 0 / 0.2);
            width: 25px;
            right: 5px;
            left: 5px;
            box-shadow: none;
            background: black;
          }

          :global(.slick_bannerArrow > div > .slick-next) {
            background: transparent;
            border-radius: 50%;
            height: 25px;
            box-shadow: 0 3px 10px rgb(0 0 0 / 0.2);
            width: 25px;
            right: 5px;
            box-shadow: none;
            background: black;
          }

          :global(.slick_bannerArrow > div > .slick-prev:before) {
            color: ${WHITE_COLOR} !important;
            border-bottom: 1px solid;
            border-left: 1px solid;
            transform: rotate(45deg);
            left: 10px;
            width: 9px;
            height: 9px;
            position: absolute;
            top: 8px;
            content: "" !important;
            opacity: inherit !important;
          }

          :global(.slick_bannerArrow > div > .slick-next:before) {
            border-bottom: 1px solid;
            border-left: 1px solid;
            transform: rotate(-135deg);
            left: 6px;
            width: 9px;
            height: 9px;
            position: absolute;
            top: 8px;
            color: white !important;
            content: "" !important;
            opacity: inherit !important;
          }

          .product_rating {
            background: ${WHITE_COLOR};
            border-radius: 13px;
            width: 54px;
            padding: 5px 7px;
            box-shadow: 1px 1px 1px rgba(0, 0, 0, 0.1);
          }

          .varient_size {
            margin: 0;
            padding: 12px 0;
            font-size: 12px;
          }
          .Svarient_size {
            margin: 0;
            padding: 12px 0;
            font-size: 0.987vw;
            color: ${THEME_COLOR};
          }
          .product_details {
            margin: 5px 0;
          }

          :global(.MuiPaper-elevation24) {
            box-shadow: none;
          }

          :global(.MuiPaper-elevation24) {
            box-shadow: none;
          }

          .product_details p {
            margin-bottom: 0px;
          }

          .itemProductCategory {
            padding: 5px 0 0 0;
          }

          .itemName {
            font-size: 0.987vw;
            //font-weight: 600;
            width: 95% !important;
            height:2.941vw;
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            overflow: hidden;
            text-overflow: ellipsis;
          }

          :global(.itemProductInner) {
            padding: 0px;
            border-radius: 0px;
            box-shadow: none !important;
          }

          .product_price {
            font-size: 16px;
            color: ${BLACK_COLOR};
            //font-weight: 700;
          }

          .border_bottom {
            border-bottom: 1px solid #eef0f2;
          }

          .product_price_before {
            font-size: 14px;
            //font-weight: 600;
            text-decoration: line-through;
            color: ${"#C9CBDD"};
          }

          .rating_module {
            font-size: 12px;
            //font-weight: 600;
            margin: 0px;
          }

          .product_image {
            position: relative;
            width: 100%;
            height: 330px;
          }

          .product_image img {
            object-fit: cover;
            border-radius: 13px;
            object-position: center top;
          }

          .product_card {
            background-color: ${WHITE_COLOR};
          }

          .itemofferTagSec {
            height: 30px;
            margin-bottom: 0;
          }

          .itemofferTag {
            font-size: 12px;
            //font-weight: 600;
            text-transform: uppercase;
            color: ${THEME_COLOR};
            padding: 3px;
            padding-right: 0px;
            background: ${WHITE_COLOR};
          }

          .removeWishlist:hover {
            cursor: pointer;
            transform: scale(1.1);
            transition: 0.3s;
          }

          @media only screen and (max-width: 1200px) {
            .product_item {
              padding-left: 6px;
              padding-right: 6px;
              padding-top: 8px;
            }
          }
        `}
      </style>
    </Wrapper>
  );
};

const mapStateToProps = (state) => {
  return {
    selectedLang: state.selectedLang,
    locale: state.locale,
    menuCategories: state.menuCategories,
    cartProducts: state.cartProducts,
    userProfileData: state.userProfileData,
    outOfstock: state.outOfstock,
    cartError: state.cartError,
    myCart: state.myCart,
    cartLoading: state.cartLoading,
    addCartProductId: state.addCartProductId,
    cartSucess: state.cartSucess,
  };
};

export default connect(mapStateToProps)(ProductSaveLaterGrid);
