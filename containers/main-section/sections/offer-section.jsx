import React from "react";

import Wrapper from "../../../hoc/wrapper";
import Context from "../../../context/context";

import CustomSlider from "../../../components/slider/slider";
import CustomLink from "../../../components/link/link";

import { PROD_LIST_PAGE, OFFERS_URL } from "../../../fixtures/path/path";


export const OfferSection = props => {
  const { categoryData, isMobile } = props;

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
          infinite: false
        }
      }
    ],
    responsive: [
      {
        breakpoint: 1000,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 1,
          infinite: false
        }
      }
    ]
  };
  return (
    <Context.Consumer>
      {context => {
        const { locale } = context;
        return (
          <Wrapper>
            <div className="col-12 offersSection px-0">
              <div className="px-2">
                <CustomSlider
                  settings={{
                    ...productListSettings,
                    slidesToScroll: 1,
                    slidesToShow: 3,
                    lazyLoad: true
                  }}
                >
                  {categoryData &&
                    categoryData.map((offer, key) => (
                      <CustomLink
                        key={"offersec-" + key}
                        href={`${PROD_LIST_PAGE}/${OFFERS_URL}/${offer.offername}`.replace(
                          /%/g,
                          "-percentage"
                        )}
                      >
                        <div
                          className="col-12 itemOfferSec my-2"
                          style={{ padding: "10px" }}
                        >
                          <div
                            className="col-12 itemOfferSecInner"
                            title={offer.offername}
                          >
                            <div
                              className="row itemOfferSecRow align-items-center"
                              style={{
                                backgroundImage: `url(${
                                  offer.images
                                    ? offer.images[0].image
                                    : offer.images.image
                                })`
                              }}
                            />
                          </div>
                        </div>
                      </CustomLink>
                    ))}
                </CustomSlider>
              </div>
            </div>
          </Wrapper>
        );
      }}
    </Context.Consumer>
  );
};

export default OfferSection;
