import React from "react";
import _JSXStyle from "styled-jsx/style";

// Img && Color
import {
  MAROON_COLOR,
  RED_COLOR,
  GREY_VARIANT_5,
  DEFAULT_CURRENCY,
  THEME_COLOR,
  WHITE_COLOR,
  Ecom_Star,
} from "../../lib/config";

// Imported Components
import { convertToFloat } from "../../lib/math/convertToFloat";
import Wrapper from "../../hoc/wrapper";
import CustomLink from "../../components/link/link";
const Model = dynamic(() => import("../../components/model/model"),{ ssr: false });
const SellerInfo = dynamic(() => import("./seller-info"),{ ssr: false });
import { getCookie, setCookie } from "../../lib/session";
import Router from "next/router";
// Redux Compoents
import { connect } from "react-redux";
import dynamic from "next/dynamic";

const getSupplierName = (supplier) => (supplier ? supplier.supplierName : "");
const getSupplierPrice = (priceData) =>
  priceData ? convertToFloat(priceData.finalPrice, 2) : "";
const getSupplierCurrency = (supplier) => supplier.currency || DEFAULT_CURRENCY;

class ChooseSellers extends React.Component {
  state = {
    sellerInfo: false,
  };

  showSellerInfo = (supplier) => {
    setCookie("storeId", supplier.id);
    setCookie("storeName", supplier?.supplierName?.replace(/ /g, "-"))
    Router.push(`/store/${supplier?.supplierName?.replace(/ /g, "-")}/${supplier.id}`);
  };

  closeSellerInfo = () => {
    this.setState({ sellerInfo: false });
  };

  handleAddToCart = (seller) => {
    const { supplier, childProductId, parentProductId } = seller;

    let product = {
      ...this.props.ProductData,
      childProductId: childProductId,
      parentProductId: parentProductId,
      supplier: {
        ...supplier,
      },
    };

    this.props.addToCart(product);
  };

  render() {
    const { sellerInfo, supplier } = this.state;
    const { ProductData, locale, otherSellers } = this.props;
    return (
      <Wrapper>
        {/* Current Selller Section */}
        {ProductData &&
          ProductData.supplier &&
          ProductData.supplier.supplierName ? (
          <div className="ProductSeller">
            <div className="pt-3 row">
              <div className="col-auto">
                <p className="m-0 unitName" style={{ fontWeight: 400 }}>
                  {"Sold By"} :
                </p>
              </div>
              <div className="col-12">
                <a
                  className="defualt-seller"
                  onClick={this.showSellerInfo.bind(this, ProductData.supplier)}
                >
                  <span style={{ fontSize: "0.856vw" }}>
                    {ProductData.supplier.supplierName}
                  </span>
                </a>
                {ProductData && ProductData.supplier && ProductData.supplier.rating > 0 ?
                  <span className="ml-3 seller_price">
                    {ProductData && ProductData.supplier
                      ? convertToFloat(ProductData.supplier.rating, 1)
                      : 0.0}
                    <img src={Ecom_Star} className="ml-2 pb-1" style={{ width: "0.658vw" }} alt=""/>
                  </span>
                  : ""}
                {ProductData && ProductData.sellerCount >= 2 ? (
                  <p className="more_seller">
                    View{" "}
                    <CustomLink
                      href={`/seller?pid=${this.props.pid}&cpid=${this.props.cpid}`}
                      as={`/seller?pid=${this.props.pid}&cpid=${this.props.cpid}`}
                    >
                      More Seller
                    </CustomLink>
                  </p>
                ) : (
                  ""
                )}
              </div>
            </div>
          </div>
        ) : (
          ""
        )}

        {/* Seller Info Model */}
        {sellerInfo && <Model open={sellerInfo} onClose={this.closeSellerInfo}>
          <SellerInfo supplier={supplier} />
        </Model>}

        <style jsx>{`
          .ProductSeller {
            border-top: 0.3px solid #e0e0e0;
          }

          .linkAnchor {
            color: inherit !important;
          }

          .linkAnchor:hover {
            text-decoration: none;
          }

          .seller_price {
            color: #fff;
            padding: 4px 10px;
            border-radius: 30px;
            font-size: 10px;
          }

          .ProductSeller > div > div:nth-child(1) p {
            color: #6c6c6c;
          }

          .more_seller {
            margin: 5px 0;
            font-size: 12px;
          }

          :global(.more_seller a) {
            color: ${THEME_COLOR} !important;
            cursor: pointer;
            text-decoration: none;
          }

          .ProductSeller > div > div:nth-child(2) span:nth-child(1) {
            color: ${THEME_COLOR} !important;
            // font-weight: 500;
          }

          .ProductSeller > div > div:nth-child(2) span:nth-child(2) {
            background: ${THEME_COLOR} !important;
            color: ${WHITE_COLOR};
            padding: 0.263vw 0.658vw;
            border-radius: 30px;
            font-size: 0.79vw;
          }

          .ProductSeller > div > div:nth-child(2) span:nth-child(2) > i {
            font-size: 0.79vw;
          }

          :global(.seller-box) {
            border: 1px solid ${GREY_VARIANT_5};
          }

          :global(.seller-box:hover) {
            cursor: pointer;
          }

          .price {
            color: ${MAROON_COLOR};
            // font-weight: 500;
            font-size: 15px;
            margin: 0;
            margin-top: 4px;
          }

          :global(.add-to-cart) {
            font-size: 10px;
            padding: 3px 12px;
            border: none;
            background: ${THEME_COLOR};
            color: ${WHITE_COLOR};
            border-radius: 2px;
          }

          .soldBy {
            margin: 0;
            font-size: 13px;
          }

          .out-of-stock {
            font-size: 12px;
            margin: 0;
            color: ${RED_COLOR};
          }

          .view-more:hover {
            cursor: pointer;
          }

          :global(.defualt-seller:hover) {
            cursor: pointer;
          }
        `}</style>
      </Wrapper>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    locale: state.locale,
  };
};

export default connect(mapStateToProps, null)(ChooseSellers);
