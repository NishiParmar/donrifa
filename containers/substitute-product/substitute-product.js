import React from "react";
import _JSXStyle from "styled-jsx/style";
import Wrapper from "../../hoc/wrapper";
import StarRatings from "react-star-ratings";
import {
  Global_PlaceHolder,
  THEME_COLOR,
  RIGHTARROW,
  CART,
  PLACE_HOLDER2,
  FONT_FAMILY,
} from "../../lib/config";
import ProductListMobileHeader from "../header/product-list-mobile-header";
import MobileHeader from "../../components/mobile-header/header";

class SubstituteProduct extends React.Component {
  render() {
    const { ProductData, substitute, handleProductData, isMobile } = this.props;

    return (
      <Wrapper>
        {isMobile ? (
          <Wrapper>
            <MobileHeader
              Headername="Replacement item"
              icon="fa fa-arrow-left"
              onClose={this.props.handleClosesubstituteProduct}
              Cart={true}
            />
            <div className="row mx-0">
              <div className="col-12 pb-3 px-3">
                {/* Replacement header */}
                <div className="row mobile-header border-bottom mb-2">
                  <div className="col-12 my-2">
                    <div className="row align-items-center justify-content-center">
                      <div className="col-auto">
                        <img
                          src={
                            ProductData &&
                            ProductData.images &&
                            ProductData.images[0] &&
                            ProductData.images[0].large
                          }
                          onError={(e) => {
                            e.target.error = null;
                            e.target.src = PLACE_HOLDER2;
                          }}
                          alt={
                            ProductData &&
                            ProductData.images &&
                            ProductData.images[0] &&
                            ProductData.images[0].altText
                          }
                          height="70px"
                        />
                      </div>
                      <div className="col pl-0">
                        <p className="mb-0" style={{ color: "#888888" }}>
                          {ProductData && ProductData.productName}
                        </p>
                        <p className="mb-0 font-weight-bold">
                          {" "}
                          {ProductData && ProductData.currencySymbol}
                          {ProductData &&
                            ProductData.finalPriceList &&
                            ProductData.finalPriceList.finalPrice}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Replacement body details */}
                <div className={`row mx-0`}>
                  {substitute && substitute.length > 0 ? (
                    substitute.map((product, index) => (
                      <div
                        className="col-6 px-2 mb-4"
                        key={"substitute" + index}
                        onClick={() => handleProductData(product)}
                      >
                        <div className="replacementCard">
                          <img
                            src={product.images && product.images.medium}
                            height="150px"
                            alt={product.images && product.images.altText}
                          />
                          <p className="mb-0" style={{ color: "#888888" }}>
                            {product.brandTitle}
                          </p>
                          <p
                            className="mb-0 font-weight-bold"
                            style={{ color: "#242A4B" }}
                          >
                            {product.productName}
                          </p>
                          <div className="">
                            <StarRatings
                              rating={product.TotalStarRating}
                              starDimension="15px"
                              starSpacing="3"
                              starRatedColor="#ffcd2f"
                            />
                          </div>
                          <div className="row mx-0 align-items-center">
                            <span className="mainPrice pr-2">
                              {product.currencySymbol}{" "}
                              {product.finalPriceList &&
                                product.finalPriceList.finalPrice}
                            </span>
                            {product.finalPriceList &&
                              product.finalPriceList.finalPrice !==
                                product.finalPriceList &&
                              product.finalPriceList.basePrice && (
                                <del
                                  className="mainPrice"
                                  style={{ color: "#888888" }}
                                >
                                  {product.currencySymbol}{" "}
                                  {product.finalPriceList &&
                                    product.finalPriceList.basePrice}
                                </del>
                              )}
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="row mx-0">
                      <div className="col-12 d-flex flex-column align-items-center justify-content-center">
                        <img
                          src={Global_PlaceHolder}
                          className="placeHolderImg"
                          alt=""
                        />
                        <h5 className="mb-1 font-weight-bold">We are Sorry!</h5>
                        <p className="placeholderText">
                          We can't find alternate products for{" "}
                          {ProductData && ProductData.productName}.
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </Wrapper>
        ) : (
          <Wrapper>
            <div className="row mx-0">
              <div className="col-12 p-3">
                <h5 className="text-center my-3">Choose Replacement For</h5>
                {/* Replacement header */}
                <div className="row header mb-2">
                  <div className="col-12 my-2">
                    <div className="row align-items-center justify-content-center">
                      <div className="col-auto">
                        <img
                          src={
                            ProductData &&
                            ProductData.images &&
                            ProductData.images[0] &&
                            ProductData.images[0].large
                          }
                          alt={
                            ProductData &&
                            ProductData.images &&
                            ProductData.images[0] &&
                            ProductData.images[0].altText
                          }
                          height="70px"
                        />
                      </div>
                      <div className="col pl-0">
                        <p className="mb-0" style={{ color: "#888888" }}>
                          {ProductData && ProductData.productName}
                        </p>
                        <p className="mb-0 font-weight-bold">
                          {" "}
                          {ProductData && ProductData.currencySymbol}
                          {ProductData &&
                            ProductData.finalPriceList &&
                            ProductData.finalPriceList.finalPrice}
                        </p>
                      </div>
                    </div>
                  </div>

                </div>
                {/* Replacement body details */}
                <div
                  className={`row mx-0 ${
                    this.props.isMobile ? "" : "cardBody"
                  } `}
                >
                  {substitute && substitute.length > 0 ? (
                    substitute.map((product, index) => (
                      <div
                        className="col-auto  mb-4"
                        key={"substitute" + index}
                        onClick={() => handleProductData(product)}
                      >
                        <div className="replacementCard">
                          <img
                            src={product.images && product.images.medium}
                            height="90px"
                            alt={product.images && product.images.altText}
                          />
                          <p className="mb-0" style={{ color: "#888888" }}>
                            {product.brandTitle}
                          </p>
                          <p
                            className="mb-0 font-weight-bold"
                            style={{ color: "#242A4B" }}
                          >
                            {product.productName}
                          </p>
                          <div className="">
                            <StarRatings
                              rating={product.TotalStarRating}
                              starDimension="5px"
                              starSpacing="0.1vw"
                              starRatedColor="#ffcd2f"
                            />
                          </div>
                          <div className="row mx-0 align-items-center">
                            <span className="mainPrice pr-2">
                              {product.currencySymbol}{" "}
                              {product.finalPriceList &&
                                product.finalPriceList.finalPrice}
                            </span>
                            {product.finalPriceList &&
                              product.finalPriceList.finalPrice !==
                                product.finalPriceList &&
                              product.finalPriceList.basePrice && (
                                <del
                                  className="mainPrice"
                                  style={{ color: "#888888" }}
                                >
                                  {product.currencySymbol}{" "}
                                  {product.finalPriceList &&
                                    product.finalPriceList.basePrice}
                                </del>
                              )}
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="row mx-0">
                      <div className="col-12 d-flex flex-column align-items-center justify-content-center">
                        <img
                          src={Global_PlaceHolder}
                          className="placeHolderImg"
                          alt=""
                        />
                        <h5 className="mb-1 font-weight-bold">We are Sorry!</h5>
                        <p className="placeholderText">
                          We can't find alternate products for{" "}
                          {ProductData && ProductData.productName}.
                        </p>
                      </div>
                    </div>
                  )}
                </div>
                {/* Replacement footer details */}
                <div className="row footerBg py-3">
                  <div
                    className="col-5 mx-auto text-center closeBtnBorder"
                    onClick={this.props.handleClosesubstituteProduct}
                  >
                    <div className="btn closeBtn">Don't Replace Item</div>
                  </div>
                </div>
              </div>
            </div>
          </Wrapper>
        )}
        <style jsx>{`
          .searchInputbox {
            width: 100%;
            border: none;
            display: block;
            padding: 6px 12px;
            font-size: 12px;
            line-height: 1.5;
            color: #17191b;
            background-color: #f7f7f7;
            background-clip: padding-box;
            border-radius: 0;
            transition: border-color 0.15s ease-in-out,
              box-shadow 0.15s ease-in-out;
          }
          .placeHolderImg {
            transform: rotate(270deg);
            margin-left: 3vw;
            width: 30%;
          }
          .placeholderText {
            font-size: 15px;
            color: rgb(136, 136, 136);
          }
          .closeBtnBorder {
            border: 1px solid ${THEME_COLOR};
            cursor: pointer;
          }
          .replacementCard:hover {
            box-shadow: rgba(218, 220, 230, 0.6) 0px 4px 7px 0px;
            cursor: pointer;
            border-color: rgb(211, 213, 223);
          }
          .replacementCard {
            border: 1px solid rgba(0, 0, 0, 0.125);
            padding: 6px;
            display: flex;
            flex-direction: column;
            min-height: 180px;
          }
          .mainPrice {
            color: #242a4b;
            font-family: ${FONT_FAMILY};
            font-size: 12px;
          }
          .searchIcon {
            width: 13px;
            margin: 0 8px;
          }
          .header {
            border-bottom: 2px solid #f7f7f7;
          }
          .closeBtn {
            color: ${THEME_COLOR} !important;
            font-size: 12px !important;
            border-radius: 0px !important;
          }
          .footerBg {
            background: #f9f9f9;
          }

          .inputForm {
            background: #f7f7f7;
            border-radius: 2px;
          }
          .cardBody {
            max-height: 370px;
            overflow-y: scroll;
            width: 400px;
          }
          .mobile-header {
            position: sticky;
            top: 56px;
            background-color: #fff;
            z-index: 999;
            border-bottom: 2px solid #f7f7f7;
          }
        `}</style>
      </Wrapper>
    );
  }
}

export default SubstituteProduct;
