import React from "react";
import {
  GREY_VARIANT_5,
  MOBILE_PRODUCT,
  THEME_COLOR,
  WHITE_COLOR,
  DISTRIBUTOR_TYPE,
  PRODUCT_PLACE_HOLDER,
  FLOW_TYPE,
  GREY_VARIANT_9,
  PLACE_HOLDER2,
  Cart_Delete,
  Cart_Heart,
  FILL_HEART_INSIZE,
  CROSS_ICON,
  CROSS,
  FONT_FAMILY,
  FONT_FAMILY_LIGHT,
  FONT_FAMILY2,
  DEFAULT_COUNTRY,
} from "../../../lib/config";
import { convertToFloat } from "../../../lib/math/convertToFloat";
import _JSXStyle from "styled-jsx/style";
import { addToFavorite, removeFromFavorite } from "../../../services/products";
import { getMyIP } from "../../../lib/platform/user-platform-data";
import { getCookie } from "../../../lib/session";
import Model from "../../model/model";
import { isUserLoggedIn } from "../../../lib/user-actions/isUserLoggedIn";
import EstimateTimeMobile from "../../../containers/cart-web/estimatetime-mobile";
import { analytics_removeFromCart } from "../../Pixel/Google-Analytics";
class CartCardUi extends React.Component {
  state = {
    isFavouriteLocal: false,
  };
  handleCloseConformModel = () => {
    this.setState({ ConformModel: false })
  }

  
  
  removeProductFromCart = (product, event) => {
    this.setState({ ConformModel: true, SelectedProduct: product })
    event ? event.preventDefault() : "";
    event ? event.stopPropagation() : "";
    
    // manageUserCart(null, 3, product, this.props.myCart, 0, this.props.dispatch); // calling function to update the cart for the product
  };
  
  handleOk = () => {
    this.props.removeProductFromCart(this.state.SelectedProduct);
    this.handleCloseConformModel();
    analytics_removeFromCart(this.state.SelectedProduct);
  }

  handleFavorite = async (event, product) => {
    if (isUserLoggedIn()) {
      event.preventDefault();
      event.stopPropagation();
      let myIp = await getMyIP();

      let favoritePayload = {
        userid: getCookie("uid"),
        productid: product._id,
        ipaddress: myIp,
        latitude: getCookie("lat") ? parseFloat(getCookie("lat")) : "",
        longitude: getCookie("long") ? parseFloat(getCookie("long")) : "",
        cityid: getCookie("ucity"),
        countryid: getCookie("country") || DEFAULT_COUNTRY,
      };

      if (this.state.isFavouriteLocal) {
        removeFromFavorite(favoritePayload)
          .then((data) => {
            this.setState({
              isFavouriteLocal: false,
            });
          })
          .catch((err) => { });
      } else {
        addToFavorite(favoritePayload)
          .then((data) => {
            this.handleWishlistDataLayer();
            this.setState({
              isFavouriteLocal: true,
            });
          })
          .catch((err) => { });
      }
    } else {
      this.props.handleAuthLogin()
    }
  };
  
  handleWishlistDataLayer = () => {
    const  { fbq, gtag } = window;
    if(fbq){
      fbq('track', 'AddToWishlist');
    }
  }

