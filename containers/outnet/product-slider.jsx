import React, { useRef, useState } from "react";
import Router from "next/router";
import dynamic from "next/dynamic";
import _JSXStyle from "styled-jsx/style";
import Image from "next/image";
import Wrapper from "../../hoc/wrapper";
import CustomSlider from "../../components/slider/slider";
import { BLACK_COLOR, mobileWidth, PLACE_HOLDER, CROSS_ICON, tabletWidth, THEME_COLOR, website_logo, WHITE_COLOR, rightSlide, leftSlide } from "../../lib/config";
import { handleEcomClick } from "../../components/redirect/redirect";
import ProductMobileCard from "../../containers/product-card/product-card-mobile";
import { blurDataURLCreator, fetchKeyAndGenLink } from "../../lib/cloudfrontImage";
import { convertToFloat } from "../../lib/math/convertToFloat";
import { parseStringToHtml } from "../../lib/parsers/html-parser";
import { JUST_IN, KNOCKOUT_DEALS, PROD_LIST_PAGE  } from "../../fixtures/path/path";
import ProductGrid from "../product-grid/product-grid";
const Drawer = dynamic(() => import("../../components/Drawer/Drawer"),{ ssr: false });
import NoProductsFound from "../empty-screens/no-products";
import { getSimilarProduct } from "../../services/similar-product";
import BottomDrawer from "../../components/Drawer/bottom-drawer";
import { FAVOURITE_STORE_SECTION, FINAL_HOUR_DISCOUNT_SECTION, NEW_ARRIVALS_DAY, TOP_DEALS_DAY } from "../../lib/home-config-data";

let webSettings = {
  dots: false,
  infinite: false,
  speed: 300,
  slidesToShow: 5,
  slidesToScroll: 5,
  responsive: [
    {
      breakpoint: 1440,
      settings: {
        slidesToShow: 5,
        slidesToScroll: 5,
        dots: false,
        arrows: true,
      },
    },
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 4.5,
        slidesToScroll: 5,
        arrows: false,
      },
    },
    {
      breakpoint: 992,
      settings: {
        slidesToShow: 4,
        slidesToScroll: 4,
        arrows: false,
      },
    },
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 3,
        arrows: false,
      },
    },
    {
      breakpoint: 512,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 2,
        arrows: false,
      },
    },
  ],
};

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

let mobileSettings = {
  slidesToShow: 2,
  dots: false,
  lazyLoad: true,
  // initialSlide: 0,
  infinite: false,
  autoplay: false,
  speed: 500,
  slidesToScroll: 1,
  // adaptiveHeight: true,
  arrows: false,
  responsive: [
    {
      breakpoint: 1440,
      settings: {
        slidesToShow: 5,
        slidesToScroll: 5,
        dots: false,
        arrows: true,
      },
    },
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 4.5,
        slidesToScroll: 5,
        arrows: false,
      },
    },
    {
      breakpoint: 992,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 2,
        arrows: false,
      },
    },
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 2,
        arrows: false,
      },
    },
    {
      breakpoint: 512,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 2,
        arrows: false,
      },
    },
  ],
};

const Arrow = ({ className, style, onClick }) => (
  <img src={rightSlide} style={{ ...style, right: 0, backgroundColor: 'transparent' }} onClick={onClick} className={`${className} reactSlick_LeftArrow`} alt=""/>
);

const LeftArrow = ({ className, style, onClick }) => (
  <img src={leftSlide} style={{ ...style, left: '-10px', backgroundColor: 'transparent' }} onClick={onClick} className={`${className} reactSlick_RightArrow`} alt=""/>
);

let webNewArrivalSettings = {
  slidesToShow: 4,
  dots: false,
  nextArrow: <Arrow />,
  prevArrow: <LeftArrow />,
  lazyLoad: true,
  infinite: false,
  autoplay: false,
  speed: 500,
  slidesToScroll: 1,
  arrows: true,
};

let webTopBrandSettings = {
  slidesToShow: 7.3,
  dots: false,
  nextArrow: <Arrow />,
  prevArrow: <LeftArrow />,
  lazyLoad: true,
  infinite: false,
  autoplay: false,
  speed: 500,
  slidesToScroll: 1,
  arrows: true,
};

let weblovedBrandSettings = {
  slidesToShow: 8.3,
  dots: false,
  nextArrow: <Arrow />,
  prevArrow: <LeftArrow />,
  lazyLoad: true,
  infinite: false,
  autoplay: false,
  speed: 500,
  slidesToScroll: 1,
  arrows: true,
};

let webBestStyleSettings = {
  slidesToShow: 4.3,
  dots: false,
  nextArrow: <Arrow />,
  prevArrow: <LeftArrow />,
  lazyLoad: true,
  infinite: false,
  autoplay: false,
  speed: 500,
  slidesToScroll: 1,
  arrows: true,
};

let webUnbelievableSettings = {
  slidesToShow: 6.7,
  dots: false,
  nextArrow: <Arrow />,
  prevArrow: <LeftArrow />,
  lazyLoad: true,
  infinite: false,
  autoplay: false,
  speed: 500,
  slidesToScroll: 1,
  arrows: true,
};

let webBudgetSettings = {
  slidesToShow: 7.2,
  dots: false,
  nextArrow: <Arrow />,
  prevArrow: <LeftArrow />,
  lazyLoad: true,
  infinite: false,
  autoplay: false,
  speed: 500,
  slidesToScroll: 1,
  arrows: true,
};

let webHotDealsSettings = {
  slidesToShow: 3.2,
  dots: false,
  nextArrow: <Arrow />,
  prevArrow: <LeftArrow />,
  lazyLoad: true,
  infinite: false,
  autoplay: false,
  speed: 500,
  slidesToScroll: 1,
  arrows: true,
};

let mobileUnbelievableSettings = {
  slidesToShow: 1.6,
  dots: false,
  lazyLoad: true,
  // initialSlide: 0,
  infinite: false,
  autoplay: false,
  speed: 500,
  slidesToScroll: 1,
  // adaptiveHeight: true,
  arrows: false,
};

