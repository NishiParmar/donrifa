import React, { useState } from "react";
import _JSXStyle from "styled-jsx/style";

import Wrapper from "../../../hoc/wrapper";
import Context from "../../../context/context";

import CustomSlider from "../../../components/slider/slider";
import CustomLink from "../../../components/link/link";

import { CAT_LIST_PAGE } from "../../../fixtures/path/path";
import { CATEGORY_GRID } from "../../../fixtures/sections/section";

import SubCategoryCards from "../../category-cards/sub-category-cards";
import Offer from "../../offer/offer";
import MobileLoader from "../../mobile-progress/mobile-loader";
import ViewAllButton from "../../../components/button/viewAllButton";
import { getCookie } from "../../../lib/session";
import { FLOW_TYPE } from "../../../lib/config";
import { isSuperMarket } from "../../../lib/flow-manager/flow-detection";

export const CategorySection = (props) => {
  const [loader, toogleLoader] = useState(false);
  let FlowType = getCookie("flowtype");
  const {
    categoryData,
    catName,
    id,
    offers,
    isMobile,
    isRetailMall,
    isPharmacy,
  } = props;

  // slider settings for product list
  const productListSettings = {
    dots: false,
    infinite: false,
    arrows: isMobile ? false : true,
    speed: 500,
    slidesToShow: 6,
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

  // Offer Banner Slider Setting
  const offerSettings = {
    dots: false,
    infinite: false,
    arrows: isMobile ? false : true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,

    responsive: [
      {
        breakpoint: 1240,
        settings: {
          slidesToShow: 1,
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
          slidesToShow: 1.1,
          slidesToScroll: 1,
          infinite: false,
        },
      },
    ],
  };

  const cname =
    getCookie(FLOW_TYPE) == 1
      ? "row m-0 col-auto p-0 pb-3 mobile"
      : "row mobile box-shadow";

  return (
    <Wrapper>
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
                className={`col-12 newArrivals ${
                  isMobile ? "mobile px-0" : "px-0"
                }`}
              >
                <div
                  className={`row pt-3 align-items-center ${
                    isMobile ? "px-0 mobile" : ""
                  }`}
                >
                  <div
                    className={
                      isMobile
                        ? isRetailMall || isPharmacy
                          ? "col"
                          : "col p-0"
                        : "col"
                    }
                  >
                    <h5 className="itemTitle">{catName}</h5>
                  </div>
                  <div
                    className={
                      isMobile
                        ? isRetailMall || isPharmacy
                          ? "col-auto"
                          : "col-auto p-0"
                        : "col-auto"
                    }
                  >
                    {categoryData && categoryData.length >= 5 ? (
                      <CustomLink
                        href={`${CAT_LIST_PAGE}/${catName.replace(
                          /&/g,
                          "%26"
                        )}?cid=${id}`}
                        as={`${CAT_LIST_PAGE}/${catName.replace(
                          /&/g,
                          "%26"
                        )}?cid=${id}`}
                      >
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

                <div className={`px-2 category-cards ${isMobile ? cname : ""}`}>
                  {isMobile ? (
                    categoryData &&
                    categoryData.map((item, key) =>
                      key < CATEGORY_GRID ? (
                        <SubCategoryCards
                          {...item}
                          key={"brands-main-" + key}
                          index={"brands-desk-" + key}
                          parent={catName}
                          className={`col-6 ${
                            getCookie(FLOW_TYPE) == 1 ? "p-2" : "itemBrand"
                          }`}
                          isMobile={isMobile}
                        />
                      ) : (
                        ""
                      )
                    )
                  ) : (
                    <>
                      <CustomSlider settings={productListSettings}>
                        {categoryData &&
                          categoryData.map((item, key) => (
                            <SubCategoryCards
                              {...item}
                              key={"brands-main-" + key}
                              index={"brands-desk-" + key}
                              parent={catName}
                              className={`col-12 ${
                                getCookie(FLOW_TYPE) == 1 ? "" : "itemBrand"
                              }`}
                            />
                          ))}
                      </CustomSlider>
                    </>
                  )}
                </div>

                {/* Offer Module */}

                {FlowType == 1 || FlowType == 3 || isSuperMarket() ? "" :
                <CustomSlider
                  settings={{
                    ...offerSettings,
                  }}
                >
                  {offers && offers.length > 0
                    ? offers.map((offer, offerIndex) => (
                        <Offer
                          isMobile={isMobile}
                          index={offerIndex}
                          offer={offer}
                          className={"col-12 itemOfferSec p-0"}
                        />
                      ))
                    : ""}
                </CustomSlider> 
                }
              </div>
            </Wrapper>
          );
        }}
      </Context.Consumer>

      <style jsx>{`
        :global(.category-cards.mobile .itemOfferSecRow) {
          height: 160px;
        }

        :global(.category-cards.mobile .itemBrand) {
          margin-bottom: 0;
          margin-top: 0;
        }

        .box-shadow {
          box-shadow: #0000001c 0px 1px 6px 1px;
        }

        :global(.category-cards.mobile .category_brand) {
          margin-bottom: 0;
          margin-top: 0;
        }

        :global(.category-cards.mobile
            .itemBrand:nth-child(1), .category-cards.mobile
            .category_brand:nth-child(1)) {
          border-bottom: 0.3px #e8e8e8 solid;
          border-right: 0.3px #e8e8e8 solid;
        }

        :global(.category-cards.mobile
            .itemBrand:nth-child(2), .category-cards.mobile
            .category_brand:nth-child(2)) {
          border-bottom: 0.3px #e8e8e8 solid;
        }

        :global(.category-cards.mobile
            .itemBrand:nth-child(3), .category-cards.mobile
            .category_brand:nth-child(3)) {
          border-right: 0.3px #e8e8e8 solid;
        }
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
      `}</style>
    </Wrapper>
  );
};

export default CategorySection;
