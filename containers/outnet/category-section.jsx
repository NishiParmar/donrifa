import React from "react";
import Image from "next/image";
import _JSXStyle from "styled-jsx/style";
import { handleEcomClick } from "../../components/redirect/redirect";
import Wrapper from "../../hoc/wrapper";
import { parseStringToHtml } from "../../lib/parsers/html-parser";
import Head from "next/head";
import { ImageEncodeDecode } from "../../lib/atob/atob";
import { blurDataURLCreator, fetchKeyAndGenLink } from "../../lib/cloudfrontImage";
import { convertTotrim } from "../../lib/text-operation/convert-string";
import { new_test_banner, saleTime, THEME_COLOR } from "../../lib/config";
import { BRANDS_CENTERSTAGE_SECTION } from "../../lib/home-config-data";
import Right_banner from "./Right-banner";
import Testimonial from "./Testimonial";
import Tuneway from "./Tuneway";
import { connect } from "react-redux";

const Category_section = (props) => {
  const { visible, title, entity, numberOfRows, cellType, isMobile, description, _id, locale } = props;
  let mobileSettings = {
    slidesToShow: 2,
    dots: false,
    lazyLoad: true,
    initialSlide: 0,
    infinite: false,
    autoplay: false,
    speed: 500,
    slidesToScroll: 1,
    adaptiveHeight: true,
    arrows: false,
    responsive: [
      {
        breakpoint: 1440,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 5,
          dots: false,
          arrows: true,
        },
      },
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 4,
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
  const DemoData = [{
    header: title,
    Dec: description,
    button: false,
    image: saleTime
  }]

  const DemoData4 = [{
    smallHeader: locale?.WinnerSmallHeader,
    header: locale?.WinnerTitle,
    Dec: locale?.WinnerQuote,
    button: false,
    image: new_test_banner,
    button: true,
  }]

  const TitleSection = () => {
    return visible ? (
      <div className="row">
        {isMobile ? (
          <div className="col-12 theme_border_bottom text-left">
            <h2 className="ecom_title" style={{ fontSize: "21px" }}>
              {visible ? title : ""}
            </h2>
            {description ? <p className="ecom_dec slider_description_section">{parseStringToHtml(description)}</p> : ""}
          </div>
        ) : (
          <div className="col-12 theme_border_bottom text-left px-0">
            <h2 className="ecom_title" style={{ fontSize: "21px" }}>
              {visible ? title : ""}
            </h2>
            {description ? <p className="ecom_dec slider_description_section">{parseStringToHtml(description)}</p> : ""}
          </div>
        )}
      </div>
    ) : (
      ""
    );
  };

  return (
    <Wrapper>
      <div>
        {/* <div className="sale_container"> */}
        {(entity.length > 0) || (title) && (
          <Wrapper>
            {/* Brand Check */}
            {isMobile ? (
              title && title.toUpperCase() == "TOP BRANDS" ? (
                <div className={isMobile ? "col-12 sale_title_container_mobile" : "col-12 sale_title_container"}>
                  <div>{TitleSection()}</div>
                  <div className="sale_items">
                    {/* Trending  */}
                    <div className="row">
                      {entity && entity.length > 0
                        ? entity.map((data, index) => (
                          <div
                            className={`col-${Number(12) / numberOfRows.cellCount} col-sm-${Number(12) / numberOfRows.cellCount} col-md-${Number(12) / numberOfRows.cellCount} ${`col-lg-${Number(12) / numberOfRows.cellCount
                              } `} mb-md-3 sale_item px-2`}
                            key={index}
                          >
                            <Image
                              src={
                                data.images && data.images[0]
                                  ? cellType === 2
                                    ? fetchKeyAndGenLink({
                                      URL: data.images[0].extraLarge || data.images[0].large,
                                      width: 469,
                                      height: 469,
                                    })
                                    : cellType === 3
                                      ? fetchKeyAndGenLink({
                                        URL: data.images[0].extraLarge || data.images[0].large,
                                        width: 469,
                                        height: 669,
                                      })
                                      : fetchKeyAndGenLink({
                                        URL: data.images[0].extraLarge || data.images[0].large,
                                        width: 469,
                                        height: 469,
                                      })
                                  : ""
                              }
                              unoptimized
                              width={469}
                              height={cellType === 2 ? 469 : cellType === 3 ? 669 : 469}
                              placeholder="blur"
                              blurDataURL={cellType === 2 ? blurDataURLCreator({ width: 469, height: 469 }) : cellType === 3 ? blurDataURLCreator({ width: 469, height: 669 }) : blurDataURLCreator({ width: 469, height: 469 })}
                              onClick={() => handleEcomClick(data)}
                              alt={data.value}
                              className={cellType === 1 ? "border_radius img-fluid" : cellType === 2 ? "img-fluid" : cellType === 3 ? "rectengleImage" : "NocellType"}
                              priority
                            />
                            {/* <div className="sale_item_title_container">
                              <p className="sale_item_title">SHOP 80% OFF EDIT</p>
                            </div> */}
                            {/* <div className="brands_details">
                              {data.value && <label className={`${(!convertTotrim(data.desc).length > 0 || data.buttonText) ? `mb-2` : 'm-0'}`}>{data.value}</label>}
                            </div> */}
                          </div>
                        ))
                        : ""}
                    </div>
                  </div>
                </div>
              ) : title && title.toUpperCase() == "MOST LOVED SELLERS" ? (
                <div className={isMobile ? "col-12 sale_title_container_mobile pb-2" : "col-12 sale_title_container"}>
                  <div className="">{TitleSection()}</div>
                  <div className="sale_items">
                    {/* Trending  */}
                    <div className="row">
                      {entity && entity.length > 0
                        ? entity.map((data, index) => (
                          <div
                            className={`col-${Number(12) / numberOfRows.cellCount} col-sm-${Number(12) / numberOfRows.cellCount} col-md-${Number(12) / numberOfRows.cellCount} ${`col-lg-${Number(12) / numberOfRows.cellCount
                              } `} mb-md-3 sale_item px-2`}
                            key={index}
                          >
                            <Image
                              unoptimized
                              src={
                                data.images && data.images[0]
                                  ? cellType === 2
                                    ? fetchKeyAndGenLink({
                                      URL: data.images[0].extraLarge || data.images[0].large,
                                      width: 469,
                                    })
                                    : cellType === 3
                                      ? fetchKeyAndGenLink({
                                        URL: data.images[0].extraLarge || data.images[0].large,
                                        width: 469,
                                      })
                                      : fetchKeyAndGenLink({
                                        URL: data.images[0].extraLarge || data.images[0].large,
                                        width: 469,
                                      })
                                  : ""
                              }
                              width={469}
                              height={cellType === 2 ? 469 : cellType === 3 ? 679 : 469}
                              placeholder="blur"
                              blurDataURL={cellType === 2 ? blurDataURLCreator({ width: 469, height: 469 }) : cellType === 3 ? blurDataURLCreator({ width: 469, height: 679 }) : blurDataURLCreator({ width: 469, height: 469 })}
                              onClick={() => handleEcomClick(data)}
                              alt={data.value}
                              className={`cursorPoiter
                                  ${cellType === 1 ? "border_radius img-fluid" : cellType === 2 ? "img-fluid" : cellType === 3 ? "rectengleImage rounded-0" : "NocellType"}
                                `}
                                priority
                            />
                            {/* <div className="sale_item_title_container">
                                <p className="sale_item_title">SHOP 80% OFF EDIT</p>
                              </div> */}
                            {/* <div className="banner_details">
                                {data.value && <h2 className={`${(!convertTotrim(data.desc).length > 0 || data.buttonText) ? `mb-2` : 'm-0'}`}>{data.value}</h2>}
                                {convertTotrim(data.desc).length > 0 && <p className="mb-2">{data.desc}</p>}

                                {data.buttonText ? (
                                  <p
                                    className="more_button"
                                    onClick={() => handleEcomClick(data)}
                                  >
                                    {data.buttonText}
                                  </p>
                                ) : (
                                  ""
                                )}
                              </div> */}
                          </div>
                        ))
                        : ""}
                    </div>
                  </div>
                </div>
              ) : title && title.toUpperCase() == "MOST LOVED BRANDS" ? (
                <div className={isMobile ? "col-12 sale_title_container_mobile" : "col-12 sale_title_container"}>
                  <div>{TitleSection()}</div>
                  <div className="sale_items">
                    {/* Trending  */}
                    <div className="row">
                      {entity && entity.length > 0
                        ? entity.map((data, index) => (
                          <div
                            className={`col-${Number(12) / numberOfRows.cellCount} col-sm-${Number(12) / numberOfRows.cellCount} col-md-${Number(12) / numberOfRows.cellCount} ${`col-lg-${Number(12) / numberOfRows.cellCount
                              } `} mb-md-3 sale_item`}
                            key={index}
                          >
                            <Image
                              unoptimized
                              src={
                                data.images && data.images[0]
                                  ? cellType === 2
                                    ? fetchKeyAndGenLink({
                                      URL: data.images[0].extraLarge || data.images[0].large,
                                      width: 469,
                                      height: 469,
                                    })
                                    : cellType === 3
                                      ? fetchKeyAndGenLink({
                                        URL: data.images[0].extraLarge || data.images[0].large,
                                        width: 469,
                                        height: 669,
                                      })
                                      : fetchKeyAndGenLink({
                                        URL: data.images[0].extraLarge || data.images[0].large,
                                        width: 469,
                                        height: 469,
                                      })
                                  : ""
                              }
                              width={469}
                              height={cellType === 2 ? 469 : cellType === 3 ? 669 : 469}
                              placeholder="blur"
                              blurDataURL={cellType === 2 ? blurDataURLCreator({ width: 469, height: 469 }) : cellType === 3 ? blurDataURLCreator({ width: 469, height: 669 }) : blurDataURLCreator({ width: 469, height: 469 })}
                              onClick={() => handleEcomClick(data)}
                              alt={data.value}
                              className={`cursorPoiter
                                ${cellType === 1 ? "border_radius img-fluid" : cellType === 2 ? "img-fluid" : cellType === 3 ? "rectengleImage rounded-0" : "NocellType"}
                            `}
                            priority
                            />
                            {/* <div className="sale_item_title_container">
                              <p className="sale_item_title">SHOP 80% OFF EDIT</p>
                            </div> */}
                            <div className="brands_details">{data.value && <label className={`${!convertTotrim(data.desc).length > 0 || data.buttonText ? `mb-2` : "m-0"}`}>{data.value}</label>}</div>
                          </div>
                        ))
                        : ""}
                    </div>
                  </div>
                </div>
              ) : title && title.toUpperCase() == "BUDGET BUYS" ? (
                <div className="budgetBuySection">
                  <div className={isMobile ? "col-12 sale_title_container_mobile pb-2" : "col-12 sale_title_container"}>{TitleSection()}</div>
                  <div className="sale_items">
                    {/* Trending  */}
                    <div className="row m-0">
                      {entity && entity.length > 0
                        ? entity.map((data, index) => (
                          <div
                            className={`col-${Number(12) / numberOfRows.cellCount} col-sm-${Number(12) / numberOfRows.cellCount} col-md-${Number(12) / numberOfRows.cellCount} ${`col-lg-${Number(12) / numberOfRows.cellCount
                              } `} mb-md-3 sale_item px-2`}
                            key={index}
                          >
                            <Image
                              unoptimized
                              src={
                                data.images && data.images[0]
                                  ? cellType === 2
                                    ? data.images[0].small
                                      ? fetchKeyAndGenLink({
                                        URL: data.images[0].small || data.images[0].large,
                                        width: 469,
                                        height: 469,
                                      })
                                      : data.images[0].medium
                                        ? fetchKeyAndGenLink({
                                          URL: data.images[0].medium || data.images[0].large,
                                          width: 469,
                                          height: 469,
                                        })
                                        : data.images[0].large
                                          ? fetchKeyAndGenLink({
                                            URL: data.images[0].large || data.images[0].large,
                                            width: 469,
                                            height: 469,
                                          })
                                          : fetchKeyAndGenLink({
                                            URL: data.images[0].extraLarge || data.images[0].large,
                                            width: 469,
                                            height: 469,
                                          })
                                    : cellType === 3
                                      ? data.images[0].small
                                        ? fetchKeyAndGenLink({
                                          URL: data.images[0].small || data.images[0].large,
                                          width: 469,
                                          height: 469,
                                        })
                                        : data.images[0].medium
                                          ? fetchKeyAndGenLink({
                                            URL: data.images[0].medium || data.images[0].large,
                                            width: 469,
                                            height: 469,
                                          })
                                          : data.images[0].large
                                            ? fetchKeyAndGenLink({
                                              URL: data.images[0].large || data.images[0].large,
                                              width: 469,
                                              height: 469,
                                            })
                                            : fetchKeyAndGenLink({
                                              URL: data.images[0].extraLarge || data.images[0].large,
                                              width: 469,
                                              height: 469,
                                            })
                                      : data.images[0].small
                                        ? fetchKeyAndGenLink({
                                          URL: data.images[0].small || data.images[0].large,
                                          width: 469,
                                          height: 469,
                                        })
                                        : data.images[0].medium
                                          ? fetchKeyAndGenLink({
                                            URL: data.images[0].medium || data.images[0].large,
                                            width: 469,
                                            height: 469,
                                          })
                                          : data.images[0].large
                                            ? fetchKeyAndGenLink({
                                              URL: data.images[0].large || data.images[0].large,
                                              width: 469,
                                              height: 469,
                                            })
                                            : fetchKeyAndGenLink({
                                              URL: data.images[0].extraLarge || data.images[0].large,
                                              width: 469,
                                              height: 469,
                                            })
                                  : ""
                              }
                              width={469}
                              height={cellType === 2 ? 469 : cellType === 3 ? 669 : 469}
                              placeholder="blur"
                              blurDataURL={cellType === 2 ? blurDataURLCreator({ width: 469, height: 469 }) : cellType === 3 ? blurDataURLCreator({ width: 469, height: 669 }) : blurDataURLCreator({ width: 469, height: 469 })}
                              onClick={() => handleEcomClick(data)}
                              alt={data.value}
                              className={cellType === 1 ? "border_radius img-fluid" : cellType === 2 ? "img-fluid" : cellType === 3 ? "rectengleImage rounded-0" : "NocellType"}
                              priority
                            />
                            {/* <div className="brands_details">
                              {data.value && <label className={`${(!convertTotrim(data.desc).length > 0 || data.buttonText) ? `mb-2` : 'm-0'}`}>{data.value}</label>}
                            </div> */}
                          </div>
                        ))
                        : ""}
                    </div>
                  </div>
                </div>
              ) : title && title.toUpperCase() == "DISCOVER" ? (
                <div className={isMobile ? "col-12 sale_title_container_mobile pt-2" : "col-12 sale_title_container"}>
                  <div>{TitleSection()}</div>
                  <div className="sale_items">
                    {/* Trending  */}
                    <div className="row">
                      {entity && entity.length > 0
                        ? entity.map((data, index) => (
                          <div
                            className={`col-${Number(12) / numberOfRows.cellCount} col-sm-${Number(12) / numberOfRows.cellCount} col-md-${Number(12) / numberOfRows.cellCount} ${`col-lg-${Number(12) / numberOfRows.cellCount
                              } `} mb-md-3 sale_item px-2`}
                            key={index}
                          >
                            <Image
                              unoptimized
                              src={
                                data.images && data.images[0]
                                  ? cellType === 2
                                    ? fetchKeyAndGenLink({
                                      URL: data.images[0].extraLarge || data.images[0].large,
                                      width: 469,
                                      height: 469,
                                    })
                                    : cellType === 3
                                      ? fetchKeyAndGenLink({
                                        URL: data.images[0].extraLarge || data.images[0].large,
                                        width: 469,
                                        height: 669,
                                      })
                                      : fetchKeyAndGenLink({
                                        URL: data.images[0].extraLarge || data.images[0].large,
                                        width: 469,
                                        height: 469,
                                      })
                                  : ""
                              }
                              width={469}
                              height={cellType === 2 ? 469 : cellType === 3 ? 669 : 469}
                              placeholder="blur"
                              blurDataURL={cellType === 2 ? blurDataURLCreator({ width: 469, height: 469 }) : cellType === 3 ? blurDataURLCreator({ width: 469, height: 669 }) : blurDataURLCreator({ width: 469, height: 469 })}
                              onClick={() => handleEcomClick(data)}
                              alt={data.value}
                              className={`cursorPoiter
                                  ${cellType === 1 ? "border_radius img-fluid" : cellType === 2 ? "img-fluid" : cellType === 3 ? "rectengleImage rounded-0" : "NocellType"}
                                `}
                           priority
                           />
                            {/* <div className="sale_item_title_container">
                          <p className="sale_item_title">SHOP 80% OFF EDIT</p>
                        </div> */}
                            <div className="banner_details pt-0">
                              {data.value && <h2 className={`${!convertTotrim(data.desc).length > 0 || data.buttonText ? `mb-1` : "m-0"}`}>{data.value}</h2>}
                              {convertTotrim(data.desc).length > 0 && <p className="mb-1">{data.desc}</p>}

                              {data.buttonText ? (
                                <p className="more_button" onClick={() => handleEcomClick(data)}>
                                  {data.buttonText}
                                </p>
                              ) : (
                                ""
                              )}
                            </div>
                          </div>
                        ))
                        : ""}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="sale_items">
                  <div className="category_cont row slider">
                    {entity && entity.length > 0
                      ? entity.map((data, index) => (
                        <div
                          className={`col-${Number(12) / numberOfRows.cellCount} col-sm-${Number(12) / numberOfRows.cellCount} col-md-${Number(12) / numberOfRows.cellCount} ${`col-lg-${Number(12) / numberOfRows.cellCount
                            } `} mb-md-3 sale_item`}
                          key={index}
                        >
                          <Image
                            unoptimized
                            src={
                              data.images && data.images[0]
                                ? fetchKeyAndGenLink({
                                  URL: data.images[0].extraLarge || data.images[0].large || PLACE_HOLDER,
                                  width: 669,
                                  height: 669,
                                })
                                : ""
                            }
                            width={469}
                            height={469}
                            placeholder="blur"
                            blurDataURL={blurDataURLCreator({
                              width: 469,
                              height: 469,
                            })}
                            onClick={() => handleEcomClick(data)}
                            alt={data && data.value}
                            className={cellType === 1 ? "border_radius img-fluid gradient-border" : cellType === 2 ? "img-fluid gradient-border" : cellType === 3 ? "rectengleImage gradient-border" : "NocellType"}
                            quality="100"
                            priority
                          />
                          {/* <div className="sale_item_title_container">
                          <p className="sale_item_title">SHOP 80% OFF EDIT</p>
                        </div> */}
                          <div className="banner_details">
                            {data.value && <h2 className={``}>{data.value}</h2>}
                            {convertTotrim(data.desc).length > 0 && <div className="CategoryDic text-truncate">{data.desc}</div>}

                            {data.buttonText ? (
                              <button className="Shop_button text-center" onClick={() => handleEcomClick(data)}>
                                {"SHOP"}
                              </button>
                            ) : (
                              ""
                            )}
                          </div>
                        </div>
                      ))
                      : ""}
                  </div>
                </div>
              )
            ) : (
              <div className={isMobile ? "col-12 sale_title_container_mobile" : "col-12 sale_title_container pb-0 WebHome"}>
                <div className={isMobile ? " " : ""}>
                  {title == "BEST DEALS" || title == "Best Deals" ? (
                    <div className="sale_items">
                      <div className="row">
                        {entity && entity.length > 0
                          ? entity.map((data, index) => (
                            <div
                              className={`col-${Number(12) / numberOfRows.cellCount} col-sm-${Number(12) / numberOfRows.cellCount} col-md-${Number(12) / numberOfRows.cellCount} ${`col-lg-${Number(12) / numberOfRows.cellCount
                                } `} mb-md-3 sale_item`}
                              key={index}
                            >
                              <div className="slideshow">
                                <Image
                                  unoptimized
                                  src={
                                    data.images && data.images[0]
                                      ? fetchKeyAndGenLink({
                                        URL: data.images[0].extraLarge || data.images[0].large,
                                        height: 469,
                                        width: 469,
                                      })
                                      : ""
                                  }
                                  width={469}
                                  height={469}
                                  placeholder="blur"
                                  blurDataURL={blurDataURLCreator({ width: 469, height: 469 })}
                                  onClick={() => handleEcomClick(data)}
                                  alt={data.value}
                                  className={cellType === 1 ? "border_radius img-fluid" : "img-fluid"}
                                  priority
                                />
                                <div className="slogan">
                                  <div className="banner_details">
                                    <h2 style={{ color: "white" }}>{data.value}</h2>
                                    <p style={{ color: "white" }}>{data.desc}</p>

                                    {data.buttonText ? (
                                      <p className="more_button_deal" onClick={() => handleEcomClick(data)}>
                                        {data.buttonText}
                                      </p>
                                    ) : (
                                      ""
                                    )}
                                  </div>
                                </div>
                              </div>
                              {/* <div className="sale_item_title_container">
                              <p className="sale_item_title">SHOP 80% OFF EDIT</p>
                            </div> */}
                            </div>
                          ))
                          : ""}
                      </div>
                    </div>
                  ) : BRANDS_CENTERSTAGE_SECTION.includes(_id) ? (
                    <div className={isMobile ? "col-12 sale_title_container_mobile pb-2" : "col-12 pt-0 pb-2 px-0 sale_title_container w32"}>
                      <div className="container-fluid">{TitleSection()}</div>
                      <div className="row sale_items pt-3">
                        <div className="col-5 pr-1">
                          <Image
                            unoptimized
                            src={saleTime}
                            width={401}
                            height={365}
                            placeholder="blur"
                            blurDataURL={cellType === 2 ? blurDataURLCreator({ width: 401, height: 365 }) : cellType === 3 ? blurDataURLCreator({ width: 401, height: 365 }) : blurDataURLCreator({ width: 401, height: 365 })}
                            className={`
                                    ${cellType === 1 ? "border_radius img-fluid" : cellType === 2 ? "img-fluid" : cellType === 3 ? "rectengleImage rounded-0" : "NocellType"}
                                  `}
                                  priority
                          />
                        </div>
                        <div className="col-7 pl-0">
                          <div className="">
                            {/* Trending  */}
                            <div
                              className="m-0"
                              style={{
                                display: "grid",
                                gridGap: "27px",
                                gridTemplateColumns: "auto auto auto auto auto",
                                // width: `${Number(100) / numberOfRows.cellCount}%`,
                                // padding: '5px'
                              }}
                            >
                              {entity && entity.length > 0
                                ? entity.map((data, index) => (
                                  <div
                                    style={
                                      {
                                        // width: `${Number(100) / numberOfRows.cellCount}%`,
                                        // padding: '5px'
                                      }
                                    }
                                    // className={`col-${Number(12) / numberOfRows.cellCount
                                    //   } col-sm-${Number(12) / numberOfRows.cellCount
                                    //   } col-md-${Number(12) / numberOfRows.cellCount
                                    //   } ${`col-lg-${Number(12) / numberOfRows.cellCount
                                    //   } `} sale_item px-2`}
                                    key={index}
                                  >
                                    <Image
                                      unoptimized
                                      src={
                                        data.images && data.images[0]
                                          ? cellType === 2
                                            ? fetchKeyAndGenLink({
                                              URL: data.images[0].extraLarge || data.images[0].large,
                                              width: 169,
                                              height: 110,
                                            })
                                            : cellType === 3
                                              ? fetchKeyAndGenLink({
                                                URL: data.images[0].extraLarge || data.images[0].large,
                                                width: 169,
                                                height: 110,
                                              })
                                              : fetchKeyAndGenLink({
                                                URL: data.images[0].extraLarge || data.images[0].large,
                                                width: 169,
                                                height: 110,
                                              })
                                          : ""
                                      }
                                      width={169}
                                      height={cellType === 2 ? 110 : cellType === 3 ? 110 : 110}
                                      placeholder="blur"
                                      blurDataURL={cellType === 2 ? blurDataURLCreator({ width: 169, height: 110 }) : cellType === 3 ? blurDataURLCreator({ width: 169, height: 110 }) : blurDataURLCreator({ width: 169, height: 110 })}
                                      onClick={() => handleEcomClick(data)}
                                      alt={data.value}
                                      className={`cursorPoiter
                                              ${cellType === 1 ? "border_radius img-fluid" : cellType === 2 ? "img-fluid" : cellType === 3 ? "rectengleImage rounded-0" : "NocellType"}
                                            `}
                                            priority
                                    />
                                    {/* <div className="sale_item_title_container">
                                      <p className="sale_item_title">SHOP 80% OFF EDIT</p>
                                    </div> */}
                                    {/* <div className="banner_details">
                                            {data.value && <h2 className={`${(!convertTotrim(data.desc).length > 0 || data.buttonText) ? `mb-2` : 'm-0'}`}>{data.value}</h2>}
                                            {convertTotrim(data.desc).length > 0 && <p className="mb-2">{data.desc}</p>}
            
                                            {data.buttonText ? (
                                              <p
                                                className="more_button"
                                                onClick={() => handleEcomClick(data)}
                                              >
                                                {data.buttonText}
                                              </p>
                                            ) : (
                                              ""
                                            )}
                                          </div> */}
                                  </div>
                                ))
                                : ""}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : title == "Most Loved Stores" || title == "Budget Buys" || title == "Most Loved Stores" || title == "TOP BRANDS" ? (
                    <div className="sale_items">
                      {/* Trending  */}
                      <div className="row">
                        {entity && entity.length > 0
                          ? entity.map((data, index) => (
                            <div
                              className={`col-${Number(12) / numberOfRows.cellCount} col-sm-${Number(12) / numberOfRows.cellCount} col-md-${Number(12) / numberOfRows.cellCount} ${`col-lg-${Number(12) / numberOfRows.cellCount
                                } `} mb-md-3 sale_item`}
                              key={index}
                            >
                              <Image
                                unoptimized
                                src={
                                  data.images && data.images[0]
                                    ? cellType === 2
                                      ? fetchKeyAndGenLink({
                                        URL: data.images[0].extraLarge || data.images[0].large,
                                        width: 469,
                                        height: 469,
                                      })
                                      : cellType === 3
                                        ? fetchKeyAndGenLink({
                                          URL: data.images[0].extraLarge || data.images[0].large,
                                          width: 469,
                                          height: 669,
                                        })
                                        : fetchKeyAndGenLink({
                                          URL: data.images[0].extraLarge || data.images[0].large,
                                          width: 469,
                                          height: 469,
                                        })
                                    : ""
                                }
                                width={469}
                                height={cellType === 2 ? 469 : cellType === 3 ? 669 : 469}
                                placeholder="blur"
                                blurDataURL={cellType === 2 ? blurDataURLCreator({ width: 469, height: 469 }) : cellType === 3 ? blurDataURLCreator({ width: 469, height: 669 }) : blurDataURLCreator({ width: 469, height: 469 })}
                                onClick={() => handleEcomClick(data)}
                                alt={data.value}
                                className={`cursorPoiter
                                      ${cellType === 1 ? "border_radius img-fluid" : cellType === 2 ? "img-fluid" : cellType === 3 ? "rectengleImage rounded-0" : "NocellType"}
                                    `}
                                    priority
                              />
                              {/* <div className="sale_item_title_container">
                                    <p className="sale_item_title">SHOP 80% OFF EDIT</p>
                                  </div> */}
                              <div className="banner_details">
                                {data.value && <h2 className={`${!convertTotrim(data.desc).length > 0 || data.buttonText ? `mb-2` : "m-0"}`}>{data.value}</h2>}
                                {convertTotrim(data.desc).length > 0 && <p className="mb-2">{data.desc}</p>}

                                {data.buttonText ? (
                                  <p className="more_button" onClick={() => handleEcomClick(data)}>
                                    {data.buttonText}
                                  </p>
                                ) : (
                                  ""
                                )}
                              </div>
                            </div>
                          ))
                          : ""}
                      </div>
                    </div>
                  ) : title == "Most Loved Brands" ? (
                    <div className="sale_items">
                      {/* Trending  */}
                      <div className="row">
                        {entity && entity.length > 0
                          ? entity.map((data, index) => (
                            <div
                              className={`col-${Number(12) / numberOfRows.cellCount} col-sm-${Number(12) / numberOfRows.cellCount} col-md-${Number(12) / numberOfRows.cellCount} ${`col-lg-${Number(12) / numberOfRows.cellCount
                                } `} mb-md-3 sale_item`}
                              key={index}
                            >
                              <Image
                                unoptimized
                                src={
                                  data.images && data.images[0]
                                    ? cellType === 2
                                      ? fetchKeyAndGenLink({
                                        URL: data.images[0].extraLarge || data.images[0].large,
                                        width: 469,
                                        height: 469,
                                      })
                                      : cellType === 3
                                        ? fetchKeyAndGenLink({
                                          URL: data.images[0].extraLarge || data.images[0].large,
                                          width: 469,
                                          height: 669,
                                        })
                                        : fetchKeyAndGenLink({
                                          URL: data.images[0].extraLarge || data.images[0].large,
                                          width: 469,
                                          height: 469,
                                        })
                                    : ""
                                }
                                width={469}
                                height={cellType === 2 ? 469 : cellType === 3 ? 669 : 469}
                                placeholder="blur"
                                blurDataURL={cellType === 2 ? blurDataURLCreator({ width: 469, height: 469 }) : cellType === 3 ? blurDataURLCreator({ width: 469, height: 669 }) : blurDataURLCreator({ width: 469, height: 469 })}
                                onClick={() => handleEcomClick(data)}
                                alt={data.value}
                                className={`cursorPoiter
                                          ${cellType === 1 ? "border_radius img-fluid" : cellType === 2 ? "img-fluid" : cellType === 3 ? "rectengleImage rounded-0" : "NocellType"}
                                        `}
                                        priority
                              />
                              {/* <div className="sale_item_title_container">
                                    <p className="sale_item_title">SHOP 80% OFF EDIT</p>
                                  </div> */}
                              <div className="banner_details">
                                {data.value && <h2 className={`${!convertTotrim(data.desc).length > 0 || data.buttonText ? `mb-2` : "m-0"}`}>{data.value}</h2>}
                                {convertTotrim(data.desc).length > 0 && <p className="mb-2">{data.desc}</p>}
                                {data.buttonText ? (
                                  <p className="Shop_button shop_brand" onClick={() => handleEcomClick(data)}>
                                    {data.buttonText}
                                  </p>
                                ) : (
                                  ""
                                )}
                              </div>
                            </div>
                          ))
                          : ""}
                      </div>
                    </div>
                  ) : title && title.toUpperCase() == "DISCOVER" ? (
                    <div className={isMobile ? "col-12 sale_title_container_mobile pt-2" : "col-12 px-0 pt-0 sale_title_container"}>
                      <div className="container-fluid">{TitleSection()}</div>
                      <div className="sale_items pt-3">
                        {/* Trending  */}
                        <div className="container">
                          <div className="row m-0">
                            {entity && entity.length > 0
                              ? entity.map((data, index) => (
                                <div
                                  className={`col-${Number(12) / numberOfRows.cellCount} col-sm-${Number(12) / numberOfRows.cellCount} col-md-${Number(12) / numberOfRows.cellCount} ${`col-lg-${Number(12) / numberOfRows.cellCount
                                    } `} mb-md-3 sale_item px-2`}
                                  key={index}
                                >
                                  <Image
                                    unoptimized
                                    src={
                                      data.images && data.images[0]
                                        ? cellType === 2
                                          ? fetchKeyAndGenLink({
                                            URL: data.images[0].medium || data.images[0].large || data.images[0].extraLarge,
                                            width: 469,
                                            height: 469,
                                          })
                                          : cellType === 3
                                            ? fetchKeyAndGenLink({
                                              URL: data.images[0].medium || data.images[0].large || data.images[0].extraLarge,
                                              width: 469,
                                              height: 669,
                                            })
                                            : fetchKeyAndGenLink({
                                              URL: data.images[0].medium || data.images[0].large || data.images[0].extraLarge,
                                              width: 469,
                                              height: 469,
                                            })
                                        : ""
                                    }
                                    width={469}
                                    height={cellType === 2 ? 469 : cellType === 3 ? 669 : 469}
                                    placeholder="blur"
                                    blurDataURL={cellType === 2 ? blurDataURLCreator({ width: 469, height: 469 }) : cellType === 3 ? blurDataURLCreator({ width: 469, height: 669 }) : blurDataURLCreator({ width: 469, height: 469 })}
                                    onClick={() => handleEcomClick(data)}
                                    alt={data.value}
                                    className={cellType === 1 ? "border_radius img-fluid" : cellType === 2 ? "img-fluid" : cellType === 3 ? "rectengleImage" : "NocellType"}
                                    priority
                                  />
                                  {/* <div className="sale_item_title_container">
                                      <p className="sale_item_title">SHOP 80% OFF EDIT</p>
                                    </div> */}
                                  <div className="banner_details pt-0">
                                    {data.value && <h2 className={`${!convertTotrim(data.desc).length > 0 || data.buttonText ? `mb-1` : "m-0"}`}>{data.value}</h2>}
                                    {convertTotrim(data.desc).length > 0 && <p className="mb-1">{data.desc}</p>}

                                    {data.buttonText ? (
                                      <p className="more_button" onClick={() => handleEcomClick(data)}>
                                        + {data.buttonText}
                                      </p>
                                    ) : (
                                      ""
                                    )}
                                  </div>
                                </div>
                              ))
                              : ""}
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : title && title.toUpperCase() == "MOST LOVED SELLERS" ? (
                    <div className={isMobile ? "col-12 sale_title_container_mobile pb-2" : "col-12 pt-0 px-0 sale_title_container"}>
                      <div className="container-fluid">{TitleSection()}</div>
                      <div className="sale_items pt-3">
                        {/* Trending  */}
                        <div className="row m-0">
                          {entity && entity.length > 0
                            ? entity.map((data, index) => (
                              <div
                                style={{
                                  width: `${Number(100) / numberOfRows.cellCount}%`,
                                  padding: "5px",
                                }}
                                // className={`col-${Number(12) / numberOfRows.cellCount
                                //   } col-sm-${Number(12) / numberOfRows.cellCount
                                //   } col-md-${Number(12) / numberOfRows.cellCount
                                //   } ${`col-lg-${Number(12) / numberOfRows.cellCount
                                //   } `} sale_item px-2`}
                                key={index}
                              >
                                <Image
                                  unoptimized
                                  src={
                                    data.images && data.images[0]
                                      ? cellType === 2
                                        ? fetchKeyAndGenLink({
                                          URL: data.images[0].extraLarge || data.images[0].large,
                                          width: 469,
                                          height: 469,
                                        })
                                        : cellType === 3
                                          ? fetchKeyAndGenLink({
                                            URL: data.images[0].extraLarge || data.images[0].large,
                                            width: 469,
                                            height: 669,
                                          })
                                          : fetchKeyAndGenLink({
                                            URL: data.images[0].extraLarge || data.images[0].large,
                                            width: 469,
                                            height: 469,
                                          })
                                      : ""
                                  }
                                  width={469}
                                  height={cellType === 2 ? 469 : cellType === 3 ? 669 : 469}
                                  placeholder="blur"
                                  blurDataURL={cellType === 2 ? blurDataURLCreator({ width: 469, height: 469 }) : cellType === 3 ? blurDataURLCreator({ width: 469, height: 669 }) : blurDataURLCreator({ width: 469, height: 469 })}
                                  onClick={() => handleEcomClick(data)}
                                  alt={data.value}
                                  className={`cursorPoiter
                                      ${cellType === 1 ? "border_radius img-fluid" : cellType === 2 ? "img-fluid" : cellType === 3 ? "rectengleImage rounded-0" : "NocellType"}
                                    `}
                                    priority
                                />
                                {/* <div className="sale_item_title_container">
                              <p className="sale_item_title">SHOP 80% OFF EDIT</p>
                            </div> */}
                                {/* <div className="banner_details">
                                    {data.value && <h2 className={`${(!convertTotrim(data.desc).length > 0 || data.buttonText) ? `mb-2` : 'm-0'}`}>{data.value}</h2>}
                                    {convertTotrim(data.desc).length > 0 && <p className="mb-2">{data.desc}</p>}

                                    {data.buttonText ? (
                                      <p
                                        className="more_button"
                                        onClick={() => handleEcomClick(data)}
                                      >
                                        {data.buttonText}
                                      </p>
                                    ) : (
                                      ""
                                    )}
                                  </div> */}
                              </div>
                            ))
                            : ""}
                        </div>
                      </div>
                    </div>
                  ) : title && (
                    title.toUpperCase() === "INNOVATING THE TRADITION" ||
                    title.toUpperCase() === "INNOVANDANDO LA TRADICIÓN"
                  ) ? (
                    <Right_banner data={DemoData} isMobile={isMobile} />
                  ) : title && (title.toUpperCase() === "WINNERS" || title.toUpperCase() === "GANADORES") ? (
                    <Right_banner data={DemoData4} isMobile={isMobile} />
                  ) : title && (title.toUpperCase() === "TESTIMONIALS" || title.toUpperCase() === "TESTIMONIOS") ? (
                    <Testimonial testmonailData={props.testimonialdata || []} title={title} />
                  ) : title && (title.toUpperCase() === "TUNE IN TO OUR RAFFLES" || title.toUpperCase() === "SINTONICE NUESTROS SORTEOS") ? (
                    <Tuneway />
                  ) : (
                    <div className="sale_items">
                      <div className="row">
                        {entity && entity.length > 0
                          ? entity.map((data, index) => (
                            <div className={`col-sm-${Number(12) / numberOfRows.cellCount} col-md-${Number(12) / numberOfRows.cellCount} ${`col-lg-${Number(12) / numberOfRows.cellCount} `} mb-md-3 sale_item`} key={index}>
                              <Image
                                unoptimized
                                src={
                                  data.images && data.images[0]
                                    ? cellType === 2
                                      ? fetchKeyAndGenLink({
                                        URL: data.images[0].extraLarge || data.images[0].large,
                                        width: 469,
                                        height: 469,
                                      })
                                      : cellType === 3
                                        ? fetchKeyAndGenLink({
                                          URL: data.images[0].extraLarge || data.images[0].large,
                                          width: 469,
                                          height: 669,
                                        })
                                        : fetchKeyAndGenLink({
                                          URL: data.images[0].extraLarge || data.images[0].large,
                                          width: 469,
                                          height: 469,
                                        })
                                    : ""
                                }
                                width={469}
                                height={cellType === 2 ? 469 : cellType === 3 ? 669 : 469}
                                placeholder="blur"
                                blurDataURL={cellType === 2 ? blurDataURLCreator({ width: 469, height: 469 }) : cellType === 3 ? blurDataURLCreator({ width: 469, height: 669 }) : blurDataURLCreator({ width: 469, height: 469 })}
                                onClick={() => handleEcomClick(data)}
                                alt={data.value}
                                className={cellType === 1 ? "border_radius img-fluid" : cellType === 2 ? "img-fluid" : cellType === 3 ? "rectengleImage" : "NocellType"}
                                priority
                              />
                              {/* <div className="sale_item_title_container">
                          <p className="sale_item_title">SHOP 80% OFF EDIT</p>
                        </div> */}
                              <div className="banner_details">
                                <h2>{data.value}</h2>
                                <p>{data.desc}</p>

                                {data.buttonText ? (
                                  <button className="Shop_button" onClick={() => handleEcomClick(data)}>
                                    {data.buttonText}
                                  </button>
                                ) : (
                                  ""
                                )}
                              </div>
                            </div>
                          ))
                          : ""}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </Wrapper>
        )}
      </div>

      <style jsx>{`
          @media only screen and (min-width: 600px) {
            .Featured_Brands{
              margin-left: -15px!important;
              margin-right: -15px!important;
            }
            } 
            .shop_brand{ 
              align-items: center;
              display: flex;
              justify-content: center;
            }

            :global(.theme_border_bottom){
              border-bottom: 1px solid ${THEME_COLOR};
            }
            :global(.slider_description_section *){
              overflow: hidden;
              text-overflow: ellipsis;
              white-space: nowrap;
            }
            .brands_details{
              display: flex;
              justify-content: center;
              padding-bottom: 0;
              margin-bottom: 0;
              font-size: 12px;
           }
          
          .budgetBuySection{
             background: #FFF8F0;
           }
           :global(.cursorPoiter){
             cursor: pointer;
           }
        }
      `}</style>
    </Wrapper>
  );
};

const mapStateToProps = (state) => {
  return {
    locale: state.locale,
  };
};

export default connect(mapStateToProps)(Category_section);
