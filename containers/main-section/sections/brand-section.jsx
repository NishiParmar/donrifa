import React, { useState } from "react";
import _JSXStyle from "styled-jsx/style";

import Wrapper from "../../../hoc/wrapper";
import Context from "../../../context/context";

import Brands from "../../brands/brands";
import { BRAND_DETAIL_PAGE } from "../../../fixtures/path/path";

import CustomSlider from "../../../components/slider/slider";
import CustomLink from "../../../components/link/link";
import MobileLoader from "../../mobile-progress/mobile-loader";
import ViewAllButton from "../../../components/button/viewAllButton";


export const BrandSection = (props) => {
  const [loader, toogleLoader] = useState(false);
  const { categoryData, getMoreBrands, isMobile } = props;
    
  // slider settings for product list
  const productListSettings = {
    dots: false,
    infinite: false,
    arrows:  isMobile ? false : true,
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
  };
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

              <div className={`col-12 py-3 brand-slider ${isMobile ? "mobile" : ""}`}>
                <div className={`row align-items-center ${isMobile ? "px-2 mobile" : ""}`}>
                  <div className="col">
                    <h5 className="itemTitle">{locale.brands}</h5>
                  </div>
                  <div className="col-auto">
                    {/* {!isMobile ? ( */}
                    <CustomLink href={`${BRAND_DETAIL_PAGE}/`}>
                      <ViewAllButton text={locale.vMore} onClick={() => (isMobile ? toogleLoader(true) : {})} />
                    </CustomLink>
                    {/* ) : (
                      ""
                    )} */}
                  </div>
                </div>

                <CustomSlider
                  settings={{
                    ...productListSettings,
                    responsive: [
                      {
                        breakpoint: 500,
                        settings: {
                          slidesToShow: 3.2,
                          slidesToScroll: 2,
                          infinite: false,
                        },
                      },
                    ],
                    beforeChange: getMoreBrands,
                    slidesToScroll: 2,
                    slidesToShow: 6,
                    lazyLoad: true,
                  }}
                >
                  {categoryData &&
                    categoryData.map((item, key) => <Brands {...item} key={"brands-main-" + key} index={"brands-desk-" + key} />)}
                </CustomSlider>
              </div>
            </Wrapper>
          );
        }}
      </Context.Consumer>

      <style jsx>{`
        :global(.brand-slider.mobile figure img) {
          max-width: 70%;
          height: 60px;
        }

        :global(.brand-slider.mobile .itemBrandInner) {
          min-height: 60px;
        }

        :global(.mobile .itemTitle) {
          font-size: 18px;
        }
      `}</style>
    </Wrapper>
  );
};

export default BrandSection;
