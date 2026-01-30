import React from "react";
import _JSXStyle from "styled-jsx/style";

import { withStyles } from "@material-ui/core/styles";
import FormControl from "@material-ui/core/FormControl";
import Select from "@material-ui/core/Select";
import MenuItem from "@material-ui/core/MenuItem";

// Wrapper Components
import Wrapper from "../../../hoc/wrapper";

// Imported Components
import { convertToFloat } from "../../../lib/math/convertToFloat";
import { manageUserCart } from "../../../lib/cart/cart-operation";
import CustomLink from "../../../components/link/link";
import Button from "../../../components/button/button";
import StaticMobileHeader from "../../../containers/header/static-mobile-header";

// Assets && Color
import {
  CROSS,
  FONT_FAMILY,
  DISTRIBUTOR_TYPE,
  DULL_RED,
  RED_COLOR,
  WHITE_COLOR,
  THEME_COLOR,
  DEFAULT_CURRENCY,
  GREY_VARIANT_2,
  PLACE_HOLDER,
} from "../../../lib/config";

const styles = (theme) => ({
  selectEmpty: {
    margin: 0,
    minWidth: 100,
  },
  root: {
    display: "flex",
    flexWrap: "wrap",
  },
  formControl: {
    margin: 0,
    minWidth: 100,
    fontSize: "12px",
    // width: 70,
    "&:focus": {
      outline: "none",
    },
  },
  selectEmpty: {
    marginTop: 0,
    border: "1px solid #d7d6d6",
    // padding: "15px 20px",
    textAlign: "center",
    height: "48px",
    minWidth: "130px",
    borderRadius: "2px",
    fontSize: "12px",
    fontWeight: 500,
    fontFamily: FONT_FAMILY,
  },
});

const getSupplierName = (supplier) => (supplier ? supplier.supplierName : "");
const getSupplierPrice = (priceData) =>
  priceData ? convertToFloat(priceData.finalPrice, 2) : "";
const getSupplierCurrency = (supplier) =>
  supplier.currencySymbol || DEFAULT_CURRENCY;

class OtherSellers extends React.Component {
  state = {
    links: [],
    activeLink: null,
    imges: [],
    activeimgLink: null,
  };

  handleAddToCart = (supplier) => {
    let product = {
      ...this.props.ProductData,
      supplier: {
        ...supplier,
      },
    };

    this.props.addToCart(product);
  };

