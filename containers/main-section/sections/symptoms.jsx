import React, { useState } from "react";
import _JSXStyle from "styled-jsx/style";

import Wrapper from "../../../hoc/wrapper";
import Context from "../../../context/context";

import SymptomsSlider from "../../brands/all-symptoms";
import { SYMPTOMS_DETAIL_PAGE } from "../../../fixtures/path/path";

import CustomSlider from "../../../components/slider/slider";
import CustomLink from "../../../components/link/link";
import MobileLoader from "../../mobile-progress/mobile-loader";
import ViewAllButton from "../../../components/button/viewAllButton";


export const Symptoms = (props) => {
  const [loader, toogleLoader] = useState(false);
  const { categoryData, getMoreBrands, isMobile } = props;
    
  // slider settings for product list
  const productListSettings = {
    dots: false,
    infinite: false,
    arrows:  isMobile ? false : true,
    speed: 500,
    slidesToShow: 5,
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

              <div
                className={`col-12 pt-3 brand-slider ${
                  isMobile ? "mobile" : ""
                }`}
              >
                <div
                  className={`row pb-3 align-items-center ${
                    isMobile ? "px-2 mobile" : ""
                  }`}
                >
                  <div className="col">
                    <h5 className="itemTitle">Health Concerns</h5>
                  </div>
                  <div className="col-auto">
                    {/* {!isMobile ? ( */}
                    <CustomLink href={`${SYMPTOMS_DETAIL_PAGE}/`}>
                      <ViewAllButton
                        onClick={() => (isMobile ? toogleLoader(true) : {})}
                        text={locale.vMore}
                      />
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
                    categoryData.map((item, key) => (
                      <SymptomsSlider
                        {...item}
                        key={"brands-main-" + key}
                        index={"brands-desk-" + key}
                        health={true}
                      />
                    ))}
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

export default Symptoms;
