import React from "react";
import _JSXStyle from "styled-jsx/style";
import { connect } from "react-redux";

// Content Components
import Context from "../../context/context";
import Wrapper from "../../hoc/wrapper";
const Header = dynamic(
  () => import("../../containers/header/home-header"),
  {
    ssr: false,
  }
);
// import Footer from "../../containers/footer/footer";
import { convertToFloat } from "../../lib/math/convertToFloat";
import { isDiscountedProduct } from "../../lib/product/product";
import SubFooter from "../../components/subfooter/home-subFooter";
import Footerbottom from "../../components/Footer/footer";
import ProductReviews from "../../containers/pdp-sections/tabs/product-reviews";
import NewMegaMenuComp from "../mega-menu/home-megaMenu";
import dynamic from "next/dynamic";

class ProductReviewPage extends React.Component {
  componentDidMount() {
    this.props.onRef ? this.props.onRef(this) : "";
  }

  createReviewDataInState = (reviewData) => {
    this.ReviewsRef.createReviewDataInState(reviewData);
  }

  render() {
    const { ProductReview, reviewData } = this.props;

    let isReviewsAvailable =
      reviewData && reviewData.penCount && reviewData.penCount > 0
        ? true
        : null;

    return (
      <Wrapper>
        <Context.Provider value={{ locale: this.props.locale }}>
          {/* Header Module */}
          <Header />
          <NewMegaMenuComp  newEcom={true}  isMobile={false}/>

          {/* Body Module */}
          <div className="py-3 review_container">
            <div className="col-12">
              <div className="row">
                {/* Product Details */}
                <div className="text-center col-3 border-right">
                  <div className="Img_details">
                    <img
                      alt=""
                      src={
                        ProductReview && ProductReview.images
                          ? ProductReview.images[0].extraLarge ||
                            ProductReview.images[0].large ||
                            ProductReview.images[0].medium ||
                            ProductReview.images[0].small
                          : ""
                      }
                    />
                  </div>

                  <div className="text-left pt-3 col-12">
                    <p className="m-0 brand">{ProductReview.brandName}</p>
                    <p className="mb-1 brand_name">
                      {ProductReview.productName}
                    </p>

                    {isDiscountedProduct(ProductReview, "PDP") ? (
                      <span className="mrpPrice">
                        {" "}
                        {ProductReview.currencySymbol}{" "}
                        {convertToFloat(
                          ProductReview && ProductReview.finalPriceList
                            ? ProductReview.finalPriceList.finalPrice
                            : 0.0,
                          2
                        )}{" "}
                      </span>
                    ) : (
                      ""
                    )}

                    <span className="mainPrice">
                      {" "}
                      {ProductReview.currencySymbol}{" "}
                      {convertToFloat(
                        ProductReview && ProductReview.finalPriceList
                          ? ProductReview.finalPriceList.basePrice
                          : 0.0,
                        2
                      )}{" "}
                    </span>

                    {isDiscountedProduct(ProductReview, "PDP") ? (
                      <span className="discountPrice">
                        {" "}
                        {ProductReview.currencySymbol}{" "}
                        {convertToFloat(
                          ProductReview && ProductReview.finalPriceList
                            ? ProductReview.finalPriceList.discountPrice
                            : 0.0,
                          2
                        )}
                      </span>
                    ) : (
                      ""
                    )}
                  </div>
                </div>

                {/* Commnet & Review Details */}
                <div className="col-9">
                  <div className="p_name border-bottom">
                    <h4>{ProductReview.productName}</h4>
                  </div>

                  {reviewData && reviewData ? (
                    <ProductReviews
                      reviewData={reviewData}
                      productid={this.props.productid}
                      cpid={this.props.cpid}
                      preventPostReview={true}
                      preventReviewPagination={true}
                      onRef={(ref) => (this.ReviewsRef = ref)}
                    />
                  ) : (
                    ""
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* SubFooter Module */}
          <div className="pt-5">
            <SubFooter />
          </div>

          {/* Footer Module */}
          <Footerbottom />

          <style jsx>
            {`
              .Img_details img {
                width: 265px;
                height: 250px;
                object-fit: contain;
              }

              .brand {
                color: #707070;
                // font-weight: 500;
              }

              .brand_name {
                line-height: 20px;
                font-size: 19px;
                // font-weight: 500;
              }

              .review_container {
                margin-top: 75px;
              }

              .mrpPrice {
                font-size: 14px;
                // font-weight: 500;
                color: #212121;
              }

              .mainPrice {
                text-decoration: line-through;
                font-size: 13px;
                color: #878787;
                // margin-left: 10px;
              }

              .discountPrice {
                font-size: 12px;
                color: #388e3c;
                font-weight: 400;
                margin-left: 10px;
              }
            `}
          </style>
        </Context.Provider>
      </Wrapper>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    locale: state.locale,
  };
};

export default connect(mapStateToProps, null)(ProductReviewPage);
