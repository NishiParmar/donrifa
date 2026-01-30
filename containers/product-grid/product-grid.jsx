import React, { useState, useEffect } from "react";
import _JSXStyle from "styled-jsx/style";
import { connect } from "react-redux";
import { useDispatch } from "react-redux";
import dynamic from "next/dynamic";
import Router from "next/router";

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
  BLACK_COLOR,
  GREY_VARIANT_5,
  GREY_VARIANT_9,
  FONT_FAMILY, FONT_FAMILY2
} from "../../lib/config";

// Imported Components
const CircularProgress = dynamic(() => import("@material-ui/core/CircularProgress"));
const Model = dynamic(() => import("../../components/model/model"),{ ssr: false });
const NotifyModel = dynamic(() => import("../pdp-sections/mobile/notify-model"),{ ssr: false });
const QuickProductLook = dynamic(() => import("./product-quicklook"),{ ssr: false });
const VariantDrawer = dynamic(() => import("./variant-drawer"),{ ssr: false });
const ProductRowView = dynamic(() => import("./product-rowView"));
const SliderProductView = dynamic(() => import("./slider-product"));
import CustomLink from "../../components/link/link";
import AddCartButton from "../../containers/cart/buttons/add-to-cart";
import { inCartPDP } from "../../lib/cart/inCart";
import { isUserLoggedIn } from "../../lib/user-actions/isUserLoggedIn";
import { convertToFloat } from "../../lib/math/convertToFloat";
import { getDiscount } from "../../lib/product/product";
import { fetchKeyAndGenLink } from "../../lib/cloudfrontImage";
import { manageUserCart } from "../../lib/cart/cart-operation";
import { SHOW_SNACKBAR } from "../../redux/actions/actionTypes";
import { analytics_viewItem } from "../../components/Pixel/Google-Analytics";
import { CountPercentage } from "../../lib/math/convertToFloat";
import { GiveDayfromTime, GiveHourfromTime, GiveMinutesfromTime, GiveSecondfromTime } from "../../lib/date-operation/date-operation";