const Productslider = (props) => {
  const { 
    visible,
    title,
    entity,
    numberOfRows,
    cellType,
    isMobile,
    description,
    type,
    section,
    buttonText,
    _id
   } = props;

   const [loading, setLoading] = React.useState(false);
   const [parentProductId, setParentProductId] = React.useState("");
   const [productDrawer, setproductDrawer] = React.useState(false);
   const [similarProduct, setsimilarProduct] = React.useState(false);
   const [similarMobileDrawer, setSimilarMobileDrawer] = useState(false);
   const [productId, setproductId] = useState([]);
   // Here we use item offsets; we could also use page offsets
   // following the API or data you're working with.
 
   // View More Moulde for Just In
   const handleViewMore = (name, id) => {
    switch (name) {
      case JUST_IN:
        Router.push(`${PROD_LIST_PAGE}/${JUST_IN}/${id}`);
        break;    
      case KNOCKOUT_DEALS:
        Router.push(`${PROD_LIST_PAGE}/${KNOCKOUT_DEALS}/${id}`);
        break;
      default:
        break;
    }
   };

      // Similar product
     const handleSimilarProduct = (parentProductId) => {
      if(isMobile){
        setproductId(parentProductId);

        getSimilarProduct(parentProductId)
          .then((data) => {
            setsimilarProduct(
              data && data.data && data.data.products ? data.data.products : []
            );
            setSimilarMobileDrawer(!similarMobileDrawer);
            setproductId("");
          })
          .catch((err) => {
            setsimilarProduct([]);
            setSimilarMobileDrawer(!similarMobileDrawer);
            setproductId("");
          });

      } else {

        setParentProductId(parentProductId);
        setLoading(true);
    
        getSimilarProduct(parentProductId)
          .then((data) => {
            setproductDrawer(!productDrawer);
            setsimilarProduct(
              data && data.data && data.data.products ? data.data.products : []
            );
            setLoading(false);
          })
          .catch((err) => {
            setproductDrawer(!productDrawer);
            setsimilarProduct([]);
            setLoading(false);
          });
      }
    };
    
    const closeDrawer = () => {
      setproductDrawer(false);
    };

    const closeMobileDrawer = () => {
      setSimilarMobileDrawer(!similarMobileDrawer);
    };

  return (
    <Wrapper>
      {isMobile ? (
        entity && type == 3 && entity.length > 0 && (
          <div
            className="col-12 sale_title_container_mobile p-0"
          >
            {NEW_ARRIVALS_DAY.includes(_id) ? (
              <div className="pb-3">
                <div className="row m-0 pb-3 align-items-center px-1 pt-3 pb-1 theme_border_bottom">
                  <div className="col-9">
                    <div className="ecom_header">
                      <h4>{title}</h4>
                      <p className="slider_description_section">{parseStringToHtml(description)}</p>
                    </div>
                  </div>
                  <div className="col-3 text-right">
                    <p
                      className="ecom_view"
                      onClick={() => handleViewMore(JUST_IN, _id)}
                    >
                      View All
                    </p>
                  </div>
                </div>  
                <div className="col-sm-12 col-md-12 col-lg-12 col-xl-12 px-0 pt-2">
                  <div className="col-12 slick_bannerArrow p-0">
                      <CustomSlider settings={mobileSettings}>
                        {entity && entity.length > 0
                          ? entity.map((data, index) => (
                            <Wrapper>
                              {data?.plpResponse ? (
                                <ProductMobileCard
                                  isMobileView={isMobile}
                                  key={"plist-" + index}
                                  className={"col-12 px-1"}
                                  {...data.plpResponse}
                                  product={data.plpResponse}
                                  productId={productId}
                                  handleSimilarProduct={handleSimilarProduct}
                                  // productLoading={productLoading}
                                  // isApiCalling={isApiCalling}
                                />
                              ) : (
                                <div className="col-12 product_container px-1" key={index}>
                                  <div className="product_card" onClick={() => handleEcomClick(data)}>
                                      <div className="ecom_img"
                                      
                                      style={{ width: "100%", aspectRatio: cellType === 1
                                      ? "1/1"
                                      : cellType === 2 ? "1/1" 
                                        : cellType === 3 ? "1/1.3" : "1/1.3"}}>
                                        <Image
                                        unoptimized
                                          src={
                                            data.images && data.images[0]
                                              ? fetchKeyAndGenLink({
                                                  URL:
                                                    data.images[0].extraLarge ||
                                                    data.images[0].large || PLACE_HOLDER,
                                                  width: 469,
                                                  height: 631,
                                                   quality: 80,
                                                })
                                              : ""
                                          }
                                          width={469}
                                          height={631}
                                          placeholder="blur"
                                          blurDataURL={blurDataURLCreator({
                                            width: 469,
                                            height: 631,
                                          })}
                                          onClick={() => handleEcomClick(data)}
                                          alt={data && data.value}
                                      
                                          className={
                                            cellType === 1
                                              ? "border_radius img-fluid gradient-border"
                                              : cellType === 2 ? "img-fluid gradient-border" 
                                                : cellType === 3 ? "rectengleImage gradient-border" : "NocellType"
                                          }
                                          quality="100"
                                          priority
                                        />
                                      </div>
                                      <div className="ecom_mobileTitle">
                                        <div className="ecomProductName">{data.name}</div>
                                        <div className="text-left">
                                          {data.discountPrice == 0 ? (
                                            <Wrapper>
                                              {data.price && <span className="discountPrice">
                                                {" "}
                                                {data.currency}{" "}
                                                {convertToFloat(
                                                  data.price && data.price
                                                    ? data.price
                                                    : 0.0,
                                                  2
                                                )}{" "}
                                              </span>}
                                            </Wrapper>
                                          ) : (
                                            <div className="d-flex">
                                              <div>
                                                {data.discountPrice ? (
                                                  <span className="discountPrice">
                                                    {" "}
                                                    {data.currency}{" "}
                                                    {convertToFloat(
                                                      data.discountPrice && data.discountPrice
                                                      ? data.discountPrice
                                                        : 0.0,
                                                      2
                                                    )}
                                                  </span>
                                                ) : (
                                                  ""
                                                )}
                                              </div>
                                              {data.offerName && <span className="productOfferTitle">
                                                {" "}
                                                {data.offerName}
                                                {" "}
                                              </span>}
                                            </div>
                                          )}
                                        </div>
                                      </div>
                                  </div>
                                </div>
                              )}
                            </Wrapper>
                            )) : ""}
                      </CustomSlider>
                      </div>
                </div>
              </div>
            ) : (title && title.toUpperCase() == 'UNBELIEVABLE DEALS') ? (
              <div className="pb-2">
                <div className="row m-0 pb-3 align-items-center px-1 pt-4 pb-1 border-top theme_border_bottom">
                  <div className="col-12">
                    <div className="ecom_header">
                      <h4>{title}</h4>
                      <p className="slider_description_section">{parseStringToHtml(description)}</p>
                    </div>
                  </div>
                </div>  
                <div className="col-sm-12 col-md-12 col-lg-12 col-xl-12 px-0 pt-2">
                  <div className="col-12 slick_bannerArrow p-0">
                    <CustomSlider settings={mobileUnbelievableSettings}>
                        {entity && entity.length > 0
                        ? entity.map((data, index) => (
                            <div className="col-12 product_container px-2" key={index}>
                                <div className="product_card" onClick={() => handleEcomClick(data)}> 
                                    <div className="ecom_img"
                                    
                                    style={{ width: "100%", aspectRatio: cellType === 1
                                    ? "1/1"
                                    : cellType === 2 ? "1/1" 
                                      : cellType === 3 ? "1/1.3" : "1/1.3"}}>
                                      <Image
                                      unoptimized
                                        src={
                                          data.images && data.images[0]
                                            ? fetchKeyAndGenLink({
                                                URL:
                                                  data.images[0].extraLarge ||
                                                  data.images[0].large || PLACE_HOLDER,
                                                width: 469,
                                                height: 631,
                                                 quality: 80,
                                              })
                                            : ""
                                        }
                                        width={469}
                                        height={631}
                                        placeholder="blur"
                                        blurDataURL={blurDataURLCreator({
                                          width: 469,
                                          height: 631,
                                        })}
                                        // onClick={() => handleEcomClick(data)}
                                        alt={data && data.value}
                                    
                                        className={
                                          cellType === 1
                                            ? "border_radius img-fluid gradient-border"
                                            : cellType === 2 ? "img-fluid gradient-border" 
                                              : cellType === 3 ? "rectengleImage gradient-border" : "NocellType"
                                        }
                                        quality="100"
                                        priority
                                      />
                                    </div>
                                    {/* <div className="ecom_mobileTitle">
                                      <div className="ecomProductName">{data.name}</div>
                                      <div className="text-left">
                                        {data.offerName && <span className="productOfferTitle">
                                          {" "}
                                          {data.offerName}
                                          {" "}
                                        </span>}
                                      </div>
                                    </div> */}
                                </div>
                            </div>
                            ))
                        : ""}
                    </CustomSlider>
                  </div>
                </div>
              </div>
            ) : (title && title.toUpperCase() == 'BEST STYLE') ? (
              <div className="pb-2">
                <div className="row m-0 pb-3 align-items-center px-1 pt-4 pb-1 border-top theme_border_bottom">
                  <div className="col-12">
                    <div className="ecom_header">
                      <h4>{title}</h4>
                      <p className="slider_description_section">{parseStringToHtml(description)}</p>
                    </div>
                  </div>
                </div>  
                <div className="col-sm-12 col-md-12 col-lg-12 col-xl-12 px-0 pt-2">
                  <div className="col-12 slick_bannerArrow p-0">
                    <CustomSlider settings={mobileUnbelievableSettings}>
                        {entity && entity.length > 0
                        ? entity.map((data, index) => (
                            <div className="col-12 product_container px-2" key={index}>
                                <div className="product_card" onClick={() => handleEcomClick(data)}>
                                    <div 
                                      className="ecom_img"
                                      style={{ width: "100%", aspectRatio: cellType === 1
                                      ? "1/1"
                                      : cellType === 2 ? "1/1" 
                                      : cellType === 3 ? "1/1.3" : "1/1.3"}}>
                                      <Image
                                      unoptimized
                                        src={
                                          data.images && data.images[0]
                                            ? fetchKeyAndGenLink({
                                                URL:
                                                  data.images[0].extraLarge ||
                                                  data.images[0].large || PLACE_HOLDER,
                                                width: 469,
                                                height: 631,
                                                 quality: 80,
                                              })
                                            : ""
                                        }
                                        width={469}
                                        height={631}
                                        placeholder="blur"
                                        blurDataURL={blurDataURLCreator({
                                          width: 469,
                                          height: 631,
                                        })}
                                        // onClick={() => handleEcomClick(data)}
                                        alt={data && data.value}
                                    
                                        className={
                                          cellType === 1
                                            ? "border_radius img-fluid gradient-border"
                                            : cellType === 2 ? "img-fluid gradient-border" 
                                              : cellType === 3 ? "rectengleImage gradient-border" : "NocellType"
                                        }
                                        quality="100"
                                        priority
                                      />
                                    </div>
                                    {/* <div className="ecom_mobileTitle">
                                      <div className="ecomProductName">{data.name}</div>
                                      <div className="text-left">
                                        {data.offerName && <span className="productOfferTitle">
                                          {" "}
                                          {data.offerName}
                                          {" "}
                                        </span>}
                                      </div>
                                    </div> */}
                                </div>
                            </div>
                            ))
                        : ""}
                    </CustomSlider>
                  </div>
                </div>
              </div>
            ) : TOP_DEALS_DAY.includes(_id) ? (
             <div className="">
               <div className="row m-0 pb-3 align-items-center px-1 pt-3 pb-1 theme_border_bottom">
                  <div className="col-9">
                    <div className="ecom_header">
                      <h4>{title}</h4>
                      <p className="slider_description_section">{parseStringToHtml(description)}</p>
                    </div>
                  </div>
                  <div className="col-3 text-right">
                    <p
                      className="ecom_view"
                      onClick={() => handleViewMore(KNOCKOUT_DEALS, _id)}
                    >
                      View All
                    </p>
                  </div>
                </div>   
               <div className="col-sm-12 col-md-12 col-lg-12 col-xl-12 px-0 pt-2">
                 <div className="col-12 slick_bannerArrow p-0">
                   <CustomSlider settings={mobileSettings}>
                    {entity && entity.length > 0
                      ? entity.map((data, index) => (
                        <Wrapper>
                          {data?.plpResponse ? (
                            <ProductMobileCard
                              isMobileView={isMobile}
                              key={"plist-" + index}
                              className={"col-12 px-1"}
                              {...data.plpResponse}
                              product={data.plpResponse}
                              // productLoading={productLoading}
                              // isApiCalling={isApiCalling}
                            />
                          ) : (
                            <div className="col-12 sale_item" key={index}>
                              <span
                                className="d-inline-block position-relative"
                                style={{ width: "100%", aspectRatio: cellType === 1
                                ? "1/1"
                                : cellType === 2 ? "1/1" 
                                  : cellType === 3 ? "1/1.5" : "1/1.5"}}
                              >
                                <Image
                                unoptimized
                                  src={
                                    data.images && data.images[0]
                                      ? fetchKeyAndGenLink({
                                          URL:
                                            data.images[0].extraLarge ||
                                            data.images[0].large || PLACE_HOLDER,
                                          width: 469,
                                          height: 669,
                                           quality: 80,
                                        })
                                      : ""
                                  }
                                  width={469}
                                  height={669}
                                  placeholder="blur"
                                  blurDataURL={blurDataURLCreator({
                                    width: 469,
                                    height: 669,
                                  })}
                                  onClick={() => handleEcomClick(data)}
                                  alt={data && data.value}
                              
                                  className={
                                    cellType === 1
                                      ? "border_radius img-fluid gradient-border"
                                      : cellType === 2 ? "img-fluid gradient-border" 
                                        : cellType === 3 ? "rectengleImage gradient-border" : "NocellType"
                                  }
                                  quality="100"
                                  priority
                                />
                                {(data.name || data.desc) && <div className="banner_details m-0">
                                  {data.name && <span>{data.name}</span>}
                                  {data.desc && <h6>{data.desc}</h6>}
                                  <div className="row m-0">
                                    {data.discountPrice == 0 ? (
                                      <Wrapper>
                                        {data.price && <span className="discountPrice">
                                          {" "}
                                          {data.currency}{" "}
                                          {convertToFloat(
                                            data.price && data.price
                                              ? data.price
                                              : 0.0,
                                            2
                                          )}{" "}
                                        </span>}
                                      </Wrapper>
                                    ) : (
                                      <Wrapper>
                                        {data.discountPrice ? (
                                          <span className={`discountPrice ${data.offerName ? `col-12` : ``} p-0`}>
                                            {" "}
                                            {data.currency}{" "}
                                            {convertToFloat(
                                              data.discountPrice && data.discountPrice
                                              ? data.discountPrice
                                                : 0.0,
                                              2
                                            )}
                                          </span>
                                        ) : (
                                          ""
                                        )}

                                        {data.price && <span className="srachedPrice">
                                            {" "}
                                            {data.currency}{" "}
                                            {convertToFloat(
                                              data.price && data.price
                                                ? data.price
                                                : 0.0,
                                              2
                                            )}{" "}
                                          </span>}
                                      </Wrapper>
                                    )}
                                    {data.offerName && <span className="mainPrice pl-2">
                                        {" "}
                                        ({data.offerName})
                                        {" "}
                                      </span>}
                                  </div>
                                  {data.buttonText ? (
                                  <button
                                    className="banner_details_button"
                                    onClick={() => handleEcomClick(data)}
                                  >
                                      {data.buttonText}
                                    </button>
                                  ) : (
                                    ""
                                  )}
                                </div>}
                              </span>
                            </div>
                          )}
                        </Wrapper>
                        ))
                      : ""}
                   </CustomSlider>
                 </div>
               </div>
             </div>
            ) : (
              <div className="col-sm-12 col-md-12 col-lg-12 col-xl-12 px-0 pt-2">
                <div className="col-12 slick_bannerArrow p-0">
                    <CustomSlider settings={mobileSettings}>
                        {entity && entity.length > 0
                        ? entity.map((data, index) => (
                            <div className="col-12 product_container px-2" key={index}>
                                <div className="product_card" onClick={() => handleEcomClick(data)}>
                                    <div className="ecom_img"
                                    
                                    style={{ width: "100%", aspectRatio: cellType === 1
                                    ? "1/1"
                                    : cellType === 2 ? "1/1" 
                                      : cellType === 3 ? "1/1.3" : "1/1.3"}}>
                                    <Image
                                    unoptimized
                                        src={
                                        data.images && data.images[0]
                                            ? fetchKeyAndGenLink({ URL: data.images[0].extraLarge ||
                                                data.images[0].large || PLACE_HOLDER, height: 231 })
                                            : ""
                                        }
                                        alt={data && data.value}
                                        width="100%"
                                        height="100%"
                                        loading="lazy"
                                        className="imageSection"
                                        priority
                                    />
                                    </div>
                                    <div className="ecom_mobileTitle">
                                      <div className="ecomProductName">{data.name}</div>
                                      <div className="d-flex">
                                            {data.discountPrice == 0 ? (
                                              <Wrapper>
                                                {data.price && <span className="discountPrice">
                                                  {" "}
                                                  {data.currency}{" "}
                                                  {convertToFloat(
                                                    data.price && data.price
                                                      ? data.price
                                                      : 0.0,
                                                    2
                                                  )}{" "}
                                                </span>}
                                              </Wrapper>
                                            ) : (
                                              <Wrapper>
                                                {data.discountPrice ? (
                                                  <span className="discountPrice">
                                                    {" "}
                                                    {data.currency}{" "}
                                                    {convertToFloat(
                                                      data.discountPrice && data.discountPrice
                                                      ? data.discountPrice
                                                        : 0.0,
                                                      2
                                                    )}
                                                  </span>
                                                ) : (
                                                  ""
                                                )}

                                                {data.price && <span className="strikePrice">
                                                  {" "}
                                                  {data.currency}{" "}
                                                  {convertToFloat(
                                                    data.price && data.price
                                                      ? data.price
                                                      : 0.0,
                                                    2
                                                  )}{" "}
                                                </span>}
                                              </Wrapper>
                                            )}
                                          </div>
                                    </div>
                                </div>
                            </div>
                            ))
                        : ""}
                    </CustomSlider>
                    </div>
              </div>
            )}
        </div>
        )
      ) : (
        <div>
          {/* <div className="sale_container"> */}
          {entity && entity.length > 0 && (
            <div
              // className={
              //   isMobile
              //     ? "col-12 sale_title_container_mobile"
              //     : "col-12 sale_title_container"
              // }
            >
              {/* {visible ? (
                <div className="row">
                  <div className="col-12 border-bottom text-center">
                    <h1 className="ecom_title">{visible ? title : ""}</h1>
                    {description ? (
                      <p className="ecom_dec">{parseStringToHtml(description)}</p>
                    ) : (
                      ""
                    )}
                  </div>
                  <div className="col-12 col-sm-12 col-md-12 col-lg-3 col-xl-4" />
                </div>
              ) : (
                ""
              )} */}
              
              {/* TRENDING NOW */}
              {FINAL_HOUR_DISCOUNT_SECTION.includes(_id) ? (
                <div className={`pb-3 col-12 sale_title_container 1`}>
                  <div className="container">
                    <div className="row m-0 pb-2 align-items-center px-1 pt-1 pb-1 theme_border_bottom">
                        <div className="col-9 pl-0">
                          <div className="ecom_header">
                            <h4>{title}</h4>
                            <p className="slider_description_section">{parseStringToHtml(description)}</p>
                          </div>
                        </div>
                        <div className="col-3 text-right">
                          {/* <p
                            className="ecom_view"
                            onClick={() => handleViewMore(JUST_IN, _id)}
                          >
                            View All
                          </p> */}
                        </div>
                    </div>  
                  </div>
                  <div className="container">
                    <div className="row col-sm-12 col-md-12 col-lg-12 col-xl-12 px-1 pt-2">
                      <div className="col-12 slick_bannerArrow p-0">
                          <CustomSlider settings={webNewArrivalSettings}>
                            {entity && entity.length > 0
                              ? entity.map((data, index) => (
                                <Wrapper>
                                  {data?.plpResponse ? (
                                    <div className="position-relative">
                                      <ProductGrid
                                        key={index}
                                        {...data?.plpResponse}
                                        product={data?.plpResponse}
                                        handleSimilarProduct={handleSimilarProduct}
                                        arrowView={false}
                                        loading={loading}
                                        extraClass="col-12 position-relative"
                                        recentCss={true}
                                        // showSnackbar={showSnackbar}
                                        SelectedparentProductId={parentProductId}
                                        isStore={props.isStore}
                                      />
                                    </div>
                                  ) : (
                                    <div className="col-12 product_container px-1 cursorPoiter" key={index}>
                                      <div className="product_card" onClick={() => handleEcomClick(data)}>
                                          <div className="ecom_img"
                                          
                                          style={{ width: "100%", aspectRatio: cellType === 1
                                          ? "1/1"
                                          : cellType === 2 ? "1/1" 
                                            : cellType === 3 ? "1/1.3" : "1/1.3"}}>
                                            <Image
                                            unoptimized
                                              src={
                                                data.images && data.images[0]
                                                  ? fetchKeyAndGenLink({
                                                      URL:
                                                        data.images[0].extraLarge ||
                                                        data.images[0].large || PLACE_HOLDER,
                                                      width: 469,
                                                      height: 631,
                                                      quality: 80,
                                                    })
                                                  : ""
                                              }
                                              width={469}
                                              height={631}
                                              placeholder="blur"
                                              blurDataURL={blurDataURLCreator({
                                                width: 469,
                                                height: 631,
                                              })}
                                              alt={data && data.value}
                                          
                                              className={
                                                cellType === 1
                                                  ? "border_radius img-fluid gradient-border"
                                                  : cellType === 2 ? "img-fluid gradient-border" 
                                                    : cellType === 3 ? "rectengleImage gradient-border" : "NocellType"
                                              }
                                              quality="100"
                                              priority
                                            />
                                          </div>
                                          <div className="ecomDetailSection">
                                            <div className="ecomProductName">{data.name}</div>
                                            <div className="text-left">
                                              {data.discountPrice == 0 ? (
                                                <Wrapper>
                                                  {data.price && <span className="discountPrice">
                                                    {" "}
                                                    {data.currency}{" "}
                                                    {convertToFloat(
                                                      data.price && data.price
                                                        ? data.price
                                                        : 0.0,
                                                      2
                                                    )}{" "}
                                                  </span>}
                                                </Wrapper>
                                              ) : (
                                                <div className="">
                                                  <div>
                                                    {data.discountPrice ? (
                                                      <span className="discountPrice">
                                                        {" "}
                                                        {data.currency}{" "}
                                                        {convertToFloat(
                                                          data.discountPrice && data.discountPrice
                                                          ? data.discountPrice
                                                            : 0.0,
                                                          2
                                                        )}
                                                      </span>
                                                    ) : (
                                                      ""
                                                    )}
                                                  </div>
                                                  {data.offerName && <span className="productOfferTitle">
                                                    {" "}
                                                    {data.offerName}
                                                    {" "}
                                                  </span>}
                                                </div>
                                              )}
                                            </div>
                                          </div>
                                        </div>
                                    </div>
                                  )}
                                </Wrapper>
                                )) : ""}
                          </CustomSlider>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (title && title.toUpperCase() == 'BUDGET BUYS') ? (
                <div className={`pb-3 col-12 sale_title_container 2`}>
                  <div className="row m-0 pb-2 align-items-center px-1 pt-1 pb-1 theme_border_bottom">
                    <div className="col-9 pl-0">
                      <div className="ecom_header">
                        <h4>{title}</h4>
                        <p className="slider_description_section">{parseStringToHtml(description)}</p>
                      </div>
                    </div>
                    <div className="col-3 text-right">
                      {/* <p
                        className="ecom_view"
                        onClick={() => handleViewMore(JUST_IN, _id)}
                      >
                        View All
                      </p> */}
                    </div>
                  </div>  
                  <div className="col-sm-12 col-md-12 col-lg-12 col-xl-12 px-0 pt-3">
                    <div className="col-12 slick_bannerArrow p-0">
                        <CustomSlider settings={webBudgetSettings}>
                          {entity && entity.length > 0
                            ? entity.map((data, index) => (
                              <Wrapper>
                                <div className="col-12 cursorPoiter product_container px-1" key={index}>
                                  <div className="product_card" onClick={() => handleEcomClick(data)}>
                                    <div className="ecom_img"
                                    
                                    style={{ width: "100%", aspectRatio: cellType === 1
                                    ? "1/1"
                                    : cellType === 2 ? "1/1" 
                                      : cellType === 3 ? "1/1.3" : "1/1.3"}}>
                                      <Image
                                      unoptimized
                                        src={
                                          data.images && data.images[0]
                                            ? fetchKeyAndGenLink({
                                                URL:
                                                  data.images[0].extraLarge ||
                                                  data.images[0].large || PLACE_HOLDER,
                                                width: 469,
                                                height: 631,
                                                 quality: 80,
                                              })
                                            : ""
                                        }
                                        width={469}
                                        height={631}
                                        placeholder="blur"
                                        blurDataURL={blurDataURLCreator({
                                          width: 469,
                                          height: 631,
                                        })}
                                        // onClick={() => handleEcomClick(data)}
                                        alt={data && data.value}
                                    
                                        className={
                                          cellType === 1
                                            ? "border_radius img-fluid gradient-border"
                                            : cellType === 2 ? "img-fluid gradient-border" 
                                              : cellType === 3 ? "rectengleImage gradient-border" : "NocellType"
                                        }
                                        quality="100"
                                        priority
                                      />
                                    </div>
                                  </div>
                                </div>
                              </Wrapper>
                              )) : ""}
                        </CustomSlider>
                        </div>
                  </div>
                </div>
              ) : FAVOURITE_STORE_SECTION.includes(_id) ? (
                <div className={`pb-3 col-12 sale_title_container 3`}>
                    <div className="row m-0 pb-2 align-items-center px-1 pt-1 pb-1 theme_border_bottom">
                        <div className="col-9 pl-0">
                          <div className="ecom_header">
                            <h4>{title}</h4>
                            <p className="slider_description_section">{parseStringToHtml(description)}</p>
                          </div>
                        </div>
                        <div className="col-3 text-right">
                          {/* <p
                            className="ecom_view"
                            onClick={() => handleViewMore(JUST_IN, _id)}
                          >
                            View All
                          </p> */}
                        </div>
                    </div>  
                    <div className="col-sm-12 col-md-12 col-lg-12 col-xl-12 px-0 pt-2">
                        <div className="col-12 slick_bannerArrow p-0">
                            <CustomSlider settings={webHotDealsSettings}>
                              {entity && entity.length > 0
                                ? entity.map((data, index) => (
                                  <Wrapper>
                                    <div className="col-12 cursorPoiter product_container px-1" key={index}>
                                      <div className="hotDeals_card my-2" onClick={() => handleEcomClick(data)}>
                                        <div className="d-flex">
                                          <div className="ecom_img hotDeals_cardImge col-5 pl-1 pt-1"
                                            style={{
                                              width: "100%",
                                              aspectRatio: cellType === 1
                                              ? "1/1"
                                              : cellType === 2 ? "1/1" 
                                              : cellType === 3 ? "1/1" : "1/1.3"}}>
                                            <Image
                                            unoptimized
                                              src={
                                                data.images && data.images[0]
                                                  ? fetchKeyAndGenLink({
                                                      URL:
                                                        data.images[0].extraLarge ||
                                                        data.images[0].large || PLACE_HOLDER,
                                                      width: 469,
                                                      height: 660,
                                                      quality: 80,
                                                    })
                                                  : ""
                                              }
                                              width={469}
                                              height={660}
                                              placeholder="blur"
                                              blurDataURL={blurDataURLCreator({
                                                width: 469,
                                                height: 660,
                                              })}
                                              // onClick={() => handleEcomClick(data)}
                                              alt={data && data.value}
                                          
                                              className={
                                                cellType === 1
                                                  ? "border_radius img-fluid gradient-border"
                                                  : cellType === 2 ? "img-fluid gradient-border" 
                                                    : cellType === 3 ? "rectengleImage gradient-border" : "NocellType"
                                              }
                                              quality="100"
                                              priority
                                            />
                                          </div>
                                          <div className="col-7 pl-0 pr-2">
                                            {(data.name || data.desc) && <div className="banner_details blog_inner_details m-0">
                                              {data.name && <h2>{data.name}</h2>}
                                              {
                                              data.sellerDesc ? (
                                                <>
                                                  {data?.sellerDesc?.en && <h6 className="twoLinedesc discripFont">{data?.sellerDesc?.en}</h6>}
                                                  {data.buttonText ? (
                                                    <div
                                                      className="more_button"
                                                      onClick={() => handleEcomClick(data)}
                                                    >
                                                      {data.buttonText}
                                                    </div>
                                                  ) : (
                                                    ""
                                                  )}
                                                </>
                                              ) : (
                                                <>
                                                  {data.desc && <h6 className="twoLinedesc discripFont">{data.desc}</h6>}
                                                  {data.buttonText ? (
                                                    <div
                                                      className="more_button"
                                                      onClick={() => handleEcomClick(data)}
                                                    >
                                                      {data.buttonText}
                                                    </div>
                                                  ) : (
                                                    ""
                                                  )}
                                                </>
                                              )}
                                            </div>}
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </Wrapper>
                                  )) : ""}
                            </CustomSlider>
                          </div>
                    </div>
                  
                </div>
              ) : (title && title.toUpperCase() == 'BEST STYLES') ? (
                <div className={`pb-3 col-12 sale_title_container`}>
                  <div className="row m-0 pb-2 align-items-center px-1 pt-1 pb-1 theme_border_bottom">
                    <div className="col-9 pl-0">
                      <div className="ecom_header">
                        <h4>{title}</h4>
                        <p className="slider_description_section">{parseStringToHtml(description)}</p>
                      </div>
                    </div>
                    <div className="col-3 text-right">
                      {/* <p
                        className="ecom_view"
                        onClick={() => handleViewMore(JUST_IN, _id)}
                      >
                        View All
                      </p> */}
                    </div>
                  </div>  
                  <div className="col-sm-12 col-md-12 col-lg-12 col-xl-12 px-0 pt-3">
                    <div className="col-12 slick_bannerArrow p-0">
                        <CustomSlider settings={webBestStyleSettings}>
                          {entity && entity.length > 0
                            ? entity.map((data, index) => (
                              <Wrapper>
                                <div className="col-12 cursorPoiter product_container px-1" key={index}>
                                  <div className="product_card" onClick={() => handleEcomClick(data)}>
                                    <div className="ecom_img"
                                    
                                    style={{ width: "100%", aspectRatio: cellType === 1
                                    ? "1/1"
                                    : cellType === 2 ? "1/1" 
                                      : cellType === 3 ? "1/1.3" : "1/1.3"}}>
                                      <Image
                                      unoptimized
                                        src={
                                          data.images && data.images[0]
                                            ? fetchKeyAndGenLink({
                                                URL:
                                                  data.images[0].extraLarge ||
                                                  data.images[0].large || PLACE_HOLDER,
                                                width: 469,
                                                height: 631,
                                                 quality: 80,
                                              })
                                            : ""
                                        }
                                        width={469}
                                        height={631}
                                        placeholder="blur"
                                        blurDataURL={blurDataURLCreator({
                                          width: 469,
                                          height: 631,
                                        })}
                                        // onClick={() => handleEcomClick(data)}
                                        alt={data && data.value}
                                    
                                        className={
                                          cellType === 1
                                            ? "border_radius img-fluid gradient-border"
                                            : cellType === 2 ? "img-fluid gradient-border" 
                                              : cellType === 3 ? "rectengleImage gradient-border" : "NocellType"
                                        }
                                        quality="100"
                                        priority
                                      />
                                    </div>
                                  </div>
                                </div>
                              </Wrapper>
                              )) : ""}
                        </CustomSlider>
                        </div>
                  </div>
                </div>
              ) : (title && title.toUpperCase() == 'UNBELIEVABLE DEALS') ? (
                <div className={`pb-3 col-12 sale_title_container 4`}>
                  <div className="row m-0 pb-2 align-items-center px-1 pt-1 pb-1 theme_border_bottom">
                    <div className="col-9 pl-0">
                      <div className="ecom_header">
                        <h4>{title}</h4>
                        <p className="slider_description_section">{parseStringToHtml(description)}</p>
                      </div>
                    </div>
                    <div className="col-3 text-right">
                      {/* <p
                        className="ecom_view"
                        onClick={() => handleViewMore(JUST_IN, _id)}
                      >
                        View All
                      </p> */}
                    </div>
                  </div>  
                  <div className="col-sm-12 col-md-12 col-lg-12 col-xl-12 px-0 pt-3">
                    <div className="col-12 slick_bannerArrow p-0">
                        <CustomSlider settings={webUnbelievableSettings}>
                          {entity && entity.length > 0
                            ? entity.map((data, index) => (
                              <Wrapper>
                                <div className="col-12 cursorPoiter product_container px-1" key={index}>
                                  <div className="product_card" onClick={() => handleEcomClick(data)}>
                                    <div className="ecom_img"
                                    
                                    style={{ width: "100%", aspectRatio: cellType === 1
                                    ? "1/1"
                                    : cellType === 2 ? "1/1" 
                                      : cellType === 3 ? "1/1.3" : "1/1.3"}}>
                                      <Image
                                      unoptimized
                                        src={
                                          data.images && data.images[0]
                                            ? fetchKeyAndGenLink({
                                                URL:
                                                  data.images[0].extraLarge ||
                                                  data.images[0].large || PLACE_HOLDER,
                                                width: 469,
                                                height: 631,
                                                 quality: 80,
                                              })
                                            : ""
                                        }
                                        width={469}
                                        height={631}
                                        placeholder="blur"
                                        blurDataURL={blurDataURLCreator({
                                          width: 469,
                                          height: 631,
                                        })}
                                        // onClick={() => handleEcomClick(data)}
                                        alt={data && data.value}
                                    
                                        className={
                                          cellType === 1
                                            ? "border_radius img-fluid gradient-border"
                                            : cellType === 2 ? "img-fluid gradient-border" 
                                              : cellType === 3 ? "rectengleImage gradient-border" : "NocellType"
                                        }
                                        quality="100"
                                        priority
                                      />
                                    </div>
                                  </div>
                                </div>
                              </Wrapper>
                              )) : ""}
                        </CustomSlider>
                        </div>
                  </div>
                </div>
              ) : (title && title.toUpperCase() == 'MOST LOVED BRANDS') ? (
                <div className={`pb-3 col-12 sale_title_container container_bg_section`}>
                  <div className="row m-0 pb-2 align-items-center px-1 pt-1 pb-1 theme_border_bottom">
                    <div className="col-9 pl-0">
                      <div className="ecom_header">
                        <h4>{title}</h4>
                        <p className="slider_description_section">{parseStringToHtml(description)}</p>
                      </div>
                    </div>
                    <div className="col-3 text-right">
                      {/* <p
                        className="ecom_view"
                        onClick={() => handleViewMore(JUST_IN, _id)}
                      >
                        View All
                      </p> */}
                    </div>
                  </div>  
                  <div className="col-sm-12 col-md-12 col-lg-12 col-xl-12 px-0 pt-3">
                    <div className="col-12 slick_bannerArrow p-0">
                        <CustomSlider settings={weblovedBrandSettings}>
                          {entity && entity.length > 0
                            ? entity.map((data, index) => (
                              <Wrapper>
                                <div className="col-12 cursorPoiter product_container px-1" key={index}>
                                  <div className="" onClick={() => handleEcomClick(data)}>
                                        <div className="ecom_img"
                                        
                                        style={{ width: "100%", aspectRatio: cellType === 1
                                        ? "1/1"
                                        : cellType === 2 ? "1/1" 
                                          : cellType === 3 ? "1/1.3" : "1/1.3"}}>
                                          <Image
                                          unoptimized
                                            src={
                                              data.images && data.images[0]
                                                ? fetchKeyAndGenLink({
                                                    URL:
                                                      data.images[0].extraLarge ||
                                                      data.images[0].large || PLACE_HOLDER,
                                                    width: 230,
                                                    height: 230,
                                                     quality: 80,
                                                  })
                                                : ""
                                            }
                                            width={230}
                                            height={230}
                                            placeholder="blur"
                                            blurDataURL={blurDataURLCreator({
                                              width: 230,
                                              height: 230,
                                            })}
                                            // onClick={() => handleEcomClick(data)}
                                            alt={data && data.value}
                                        
                                            className={
                                              cellType === 1
                                                ? "border_radius img-fluid gradient-border"
                                                : cellType === 2 ? "img-fluid gradient-border" 
                                                  : cellType === 3 ? "rectengleImage gradient-border" : "NocellType"
                                            }
                                            quality="100"
                                            priority
                                          />
                                        </div>
                                    </div>
                                </div>
                              </Wrapper>
                              )) : ""}
                        </CustomSlider>
                        </div>
                  </div>
                </div>
              ) : (title && title.toUpperCase() == 'TOP BRANDS') ? (
                <div className={`pb-3 col-12 sale_title_container container_bg_section`}>
                  <div className="row m-0 pb-2 align-items-center px-1 pt-1 pb-1 theme_border_bottom">
                    <div className="col-9 pl-0">
                      <div className="ecom_header">
                        <h4>{title}</h4>
                        <p className="slider_description_section">{parseStringToHtml(description)}</p>
                      </div>
                    </div>
                    <div className="col-3 text-right">
                      {/* <p
                        className="ecom_view"
                        onClick={() => handleViewMore(JUST_IN, _id)}
                      >
                        View All
                      </p> */}
                    </div>
                  </div>  
                  <div className="col-sm-12 col-md-12 col-lg-12 col-xl-12 px-0 pt-3">
                    <div className="col-12 slick_bannerArrow p-0">
                        <CustomSlider settings={webTopBrandSettings}>
                          {entity && entity.length > 0
                            ? entity.map((data, index) => (
                              <Wrapper>
                                <div className="col-12 cursorPoiter product_container px-1" key={index}>
                                  <div className="" onClick={() => handleEcomClick(data)}>
                                    <div className="ecom_img"
                                    
                                    style={{ width: "100%", aspectRatio: cellType === 1
                                    ? "1/1"
                                    : cellType === 2 ? "1/1" 
                                      : cellType === 3 ? "1/1.3" : "1/1.3"}}>
                                      <Image
                                      unoptimized
                                        src={
                                          data.images && data.images[0]
                                            ? fetchKeyAndGenLink({
                                                URL:
                                                  data.images[0].extraLarge ||
                                                  data.images[0].large || PLACE_HOLDER,
                                                width: 469,
                                                height: 631,
                                                 quality: 80,
                                              })
                                            : ""
                                        }
                                        width={469}
                                        height={631}
                                        placeholder="blur"
                                        blurDataURL={blurDataURLCreator({
                                          width: 469,
                                          height: 631,
                                        })}
                                        // onClick={() => handleEcomClick(data)}
                                        alt={data && data.value}
                                    
                                        className={
                                          cellType === 1
                                            ? "border_radius img-fluid gradient-border"
                                            : cellType === 2 ? "img-fluid gradient-border" 
                                              : cellType === 3 ? "rectengleImage gradient-border" : "NocellType"
                                        }
                                        quality="100"
                                        priority
                                      />
                                    </div>
                                  </div>
                                </div>
                              </Wrapper>
                              )) : ""}
                        </CustomSlider>
                        </div>
                  </div>
                </div>
              ) : TOP_DEALS_DAY.includes(_id) ? (
                <div className={`pb-3 col-12 sale_title_container 5`}>
                  <div className="container">
                    <div className="row m-0 pb-2 align-items-center px-1 pt-1 pb-1 theme_border_bottom">
                        <div className="col-9 pl-0">
                          <div className="ecom_header">
                            <h4>{title}</h4>
                            <p className="slider_description_section">{parseStringToHtml(description)}</p>
                          </div>
                        </div>
                        <div className="col-3 text-right">
                          {/* <p
                            className="ecom_view"
                            onClick={() => handleViewMore(JUST_IN, _id)}
                          >
                            View All
                          </p> */}
                        </div>
                    </div>  
                  </div>
                  <div className="col-sm-12 col-md-12 col-lg-12 col-xl-12 px-0 pt-3">
                    <div className="container">
                      <div className="col-12 slick_bannerArrow p-0">
                          <CustomSlider settings={webNewArrivalSettings}>
                            {entity && entity.length > 0
                              ? entity.map((data, index) => (
                                <Wrapper>
                                  {data?.plpResponse ? (
                                    <div className="position-relative">
                                      <ProductGrid
                                        key={index}
                                        {...data?.plpResponse}
                                        product={data?.plpResponse}
                                        handleSimilarProduct={handleSimilarProduct}
                                        arrowView={false}
                                        loading={loading}
                                        extraClass="col-12 position-relative"
                                        recentCss={true}
                                        // showSnackbar={showSnackbar}
                                        SelectedparentProductId={parentProductId}
                                        isStore={props.isStore}
                                        // productCardCss={'lightProduct_background'}
                                      />
                                    </div>
                                  ) : (
                                    <div className="col-12 product_container px-1 cursorPoiter" key={index}>
                                      <div className="product_card" onClick={() => handleEcomClick(data)}>
                                          <div className="ecom_img"
                                          
                                          style={{ width: "100%", aspectRatio: cellType === 1
                                          ? "1/1"
                                          : cellType === 2 ? "1/1" 
                                            : cellType === 3 ? "1/1.3" : "1/1.3"}}>
                                            <Image
                                            unoptimized
                                              src={
                                                data.images && data.images[0]
                                                  ? fetchKeyAndGenLink({
                                                      URL:
                                                        data.images[0].extraLarge ||
                                                        data.images[0].large || PLACE_HOLDER,
                                                      width: 469,
                                                      height: 631,
                                                      quality: 80,
                                                    })
                                                  : ""
                                              }
                                              width={469}
                                              height={631}
                                              placeholder="blur"
                                              blurDataURL={blurDataURLCreator({
                                                width: 469,
                                                height: 631,
                                              })}
                                              alt={data && data.value}
                                          
                                              className={
                                                cellType === 1
                                                  ? "border_radius img-fluid gradient-border"
                                                  : cellType === 2 ? "img-fluid gradient-border" 
                                                    : cellType === 3 ? "rectengleImage gradient-border" : "NocellType"
                                              }
                                              quality="100"
                                              priority
                                            />
                                          </div>
                                          <div className="ecomDetailSection">
                                            <div className="ecomProductName">{data.name}</div>
                                            <div className="text-left">
                                              {data.discountPrice == 0 ? (
                                                <Wrapper>
                                                  {data.price && <span className="discountPrice">
                                                    {" "}
                                                    {data.currency}{" "}
                                                    {convertToFloat(
                                                      data.price && data.price
                                                        ? data.price
                                                        : 0.0,
                                                      2
                                                    )}{" "}
                                                  </span>}
                                                </Wrapper>
                                              ) : (
                                                <div className="">
                                                  <div>
                                                    {data.discountPrice ? (
                                                      <span className="discountPrice">
                                                        {" "}
                                                        {data.currency}{" "}
                                                        {convertToFloat(
                                                          data.discountPrice && data.discountPrice
                                                          ? data.discountPrice
                                                            : 0.0,
                                                          2
                                                        )}
                                                      </span>
                                                    ) : (
                                                      ""
                                                    )}
                                                  </div>
                                                  {data.offerName && <span className="productOfferTitle">
                                                    {" "}
                                                    {data.offerName}
                                                    {" "}
                                                  </span>}
                                                </div>
                                              )}
                                            </div>
                                          </div>
                                        </div>
                                    </div>
                                  )}
                                </Wrapper>
                                )) : ""}
                          </CustomSlider>
                          </div>
                    </div>
                  </div>
                </div>
              ) : (title && title.toUpperCase() == 'TRENDING NOW') ? (
                <div className={`sale_items Featured_Brands col-12 sale_title_container`}>
                  <div className="col-12 slick_bannerArrow px-0">
                      <div className="row m-0">
                        <div className="col-3">
                          <div className="p-2 Card_title">
                            {title ? <h1 className="ecom_title">{visible ? title : ""}</h1> : ""}
                            {description ? (
                              <p className="ecom_dec">{parseStringToHtml(description)}</p>
                              ) : (
                              ""
                            )}
                            <div className="web_view_more" onClick={() => handleViewMore(_id)}>
                              {buttonText ? buttonText : 'VIEW MORE'}
                            </div>
                          </div>
                        </div>

                          <div className="col-9">
                              <CustomSlider
                                settings={webSettings}
                              >
                                  {entity && entity.length > 0
                                    ? entity.map((data, index) => (
                                        <div className="col-12 sale_item" key={index}>
                                          <span
                                            className="d-inline-block position-relative"
                                            style={{ width: "100%", aspectRatio: cellType === 1
                                            ? "1/1"
                                            : cellType === 2 ? "1/1" 
                                              : cellType === 3 ? "1/1.5" : "1/1.5"}}
                                          >
                                            {/* FEATURED BRANDS */}
                                            <Image
                                            unoptimized
                                              src={
                                                data.images && data.images[0]
                                                  ? fetchKeyAndGenLink({
                                                      URL:
                                                        data.images[0].extraLarge ||
                                                        data.images[0].large || PLACE_HOLDER,
                                                      width: 669,
                                                      quality: 80,
                                                    })
                                                  : ""
                                              }
                                              height="100%"
                                              width="100%"
                                              onClick={() => handleEcomClick(data)}
                                              alt={data && data.value}
                                              layout="fill"
                                              placeholder="blur"
                                              blurDataURL={blurDataURLCreator({
                                                width: 469,
                                                height: 469,
                                              })}
                                              className={
                                                cellType === 1
                                                  ? "border_radius img-fluid"
                                                  : cellType === 2 ? "img-fluid" 
                                                    : cellType === 3 ? "rectengleImage" : "NocellType"
                                              }
                                              quality="100"
                                              priority
                                            />
                                            {(data.name || data.desc) && <div className="banner_details m-0">
                                              {data.name && <h2>{data.name}</h2>}
                                              {data.desc && <h6>{data.desc}</h6>}
                                              <div className="d-flex">
                                                {data.discountPrice ? (
                                                  <span className="discountPrice">
                                                    {" "}
                                                    {data.currency}{" "}
                                                    {convertToFloat(
                                                      data.discountPrice && data.discountPrice
                                                      ? data.discountPrice
                                                        : 0.0,
                                                      2
                                                    )}
                                                  </span>
                                                ) : (
                                                  ""
                                                )}

                                                {data.price && <span className="strikePrice">
                                                  {" "}
                                                  {data.currency}{" "}
                                                  {convertToFloat(
                                                    data.price && data.price
                                                      ? data.price
                                                      : 0.0,
                                                    2
                                                  )}{" "}
                                                </span>}
                                              </div>
                                              {data.buttonText ? (
                                              <button
                                                className="banner_details_button"
                                                onClick={() => handleEcomClick(data)}
                                              >
                                                  {data.buttonText}
                                                </button>
                                              ) : (
                                                ""
                                              )}
                                            </div>}
                                          </span>
                                        </div>
                                      ))
                                    : ""}
                              </CustomSlider>
                                </div>
                      </div>
                  </div>
                </div>
              ) : (title && title.toUpperCase() == 'BLOGS') ? (
                <div className={`sale_items slick_bannerArrow Featured_Brands col-12 sale_title_container`}>
                  <div className="col-12 slick_blog_section px-0">
                      <CustomSlider
                        settings={webBlogsSettings}
                      >
                        <div style={{ width: 550 }}>
                          <div className="row m-0 blogsContainer">
                            <div className="col-6">
                              <div className="p-2 pl-4 Card_title d-flex justify-content-space-between flex-column">
                                <div>
                                  {title ? <h1 className="ecom_title">{"MEN’S FASHION & LIFESTYLE"}</h1> : ""}
                                  {description ? (
                                    <p className="ecom_dec ecom_blog_dec pt-2">{parseStringToHtml(description)}</p>
                                    ) : (
                                      <p className="ecom_dec ecom_blog_dec pt-2">Lorem ipsum dolor sit amen, consectrtur adipiscing elit.</p>
                                  )}
                                </div>
                                <div className="web_view_more">
                                  {buttonText ? buttonText : 'READ MORE'}
                                </div>
                              </div>
                            </div>
                            <div className="col-6 d-flex align-items-center justify-content-center">
                              <Image
                              unoptimized
                                src={website_logo}
                                className="headericon"
                                alt="appLogo"
                                priority
                              />
                            </div>
                          </div>
                        </div>
                        {entity && entity.length > 0
                          ? entity.map((data, index) => (
                              <div className="col-12 sale_item" style={{ width: 330 }} key={index}>
                                <div
                                  className="d-inline-block blog_cards w-100 position-relative"
                                  // style={{ width: "100%", aspectRatio: cellType === 1
                                  // ? "1/1"
                                  // : cellType === 2 ? "1/1" 
                                  //   : cellType === 3 ? "1/1.5" : "1/1.5"}}
                                >
                                  {/* FEATURED BRANDS */}
                                  <Image
                                  unoptimized
                                    src={
                                      data.images && data.images[0]
                                        ? fetchKeyAndGenLink({
                                            URL:
                                              data.images[0].extraLarge ||
                                              data.images[0].large || PLACE_HOLDER,
                                            width: 669,
                                             quality: 80,
                                          })
                                        : ""
                                    }
                                    height="100%"
                                    width="100%"
                                    onClick={() => handleEcomClick(data)}
                                    alt={data && data.value}
                                    layout="fill"
                                    placeholder="blur"
                                    blurDataURL={blurDataURLCreator({
                                      width: 469,
                                      height: 469,
                                    })}
                                    className={
                                      cellType === 1
                                        ? "border_radius img-fluid"
                                        : cellType === 2 ? "img-fluid" 
                                          : cellType === 3 ? "rectengleImage" : "NocellType"
                                    }
                                    quality="100"
                                    priority
                                  />
                                  {(data.name || data.desc) && <div className="banner_details blog_inner_details m-0">
                                    {data.name && <h2>{data.name}</h2>}
                                    {data.desc && <h6 className="blog_innerSection">{data.desc}</h6>}

                                    {data.buttonText ? (
                                    <button
                                      className="banner_details_button"
                                      onClick={() => handleEcomClick(data)}
                                    >
                                        {data.buttonText}
                                      </button>
                                    ) : (
                                      ""
                                    )}
                                  </div>}
                                </div>
                              </div>
                            ))
                          : ""}
                      </CustomSlider>
                  </div>
                </div>
              ) : (
                <div className={`pb-3 col-12 sale_title_container 6`}>
                  <div className="row m-0 pb-2 align-items-center px-1 pt-1 pb-1 theme_border_bottom">
                    <div className="col-9 pl-0">
                      <div className="ecom_header">
                        <h4>{title}</h4>
                        <p className="slider_description_section">{parseStringToHtml(description)}</p>
                      </div>
                    </div>
                    <div className="col-3 text-right">
                      {/* <p
                        className="ecom_view"
                        onClick={() => handleViewMore(JUST_IN, _id)}
                      >
                        View All
                      </p> */}
                    </div>
                  </div>  
                  <div className="col-sm-12 col-md-12 col-lg-12 col-xl-12 px-0 pt-3">
                    <div className="col-12 slick_bannerArrow p-0">
                        <CustomSlider settings={weblovedBrandSettings}>
                          {entity && entity.length > 0
                            ? entity.map((data, index) => (
                              <Wrapper>
                                <div className="col-12 cursorPoiter product_container px-1" key={index}>
                                  <div className="product_card" onClick={() => handleEcomClick(data)}>
                                      <div className="ecom_img"
                                      
                                      style={{ width: "100%", aspectRatio: cellType === 1
                                      ? "1/1"
                                      : cellType === 2 ? "1/1" 
                                        : cellType === 3 ? "1/1.3" : "1/1.3"}}>
                                        <Image
                                        unoptimized
                                          src={
                                            data.images && data.images[0]
                                              ? fetchKeyAndGenLink({
                                                  URL:
                                                    data.images[0].extraLarge ||
                                                    data.images[0].large || PLACE_HOLDER,
                                                  width: 469,
                                                  height: 631,
                                                   quality: 80,
                                                })
                                              : ""
                                          }
                                          width={469}
                                          height={631}
                                          placeholder="blur"
                                          blurDataURL={blurDataURLCreator({
                                            width: 469,
                                            height: 631,
                                          })}
                                          // onClick={() => handleEcomClick(data)}
                                          alt={data && data.value}
                                      
                                          className={
                                            cellType === 1
                                              ? "border_radius img-fluid gradient-border"
                                              : cellType === 2 ? "img-fluid gradient-border" 
                                                : cellType === 3 ? "rectengleImage gradient-border" : "NocellType"
                                          }
                                          quality="100"
                                          priority
                                        />
                                      </div>
                                    </div>
                                </div>
                              </Wrapper>
                              )) : ""}
                        </CustomSlider>
                        </div>
                  </div>
                </div>
              )}
          </div>
          )}
        </div>
      )}

        {/* mobile Similar Product Module */}
        <BottomDrawer open={similarMobileDrawer} onClose={closeMobileDrawer}>
          <div className="mobileSimilar_container">
            <div className="col-12 py-3">
              <div className="row border-bottom pb-3 align-items-center">
                <div className="col-6">
                  <h5 className="m-0">Similar Items</h5>
                </div>
                <div className="col-6 text-right">
                  <img src={CROSS_ICON} width="15px" onClick={closeMobileDrawer} alt=""/>
                </div>
              </div>
            </div>

            <div className="mb-4 slider_btn">
              {similarProduct.length > 0 ? (
                <CustomSlider settings={productListSettings}>
                  {similarProduct &&
                    similarProduct.map((product, pListIndex) => (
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

      {/* Similar Product Drawer */}
      <Drawer anchor="right" open={productDrawer} onClose={closeDrawer}>
        <div className="col-12 similar_container">
          <div className="row d-flex mx-0 mb-3 pb-3 align-items-center drawer_header border-bottom">
            <img
              src={CROSS_ICON}
              width="15px"
              onClick={closeDrawer}
              alt="Close-Icon"
            />
            <h5 className="m-0 ml-3">Similar Items</h5>
          </div>

          <div className="row">
            {similarProduct && similarProduct.length > 0 ? (
              similarProduct.map((product, plIndex) => (
                <ProductGrid
                  key={plIndex}
                  {...product}
                  product={product}
                  similarItem={true}
                  // showSnackbar={showSnackbar}
                />
              ))
            ) : (
              <NoProductsFound similarItem={true} />
            )}
          </div>
        </div>
      </Drawer>

      <style jsx>{`
        .product_card {
          background: ${WHITE_COLOR};
          // height: 237px;
          // border-radius: 6px;
          // border: 1px solid #7d85d433;
        }
        
        :global(.itemName) {
          font-size: 0.787vw!important;
          height: 2.241vw!important;
        }

        :global(.product_price) {
          font-size: 0.787vw!important;
        }

        :global(.product_price_before) {
          font-size: 0.787vw!important;
        }

        :global(.itemofferTag) {
          font-size: 0.687vw!important;
        }

        :global(.quick_btn) {
          width: 70% !important;
        }
        
        :global(.product_image img){
          border-radius: 0px !important;
        }

        .hotDeals_card{
          box-shadow: 0px 0px 6px #0000001A;
        }

        .discountPrice {
          font-size: 12px;
          color: #000;
          font-weight: 400;
          margin-right: 10px;
        }

        .strikePrice {
          text-decoration: line-through;
          font-size: 13px;
          color: #C9CBDD;
          // margin-left: 10px;
        }

        .drawer_header {
          position: sticky;
          top: 0;
          background: ${WHITE_COLOR};
          z-index: 99;
          padding-top: 10px;
        }

        .slick_bannerArrow :global(.slick-track){
          margin: 0;
        }

        .similar_container {
          width: 550px;
        }

        .drawer_header img {
          width: 13px;
          cursor: pointer;
        }

        .drawer_header h5 {
          font-size: 19px;
          //font-weight: 700;
        }

        .slider_description_section :global(*){
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .theme_border_bottom{
          border-bottom: 1px solid ${THEME_COLOR};
        }

        // .imageSection{
        //   height: 231px;
        // }
        @media screen and (max-width: ${tabletWidth}) {
          :global(.imageSection) {
            // height: 231px;
          }
        }
        @media screen and (max-width: ${mobileWidth}) {
          :global(.imageSection) {
            // height: 150px;
          }
          // .ecom_title {
          //   width: 120px;
          // }
        }

        .ecomDetailSection{
          padding:5px;
        }

        .light_background{
          background: #f4f5f8;
        }

        :global(.lightProduct_background){
          background: #f4f5f8;
        }

        :global(.reactSlick_RightArrow){
          width: auto;
          height: 30px;
          cursor: pointer;
          top: -43px!important;
          left: 91%!important;
        }

        :global(.reactSlick_LeftArrow){
          width: auto;
          height: 30px;
          cursor: pointer;
          top: -43px!important;
          left: 96%!important;
        }

        .ecomProductName{
          display: -webkit-box;
          -webkit-line-clamp: 2;
          text-align: left;
          height: 2.941vw;
          -webkit-box-orient: vertical;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .discripFont{
          color: #808080;
          font-size: 14px;
        }

        .twoLinedesc{
          display: -webkit-box;
          -webkit-line-clamp: 2;
          text-align: left;
          -webkit-box-orient: vertical;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .slick_bannerArrow{
          padding: ${isMobile ? "0px 16px" : ""}!important;
        }

        .ecom_title {
          letter-spacing: 1px;
          font-size: 14px;
          margin: ${isMobile ? "0 auto" : "0px 16px 0 16px"};
          text-transform: uppercase;
          line-height: 1.35;
          text-align: center;
          padding: 10px 0 10px 0;
          color: ${BLACK_COLOR};
          // font-weight: 500;
          display: inline-block;
          width: 90%;
          // white-space: nowrap;
          overflow: hidden !important;
          text-overflow: ellipsis;
          padding-left: 18px;
          padding-top: 15px;
        }

        .ecom_img {
          // padding: 15px 15px 4px;
        }

        .productOfferTitle{
          color: #62bd61;
          height: 2.941vw;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          text-align: left;
          -webkit-box-orient: vertical;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        :global(.slick_arrow > div > .slick-prev, .slick_arrow
            > div
            > .slick-next) {
          background: transparent;
        }

        :global(.slick_arrow > div > .slick-prev:before) {
          color: ${BLACK_COLOR} !important;
          border-bottom: 2px solid;
          border-left: 2px solid;
          transform: rotate(45deg);
          left: -5px;
          width: 35px;
          height: 35px;
          position: absolute;
          top: 25px;
          content: "" !important;
          opacity: inherit !important;
        }

        :global(.slick_arrow > div > .slick-next:before) {
          color: ${BLACK_COLOR} !important;
          border-bottom: 3px solid;
          border-left: 3px solid;
          transform: rotate(-135deg);
          right: -5px;
          width: 35px;
          height: 35px;
          position: absolute;
          top: 25px;
          content: "" !important;
        }



      `}</style>
    </Wrapper>
  );
};

export default Productslider;
