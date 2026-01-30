import React, { useState } from "react";

import Wrapper from "../../../hoc/wrapper";
import _JSXStyle from "styled-jsx/style";
import CustomSlider from "../../../components/slider/slider";
import CustomLink from "../../../components/link/link";
import ProductList from "../../product-card/product-list";
import CannabisProductList from "../../product-card/Cannbis-list";
import MobileLoader from "../../mobile-progress/mobile-loader";
import Context from "../../../context/context";
import {
  RECENT_SECTION,
  DEALS_SECTION,
} from "../../../fixtures/sections/section";
import {
  PROD_LIST_PAGE,
  CANNABIS_LIST_PAGE,
  BEST_DEALS,
} from "../../../fixtures/path/path";
import ViewAllButton from "../../../components/button/viewAllButton";
import { getCookie } from "../../../lib/session";
import { FLOW_TYPE } from "../../../lib/config";

// return link to URL based on the type of section
const getUrl = (type) => {
  switch (type) {
    case RECENT_SECTION:
      return `${PROD_LIST_PAGE}/recent_views`;

    case DEALS_SECTION:
      return `/${BEST_DEALS}`;
  }
};

export const ProductSlider = (props) => {
  const [loader, toogleLoader] = useState(false);
  const {
    categoryData,
    type,
    isMobile,
    storeData,
    isRetailMall,
    isPharmacy,
    isCannbisFlow,
  } = props;
  // slider settings for product list
  const productListSettings = {
    dots: false,
    infinite: false,
    arrows: isMobile ? false : true,
    speed: 500,
    slidesToShow: isMobile ? 3 : 6,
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

  return (
    <>
      <Context.Consumer>
        {(context) => {
          const { locale } = context;
          return (
            <Wrapper>
              {loader ? (
                <div className="mobile-loader-container">
                  <MobileLoader />
                </div>
              ) : (
                ""
              )}

              <div
                className={
                  isMobile
                    ? isRetailMall || isPharmacy
                      ? "col-xl-12 col-lg-11"
                      : "col-xl-12 col-lg-11 p-0"
                    : "col-xl-12 col-lg-11 "
                }
                // style={{ paddingTop: "20px", paddingBottom: "20px" }}
              >
                <div
                  className={`row my-2 py-3 align-items-center ${
                    isMobile ? "px-0 mobile" : ""
                  }`}
                >
                  <div className="col p-0">
                    <h5 className="itemTitle">{props.catName}</h5>
                  </div>
                  <div className="col-auto p-0">
                    {categoryData && categoryData.length >= 1 ? (
                      <CustomLink href={getUrl(type)}>
                        <ViewAllButton
                          text={locale.vMore}
                          onClick={() => (isMobile ? toogleLoader(true) : {})}
                        />
                      </CustomLink>
                    ) : (
                      ""
                    )}
                  </div>
                </div>

                <CustomSlider settings={productListSettings}>
                  {categoryData &&
                    categoryData.map((item, key) => (
                      <Wrapper>
                        <ProductList
                          key={"prod-list-" + key}
                          product={item}
                          catName={item.catName}
                          variantCount={item.variantCount}
                          isMobile={isMobile}
                          isRetailMall={props.isRetailMall}
                          isPharmacy={props.isPharmacy}
                          isCannbisFlow={props.isCannbisFlow}
                          isSuperMarket={props.isSuperMarket}
                          isLiquorFlow={props.isLiquorFlow}
                          storeData={storeData}
                        />
                      </Wrapper>
                    ))}
                </CustomSlider>
              </div>
              {/* <div className ="shadoww_module"></div> */}
            </Wrapper>
          );
        }}
      </Context.Consumer>
      <style jsx>
        {`
          .shadoww_module {
            position: absolute;
            width: 108px;
            height: 100%;
            z-index: 1;
            pointer-events: none;
            display: inherit;
            right: 14px;
            background: linear-gradient(
              90deg,
              rgba(255, 255, 255, 0) 0%,
              rgba(255, 255, 255, 0.41) 62%,
              rgb(255, 255, 255) 100%
            );
          }
        `}
      </style>
    </>
  );
};

export default ProductSlider;
