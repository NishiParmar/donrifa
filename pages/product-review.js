import React from "react";
import _JSXStyle from "styled-jsx/style";
import Router from "next/router";

// Content Components
import Context from "../context/context";
import Wrapper from "../hoc/wrapper";

// API Contant
import { MOBILE_SIZE, RIGHTARROW, windowSize } from "../lib/config";

// Imported Componens
import ProductReviewPage from "../containers/pdp-sections/product-reviews";
import StaticMobileHeader from "../containers/header/static-mobile-header";
import { GoBackURL } from "../lib/redirection/redirection";
import { attachListener, removeListener } from "../lib/eventManagement";
import { SCROLL } from "../listeners/listener";
import { detectBottomTouch } from "../lib/scroll/scroll-actions";

// Content Components
import { getProductDetails } from "../services/products";
import { getReviews } from "../services/post-review";
import { detectDevice } from "../lib/platform/detect-device";
import ProductReviews from "../containers/pdp-sections/tabs/product-reviews";

class ProductReview extends React.Component {
  static async getInitialProps(ctx) {
    let isMobileViewServer = detectDevice(ctx.ctx); //returns booelan, true for mobile view.

    return {
      isMobileViewServer: Boolean(isMobileViewServer),
    };
  }
  state = {
    windowSize: 1200,
    ProductReview: "",
    skip: 0,
    limit: 5,
    totalReviewsCount: 10,
    currentDataSize: 0,
    isMobile: this.props.isMobileViewServer,
  };

  componentDidMount() {
    this.setState(
      { productid: Router.query.pid, cpid: Router.query.cpid },
      () => {
        getProductDetails(this.state.productid, this.state.cpid).then(
          (data) => {
            this.setState(
              {
                ProductReview:
                  data.data.data && data.data.data.productData.data[0],
              },
              () => {
                this.getReviwsOnLoad(this.state.cpid, this.state.skip);
              }
            );
          }
        );
      }
    );

    attachListener(window, SCROLL, this.handleScroll);
  }

  // remove resources in this life cycle
  componentWillUnmount = () => {
    removeListener(window, SCROLL, this.handleScroll);
  };

  handleScroll = () => {
    if (detectBottomTouch(500) && window.scrollY > 20) {
      this.getReviewData(this.state.cpid);
    }
  };

  getReviewsFunc = (productId, skip) => {
    const { totalReviewsCount, isApiCalling, stopApi, currentDataSize } =
      this.state;

    if (!isApiCalling && currentDataSize < totalReviewsCount && !stopApi) {
      this.setState(
        {
          isApiCalling: true,
          skip: this.state.skip + 5,
          limit: this.state.limit + 5,
        },
        () => {
          getReviews(productId, this.state.skip, this.state.limit)
            .then((data) => {
              const { review } = data.data.data;
              if (review) {
                const { userReviews } = review;
                let { reviewData } = this.state;

                reviewData = {
                  ...review,
                  userReviews:
                    reviewData && reviewData["userReviews"]
                      ? [...reviewData["userReviews"], ...review["userReviews"]]
                      : [...review["userReviews"]],
                };
                // reviewData['userReviews'] = [...reviewData['userReviews'], ...review['userReviews']];

                // this.setState({ reviewData })

                this.ReviewsRef.createReviewDataInState(reviewData);

                this.setState(
                  {
                    totalReviewsCount: review.penCount,
                    reviewData: reviewData,
                    // skip: skip,
                    isApiCalling: false,
                    currentDataSize:
                      reviewData && reviewData["userReviews"]
                        ? reviewData["userReviews"].length
                        : review.penCount,
                  },
                  () => {}
                );
              }
            })
            .catch((err) => {
              this.setState({ isApiCalling: false, stopApi: true });
            });
        }
      );
    }
  };

  getReviwsOnLoad = (productId, skip) => {
    getReviews(productId, skip, this.state.limit)
      .then((data) => {
        const { review } = data.data.data;
        if (review) {
          const { userReviews } = review;
          let { reviewData } = this.state;

          reviewData = {
            ...review,
            userReviews:
              reviewData && reviewData["userReviews"]
                ? [...reviewData["userReviews"], ...review["userReviews"]]
                : [...review["userReviews"]],
          };

          this.setState(
            {
              reviewData: reviewData,
              skip: skip,
              isApiCalling: false,
            },
            () => {
              // this.ReviewsRef.createReviewDataInState();
            }
          );
        }
      })
      .catch((err) => {
        this.setState({ isApiCalling: false, stopApi: true });
      });
  };

  getReviewData = (productId, onLoad) => {
    let { skip, limit } = this.state;

    // if (!onLoad) {
    //   skip = skip + 1
    // }

    this.getReviewsFunc(productId, skip);
  };
  render() {
    const { windowSize, ProductReview, reviewData } = this.state;

    return (
      <Wrapper>
        <Context.Provider value={{ locale: this.props.locale }}>
          {!this.state.isMobile ? (
            <ProductReviewPage
              ProductReview={ProductReview}
              reviewData={reviewData}
              productid={this.state.productid}
              cpid={this.state.cpid}
              onRef={(ref) => (this.ReviewsRef = ref)}
            />
          ) : (
            <Wrapper>
              <StaticMobileHeader
                HeaderName={"All Review"}
                onClose={() => GoBackURL()}
                img={RIGHTARROW}
              />
              <div className="mainDiv">
                {reviewData && reviewData ? (
                  <ProductReviews
                    isMobile={this.state.isMobile}
                    reviewData={reviewData}
                    productid={this.state.productid}
                    cpid={this.state.cpid}
                    preventPostReview={true}
                    preventReviewPagination={true}
                    onRef={(ref) => (this.ReviewsRef = ref)}
                  />
                ) : (
                  ""
                )}
              </div>
              <style jsx>{`
                .mainDiv {
                  padding-top: 50px;
                }
              `}</style>
            </Wrapper>
          )}
        </Context.Provider>
      </Wrapper>
    );
  }
}

export default ProductReview;