  render() {
    const { links, activesize, imges, activeimgLink } = this.state;

    const {
      ProductData,
      selectedSizeData,
      selectedColorData,
      handleSizeSelection,
      onClose,
      handleColorSelection,
      otherSellers,
      locale,
    } = this.props;

    let currencySymbol = ProductData
      ? ProductData.currencySymbol
      : DEFAULT_CURRENCY;

    const { parentProductId } = ProductData;

    return (
      <Wrapper>
        <div className="MProduct_MoreDetails">
          {/* Product Deatils Header */}
          <StaticMobileHeader
            HeaderName={locale?.MoreSellers}
            onClose={this.props.onClose}
          />

          <div className="py-4 varient_content" style={{ marginTop: "70px" }}>
            <div className="col-12">
              {/* Product Name Module */}
              <div className="p-0 pb-1 pname-section col-12">
                <div className="row">
                  <div className="col pr-0">
                    <img
                      onClick={onClose}
                      className="pro_img"
                      src={
                        ProductData && ProductData.images
                          ? // "/images/dummy/pdp-main.jpeg"  ||
                            ProductData.images[0].extraLarge ||
                            ProductData.images[0].image
                          : ""
                      }
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = PLACE_HOLDER;
                      }}
                      alt=""
                    />
                  </div>
                  <div className="col-9">
                    <p className="m-0 pro_name">
                      {" "}
                      {ProductData && ProductData
                        ? ProductData.productName
                        : ""}
                    </p>
                    <p className="pro_data">
                      {locale?.productsold}:
                      <span style={{ margin: "0px 5px", color: THEME_COLOR }}>
                        {ProductData.supplier &&
                        ProductData.supplier.supplierName
                          ? ProductData.supplier.supplierName
                          : ""}
                      </span>
                    </p>
                    <p className="m-0 pro_price">
                      {currency}
                      {convertToFloat(
                        ProductData && ProductData.finalPriceList
                          ? ProductData.finalPriceList.basePrice
                          : 0.0,
                        2
                      )}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {otherSellers && otherSellers.length > 0
            ? otherSellers.map((seller, sellerIndex) => (
                <div
                  className="py-3 my-2 varient_content"
                  key={"seller-mobi" + sellerIndex}
                >
                  <p className={"price-container"}>
                    <span className={"main-price"}>
                      {getSupplierCurrency(seller.supplier)}
                      {getSupplierPrice(seller.finalPriceList)}
                      {/* $4584 */}
                    </span>
                    {/* <span className="scratch-price">$2078.00</span> */}
                  </p>
                  <div className="col-12">
                    {/* Product Name Module */}
                    <div className="p-0 seller-section col-12">
                      <div className="row align-items-center">
                        <div className="col pr-0">
                          <p className={"seller-name"}>
                            {getSupplierName(seller.supplier)}
                          </p>
                          <p className={"seller-rating"}>
                            <span>
                              4.5 <i className="fas fa-star ml-1" />
                            </span>
                          </p>
                        </div>
                        <div className="col-5 text-center">
                          {seller.outOfStock ? (
                            <p className={"out-of-stock mt-1"}>*{locale?.outOfStock}</p>
                          ) : (
                            <Button
                              className="add-to-cart"
                              onClick={this.handleAddToCart.bind(
                                this,
                                seller.supplier
                              )}
                            >
                              {locale?.addToCart}
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            : ""}
        </div>
        <style jsx>{`
          .MProduct_MoreDetails {
            width: 100vw;
            min-height: 100vh;
            background: ${GREY_VARIANT_2};
          }

          .varient_content {
            height: auto;
            background: ${WHITE_COLOR};
          }

          :global(li.active_color) {
            border: 1.5px solid ${THEME_COLOR} !important;
          }

          .sizes {
            padding-left: 0px;
            list-style: none;
            margin: 0;
            margin-top: 15px;
          }

          .sizes > li {
            border: 1.5px solid ${THEME_COLOR};
            margin-right: 10px;
            padding: 5px 15px;
            border-radius: 2px;
          }

          .active_item {
            background: #393d7f !important;
            color: #fff;
          }

          .img_varient {
            padding-left: 0px;
            list-style: none;
            margin: 0;
            margin-top: 15px;
          }

          .img_varient > li {
            height: 70px;
            width: 70px;
            padding: 10px 5px;
            // border: 1.5px solid rgb(0, 0, 0);
            margin-right: 5px;
          }

          .img_varient > li img {
            width: 45px;
            height: 50px;
            object-fit: contain;
            display: block;
            margin: auto;
          }

          .out-of-stock {
            font-size: 12px;
            margin: 0;
            color: ${RED_COLOR};
          }

          .pro_img {
            width: 70px;
            height: 70px;
            object-fit: contain;
          }

          .pro_name {
            font-size: 16px;
            //font-weight: 600;
          }

          .pro_data {
            font-size: 12px;
            // font-weight: 500;
            margin: 2px 0px;
          }

          .pro_price {
            font-size: 16px;
            // font-weight: 500;
          }

          .pro_qun {
            font-size: 16px;
            //font-weight: 600;
            margin-bottom: 1px !important;
          }
          .price-container {
            padding: 0 15px;
            margin-bottom: 0;
          }
          .seller-section p {
            margin-bottom: 0;
          }
          .seller-section .seller-name {
            color: ${THEME_COLOR};
            margin: 5px 0px;
            font-size: 14px;
          }
          .seller-section .seller-rating {
            color: ${THEME_COLOR};
            font-size: 12px;
          }
          .main-price {
            font-size: 16px;
            //font-weight: 600;
          }

          .scratch-price {
            font-size: 13px;
            margin: 0 6px;
            color: #999;
            text-decoration: line-through;
          }

          :global(.add-to-cart) {
            background: ${THEME_COLOR};
            color: ${WHITE_COLOR};
            border: none;
            padding: 6px 10px;
            font-size: 12px;
          }
        `}</style>
      </Wrapper>
    );
  }
}

export default withStyles(styles)(OtherSellers);
