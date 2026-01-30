import React from "react";
import Link from "next/link";
import _JSXStyle from "styled-jsx/style";
import Router from "next/router";
import Wrapper from "../../hoc/wrapper";
import CustomSlider from "../../components/slider/slider";
import Image from "../../components/image/image";

import { BRAND_URL, CAT_URL, PROD_LIST_PAGE } from "../../fixtures/path/path";

// import "../../public/scss/banner.scss";

let mobileSettings = {
  slidesToShow: 1.05,
  dots: true,
  lazyLoad: true,
  initialSlide: 0,
  infinite: true,
  // autoplay: true,
  speed: 500,
  slidesToScroll: 1,
  adaptiveHeight: true,
  arrows: false,
};

const getCategoryHierarchyURL = (item) => {
  let hierarchy = [];

  item.catName && item.catName.length > 0 ? hierarchy.push(item.catName) : "";
  item.subCatName && item.subCatName.length > 0
    ? hierarchy.push(item.subCatName)
    : "";
  item.name && item.name.length > 0 ? hierarchy.push(item.name) : "";

  return hierarchy.join("/");
};

const handleBannerClick = (item) => {
  // Type :1 for offers
  // Type :2 for brands
  // Type :3 for category
  // Type :4 for stores
  // Type :5 for subcategory
  // Type :6 for subsubcategory
  // Type :7 for supplier

  switch (item.type) {
    case 1:
      return `${PROD_LIST_PAGE}?o_id=${item.name}`;
    case 2:
      return `/${BRAND_URL}/${item.name}`;
    case 3:
      return `${PROD_LIST_PAGE}/${CAT_URL}/${item.name}`;
    case 5:
      // let hierarchyURL = getCategoryHierarchyURL(item);
      return `${PROD_LIST_PAGE}/${CAT_URL}/${item.catName}/${item.name}`;
    case 6:
      return `${PROD_LIST_PAGE}/${CAT_URL}/${item.catName}/${item.subCatName}/${item.name}`;
    default:
      return '/';
  }
};

const getBannerImage = (item, props) => {
  const { isMobile, isCategoryListPage } = props;
  const { imageMobile, imageWeb } = item;
  if (isMobile) {
    return imageMobile;
  }

  return imageWeb;
};

const Banner = (props) => {
  let WebSettings = {
    slidesToShow: props.isCannbisFlow ? 3 : 1,
    dots: true,
    lazyLoad: true,
    initialSlide: 1,
    infinite: props.isCannbisFlow ? false : true,
    autoplay: true,
    speed: 500,
  };

  const { classes, banners, isBrandPage, isCategoryListPage, style, isMobile } =
    props;

  if (isMobile) {
    return (
      <Wrapper>
        <div className={`col-12 bannerSection pr-0 ${isMobile ? "" : "pb-3"}`}>
          {/* Re-Usable Slider Component, Passing the slides as a children to it. */}
          <div className="row m-0 my-0 offer_Img">
            <CustomSlider settings={mobileSettings}>
              {banners &&
                banners.map((item, key) => (
                  <Link key={"banner" + key} href={handleBannerClick(item)}>
                    <div
                      className="col-auto pr-0 pl-1"
                    >
                      <img
                        src={getBannerImage(item, props)}
                        width="100%"
                        alt={item.alt || "Banner Image"}
                        style={{
                          filter: "brightness(0.7)",
                        }}
                        className="img-fluid"
                      />
                    </div>
                  </Link>
                ))}
            </CustomSlider>
          </div>
        </div>
        <style jsx>{`
        :global(.slick-slider) {
          width: 100% !important;
        }
        :global(.offer_Img > div > button) {
          display: none !important;
        }
        .offer_Img {
          width: 96%!important;
        }
        .img-fluid{
          border-radius: 4px;
          height:175px !important;
        }
      }
      `}</style>
      </Wrapper>
    );
  } else {
    return (
      <Wrapper>
        <div
          className={`col-12 bannerSection px-0 ${
            isMobile ? "mobile" : "pb-3"
          }`}
        >
          {/* Re-Usable Slider Component, Passing the slides as a children to it. */}
          <CustomSlider settings={WebSettings}>
            {banners &&
              banners.map((item, key) => (
                <a
                  className="bannerLink"
                  key={"banner-desk-" + key}
                  target="_blank"
                  href={handleBannerClick(item)}
                >
                  <Image
                    src={getBannerImage(item, props)}
                    alt={item.alt || "Banner Image"}
                    width="100%"
                    height="320px"
                    className={
                      props.isCannbisFlow ? "cannbisbannerImage" : "bannerImage"
                    }
                    style={style ? { ...style } : {}}
                    priority
                  />
                </a>
              ))}
          </CustomSlider>
        </div>

        <style jsx>{`
          .bannerSection .bannerImage {
            height: 360px;
          }
          :global(.cannbisbannerImage) {
            height: 100% !important;
          }
          :global(.slick-slide) {
            padding-right: ${props.isCannbisFlow ? "5px" : ""};
          }
          .bannerSection :global(.bannerLink:hover) {
            cursor: pointer;
          }
        `}</style>
      </Wrapper>
    );
  }
};

export default Banner;