const ProductGrid = (props) => {
  const {
    productName,
    childProductId,
    parentProductId,
    TotalStarRating,
    images,
    brandName,
    cardStyle,
    finalPriceList,
    currencySymbol,
    discountType,
    onRemove,
    product,
    modelImage,
    similarItem,
    colourData,
    recentView,
    variantData,
    tabwidth,
    productCardCss,
    similarProductItem,
    raffle_details,
  } = props;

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
  const [showProduct, setshowProduct] = useState(false);
  const [productData, setproductData] = useState({});
  const [productreview, setproductreview] = useState({});
  const [loader, setloader] = useState(false);
  const [notifyProduct, setnotifyProduct] = useState({});
  const [localFavOption, setlocalFavOption] = useState(false);
  const [timer, setTimer] = useState("");

  useEffect(() => {
    setInterval(() => {
      let Time = parseInt(Date.now() / 1000);
      setTimer(Time);
    }, 1000);
  }, []);

  useEffect(() => {
    checkProductQuntity();
  }, [productVarient["childProductId"]]);

  useEffect(() => {
    checkProductQuntity();
  }, [props.cartProducts]);

  useEffect(() => {
    setlocalFavOption(Object.keys(productData).length === 0 ? product.isFavourite : productData.isFavourite);
  }, [productData.isFavourite]);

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
    handleCloseVarient();
  };

  useEffect(() => {
    if (isVariant == true) {
      sizeVarient?.length > 0 &&
        sizeVarient.map((data, index) => {
          // data.childProductId == childProductId
          data.childProductId == childProductId ? handleSelectVarient(data) : "";
          // data.isPrimary == true ? handleSelectVarient(data) : "";
        });
    }
  }, [isVariant]);

  // Select Varient Module from drawer
  const handleSelectVarient = (data) => {
    setSelectVarient(data?.size);
    setProductVarient({ ...productVarient, ...data });
    setisDisabled(false);
  };

  const handleCloseVarient = () => {
    setSelectVarient(false);
    setProductVarient({ ...productVarient });
    setisDisabled(true);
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
      `/product/${data.productName
        ?.replace(/\//g, "-")
        .replace("0.5%", "")
        .replace("10%", "")
        .replace("&", '')
        .replace("%", '')
        .replace("+", '')
        .replace(/#/g, "%23")}?pid=${data.childProductId}`
        .replace(/%20/g, "-")
        .replace(/,/g, "")
        .replace(/ /g, "-") + `&cpid=${data.parentProductId}`
    );
  };
  //product In cart Checker
  const checkProductInCart = (product, myCart) => {
    const productID = product.childProductId;

    const productIncart = myCart?.sellers?.find((seller) =>
      seller?.products?.find((product) => product?._id && product._id === productID)
    )

    return productIncart;
  }

  const handleCart = (event, operationType, product, myCart, newQty, callback) => {
    const prodInCart = checkProductInCart(product, myCart);

    if (!prodInCart) {
      addToCart(event, operationType, product, myCart, newQty, callback);
    } else {
      dispatch({
        type: SHOW_SNACKBAR,
        data: {
          message: "Product is already in cart",
          variant: "error",
          timeout: 3000,
          horizontal: "left",
          vertical: "bottom",
          open: true,

        }
      });
    }
  }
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

  // PDP Page API Call and Show a Model
  const handleQuickModel = async (product) => {
    const ProductServices = await import("../../services/products");
    ProductServices.getProduct(product.childProductId, product.parentProductId)
      .then((data) => {
        setshowProduct(true);
        setproductData(
          data?.data?.data?.productData?.data?.[0]
            ? data.data.data.productData.data[0]
            : {}
        );
        setproductreview(data?.data?.data?.review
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
      `/product/${productName?.replace(/\//g, "-")
        .replace("0.5%", "")
        .replace("10%", "")
        .replace("&", '')
        .replace("%", '')
        .replace("+", '')
        .replace(/#/g, "%23")}?pid=${data.childProductId
        }`
        .replace(/%20/g, "-")
        .replace(/,/g, "")
        .replace(/ /g, "-") + `&cpid=${data.parentProductId}`
    );
  };


  // Change Color and Varient get New Data & Render in UI module
  const handleVarient = async (childProductId, parentProductId) => {
    const ProductServices = await import("../../services/products");
    ProductServices.getProduct(product.childProductId, product.parentProductId)
      .then((data) => {
        setproductData(
          data?.data?.data?.productData?.data?.[0]
            ? data.data.data.productData.data[0]
            : {}
        );
        setproductreview(data?.data?.data?.review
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
  //console.log("props in web product grid", props);
  // console.log("raffle_details:", raffle_details);

  const CountDown = (endTimeStamp) => {
    const { locale } = props;
    let countDown = endTimeStamp - timer;
    return (
      <Wrapper>
        {timer && (
          <Wrapper>
            <div className="w-100 px-1 d-flex timer">
              <div className="coundDown">
                <div className="day back">
                  <div className="under_time px-2 py-0">{GiveDayfromTime(countDown)}</div>
                  <div className="common text-center py-0">{locale?.days}</div>
                </div>
              </div>
              <div className="coundDown">
                <div className="day back">
                  <div className="under_time px-2 py-0">{GiveHourfromTime(countDown)}</div>
                  <div className="common text-center py-0">{locale?.hrs}</div>
                </div>
              </div>
              <div className="coundDown">
                <div className="day back">
                  <div className="under_time px-2 py-0">{GiveMinutesfromTime(countDown)}</div>
                  <div className="common text-center py-0">{locale?.mins}</div>
                </div>
              </div>
              <div className="coundDown">
                <div className="day back">
                  <div className="under_time px-2 py-0">{GiveSecondfromTime(countDown)}</div>
                  <div className="common text-center py-0">{locale?.sec}</div>
                </div>
              </div>
            </div>
          </Wrapper>
        )}

        <style jsx>{`
            .coundDown {
              padding: 2px;
              width: 25%;
            }
            .back {
              background: #f6cb02;
            }
            .timer {
              align-items: end;
            }
            .under_time {
              display: flex;
              align-items: center;
              justify-content: center;
              font-family: ${FONT_FAMILY};
              font-size: 21px;
            }
            .common {
              font-family: ${FONT_FAMILY};
              font-size: 12px;
              text-transform: uppercase;
            }
          `}</style>
      </Wrapper>
    );
  };
  return (
    <>
      {raffle_details && raffle_details?._id ?
        (
          <Wrapper>
            <div className="col-6 col-md-3 px-3 py-2">
              <a
                href={`/raffelse-details/${productName?.replace(/\//g, "-").replace("&", "").replace("%", "").replace("0.5%", "").replace(/ /g, "-").replace("10%", "").replace("+", "").replace(/#/g, "%23")}?pid=${raffle_details?._id}&cpid=${raffle_details?.childProductId}`}
                as={`/product/${productName?.replace(/\//g, "-").replace("&", "").replace("%", "").replace("10%", "").replace("0.5%", "").replace("+", "").replace(/#/g, "%23")}?pid=${raffle_details?._id}`
                  .replace(/%20/g, "-")
                  .replace(/,/g, "")
                  .replace(/ /g, "-") + `&cpid=${raffle_details?.childProductId}`}
                style={{ textDecoration: "none", color: "#000" }}
              >
                <div className="imgsection">
                  <img
                    src={raffle_details?.image?.[0]?.medium}
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = PLACE_HOLDER2;
                    }}
                    alt={raffle_details?.image?.[0]?.altText}
                    width={"100%"}
                    loading="lazy"
                    style={{ height: "21.725vw" }}
                  />
                </div>

                <div className="pt-3">
                  <div className="product_Det w-100">
                    <label className="m-0 rafflename">{raffle_details?.campaignTitle}</label>
                    <p className="m-0">{productName}</p>
                  </div>

                  <div className="d-flex subdiv pt-2">
                    <div className="w-50 pl-0 pr-1 timer">
                      {/* Price and Goal in one line */}
                      <div className="PriceGoal">
                        <span className="Price">
                          {raffle_details?.currencySymbol} {raffle_details?.goalValue}
                        </span>
                        <span className="Goal">GOAL</span>
                      </div>

                      {/* Percentage and Ticket */}
                      <div className="d-flex align-items-end mt-1">
                        <div className="flex-grow-1 ">
                          <div className="w-full h-2 mainprogress relative">
                            <div
                              style={{ width: `${CountPercentage(raffle_details?.goalValue, raffle_details?.ticketGoalAmount)}%` }}
                              className={`text p-1 h-2 bg-yellow top-0 bottom-0 left-0 subProgress absolute`}
                            ></div>
                          </div>
                        </div>
                        <div className="pl-1 perce">{CountPercentage(raffle_details?.goalValue, raffle_details?.ticketGoalAmount)}{"%"}</div>
                      </div>
                    </div>
                    {/* CountDownUI */}
                    {CountDown(raffle_details?.drawDateTimeStemp)}
                  </div>
                </div>
              </a>
            </div>
            <style jsx>{`
                          .PriceGoal {
                            display: flex;
                            justify-content: space-between;
                            align-items: center;
                            font-family: ${FONT_FAMILY};
                          }
                          .Price {
                            font-size: 12px;
                            font-weight: 600;
                            color: #000;
                          }
                          .Goal {
                            font-size: 12px;
                            font-weight: 600;
                            color: #9599b9; /* grey like in screenshot */
                            margin-left: 6px;
                          }
                          .mainprogress {
                            background: #e6eaff;
                            border-radius: 4px;
                          }
                          .subProgress {
                            background: #f7cf46;
                            border: 1px solid #f7cf46;
                            border-radius: 4px;
                          }
                          .perce {
                            font-size: 13px;
                            font-weight: 500;
                          }
                          .product_img {
                              position: relative;
                              width: 100%;
                              height: 14.725vw;
                              background:${WHITE_COLOR};
                          
                          }
                          .rafflename {
                              color: #F6CB02;
                              font-family: ${FONT_FAMILY};
                              font-size: 15px;
                          }
                          .perce {
                              font-family: ${FONT_FAMILY2};
                              font-size: 13px;
                          }
                          .Raffels_plp {
                              padding:10px 10px;
                          }
                          .coundDown{
                              padding: 2px;
                              width: 25%;
                          }
                          .prod_img {
                              height: 100%;
                              width: 100%;
                              object-fit: contain;
                          }
                          .Linktag {
                              cursor:pointer;
                          }
                          .subdiv {
                              align-items: end;
                          }
                          .back {
                              background: #F6CB02;
                          }
                          .product_details {
                              display:flex;
                          }
                          .product_Det p {
                              font-size:16px;
                              height: 48px;
                              font-family: ${FONT_FAMILY2};
                          }
                          .product_Det label {
                              font-size:16px;
                              font-family: ${FONT_FAMILY2};
                          }
                          .price-stop {
                              display:flex;
                              justify-content: space-between;
                          }
                          .mainprogress { 
                              background: #E6EAFF;
                              border-radius: 4px;
                          }
                          .subProgress {
                              background: #f7cf46;
                              border: 1px solid #f7cf46;
                              border-radius: 4px;
                          }
                          .timer {
                              align-items: end;   
                          }
                          .price {
                              font-size: 18px;
                              font-family: ${FONT_FAMILY2};
                          }
                          .goal {
                              font-size: 14px;
                              color: #9599B9;
                              // //font-weight: 600;
                              font-family: ${FONT_FAMILY2};
                  
                          }
                          .under_time {
                              display: flex;
                              align-items: center;
                              justify-content: center;
                              font-family: ${FONT_FAMILY2};
                  
                              font-size: 21px;
                          }
                          .common {
                              font-family: ${FONT_FAMILY};
                              font-size: 12px;
                              text-transform: uppercase;
                          }
                          `}
            </style>
          </Wrapper>
        )
        : (
          <Wrapper>

            {/* Table View Module */}
            {
              props.arrowView ? (
                <ProductRowView />
              ) : (
                <div
                  className={
                    similarItem
                      ? props.extraClass
                        ? props.extraClass
                        : "col-6"
                      : props.recentCss
                        ? "boxIneerCsss product_item"
                        : "col-4 col-md-4 col-lg-3 col-xl-3 product_item"
                  }
                  style={cardStyle ? { ...cardStyle } : {}}
                >


                  {/* Card View Module */}
                  <div className="itemProductInner">
                    <div className={`${productCardCss || 'product_card'}`}>
                      <div>
                        <div
                          className="product_image"
                          onClick={() => analytics_viewItem(product)}
                          onMouseOver={() => {
                            if (!recentView && !props.isMobileView && !!images?.length) handleQuickView();
                          }}
                          onMouseLeave={() => {
                            if (!recentView && !props.isMobileView && !!images?.length) closeQuickView();
                          }}
                        >
                          {slider ? (
                            <SliderProductView
                              {...props}
                              loader={loader}
                              handlePdpRoute={handlePdpRoute}
                            />
                          ) : (
                            <CustomLink
                              href={`/product/${productName
                                ?.replace(/\//g, "-")
                                .replace("&", '')
                                .replace("%", '')
                                .replace("0.5%", "")
                                .replace(/ /g, "-")
                                .replace("10%", "")
                                .replace("+", '')
                                .replace(
                                  /#/g,
                                  "%23"
                                )}?pid=${childProductId}&cpid=${parentProductId}`}
                              as={
                                `/product/${productName
                                  ?.replace(/\//g, "-")
                                  .replace("&", '')
                                  .replace("%", '')
                                  .replace("10%", "")
                                  .replace("0.5%", "")
                                  .replace("+", '')
                                  .replace(/#/g, "%23")}?pid=${childProductId}`
                                  .replace(/%20/g, "-")
                                  .replace(/,/g, "")
                                  .replace(/ /g, "-") + `&cpid=${parentProductId}`
                              }
                              // target="_blank"
                              // style={{ width: "100%", height: "100%", display: "block" }}
                              className={`${props.outOfStock ? "outOfStock" : ""}`}
                            >
                              <img
                                src={
                                  modelImage && modelImage[0]
                                    ? modelImage[0].extraLarge
                                      ? fetchKeyAndGenLink({ URL: modelImage[0].extraLarge, height: 400 })
                                      : modelImage[0].large
                                        ? fetchKeyAndGenLink({ URL: modelImage[0].large, height: 400 })
                                        : images && images[0]
                                          ? fetchKeyAndGenLink({
                                            URL: images[0].extraLarge ||
                                              images[0].large ||
                                              images[0].medium ||
                                              images[0].small, height: 400
                                          })
                                          : PLACE_HOLDER
                                    : images && images[0] ? fetchKeyAndGenLink({
                                      URL: images[0].extraLarge ||
                                        images[0].large ||
                                        images[0].medium ||
                                        images[0].small || PLACE_HOLDER, height: 400
                                    })
                                      : PLACE_HOLDER
                                }
                                onError={(e) => {
                                  e.target.onerror = null;
                                  e.target.src = PLACE_HOLDER2;
                                }}
                                alt={
                                  images && images[0]
                                    ? images[0].altText
                                    : "Product Image"
                                }
                                width={"100%"}
                                loading="lazy"
                                style={{ height: "21.725vw" }}
                              />

                              {/* <div className="background_imag"></div> */}
                              {props.outOfStock && <p className="text-center stockCheck">Out of Stock</p>}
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
                                <img src={Ecom_Yellow_Star} className="ml-1" style={{ width: "0.856vw" }} alt=""/>
                              </div>
                            </div>
                            : ""}
                          {/* Quick Look Model */}
                          {similarItem || recentView ? (
                            ""
                          ) : slider || isTabView ? (
                            <>
                              {similarProductItem ? (
                                <button
                                  className="quick_btn similarProductquick_btn"
                                  onClick={() => handleQuickModel(product)}
                                >
                                  Quick Look
                                </button>
                              ) : (
                                <button
                                  className="quick_btn"
                                  onClick={() => handleQuickModel(product)}
                                >
                                  Quick Look
                                </button>
                              )}
                            </>
                          ) : (
                            ""
                          )}

                          {/* Similar Item Module */}
                          {
                            props.isStore || similarProductItem || similarItem || recentView ? "" :
                              <div
                                className="variants_container"
                                onClick={() =>
                                  props.handleSimilarProduct(parentProductId)
                                }
                              >
                                <div className="variant_item">
                                  <div className="d-flex justify-content-center align-items-center h-100">
                                    <div className="variants_img d-flex align-items-center">
                                      {props.loading &&
                                        props.SelectedparentProductId == parentProductId ? (
                                        <CircularProgress size={24} />
                                      ) : (
                                        <img src={Ecom_Copy} style={{ width: "1.185vw" }} className="share_copy" alt=""/>
                                      )}
                                    </div>
                                  </div>
                                </div>
                              </div>
                          }

                        </div>

                        <a
                          href={`/product/${productName
                            ?.replace(/\//g, "-")
                            .replace("&", '')
                            .replace("%", '')
                            .replace("0.5%", "")
                            .replace("10%", "")
                            .replace("+", '')
                            .replace(
                              /#/g,
                              "%23"
                            )}?pid=${childProductId}&cpid=${parentProductId}`}
                          as={
                            `/product/${productName
                              ?.replace(/\//g, "-")
                              .replace("&", '')
                              .replace("%", '')
                              .replace("10%", "")
                              .replace("0.5%", "")
                              .replace("+", '')
                              .replace(/#/g, "%23")}?pid=${childProductId}`
                              .replace(/%20/g, "-")
                              .replace(/,/g, "")
                              .replace(/ /g, "-") + `&cpid=${parentProductId}`
                          }
                          target="_blank"
                        // style={{ width: "100%", height: "100%", display: "block" }}
                        >
                          <div
                            className="product_details"
                            onMouseOver={() => handlesetColor(product)}
                            onMouseLeave={closeColor}
                            onClick={() => {
                              analytics_viewItem(product)
                              // Router.push(`/product/${productName
                              //  ?.replace(/\//g, "-")
                              //  .replace("0.5%", "")
                              //  .replace("&", '')
                              //  .replace(/ /g, "-")
                              //  .replace("%", '')
                              //  .replace("10%", "")
                              //  .replace(/#/g, "%23")}?pid=${childProductId}&cpid=${parentProductId}`)
                            }}
                          >
                            {/* brand Name Module */}
                            {brandName ? (
                              <p className="itemProductCategory">{brandName}</p>
                            ) : (
                              <p className="pb-4" />
                            )}

                            {/* Product Name Module */}

                            <Wrapper>
                              <p className="itemName  w-100">
                                <span data-tip={productName}>{productName}</span>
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

                            {/* Price Module */}
                            {showPrice ? (
                              <div className="col-12">
                                <div className="row P_details pt-1 align-items-center">
                                  <div className="col-9 pl-0">
                                    <p className="m-0 product_price d-flex">
                                      <span className="">
                                        {currencySymbol} {" "}
                                        {convertToFloat(
                                          finalPriceList?.finalPrice,
                                          2
                                        )}{" "}
                                      </span>
                                    </p>
                                  </div>
                                  <div className="col-3 pl-0 pr-1 d-flex justify-content-end">
                                    {/* {showColor ? ( */}
                                    {colourData && colourData?.length > 0
                                      ? colourData.slice(0, 4).map((data, index) => (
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
                                    {colourData && colourData.length > 4 && <span style={{ lineHeight: '11px', paddingLeft: '5px', fontSize: '14px' }}>
                                      <span>+{colourData && colourData.length - 4}</span>
                                    </span>}
                                    {/* ) : (
                                <p className="total_color">
                                  {colourCount == 0 ? "" : `${colourCount} Colors`}
                                </p>
                              )} */}
                                  </div>
                                </div>
                                <div className="row pt-1 align-items-center">
                                  <div className="col-12 P_details pl-0 d-flex align-items-center">
                                    {convertToFloat(finalPriceList?.discountPrice, 2) >
                                      0 ? (
                                      <span className="product_price_before pl-0">
                                        {currencySymbol} {" "}
                                        {convertToFloat(finalPriceList?.basePrice, 2)}
                                      </span>
                                    ) : (
                                      ""
                                    )}

                                    {getDiscount(
                                      finalPriceList,
                                      currencySymbol,
                                      discountType
                                    ) ? (
                                      <div className="pl-1">
                                        <p className="itemofferTag">
                                          (
                                          {getDiscount(
                                            finalPriceList,
                                            currencySymbol,
                                            discountType
                                          )}
                                          ){" "}
                                        </p>
                                      </div>
                                    ) : (
                                      ""
                                    )}
                                  </div>

                                </div>
                              </div>
                            ) : (
                              ""
                            )}
                          </div>
                        </a>

                        {/* Cart Module */}
                        {isVariant || recentView ? (
                          ""
                        ) : (
                          <div className="col-12 p-0">
                            <div className="col-12 p-0">
                              <AddCartButton
                                childProductId={childProductId}
                                parentProductId={parentProductId}
                                product={{
                                  ...product,
                                  ...productVarient,
                                  variantCount: isVarient,
                                }}
                                handleVariants={handleVariants}
                                handleSelectVarient={handleSelectVarient}
                                localFavOption={localFavOption}
                                setlocalFavOption={setlocalFavOption}
                                localFavOptionenable={true}
                                itemAddedCart={itemAddedCart}
                                gridView={false}
                                // showSnackbar={props.showSnackbar}
                                similarItem={props.similarItem}
                                showRemoveIcon={props.showRemoveIcon}
                                handleWishList={props.handleWishList}
                                onRemove={onRemove}
                              />
                            </div>
                          </div>
                        )}

                        {/* Varient Drawer Module */}
                        {isVariant && (
                          <VariantDrawer
                            {...props}
                            productVarient={productVarient}
                            product={product}
                            btnText={btnText}
                            closeVarient={closeVarient}
                            handleCart={handleCart}
                            sizeVarient={sizeVarient}
                            selectVarient={selectVarient}
                            handleSelectVarient={handleSelectVarient}
                            handleModel={handleModel}
                            isDisabled={isDisabled}
                            cartLoading={props.cartLoading}
                            addCartProductId={props.addCartProductId}
                            myCart={props.myCart}
                          />
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )
            }

            {/* Notify Model */}
            {
              notifyModel && <Model open={notifyModel} onClose={handleModel}>
                <NotifyModel
                  userProfileData={props.userProfileData}
                  closeModel={handleModel}
                  ProductData={notifyProduct}
                  showSnackbar={props.showSnackbar}
                />
              </Model>
            }

            {/* Product Quick Look Model */}
            {
              showProduct && <Model open={showProduct} onClose={closeproductView}>
                <QuickProductLook
                  onClose={closeproductView}
                  productData={productData}
                  productreview={productreview}
                  userProfileData={props.userProfileData}
                  locale={props.locale}
                  handlePdpRoute={handlePdpRoute}
                  handleVarient={handleVarient}
                  cpid={parentProductId}
                  pid={childProductId}
                  localFavOption={localFavOption}
                  setlocalFavOption={setlocalFavOption}
                  localFavOptionenable={true}
                />
              </Model>
            }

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
            font-size: 0.856vw;
            text-transform: capitalize;
          }
           .checked_icon{
             width : 1.317vw !important;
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
            font-size: 0.79vw;
          }

          .brand_name {
            color: #888888;
            font-weight: 100;
            font-size: 0.79vw;
          }

          .product_name {
            font-size: 1.185vw;
            // font-weight: 500;
          }

          .arrow_rating {
            border-radius: 13px;
            font-size: 0.461vw;
          }
           .background_imag{
            height: 21.725vw;
            background-position: center;
            background-repeat: no-repeat;
            background-size: contain;
            border-radius : 13px;
            background-image: url("${modelImage && modelImage[0]
                  ? modelImage[0].extraLarge != ""
                    ? modelImage[0].extraLarge
                    : modelImage[0].large != ""
                      ? modelImage[0].large
                      : images && images[0]
                        ? images[0].extraLarge ||
                        images[0].large ||
                        images[0].medium ||
                        images[0].small
                        : PLACE_HOLDER
                  : images && images[0] ? images[0].extraLarge ||
                    images[0].large ||
                    images[0].medium ||
                    images[0].small || PLACE_HOLDER
                    : PLACE_HOLDER}");

            position: relative;
           }
          :global(.arrow_rating > span > span) {
            color: #fac917;
            margin-right: 5px;
          }

          .product_Mprice {
            font-size: 1.251vw;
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
            font-size: 0.79vw;
            border-radius: 20px;
            padding: 0.329vw 0.987vw;
            width: auto;
            height: 2.436vw;
            color: ${THEME_COLOR};
            background: ${WHITE_COLOR};
          }

          :global(.quick_btn) {
            border: 1px solid #888;
            font-size: 0.79vw;
            border-radius: 20px;
            padding: 0.329vw 0.987vw;
            width: 20%;
            height: 2.436vw;
            color: ${BLACK_COLOR};
            background: ${WHITE_COLOR};
            
          }

          :global(.varient_btn) {
            background: ${THEME_COLOR};
            border: none;
            font-size: 0.79vw;
            border-radius: 20px;
            padding: 0.329vw 0.987vw;
            width: 100%;
            height: 2.436vw;
            color: white;
          }

          .slider_loading {
            position: absolute;
            top: 50%;
            left: 50%;
            z-index: 999;
          }
          :global(.slick_ProductbannerArrow .slick-dots) {
            top: 0px !important;
            width: 100%;
            margin: 0;
            left: 0px;
            list-style: none;
            height: 1.646vw;
            text-align: left !important;
          }
          :global(.slick_ProductbannerArrow .slick-dots li) {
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
            right: 0;
            padding-right: 10px;
            padding-bottom: 10px;
          }

          .quick_btn {
            position: absolute;
            bottom: 10px;
            width: 75%;
            left: 5px;
            border: 1px solid #c2c2c2;
            text-transform: uppercase;
            font-size: 0.856vw;
            //font-weight: 600;
          }

          .similarProductquick_btn{
            width: 93%;
          }

          .varient_header {
            font-size: 1.119vw;
            // font-weight: 500;
            padding-top: 10px;
          }

          .total_color {
            color: ${THEME_COLOR};
            font-size: 14px;
            text-align: center;
            //font-weight: 700;
            padding-left: 10px;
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
            bottom: 0px;
            right: 0;
            width: -webkit-fill-available;
            box-shadow: 0 3px 10px rgb(0 0 0 / 20%);
            border-radius: 10px;
            z-index: 999;
            background: ${WHITE_COLOR};
          }

          a {
            color : black;
          }
          a:hover { 
            text-decoration : none;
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
            margin: 0.658vw 0;
            font-weight: 400;
            color: #555;
            font-size : 0.79vw;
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
            width: 2.633vw;
            height: 2.633vw;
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

          .variants_img img {
            border-radius: initial !important;
          }

          :global(.slick_ProductbannerArrow > div > .slick-prev) {
            background: transparent;
            border-radius: 50%;
            height: 1.646vw;
            box-shadow: 0 3px 10px rgb(0 0 0 / 0.2);
            width: 1.646vw;
            right: 0.329vw;
            left: 0.329vw;
            box-shadow: none;
            background: black;
          }

          :global(.slick_ProductbannerArrow > div > .slick-next) {
            background: transparent;
            border-radius: 50%;
            height: 1.646vw;
            box-shadow: 0 3px 10px rgb(0 0 0 / 0.2);
            width: 1.646vw;
            right: 0.329vw;
            box-shadow: none;
            background: black;
          }

          :global(.slick_ProductbannerArrow > div > .slick-prev:before) {
            color: ${WHITE_COLOR} !important;
            border-bottom: 1px solid;
            border-left: 1px solid;
            transform: rotate(45deg);
            left: 0.658vw;
            width: 0.592vw;
            height: 0.592vw;
            position: absolute;
            top: 0.527vw;
            content: "" !important;
            opacity: inherit !important;
          }

          :global(.slick_ProductbannerArrow > div > .slick-next:before) {
            border-bottom: 1px solid;
            border-left: 1px solid;
            transform: rotate(-135deg);
            left: 0.395vw;
            width: 0.592vw;
            height: 0.592vw;
            position: absolute;
            top: 0.527vw;
            color: white !important;
            content: "" !important;
            opacity: inherit !important;
          }

          .product_rating {
            background: ${WHITE_COLOR};
            border-radius: 13px;
            width: 3.555vw;
            padding: 5px 7px;
            box-shadow: 1px 1px 1px rgba(0, 0, 0, 0.1);
          }

          .varient_size {
            margin: 0;
            padding: 12px 0;
            font-size: 0.79vw;
          }
          .Svarient_size {
            margin: 0;
            padding: 12px 0;
            font-size: 0.987vw;
            color: ${THEME_COLOR};
          }
          .product_details {
            margin: 5px 0;
            width:100%;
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
            font-size : 0.79vw;
          }

          .itemName {
            font-size: 0.987vw;
            //font-weight: 600;
            width: 95% !important;
            height: 2.941vw;
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            overflow: hidden;
            text-overflow: ellipsis;
          }

          :global(.itemProductInner) {
            padding: 0px;
            height: 100%;
            border-radius: 0px;
            box-shadow: none !important;
          }

          .product_price {
            font-size: 1.053vw;
            color: ${BLACK_COLOR};
            //font-weight: 700;
          }

          .P_details{
            height: 1.5rem;
          }

          .border_bottom {
            border-bottom: 1px solid #eef0f2;
          }

          .product_price_before {
            font-size: 0.922vw;
            //font-weight: 600;
            text-decoration: line-through;
            color: ${"#C9CBDD"};
          }

          .rating_module {
            font-size: 0.79vw;
            //font-weight: 600;
            margin: 0px;
          }

          .product_image {
            position: relative;
            width: 100%;
            height: 21.725vw;
          }

          .product_image img {
            object-fit: contain;
            border-radius: 13px;
            object-position: top center;
           
          }
          .product_card > div {
            height: 100%;
            display: flex;
            flex-wrap: wrap;
            align-content: space-around;
          }
          .product_card {
            height: 100%;
            background-color: ${WHITE_COLOR};
          }

          .itemofferTagSec {
            height: 30px;
            margin-bottom: 0;
          }

          .itemofferTag {
            font-size: 0.79vw;
            //font-weight: 600;
            text-transform: uppercase;
            color: ${THEME_COLOR};
            padding: 3px;
            padding-right: 0px;
            // background: ${WHITE_COLOR};
          }

          .removeWishlist:hover {
            cursor: pointer;
            transform: scale(1.1);
            transition: 0.3s;
          }

          .stockCheck {
              position: absolute;
              top: 14vh;
              background: #fff;
              color: red;
              padding: 2px;
              width: 100%;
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
          </Wrapper >
        )}

    </>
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

export default connect(mapStateToProps)(ProductGrid);
