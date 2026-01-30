import React, { useState } from "react";
import Wrapper from "../../../hoc/wrapper";
import CustomSlider from "../../../components/slider/slider";
import CustomLink from "../../../components/link/link";
import ProductList from "../../product-card/product-list";
import MobileLoader from "../../mobile-progress/mobile-loader";
import Context from "../../../context/context";
import {
  RECENT_SECTION,
  DEALS_SECTION,
  POPULAR_SECTION,
} from "../../../fixtures/sections/section";
import { PROD_LIST_PAGE, BEST_DEALS } from "../../../fixtures/path/path";
import ViewAllButton from "../../../components/button/viewAllButton";

// return link to URL based on the type of section
const getUrl = (type) => {
  switch (type) {
    case RECENT_SECTION:
      return `${PROD_LIST_PAGE}/recent_views`;
    case DEALS_SECTION:
      return `/${BEST_DEALS}`;
    case POPULAR_SECTION:
      return `/${BEST_DEALS}`;
  }
};

export const PopularSlider = (props) => {
  const [loader, toogleLoader] = useState(false);
  const {
    categoryData,
    type,
    isMobile,
    storeData,
    isRetailMall,
    isPharmacy,
  } = props;

  // slider settings for product list
  const productListSettings = {
    dots: false,
    infinite: false,
    arrows: isMobile ? false : true,
    speed: 500,
    slidesToShow: isMobile ? 2.2 : 6,
    slidesToScroll: 1,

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
          slidesToShow: 2.2,
          slidesToScroll: 2,
          infinite: false,
          // initialSlide: 2
        },
      },
    ],
  };

  return (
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
                  : "col-xl-12 col-lg-11"
              }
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
                  ))}
              </CustomSlider>
            </div>
          </Wrapper>
        );
      }}
    </Context.Consumer>
  );
};

export default PopularSlider;