  render() {
    const {
      product,
      isHideProductEdit,
      cartItemIndex,
      locale,
      currency, 
      cartProducts,
    } = this.props;
    return (
      <>
        {!product.freeProduct &&
        <div key={cartItemIndex} className="py-3 row storeProduct m-0">
          <div
            className={this.props.tabwidth > 786 ? 'col-2 text-center pr-0' : "col-4 col-md-3 col-lg-2 text-center pr-0"}
            onClick={() =>
             this.props.handleRoutetoPdp(product)
            }
          >
            <img
              src={
                product.images
                  ? product.images.small || product.images.mobile
                  : PLACE_HOLDER2
              }
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = PLACE_HOLDER2;
              }}
              className="productImageCss"
              alt=""
            />
          </div>
          <div className="col-8">
            <div> 
              <div className="brandDetail pb-1">{product.brandName}</div>
              <h6
                className="m-0 Cart_header pName"
                onClick={() =>
                  this.props.handleRoutetoPdp(product)
                }
              >
                {product.name}
              </h6>

            {/* {product.manufactureName && (
                      <div className="mfgName mt-1">
                        <span>{locale.productmfg}: </span>
                        <span>{product.manufactureName}</span>
                      </div>
                    )} */}

            {/* Attributes Module */}
            <div className="pt-1 d-flex align-items-center">
              {product.attributes &&
                product.attributes.map((attrData, attrIndex) =>
                  attrData.value &&
                    (attrData.value.length > 0 || attrData.value > 0) ? (
                    <>
                      <p className="cartProductAttrs">
                        <span className="attriName">{attrData.attrname}</span> :{" "}
                        <span>{attrData.value}</span>{" "}
                        {attrData.measurementUnit && (
                          <span>{attrData.measurementUnit}</span>
                        )}{" "}
                        {attrIndex < product.attributes.length - 2 ? (
                          <span className="roundSeperator"></span>
                        ) : (
                          ""
                        )}{" "}
                      </p>
                      {product.attributes.length > 1 && <span className="innerRoundSeperator"></span>}
                    </>
                  ) : (
                    // )
                    ""
                  )
                )}
            </div>

            <div className="cart_seller pt-1">
              <span className="attriName">{locale.productsold} : </span>
              <span>{product.storeName}</span>
            </div>
            {/* {this.props.UserLocation ?
              <EstimateTimeMobile postCode={this.props.store?.pickupAddress?.postCode} zipCode={this.props.UserLocation} exterClass={"pt-0"} product={product} />
              : ""} */}
            {/* Quantity Module */}
            {isHideProductEdit ? (
              <p className="m-0">
                <span className="QtyName">
                {locale.qty}: {product.quantity.value}{" "}
                {/* {product.quantity ? product.quantity.value : ""}{" "} */}
                {this.props.currentProductQtyUnit(cartProducts, product)}
                {" "} {"x"} {" "}
                {currency}{" "}
                {convertToFloat(
                  product.sellerSingleUnitPrice &&
                  product.sellerSingleUnitPrice.taxableAmount,
                  2
                )}
                  {/* {locale.qty}: {product.quantity.value}{" "}
                  {this.props.currentProductQtyUnit(cartProducts, product)}{" "}
                  {" x "}
                  {currency} {product.singleUnitPrice.subTotalAmount} {" / "}
                  {this.props.currentProductQtyUnit(cartProducts, product)} */}
                </span>
              </p>

            ) : (
              ""
            )}

            <div className="py-1">
              {/* Final Price Module */}
              <span className="current_price">
                {currency}{" "}
                {convertToFloat(
                  product.accounting &&
                  product.accounting
                    .taxableAmount,
                  2
                )}
              </span>

              {product.accounting.taxableAmount <
                product.accounting.unitPrice ? (
                <span className="old_price mx-2">
                  {currency}
                  {convertToFloat(
                    product.accounting &&
                    product.accounting.unitPrice,2
                  )}
                </span>
              ) : (
                ""
              )}

              {/* OfferDiscount Price Module */}
              {convertToFloat(
                product.accounting &
                product.accounting
                  .offerDiscount,
                2
              ) > 0.0 ? (
                <Wrapper>
                  <span className="discount_price">
                    {
                      this.props.locale
                        .productoldprice
                    }
                  </span>
                </Wrapper>
              ) : (
                ""
              )}
              <div className="webdiscount_price">
                  {product?.offerDetails?.offerType == 0 ? (
                    <span>
                      {product?.offerDetails?.offerType == 0 &&
                        product?.offerDetails?.offerValue > 0 ? (
                        <span>
                          {locale?.Flat} {currency}{" "}
                          {convertToFloat(
                            product?.offerDetails?.offerValue,
                            2
                          )}
                          {" "}{locale?.OFF}
                        </span>
                      ) : (
                        ""
                      )}
                    </span>
                  ) : product?.offerDetails?.offerType > 0 &&
                    parseFloat(product?.accounting?.unitPriceWithTax
                    ) >
                    parseFloat(
                      product?.accounting?.finalUnitPrice
                    ) ? (
                    <span>
                      {product?.offerDetails?.offerValue}%
                      {locale?.OFF}
                    </span>
                  ) : (
                    ""
                  )}
              </div>
            </div>


              <div className={`align-items-center justify-content-between ${this.props.productActionButton ? 'd-none' : 'd-flex'}`}>
                <div
                  className=""
                  onClick={(event) => {
                    event.stopPropagation();
                  }}
                >
                  {/* {this.props.getCartDropDown(product)} */}
                  <div className="quantity_module">
                    <div
                      className="Minus"
                      onClick={() =>
                        this.props.handleAddItemCart(
                          product,
                          2,
                          0,
                          product.quantity && product.quantity.value
                        )
                      }
                    >
                      {" "}
                      -{" "}
                    </div>
                    <div className="number">
                      {product.quantity && product.quantity.value}
                    </div>
                    <div
                      className="Plus"
                      onClick={() =>
                        this.props.handleAddItemCart(
                          product,
                          2,
                          1,
                          product.quantity && product.quantity.value
                        )
                      }
                    >
                      +
                    </div>
                  </div>
                </div>
                {/* <div
                  onClick={() =>
                    this.props.handleSimilarProduct(product?.centralProductId)
                  }
                >
                  See More Like This
                </div> */}
                <div className="pl-0 text-left d-flex justify-content-end align-items-center pt-1">
                  <div className="align-items-center d-flex delete_cart justify-content-end">
                    {/* <span className="pr-0">
                      <img
                        src={
                          this.state.isFavouriteLocal
                            ? FILL_HEART_INSIZE
                            : Cart_Heart
                        }
                        className="deleteIcon"
                        onClick={(event) => this.handleFavorite(event, product)}
                      />
                    </span> */}
                    {/* <div className="slash_item px-3" style={{ color: "#E5E7F8", padding: "0px 15px" }}> | </div> */}
                    <span
                      onClick={this.removeProductFromCart.bind(this, product)}
                    >
                      <img src={Cart_Delete} className="deleteIcon" alt=""/>
                    </span>
                  </div>
                </div>
                {/* <div className="onlytabviewButton d-none ">
                  <div className="slash_item px-3" style={{ color: "#E5E7F8", padding: "0px 15px" }}> | </div>
                  <div className="pl-0 d-flex">
                    <div
                      onClick={() =>
                        this.props.handleSaveLater(product)
                      }
                      style={{ color: "#6D6D6D"  }}
                    >
                      Save For Later
                    </div>
                    <div className="slash_item px-3" style={{ color: "#E5E7F8", padding: "0px 15px" }}> | </div>
                    <div
                      onClick={() =>
                        this.props.handleSimilarProduct(product?.centralProductId)
                      }
                      style={{ color: "#6D6D6D" }}
                    >
                      See More Like This
                    </div>
                  </div>
                </div> */}
              </div>
              {/* <div className={`onlymobileviewButton pt-2 ${this.props.productActionButton ? 'd-none' : 'd-flex'}`}>
                <div
                  onClick={() =>
                    this.props.handleSaveLater(product)
                  }
                  style={{ color: "#6D6D6D" ,  fontSize:"2.9vw" }}
                >
                  Save For Later
                </div>
                <div className="slash_item" style={{ color: "#E5E7F8", padding: "0px 2.94vw" }}> | </div>
                <div
                  onClick={() =>
                    this.props.handleSimilarProduct(product?.centralProductId)
                  }
                  style={{ color: "#6D6D6D",fontSize:"2.9vw" }}
                >
                  See More Like This
                </div>
              </div> */}
            </div> 
          </div>
        </div>}
        <Model
          open={this.state.ConformModel}
          onClose={this.handleCloseConformModel}
        >
          <div className="notify_content position-relative">
            <img
              src={CROSS}
              className="crossIconCss"
              onClick={this.handleCloseConformModel}
              alt=""
            />
            <h6>
              {locale?.RemoveFromCartMsg}
            </h6>
            <div className="col-12 pt-3">
              <div className="row">
                <div className="col-6 pl-0">
                  <button className="ok_button" onClick={this.handleOk}>{locale?.continue}</button>
                </div>
                <div className="col-6 pr-0">
                  <button className="Cancle_button" onClick={this.handleCloseConformModel}>{locale?.cancelbtn}</button>
                </div>
              </div>
            </div>
          </div>
        </Model>
        <style jsx>{`
        .webdiscount_price{
          color: green;
        }
          .storeProduct {
            border-bottom: 1px solid #F7F8FF;
          }
          .ok_button{
            border:none;
            width:100%;
            height:35px;
            background:${THEME_COLOR};
            color:#2F2F2F;
            font-weight:600;
            font-size:13px;
            border-radius :24px;
          }
          
          @media only screen and (min-width: 671px) and (max-width: 1079px){
            .onlytabviewButton {
              display: flex!important;
            }
            .onlymobileviewButton {
              display: none!important;
            }
          }

          .Cancle_button{
           border:1px solid ${THEME_COLOR};
           width:100%;
           height:35px;
           background:${WHITE_COLOR};
           color:${THEME_COLOR};
           font-weight:600;
           font-size:13px;
           border-radius :24px;
          }
          .crossIconCss{
            position: absolute;
            right: 15px;
            top: 11px;
          }
          .storeProduct:last-child {
            border-bottom: none !important;
          }
          .notify_content{
            width :300px;
            padding :30px;
          }
          .Product_cart {
            background: ${WHITE_COLOR};
            // box-shadow: 0px 6px 6px rgba(0, 0, 0, 0.1);
          }
          .deleteIcon {
            height: 20px;
            margin-bottom: 3px;
          }
          .QtyName {
            font-weight: 400;
            font-size: 12px;
          }
          .brandDetail{
            font-size: 11px;
            color: #4D4D4D;
            text-transform: uppercase;
          }
          .Cart_header {
            background: ${WHITE_COLOR};
            box-shadow: 0px 6px 6px rgba(0, 0, 0, 0.1);
            font-size: 14px;
            color:#2F2F2F;
            font-family:${FONT_FAMILY_LIGHT}
          }
          .productImageCss {
            height: 165px;
            width: 100%;
            object-fit: contain;
          }
          :global(.pName) {
            box-shadow: none !important;
            display: -webkit-box;
                -webkit-line-clamp: 2;
                -webkit-box-orient: vertical;
                overflow: hidden;
                text-overflow: ellipsis;
          }
          .mfgName span {
            color: #7b7b7b;
            font-size: 12px;
            font-weight: 400;
          }
          .Minus {
            font-size: 27px;
            color: ${THEME_COLOR};
            cursor: pointer;
          }
          .Plus {
            font-size: 27px;
            color: ${THEME_COLOR};
            cursor: pointer;
          }
          .number {
            font-size: 16px;
          }
          .quantity_module {
            display: flex;
            justify-content: space-around;
            width: 120px;
            border: 1px solid rgb(153, 153, 153);
            height: 32px;
            -webkit-box-align: center;
            align-items: center;
            border-radius: 24px;
          
          }
          .total_att {
            color: ${THEME_COLOR} !important;
            font-size: 13px !important;
          }
          .cartProductAttrs {
            margin: 0;
            font-size: 12px;
            text-transform: capitalize;
          }
          .roundSeperator {
            height: 4px;
            width: 4px;
            background: ${GREY_VARIANT_5};
            display: inline-block;
            border-radius: 50%;
            margin: 2px;
          }
          .innerRoundSeperator:last-child{
            display:none;
          }
          .innerRoundSeperator{
            height: 4px;
            width: 4px;
            background: ${GREY_VARIANT_5};
            display: inline-block;
            border-radius: 50%;
            margin: 2px 8px;
          }
          .attriName {
            color: #9599B9;
            font-size: 12px;
          }
          .cart_seller span:nth-child(2) {
            font-size: 12px;
            color: ${THEME_COLOR};
            font-family:${FONT_FAMILY};
            text-transform: capitalize;
          }
          .current_price {
            font-size: 15px;
            font-family:${FONT_FAMILY2};
            color: black;
          }
          .old_price {
            font-size: 13px;
            color: #7b7b7b;
            text-decoration: line-through;
          }
          .discount_price {
            font-size: 13px;
            color: green;
          }
          .delete_cart {
            color: ${THEME_COLOR};
            background: ${WHITE_COLOR};
            border: none;
            width: 103px;
            height: 32px;
            font-size: 14px;
            //font-weight: 600;
          }
          :global(.emptyProduct) {
            height: 45vh !important;
          }
        `}</style>
      </>
    );
  }
}
export default CartCardUi;
