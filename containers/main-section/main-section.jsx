import React from "react";

// Components
import CustomLink from "../../components/link/link";
import Context from "../../context/context";
import CustomSlider from "../../components/slider/slider";
import SimpleTooltips from "../../components/tooltip/tooltip";

// Fixtures
import {
  PROD_LIST_PAGE,
  CAT_LIST_PAGE,
  OFFERS_URL,
  CAT_URL,
  BRAND_DETAIL_PAGE,
  BRAND_URL,
  BEST_DEALS,
} from "../../fixtures/path/path";

// Other
// import "../../public/scss/product-list.scss";
import ProductList from "../product-card/product-list";
import CategoryCard from "../product-card/category-card";
import SubCategoryCards from "../category-cards/sub-category-cards";
import Brands from "../brands/brands";
import Offer from "../offer/offer";
import ViewAllButton from "../../components/button/viewAllButton";

const getScrollNum = (slidesToShow, totalLength) => {
  return Math.floor(totalLength / slidesToShow) > 2 ? slidesToShow : 1;
};

// slider settings for product list
const productListSettings = {
  dots: false,
  infinite: false,
  arrows: true,
  speed: 500,
  slidesToShow: 5,
  slidesToScroll: 1,
  afterChange: (current) => {},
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

const MainSection = (props) => {
  const {
    homePageData,
    offerList,
    brandData,
    addToCart,
    isAdded,
    recentView,
    getMoreBrands,
    bestOffers,
    shopByCategory,
    isOldHomePage,
  } = props;

  // const { categoryListData } = homePageData;

  return (
    <Context.Consumer>
      {(context) => {
        const { locale } = context;

        return (
          <div className="d-flex my-5 justify-content-center">
            <div className="col-xl-12 col-lg-11">
              {!isOldHomePage && homePageData && homePageData.length > 0
                ? homePageData.map((categoryItem) => (
                    <div className="col-12 newArrivals px-0">
                      <div className="row my-2 py-4">
                        <div className="col">
                          <h5 className="itemTitle">{categoryItem.catName}</h5>
                        </div>
                        <div className="col-auto">
                          {categoryItem.subCategory &&
                          categoryItem.subCategory.length > 3 ? (
                            <CustomLink
                              href={`${CAT_LIST_PAGE}/${categoryItem.catName}?cid=${categoryItem.id}`}
                              as={`${CAT_LIST_PAGE}/${categoryItem.catName}?cid=${categoryItem.id}`}
                            >
                              <ViewAllButton
                                text={context.locale.vMore}
                              ></ViewAllButton>
                            </CustomLink>
                          ) : (
                            ""
                          )}
                        </div>
                      </div>
                      <div className="px-2">
                        <CustomSlider
                          settings={{ ...productListSettings, lazyLoad: true }}
                        >
                          {categoryItem.subCategory &&
                            categoryItem.subCategory.map((item, key) => (
                              <SubCategoryCards
                                {...item}
                                key={"brands-main-" + key}
                                index={"brands-desk-" + key}
                                parent={categoryItem.catName}
                              />
                            ))}
                        </CustomSlider>
                      </div>
                    </div>
                  ))
                : ""}

              {isOldHomePage &&
                homePageData &&
                homePageData.length > 0 &&
                homePageData.map((item, parentIndex) => (
                  <div className="row mb-5" key={"cat-sections-" + parentIndex}>
                    <div className="col-12 newArrivals px-0">
                      <div className="row my-2">
                        <div className="col">
                          <h5 className="itemTitle">{item.catName}</h5>
                        </div>
                        <div className="col-auto">
                          {item.categoryProducts &&
                          item.categoryProducts.length > 5 ? (
                            <CustomLink
                              href={`${PROD_LIST_PAGE}/${CAT_URL}/${item.catName}/`}
                            >
                              <ViewAllButton
                                text={context.locale.vMore}
                              ></ViewAllButton>
                            </CustomLink>
                          ) : (
                            ""
                          )}
                        </div>
                      </div>
                      <div className="px-2">
                        <CustomSlider settings={productListSettings}>
                          {item.categoryProducts &&
                            item.categoryProducts.map((item, key) => (
                              <ProductList
                                key={"prod-list-" + key}
                                // {...item}
                                product={item}
                                catName={item.catName}
                                addToCart={addToCart}
                                isAdded={isAdded}
                              />
                            ))}
                        </CustomSlider>
                      </div>
                    </div>
                  </div>
                ))}

              {/* offersSection */}
              <div className="row mb-5">
                <div className="col-12 offersSection px-0">
                  <div className="px-2">
                    <CustomSlider
                      settings={{
                        ...productListSettings,
                        slidesToScroll: 1,
                        slidesToShow: 3,
                        lazyLoad: true,
                      }}
                    >
                      {offerList &&
                        offerList.map((offer, key) => (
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
                                    backgroundImage: `url(${offer.images.image})`,
                                  }}
                                />
                              </div>
                            </div>
                          </CustomLink>
                        ))}
                    </CustomSlider>
                  </div>
                </div>
              </div>
              {/* offersSection */}

              {/* Best offers - Deals */}

              {bestOffers && bestOffers.length > 0 ? (
                <div className="row mb-5">
                  <div className="col-12 brands px-0">
                    <div className="row">
                      <div className="col">
                        <h5 className="itemTitle">{locale.bestDeals}</h5>
                      </div>
                      <div className="col-auto">
                        <CustomLink href={`${PROD_LIST_PAGE}/${BEST_DEALS}/`}>
                          <ViewAllButton
                            text={context.locale.vMore}
                          ></ViewAllButton>
                        </CustomLink>
                      </div>
                    </div>
                    <div className="">
                      <CustomSlider
                        settings={{
                          ...productListSettings,
                          beforeChange: getMoreBrands,
                          slidesToScroll: 1,
                          lazyLoad: true,
                        }}
                      >
                        {bestOffers.map((item, key) => (
                          <ProductList
                            key={"prod-list-deals" + key}
                            // {...item}
                            product={item}
                            catName={item.catName}
                            addToCart={addToCart}
                            isAdded={isAdded}
                          />
                        ))}
                      </CustomSlider>
                    </div>
                  </div>
                </div>
              ) : (
                ""
              )}

              {/* Best offers - Deals */}

              {/* brands */}
              {brandData && brandData.length > 0 ? (
                <div className="row mb-5">
                  <div className="col-12 brands px-0">
                    <div className="row">
                      <div className="col">
                        <h5 className="itemTitle">{locale.brands}</h5>
                      </div>
                      <div className="col-auto">
                        <CustomLink href={`${BRAND_DETAIL_PAGE}/`}>
                          <ViewAllButton
                            text={context.locale.vMore}
                          ></ViewAllButton>
                        </CustomLink>
                      </div>
                    </div>
                    <div className="">
                      <CustomSlider
                        settings={{
                          ...productListSettings,
                          beforeChange: getMoreBrands,
                          slidesToScroll: 2,
                          slidesToShow: 6,
                          lazyLoad: true,
                        }}
                      >
                        {brandData.map((item, key) => (
                          <Brands
                            {...item}
                            key={"brands-main-" + key}
                            index={"brands-desk-" + key}
                          />
                        ))}
                      </CustomSlider>
                    </div>
                  </div>
                </div>
              ) : (
                ""
              )}

              {/* Recent View  */}
              {recentView && recentView.length > 0 ? (
                <div className="row mb-5">
                  <div className="col-12 brands px-0">
                    <div className="row">
                      <div className="col">
                        <h5 className="itemTitle">Recent Views</h5>
                      </div>
                      <div className="col-auto" />
                    </div>
                    <div className="px-2">
                      <CustomSlider settings={productListSettings}>
                        {recentView &&
                          recentView.map((item, key) => (
                            <ProductList
                              key={"prod-list-" + key}
                              // {...item}
                              product={item}
                              catName={item.catName}
                              addToCart={addToCart}
                              isAdded={isAdded}
                            />
                          ))}
                      </CustomSlider>
                    </div>
                  </div>
                </div>
              ) : (
                ""
              )}
            </div>
          </div>
        );
      }}
    </Context.Consumer>
  );
};

export default MainSection;
