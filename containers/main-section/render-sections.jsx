import React from "react";
import _JSXStyle from "styled-jsx/style";

// Wrapper Components
import Context from "../../context/context";
import Wrapper from "../../hoc/wrapper";
import { THEME_COLOR, BLACK_COLOR, FLOW_TYPE } from "../../lib/config";

// Imported Components
import {
  RECENT_SECTION,
  BANNER_SECTION,
  DEALS_SECTION,
  OFFER_SECTION,
  BRAND_SECTION,
  CATEGORY_SECTION,
  SUB_CAT_PRODUCT,
  banned_section,
  SYMTAMS_CAT_PRODUCT,
  POPULAR_SECTION,
  CATEGORY_FILTER_SECTION,
} from "../../fixtures/sections/section";
import ProductSlider from "./sections/product-slider";
import PpoularSlider from "./sections/popular-slider";
import BannerSection from "./sections/banner-section";
import OfferSection from "./sections/offer-section";
import BrandSection from "./sections/brand-section";
import CategorySection from "./sections/category-section";
import SubCategorySection from "./sections/sub-category-section";
import Symptoms from "./sections/symptoms";
import CategorySectionMobile from "../mobile-layouts/category/category-section";
import { getCookie } from "../../lib/session";
import CustomSlider from "../../components/slider/slider";
import SubCategoryCards from "../category-cards/sub-category-cards";

// slider settings for product list
const productListSettings = {
  dots: false,
  infinite: false,
  arrows: true,
  speed: 500,
  slidesToShow: 5,
  slidesToScroll: 1,
  responsive: [
    {
      breakpoint: 1340,
      settings: {
        slidesToShow: 5,
        slidesToScroll: 1,
        infinite: false,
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
      },
    },
  ],
  responsive: [
    {
      breakpoint: 500,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 2,
        infinite: false,
      },
    },
  ],
};

const getSectionUI = (type, section, props) => {
  const { brandProps, isMobile, showMobileLoader, storeData } = props;

  switch (type) {
    case CATEGORY_SECTION:
      return getCookie(FLOW_TYPE) == 1 ? (
        ""
      ) : (
        <CategorySection
          {...section}
          isMobile={isMobile}
          isRetailMall={props.isRetailMall}
          isPharmacy={props.isPharmacy}
          isCannbisFlow={props.isCannbisFlow}
          isSuperMarket={props.isSuperMarket}
          isLiquorFlow={props.isLiquorFlow}
        />
      );
    case CATEGORY_FILTER_SECTION:
      return isMobile ? (
        <CategorySectionMobile
          {...section}
          isMobile={isMobile}
          isRetailMall={props.isRetailMall}
          isPharmacy={props.isPharmacy}
          isCannbisFlow={props.isCannbisFlow}
          isSuperMarket={props.isSuperMarket}
          isLiquorFlow={props.isLiquorFlow}
        />
      ) : (
        getCookie(FLOW_TYPE) == 1 &&
          section &&
          section.categoryData &&
          section.categoryData.length > 0 && (
            <div className={`col-12 newArrivals`}>
              <div className={`row my-2 py-4 align-items-center`}>
                <div className={"col"}>
                  <h5 className="itemTitle">Categories</h5>
                </div>
              </div>
              <div className={`px-2 category-cards`}>
                <CustomSlider settings={productListSettings}>
                  {section.categoryData.map((section, key) => (
                    <SubCategoryCards
                      {...section}
                      name={section.catName}
                      subCategoryName={section.catName}
                      key={"brands-main-" + key}
                      index={"brands-desk-" + key}
                      parent={section.catName}
                      className="col-12"
                      isCategory={true}
                    />
                  ))}
                </CustomSlider>
              </div>
            </div>
          )
      );
    case DEALS_SECTION:
      return (
        <ProductSlider
          {...section}
          isMobile={isMobile}
          isRetailMall={props.isRetailMall}
          isPharmacy={props.isPharmacy}
          isCannbisFlow={props.isCannbisFlow}
          isSuperMarket={props.isSuperMarket}
          isLiquorFlow={props.isLiquorFlow}
          storeData={storeData}
          handlePdpDialogue={props.handlePdpDialogue}
        />
      );
    case POPULAR_SECTION:
      return (
        <PpoularSlider
          {...section}
          isMobile={isMobile}
          isRetailMall={props.isRetailMall}
          isPharmacy={props.isPharmacy}
          isCannbisFlow={props.isCannbisFlow}
          isSuperMarket={props.isSuperMarket}
          isLiquorFlow={props.isLiquorFlow}
          storeData={storeData}
          handlePdpDialogue={props.handlePdpDialogue}
        />
      );
    case BANNER_SECTION:
      return (
        <BannerSection
          {...section}
          isMobile={isMobile}
          isCannbisFlow={props.isCannbisFlow}
        />
      );
    case OFFER_SECTION:
      return <OfferSection {...section} isMobile={isMobile} />;
    case BRAND_SECTION:
      return <BrandSection {...section} {...brandProps} isMobile={isMobile} />;
    case RECENT_SECTION:
      return (
        <ProductSlider
          {...section}
          isMobile={isMobile}
          isRetailMall={props.isRetailMall}
          isPharmacy={props.isPharmacy}
          isCannbisFlow={props.isCannbisFlow}
          isSuperMarket={props.isSuperMarket}
          isLiquorFlow={props.isLiquorFlow}
          storeData={storeData}
          handlePdpDialogue={props.handlePdpDialogue}
        />
      );
    case SUB_CAT_PRODUCT:
      return (
        <SubCategorySection
          {...section}
          isMobile={isMobile}
          isRetailMall={props.isRetailMall}
          isPharmacy={props.isPharmacy}
          isCannbisFlow={props.isCannbisFlow}
          isSuperMarket={props.isSuperMarket}
          isLiquorFlow={props.isLiquorFlow}
          handlePdpDialogue={props.handlePdpDialogue}
        />
      );
    case SYMTAMS_CAT_PRODUCT:
      return <Symptoms {...section} isMobile={isMobile} />;
    default:
      null;
  }
};

