import React, { useState, useEffect } from "react";
import _JSXStyle from "styled-jsx/style";
import { connect } from "react-redux";
import Image from "next/image";
import Router from "next/router";
import Rating from "react-rating";
import { CROSS_ICON, Ecom_Copy, FONT_FAMILY2, FONT_FAMILY_LIGHT, mobileWidth, STARIMG, tabletHorizontalWidth, tabletWidth, THEME_COLOR, WHITE_COLOR } from "../../lib/config";

// Img && Color
import { DULL_RED, DEFAULT_REVIEW_SUPPORT, DEFAULT_RATING, PLACE_HOLDER2, FLOW_TYPE, BLACK_COLOR, OFFER_BANNER_COLOR, FONT_FAMILY } from "../../lib/config";

// Imported Components
import CustomLink from "../../components/link/link";
import { convertToFloat } from "../../lib/math/convertToFloat";
import Wrapper from "../../hoc/wrapper";
import Model from "../../components/model/model";
import NotifyModel from "../pdp-sections/mobile/notify-model";
import MobileLoader from "../mobile-progress/mobile-loader";
import BottomDrawer from "../../components/Drawer/bottom-drawer";
import { getSimilarProduct } from "../../services/similar-product";
import ProductList from "../../containers/product-card/product-list";
import CustomSlider from "../../components/slider/slider";
import CircularProgress from "@material-ui/core/CircularProgress";
import NoProductsFound from "../empty-screens/no-products";
import { blurDataURLCreator, fetchKeyAndGenLink } from "../../lib/cloudfrontImage";
import { analytics_viewItem } from "../../components/Pixel/Google-Analytics";
import { CountPercentage } from "../../lib/math/convertToFloat";
import { GiveDayfromTime, GiveHourfromTime, GiveMinutesfromTime, GiveSecondfromTime } from "../../lib/date-operation/date-operation";


