import React, { useState } from "react";

import Wrapper from "../../../hoc/wrapper";
import _JSXStyle from "styled-jsx/style";
import CustomSlider from "../../../components/slider/slider";
import CustomLink from "../../../components/link/link";
import ProductList from "../../product-card/product-list";
import Context from "../../../context/context";
import MobileLoader from "../../mobile-progress/mobile-loader";
import CannabisProductList from "../../product-card/Cannbis-list";
import {
  RECENT_SECTION,
  DEALS_SECTION,
  SUB_CAT_PRODUCT,
} from "../../../fixtures/sections/section";
import {
  PROD_LIST_PAGE,
  CANNABIS_LIST_PAGE,
  BEST_DEALS,
  CAT_URL,
} from "../../../fixtures/path/path";
import ViewAllButton from "../../../components/button/viewAllButton";
import { getCookie } from "../../../lib/session";

// return section heading based on the type of section
const getSectionName = (type) => {
  switch (type) {
    case RECENT_SECTION:
      return "Recent Views";
    case DEALS_SECTION:
      return "Best Deals";
  }
};

// return link to URL based on the type of section
const getUrl = (type, data) => {
  switch (type) {
    case RECENT_SECTION:
      return "";
    case DEALS_SECTION:
      return `${PROD_LIST_PAGE}/${BEST_DEALS}`;
    case SUB_CAT_PRODUCT:
      return `${PROD_LIST_PAGE}/${CAT_URL}/${data.catName.replace(
        /&/g,
        "%26"
      )}/${data.subCatName.replace(/&/g, "%26")}`;
  }
};

export const SubCategorySection = (props) => {
  const [loader, toogleLoader] = useState(false);
  const {
    categoryData,
    type,
    isMobile,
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
    slidesToShow: 6,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 1240,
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
          slidesToScroll: 2.2,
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

              {categoryData &&
                categoryData.map((catData, catDataIndex) => (
                  <div
                    className={
                      isMobile
                        ? isRetailMall || isPharmacy
                          ? "col-xl-12 col-lg-11"
                          : "col-xl-12 col-lg-11 p-0"
                        : "col-xl-12 col-lg-11"
                    }
                    key={"cat-data" + catDataIndex}
                    style={{ paddingTop: "20px", paddingBottom: "20px" }}
                  >
                    <div
                      className={`row py-1 align-items-center ${
                        isMobile ? "px-2 my-2" : "mt-4 mb-2 "
                      }`}
                    >
                      <div className="col">
                        <h5 className="itemTitle">{catData.subCategoryName}</h5>
                      </div>
                      <div className="col-auto">
                        {catData &&
                        catData.subCategory &&
                        catData.subCategory.length >= 1 ? (
                          <CustomLink
                            href={getUrl(type, {
                              subCatName: catData.subCategoryName,
                              catName: catData.catName,
                            })}
                          >
                            <ViewAllButton
                              text={locale.vMore}
                              onClick={() =>
                                isMobile ? toogleLoader(true) : {}
                              }
                            />
                          </CustomLink>
                        ) : (
                          ""
                        )}
                      </div>
                    </div>

                    <CustomSlider
                      settings={{
                        ...productListSettings,
                        responsive: [
                          {
                            breakpoint: 500,
                            settings: {
                              slidesToShow:
                                catData &&
                                catData.subCategory &&
                                catData.subCategory.length > 2
                                  ? 2.2
                                  : 2,
                              slidesToScroll: 2,
                              infinite: false,
                            },
                          },
                        ],
                      }}
                    >
                      {catData &&
                        catData.subCategory &&
                        catData.subCategory.map((item, key) => (
                          <Wrapper>
                            <ProductList
                              key={"prod-list-sub-cat" + key}
                              product={item}
                              catName={item.catName}
                              isMobile={isMobile}
                              isRetailMall={props.isRetailMall}
                              isPharmacy={props.isPharmacy}
                              isCannbisFlow={props.isCannbisFlow}
                              isSuperMarket={props.isSuperMarket}
                              isLiquorFlow={props.isLiquorFlow}
                            />
                          </Wrapper>
                        ))}
                    </CustomSlider>
                    {/* <div className ="shadoww_module"></div> */}
                  </div>
                ))}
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

export default SubCategorySection;