const RenderSection = (props) => {
  const { type, section, isMobile, isRetailMall } = props;

  return (
    <Wrapper>
      <Context.Consumer>
        {(context) => {
          const { locale } = context;

          return section &&
            section.categoryData &&
            section.categoryData.length > 0 &&
            !banned_section.includes(type) ? (
            <div
              className={`row justify-content-center px-2 section ${
                isMobile ? "mobile" : "webView"
              }`}
            >
              {getSectionUI(type, section, props)}
            </div>
          ) : (
            ""
          );
        }}
      </Context.Consumer>

      <style jsx>{`
        :global(.itemProductInner.mobile figure img) {
          max-width: 85%;
        }

        :global(.mobile .viewMore) {
          background: transparent;
          color: ${THEME_COLOR};
        }

        :global(.mobile .itemProductDesc) {
          color: ${BLACK_COLOR};
        }
       
        :global(.section.mobile) {
          margin-top: 0px !important;
          margin-bottom: 0px !important;
        }

        :global(.slick-dots) {
          bottom: 15px !important;
        }
        :global(.newArrivals){
          padding: 5px 0px;
        }
        :global(.newArrivals .mobile) {
          margin-top: 10px !important;
          margin-bottom: 15px !important;
          padding-top: 0 !important;
          padding-bottom: 0 !important;
        }

        :global(.section .mobile) {
          margin-top: 8px !important;
          margin-bottom: 8px !important;
          padding-top: 0 !important;
          padding-bottom: 0 !important;
          margin-left: 5px;
          margin-right: 5px;
        }

        :global(.mobile .itemTitle) {
          font-size: 18px !important;
        }
       
        :global(.mobile .chooseOptions) {
          font-size: 11px;
        }
      `}</style>
    </Wrapper>
  );
};

export default RenderSection;

// allowed_section &&
//   allowed_section.findIndex(item => item == type) > -1 ? (