const productListSettings = {
  dots: false,
  infinite: false,
  arrows: true,
  speed: 500,
  slidesToShow: 3.5,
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

const ProductMobileCard = (props) => {
  const {
    productName,
    childProductId,
    parentProductId,
    images,
    modelImage,
    catName,
    finalPriceList,
    brandName,
    currencySymbol,
    isAdded,
    addToCart,
    className,
    isVariantsAvailable,
    outOfStock,
    supplier,
    cartProducts,
    unitId,
    locale,
    discountType,
    mouData,
    TotalStarRating,
    manufactureName,
    isMobileView,
    productLoading,
    similarView,
    raffle_details
  } = props;

  let { mou, mouUnit, minimumPurchaseUnit } = mouData || {};
  const [notifyModel, setModel] = useState(false);
  const [bottomDrawer, setDrawer] = useState(false);
  const [similarProduct, setSimilarProduct] = useState([]);
  const [productId, setproductId] = useState([]);
  const [timer, setTimer] = useState("");

  useEffect(() => {
    setInterval(() => {
      let Time = parseInt(Date.now() / 1000);
      setTimer(Time);
    }, 1000);
  }, []);

  const handleModel = () => {
    setModel(!notifyModel);
  };

  // Similar Product API Call
  const handleSimilarProduct = (parentProductId) => {
    setproductId(parentProductId);

    getSimilarProduct(parentProductId)
      .then((data) => {
        setSimilarProduct(data && data.data && data.data.products ? data.data.products : []);
        setDrawer(!bottomDrawer);
        setproductId("");
      })
      .catch((err) => {
        setSimilarProduct([]);
        setDrawer(!bottomDrawer);
        setproductId("");
      });
  };

  // Close Drawer
  const closeDrawer = () => {
    setDrawer(false);
  };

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

        <style jsx>
          {`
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
          `}
        </style>
      </Wrapper>
    );
  };

  // console.log("ProductData",props);
  console.log("raffle_details:", raffle_details);
  return (
    <>
      {raffle_details && raffle_details?._id ? (
        <Wrapper>
          {productLoading ? (
            <div className="col-12 text-center">
              <MobileLoader />
            </div>
          ) : (
            <div className={className || "col-lg-12 col-md-12 itemProduct sectionBg"}>
              <div className={`itemProductInnerMobile h-100 ${outOfStock ? "outOfStock" : ""}`}>
                <div className="text-center px-3 product_info">
                  <a
                    href={`/raffelse-details/${productName?.replace(/\//g, "-").replace("&", "").replace("%", "").replace("0.5%", "").replace(/ /g, "-").replace("10%", "").replace("+", "").replace(/#/g, "%23")}?pid=${raffle_details?._id}&cpid=${raffle_details?.childProductId
                      }`}
                    as={
                      `/product/${productName?.replace(/\//g, "-").replace("&", "").replace("%", "").replace("10%", "").replace("0.5%", "").replace("+", "").replace(/#/g, "%23")}?pid=${raffle_details?._id}`
                        .replace(/%20/g, "-")
                        .replace(/,/g, "")
                        .replace(/ /g, "-") + `&cpid=${raffle_details?.childProductId}`
                    }
                    // target="_blank"
                    style={{ textDecoration: "none", color: "#000" }}
                  >
                    <div className="imgsection">
                      <img src={raffle_details?.mobileImage?.[0]?.medium} className="subimg" alt={raffle_details?.mobileImage?.[0]?.altText} />
                    </div>
                  </a>
                </div>

                <div className="product_info">
                  <div className="namePrice">
                    <div className="w-75 ">
                      <label className="m-0 rafflename">{raffle_details?.campaignTitle}</label>
                      <p className="productName">{productName}</p>
                    </div>
                    <div className="progressandCoudown">
                      <div className="col-6 pl-0">
                        <div className="PriceGoal">
                          <span className="Price">
                            {raffle_details?.currencySymbol} {raffle_details?.goalValue}
                          </span>
                          <span className="Goal">GOAL</span>
                        </div>
                        <div className="d-flex align-items-end">
                          <div className="flex-grow-1 ">
                            <div className=" w-full h-2 mainprogress relative">
                              <div style={{ width: `${CountPercentage(raffle_details?.goalValue, raffle_details?.ticketGoalAmount)}%` }} className={`text p-1 h-2 bg-yellow top-0 bottom-0 left-0 subProgress absolute`}></div>
                            </div>
                          </div>
                          <div className="pl-1 perce">
                            {CountPercentage(raffle_details?.goalValue, raffle_details?.ticketGoalAmount)}
                            {"%"}
                          </div>
                        </div>
                      </div>
                      <div className="col-6 pr-0">{CountDown(raffle_details?.drawDateTimeStemp)}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </Wrapper>
      ) : (
        <Wrapper>
          {productLoading ? (
            <div className="col-12 text-center">
              <MobileLoader />
            </div>
          ) : (
            <div className={className || "col-lg-12 col-md-12 itemProduct sectionBg"}>
              <div className={`itemProductInnerMobile h-100 ${outOfStock ? "outOfStock" : ""}`}>
                {/* <ProductCardOfferTag
              finalPriceList={finalPriceList}
              currencySymbol={currencySymbol}
              discountType={discountType}
              plpCard={true}
            /> */}

                <div className="text-center px-3 product_info">
                  {/* {TotalStarRating && TotalStarRating > 0 ?
                <div className="ratings__sec__container px-0 py-1">
                  <span className="ratings__sec">
                    {convertToFloat(TotalStarRating, 1)}
                    <img src={STARIMG} width="10px" className="star_rating" />
                  </span>
                </div>
                : ""} */}
                  {/* <CustomLink
                href={`/product/${productName
                  .replace(/\//g, "-")
                  .replace("&", '')
                  .replace("%", '')
                  .replace("0.5%", "")
                  .replace("+", '')
                  .replace(/#/g, "%23")}?pid=${childProductId}&cpid=${parentProductId}`}
                as={
                  `/product/${productName
                    .replace(/\//g, "-")
                    .replace("&", '')
                    .replace("%", '')
                    .replace("0.5%", "")
                    .replace("+", '')
                    .replace(/#/g, "%23")}?pid=${childProductId}`
                    .replace(/%20/g, "")
                    .replace(/,/g, "")
                    .replace(/ /g, "-") + `&cpid=${parentProductId}`
                }
              > */}
                  <span
                    className="imgSection d-inline-block position-relative"
                    onClick={() => {
                      analytics_viewItem(props.product);
                      Router.push(`/product/${productName.replace(/\//g, "-").replace(/ /g, "-").replace("&", "").replace("%", "").replace("0.5%", "").replace("+", "").replace(/#/g, "%23")}?pid=${childProductId}&cpid=${parentProductId}`);
                    }}
                  >
                    <Image
                      unoptimized
                      src={
                        modelImage && modelImage[0]
                          ? modelImage[0].medium != ""
                            ? fetchKeyAndGenLink({
                              URL: modelImage[0].medium,
                              height: 230,
                              quality: 80,
                            })
                            : modelImage[0].large != ""
                              ? fetchKeyAndGenLink({
                                URL: modelImage[0].large,
                                height: 230,
                              })
                              : images && images[0]
                                ? fetchKeyAndGenLink({
                                  URL: images[0].medium || images[0].small,
                                  height: 230,
                                  quality: 80,
                                })
                                : PLACE_HOLDER2
                                  ? fetchKeyAndGenLink({
                                    URL: images[0].medium || images[0].small,
                                    height: 230,
                                    quality: 80,
                                  })
                                  : PLACE_HOLDER2
                          : fetchKeyAndGenLink({
                            URL: images[0].medium || images[0].small,
                            height: 230,
                            quality: 80,
                          })
                      }
                      layout="fill"
                      height="100%"
                      width="100%"
                      className="imgContain"
                      blurDataURL={blurDataURLCreator({
                        width: 197,
                        height: 230,
                      })}
                      quality="100"
                      placeholder="blur"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = PLACE_HOLDER2;
                      }}
                      alt="imgContain"
                      style={{ objectPosition: "center top" }}
                      loading="lazy"
                      priority
                    />
                  </span>
                  {/* </CustomLink> */}

                  {/* {
                similarView || props.isStore ? "" :
                <>
                  {props.handleSimilarProduct ? (
                    <div
                      className="similar_product"
                      onClick={() => props.handleSimilarProduct(parentProductId)}
                    >
                      {props.productId == parentProductId ? (
                        <CircularProgress size={24} />
                      ) : (
                        <img src={Ecom_Copy} />
                      )}
                    </div>
                  ) : (
                    <div
                      className="similar_product"
                      onClick={() => handleSimilarProduct(parentProductId)}
                    >
                      {productId == parentProductId ? (
                        <CircularProgress size={24} />
                      ) : (
                        <img src={Ecom_Copy} />
                      )}
                    </div>
                  )}
                </>
              } */}

                  {outOfStock && <p className="text-center stockCheck">Out of Stock</p>}
                </div>

                <div className="product_info" onClick={() => analytics_viewItem(props.product)}>
                  {/* Brand Name Module */}
                  {brandName ? (
                    <div className="brandName pt-1">
                      <p className={`itemProductCategory brandStyle ${props.isMobile ? "text-truncate" : ""}`}>{brandName}</p>
                    </div>
                  ) : (
                    <div className=""></div>
                  )}

                  {/* Product Name Module */}
                  <p className="product_name">{productName}</p>

                  {/* Price module */}
                  <p className="m-0 pt-1">
                    {finalPriceList.discountPrice > 0}
                    <span className="finalPrice">
                      {currencySymbol} {convertToFloat(finalPriceList.finalPrice || 0.0, 2)}
                      {mou && minimumPurchaseUnit && minimumPurchaseUnit.length > 0 ? <span className="pricePerUnit">/{minimumPurchaseUnit}</span> : ""}
                    </span>{" "}
                    {finalPriceList.basePrice > finalPriceList.finalPrice && (
                      <span className="basePrice px-1">
                        {currencySymbol}
                        {convertToFloat(finalPriceList.basePrice || 0.0, 2)}
                      </span>
                    )}
                    <span className="d-inline-block">
                      {finalPriceList.discountPercentage > 0 ? (
                        <span className="discountPrice">({convertToFloat(finalPriceList.discountPercentage || 0.0, 2)}% OFF)</span>
                      ) : finalPriceList.discountPrice > 0 ? (
                        <span className="discountPrice">
                          (Flat {currencySymbol} {convertToFloat(finalPriceList.discountPrice || 0.0, 2)}&nbsp;OFF)
                        </span>
                      ) : (
                        ""
                      )}
                    </span>
                  </p>

                  {/* {!isMobileView && DEFAULT_REVIEW_SUPPORT ? (
                <div className="ratingSec">
                  {TotalStarRating &&
                  convertToFloat(TotalStarRating, 1) >= DEFAULT_RATING ? (
                    <Rating
                      emptySymbol="fa fa-star-o fa-2x"
                      className="demo"
                      fullSymbol="fa fa-star fa-2x"
                      initialRating={convertToFloat(TotalStarRating, 1)}
                      readonly={true}
                    />
                  ) : (
                    ""
                  )}
                </div>
              ) : (
                ""
              )} */}
                </div>
              </div>
            </div>
          )}

          {/* Similar Product Module */}
          <BottomDrawer open={bottomDrawer} onClose={closeDrawer}>
            <div className="similar_container">
              <div className="col-12 py-3">
                <div className="row border-bottom pb-3 align-items-center">
                  <div className="col-6">
                    <h5 className="m-0">Similar Items</h5>
                  </div>
                  <div className="col-6 text-right">
                    <img src={CROSS_ICON} width="15px" onClick={closeDrawer} alt=""/>
                  </div>
                </div>
              </div>

              <div className="mb-4 slider_btn">
                {similarProduct.length > 0 ? (
                  <CustomSlider settings={productListSettings}>
                    {similarProduct &&
                      similarProduct.map((product, pListIndex) => (
                        <ProductMobileCard isMobileView={true} key={"plist-" + pListIndex} className="col-12 px-1" {...product} productLoading={productLoading} product={product} isApiCalling={false} similarView={true} />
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

          {/* Notify Model */}
          <BottomDrawer open={notifyModel} onClose={handleModel}>
            <NotifyModel userProfileData={props.userProfileData} closeModel={handleModel} ProductData={props.product} />
          </BottomDrawer>

        </Wrapper>
      )}

      <style jsx>
        {`
          @media screen and (min-width: ${mobileWidth}) and (max-width: ${tabletWidth}) {
            .imgSection {
              height: 510px;
              width: 100%;
              background: #fff;
            }

            :global(.imgContain) {
              object-fit: cover;
              height: 100% !important;
              width: auto !important;
              min-width: auto !important;
            }

            .similar_product {
              position: absolute;
              right: 17px;
              bottom: 12.5em;
              background: rgb(255, 255, 255);
              padding: 19px 21px;
              border-radius: 50%;
            }

            .similar_product img {
              width: 24px;
            }

            .ratings__sec {
              color: rgb(0, 0, 0);
              // font-weight: 500;
              padding: 4px 8px;
              background: white;
              border-radius: 12px;
              font-size: 20px;
              box-shadow: 1px 1px 1px rgba(0, 0, 0, 0.1);
            }
          }

          @media screen and (min-width: ${tabletWidth}) and (orientation: landscape) {
            .imgSection {
              height: 510px;
              width: 100%;
              background: #fff;
            }

            :global(.imgContain) {
              object-fit: cover;
              height: 100% !important;
              width: auto !important;
              min-width: auto !important;
            }

            .similar_product {
              position: absolute;
              right: 14px;
              bottom: 11.5em;
              background: rgb(255, 255, 255);
              padding: 19px 21px;
              border-radius: 50%;
            }

            .similar_product img {
              width: 21px;
            }

            .ratings__sec {
              color: rgb(0, 0, 0);
              // font-weight: 500;
              padding: 4px 8px;
              background: white;
              border-radius: 12px;
              font-size: 20px;
              box-shadow: 1px 1px 1px rgba(0, 0, 0, 0.1);
            }

            .brandName p {
              margin-bottom: 0 !important;
              font-size: 1.7vw !important;
            }
            .product_name {
              font-size: 2.2vw !important;
            }
            .finalPrice {
              font-size: 2.4vw !important;
            }
          }

          @media screen and (max-width: ${mobileWidth}) {
            .imgSection {
              height: 230px;
              width: 100%;
              background: #fff;
            }

            :global(.imgContain) {
              object-fit: cover;
              height: 100% !important;
              width: auto !important;
              min-width: auto !important;
            }

            .similar_product {
              position: absolute;
              right: 5px;
              bottom: 6.5em;
              background: #fff;
              padding: 8px 10px;
              border-radius: 50%;
            }

            .ratings__sec {
              color: rgb(0, 0, 0);
              // font-weight: 500;
              padding: 4px 8px;
              background: white;
              border-radius: 12px;
              font-size: 10px;
              box-shadow: 1px 1px 1px rgba(0, 0, 0, 0.1);
            }
          }
          .ratings__sec__container {
            position: absolute;
            top: 10px;
            right: 0px;
            padding: 0px 10px 0 0 !important;
          }

          :global(.emptyProduct) {
            height: 50vh !important;
          }

          .similar_container {
            height: auto;
          }

          .itemProduct .itemProductInnerMobile {
            margin: 0px !important;
          }

          .star_rating {
            margin-top: -2px;
            margin-left: 3px;
          }

          .product_info {
            padding: ${props.similarView ? "10px 5px 0 5px !important" : "5px 15px 0 15px !important"};
            background: #F7F8FF;
          }

          .brandName p {
            margin-bottom: 0 !important;
            font-size: 2.7vw;
          }

          .itemProduct {
            padding: 0px 0px 5px;
            // padding-bottom: 5px;
          }

          .product_name {
            font-size: 3.2vw;
            text-transform: capitalize;
            color: ${BLACK_COLOR} !important;
            margin-bottom: 0px;
            // font-weight: 500;
            width: 100%;
            display: -webkit-box;
            -webkit-line-clamp: 1;
            -webkit-box-orient: vertical;
            overflow: hidden;
            text-overflow: ellipsis;
            // height: 37px;
            margin-top: -1px;
            font-family: ${FONT_FAMILY_LIGHT};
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

          .addBtn {
            background-color: #fff;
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

          .cartRowSection {
            height: 25px;
          }

          .addBtnSec .btnContainer img {
            height: 26px;
            padding: 7px;
            margin: auto;
          }

          .itemProductInnerMobile {
            // border: 1px solid #f5f3f3 !important;
            box-shadow: none !important;
            padding: 0 !important;
            margin: 0 !important;
          }

          :global(.slick-slide img) {
            display: inherit;
          }

          .itemProductInnerMobile figure img {
            max-width: 65%;
          }

          .finalPrice {
            font-size: 4vw;
            
            font-family: ${FONT_FAMILY2};
          }

          .sectionBg{
            background: #F7F8FF;
          }

          @media only screen and (max-width: 600px) {
            .stockCheck {
              position: absolute;
              top: 14vh;
              background: #fff;
              color: red;
              padding: 2px;
              width: 100%;
            }
          }

          @media only screen and (min-width: 600px) and (max-width: 1200px) {
            .stockCheck {
              position: absolute;
              top: 24vh;
              background: #fff;
              color: red;
              padding: 2px;
              width: 100%;
            }
          }

          @media only screen and (min-width: 600px) and (orientation: landscape) {
            .stockCheck {
              position: absolute;
              top: 31vh;
              background: #fff;
              color: red;
              padding: 2px;
              width: 100%;
            }
          }

          .basePrice {
            font-size: 11px !important;
            //font-weight: 600;
            text-decoration: line-through;
          }

          .discountPrice {
            margin-bottom: 10px;
            color: ${OFFER_BANNER_COLOR};
            font-size: 11px !important;
            //font-weight: 600;
          }

          .qty {
            font-size: 18px;
            //font-weight: 600;
          }

          .outOfStock {
            // background-color: rgba(0, 0, 0, 0.1) !important;
          }

          .imageOpacity {
            opacity: 0.2 !important;
          }

          .subimg {
                      width: 100%;
                      object-fit: contain;
                    }
                    .progressandCoudown {
                      display: flex;
                      justify-content: space-between;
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
                      font-family: ${FONT_FAMILY};
                      font-size: 13px;
                    }
                    .PriceGoal {
                      display: flex;
                      justify-content: space-between;
                    }
                    .productName {
                      font-family: ${FONT_FAMILY};
                      margin: 0px;
                      font-size: 15px;
                    }
                    .Price {
                      font-family: ${FONT_FAMILY};
                      font-size: 16px;
                    }
                    .Goal {
                      font-family: ${FONT_FAMILY};
                      font-size: 13px;
                      color: #9599b9;
                    }

            .rafflename {
                color: #F6CB02;
                font-family: ${FONT_FAMILY};
                font-size: 15px;
            }
        `}
      </style>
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
  };
};

export default connect(mapStateToProps)(ProductMobileCard);
