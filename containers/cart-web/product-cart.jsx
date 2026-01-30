import React from "react";
import { connect } from "react-redux";
import _JSXStyle from "styled-jsx/style";
import Router from "next/router";
import { manageUserCart } from "../../lib/cart/cart-operation";
import {
  Cart_Delete,
  Cart_Heart,
  CROSS,
  CROSS_ICON,
  DEFAULT_COUNTRY,
  FAVED_PRODUCT,
  FONT_FAMILY2,
  FONT_FAMILY3_REGULAR,
  FONT_FAMILY_NEWS,
  Header_Heart,
  STORE_CATEGORY_ID,
  THEME_COLOR,
  WHITE_COLOR,
  WHITE_STAR,
} from "../../lib/config";
import { convertToFloat } from "../../lib/math/convertToFloat";
import { getMyIP } from "../../lib/platform/user-platform-data";
import { getCookie, getLocalStorage, setCookie, setLocalStorage } from "../../lib/session";
import { addToCartAction, getCartAction } from "../../redux/actions/cart/cart";

import ProductGrid from "../product-grid/product-grid";

import NoProductsFound from "../empty-screens/no-products";
import { addToFavorite, removeFromFavorite } from "../../services/products";
import { getSimilarProduct } from "../../services/similar-product";
import Drawer from "@material-ui/core/Drawer";
import Wrapper from "../../hoc/wrapper";
import CustomLink from "../../components/link/link";
import Authmodals from "../../containers/authmodals/index";
import { isUserLoggedIn } from "../../lib/user-actions/isUserLoggedIn";
import Model from "../../components/model/model";
import { getSaveLaterProduct, postSaveLaterProduct } from "../../services/save-later";
import CircularUnderLoad from "../../components/loader/circular-loader";
class ProductCart extends React.Component {
  state = {
    isFavouriteLocal: false,
    isloded: false,
  };

  componentDidMount() {
    const { product } = this.props;

    this.setState({
      ShowBtn: true,
      isFavouriteLocal: product.isFavourite,
    });
  }
  handleSimilarProduct = (parentProductId) => {
    this.setState({
      loading: true,
      SelectedparentProductId: parentProductId,
    });

    getSaveLaterProduct(parentProductId)
      .then((data) => {
        this.setState({
          productDrawer: !this.state.productDrawer,
          similarProduct:
            data && data.data && data.data.products ? data.data.products : [],
          loading: false,
        });
      })
      .catch((err) => {
        this.setState({
          productDrawer: !this.state.productDrawer,
          similarProduct: [],
          loading: false,
        });
      });
  };

  handleSaveLater = (ProductData) => {
    // this.setState({ isloded: true });

    if (isUserLoggedIn()) {
      this.props.handleLoader();
      let saveLaterData = {
        productId: ProductData?._id,
        storeId: ProductData?.storeId,
        storeCategoryId: getCookie("catId")
      }

      postSaveLaterProduct(saveLaterData)
        .then(() => {
          this.props.dispatch(getCartAction()); // Get Cart Action
          this.props.handlegetSavelaterProduct()
          // this.setState({ isloded: false })
        })
        .catch(() => {
          this.props.handleLoader();
          // this.setState({ isloded: false })
        });
    } else {
      this.props.handleAuthOpen();
    }

  }

  removeProductFromCart = (product, event) => {
    this.setState({ ConformModel: true, SelectedProduct: product })
    event ? event.preventDefault() : "";
    event ? event.stopPropagation() : "";

    // manageUserCart(null, 3, product, this.props.myCart, 0, this.props.dispatch); // calling function to update the cart for the product
  };
  handleOk = () => {
    manageUserCart(null, 3, this.state.SelectedProduct, this.props.myCart, 0, this.props.dispatch);
    this.handleCloseConformModel();
  }
  handleCloseConformModel = () => {
    this.setState({ ConformModel: false })
  }
  handleFavorite = async (event, product) => {
    event.preventDefault();
    event.stopPropagation();
    let myIp = await getMyIP();
    if (isUserLoggedIn()) {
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
      this.props.handleAuthOpen();
    }
  };
  handleWishlistDataLayer = () => {
    const { fbq, gtag } = window;
    if (fbq) {
      fbq('track', 'AddToWishlist');
    }
  }
  handleAuthOpen = () => {
    this.AuthRef.openAuthmodal();
  };
  closeDrawer = () => {
    this.setState({
      productDrawer: false,
    });
  };

  showSellerInfo = (supplier) => {

    setCookie("storeId", supplier.storeId);
    Router.push(`/store/${supplier.storeName}/${supplier.storeId}`);
  };

  handleAddItemCart = (
    data,
    action,
    modifyOperator,
    qty,
    addOns,
    isChildUpdate,
    cartStatus
  ) => {
    const { restaurantData, product, myCart } = this.props;

    let newQty = 1;
    if (action == 2) {
      if (modifyOperator == 0) {
        newQty = qty - 1;
      } else {
        newQty = qty + 1;
      }
    }


    let payload = {
      storeCategoryId: STORE_CATEGORY_ID,
      productId: data._id || (data && data.data._id) || data.parentProductId,
      centralProductId: data?._id ||
        data.centralProductId ||
        (data && data.data.centralProductId) ||
        data.childProductId,
      campaignId: data?.campaignId,
      unitId: data.unitId || (data && data.data.unitId),
      storeId: data?.storeId || restaurantData?.storeData.storeId,
      ticketId: data?.ticketDetails?.ticketId,
      action: newQty == 0 ? 3 : action,
      newQuantity: newQty,
      storeTypeId: 1,
      typeOfCart: 1,
      cartType: 2,
      offers: data.offers,
      countryId: getCookie("C_id") || "633a6c3dd17f0000ea00102e",
      cartStatus: cartStatus

    };

    if (data && data.addToCartOnId != undefined) {
      payload.addToCartOnId = data && data.addToCartOnId.toString();
    }
    if (cartStatus && (action == 1 || action == 5)) {
      payload.newAddOns = cartStatus;
    }

    if (addOns && (action == 1 || action == 5)) {
      payload.newAddOns = addOns;
    }

    if (
      action == 5 &&
      this.state.customItem &&
      this.state.customItem.addOnId &&
      this.state.customItem.addOnId.addToCartOnId &&
      this.state.customItem.addOnId.addToCartOnId != ""
    ) {
      // delete payload.newQuantity;
      payload.addToCartOnId =
        this.state.customItem.addOnId.addToCartOnId.toString();
    }

    if (
      isChildUpdate == true &&
      payload.action == 5 &&
      this.state.currentProductId != this.state.prevProductId
    ) {
      payload.action = 6;
      payload.oldProductId = this.state.prevProductId;
      payload.productId = this.state.currentProductId;
    }

    // Checking Addons Avaible or Not
    data && data.addOnsCount == "true"
      ? this.setState(
        {
          editValidatePopup: true,
        },
        () => {
          this.props.dispatch(addToCartAction(payload));
        }
      )
      : this.setState(
        {
          editValidatePopup: false,
        },
        () => {
          this.props.dispatch(addToCartAction(payload));
          setTimeout(() => {
            this.props.handleGetAddress()
          }, 1000)
        }
      );
  };

  render() {
    const { product, myCart, locale } = this.props;
    const { isloded } = this.state;
    return (
      <Wrapper>
        {/* {isloded ? (
          <div
            className="col-12 d-flex loderSection justify-content-center align-items-center"
            style={{ height: "100vh" }}
          >
            <CircularUnderLoad
              loaderStyle={{
                color: THEME_COLOR,
              }}
              thickness={3}
            />
          </div>
        ) : ( */}
        <div className="col-12 mt-3" style={{ cursor: "pointer" }}>
          {!product?.freeProduct && (
            <>
                <div className="row">
                <div className="col-3">
                    
                        {product && product?.campaignId && product?.campaignId?.length > 0 ? (
                          <Wrapper>
                            <CustomLink
                              href={`/raffelse-details/${product?.name
                                ?.replace(/\//g, "-")
                                .replace("0.5%", "")
                                .replace("&", "")
                                .replace("%", "")
                                .replace("10%", "")
                                .replace(/#/g, "%23")}?pid=${product.campaignId}&cpid=${product.campaignId}`}
                              as={
                                `/raffelse-details/${product?.name
                                  ?.replace(/\//g, "-")
                                  .replace("0.5%", "")
                                  .replace("&", "")
                                  .replace("%", "")
                                  .replace("10%", "")
                                  .replace(/#/g, "%23")}?pid=${product.campaignId}`
                                  .replace(/%20/g, "")
                                  .replace(/,/g, "")
                                  .replace(/ /g, "-") +
                                `&cpid=${product.campaignId}`
                              }
                            >
                              <img
                                src={product?.images?.large}
                                alt=""
                                width="100%"
                                className="image_style"
                                style={{ height: "15.142vw" }}
                              />
                            </CustomLink>
                          </Wrapper>
                        ) : (
                          <Wrapper>
                            <CustomLink
                              href={`/product/${product?.name
                                ?.replace(/\//g, "-")
                                .replace("&", "")
                                .replace("%", "")
                                .replace("0.5%", "")
                                .replace("+", "")
                                .replace(/#/g, "%23")}?pid=${product?._id}&cpid=${product?.centralProductId}`}
                              as={
                                `/product/${product?.name?.replace(/\//g, "-")}?pid=${product?._id}`
                                  .replace(/%20/g, "")
                                  .replace(/,/g, "")
                                  .replace(/ /g, "-") +
                                `&cpid=${product?.centralProductId}`
                              }
                            >
                              <img
                                src={product?.images?.large}
                                alt=""
                                width="100%"
                                className="image_style"
                                style={{ height: "15.142vw" }}
                              />
                            </CustomLink>
                          </Wrapper>
                        )}
                  </div>

                  <div className="col-9">
                    <div className="product_details">
                      <div className="brand_style">{product.brandName}</div>
                      <div className="ProductName_style">
                        <h5>{product.name}</h5>
                      </div>
                      <div className="variant_details pt-2">
                        {/* {product.attributes &&
                                          product.attributes.map((attrData, attrIndex) =>
                                            attrData.value &&
                                              (attrData.value.length > 0 || attrData.value > 0) ? (
                                              <p className="m-0">
                                                {attrData.attrname}: <span>{attrData.value}</span>{" "}
                                              </p>
                                            ) : (
                                              ""
                                            )
                                          )} */}
                        {locale?.productsold} : {" "}
                        <span
                          style={{ color: THEME_COLOR }}
                          onClick={() => this.showSellerInfo(product)}
                        >
                          {product.storeName}
                        </span>
                        {product && product?.campaignId && product?.campaignId?.length > 0 && (
                          <div>
                            <div>
                              {locale?.ticketsCount} :{" "}
                              <span
                                style={{ color: THEME_COLOR }}
                              // onClick={() => this.showSellerInfo(product)}
                              >
                                {product.ticketDetails?.numberOfTicket}
                              </span>
                            </div>
                          </div>
                        )}
                        <div>
                          {product.numberOfFreeTickets &&
                            <div>
                              {locale?.FreeTicket} :{" "}
                              <span
                                style={{ color: THEME_COLOR }}>
                                {product.numberOfFreeTickets}
                              </span>
                            </div>
                          }
                        </div>

                      </div>
                      <div className="variant_details pt-2">
                        {product.attributes &&
                          product.attributes.map((attrData, attrIndex) =>
                            attrData.value &&
                              (attrData.value.length > 0 || attrData.value > 0) ? (
                              <p className="m-0">
                                {attrData.attrname}: <span>{attrData.value}</span>{" "}
                              </p>
                            ) : (
                              ""
                            )
                          )}
                      </div>

                      <div
                        className="d-flex align-items-center pt-2"
                        style={{ marginTop: "0.5rem" }}
                      >
                        <p className="m-0 real-price">
                          {myCart.currencySymbol}{" "}
                          {convertToFloat(
                            product.accounting && product.accounting.finalUnitPrice,
                            2
                          )}
                        </p>

                        {product.accounting.finalUnitPrice <
                          product.accounting.unitPrice ? (
                          <p className="m-0 script-price ml-2">
                            {myCart.currencySymbol}
                            {convertToFloat(
                              product.accounting && product.accounting.unitPrice,
                              2
                            )}
                          </p>
                        ) : (
                          ""
                        )}
                      </div>
                      <div className="d-flex justify-content-between align-items-center">
                        <div className="quantity_module">
                          <div
                            className="Minus"
                            onClick={() =>
                              this.handleAddItemCart(
                                product,
                                2,
                                0,
                                product.quantity && product.quantity.value,
                                false,
                                false,
                                "removedcart"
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
                              this.handleAddItemCart(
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
                        {/* save For Later and See more like this and Fav button */}
                        {/* <div
                          className="d-flex align-items-center col-8"
                          style={{
                            justifyContent: "space-between",
                            width: "100%",
                            marginTop: "20px",
                          }}
                        >
                          <div
                            className="ml-2"
                            style={{ cursor: "pointer" }}
                            onClick={(event) => this.handleFavorite(event, product)}
                          >
                            {this.state.isFavouriteLocal ? (
                              <img src={FAVED_PRODUCT}  style={{width : "1.185vw"}}/>
                            ) : (
                              <img src={Cart_Heart}  style={{width : "1.185vw"}}/>
                            )}
                          </div>
                          <div className="lity_css">|</div>
                          <img
                            src={Cart_Delete}
                            onClick={this.removeProductFromCart.bind(this, product)}
                            style={{ cursor: "pointer",width :"0.79vw" }}

                          />

                          <div className="lity_css">|</div>
                          <div
                            className="More_text"
                            style={{ cursor: "pointer" }}
                            onClick={() =>
                              this.handleSaveLater(product)
                            }
                          >
                            Save For Later
                          </div>

                          <div className="lity_css">|</div>
                          <div
                            className="More_text"
                            style={{ cursor: "pointer" }}
                            onClick={() =>
                              this.handleSimilarProduct(product.centralProductId)
                            }
                          >
                            See More Like This
                          </div>
                        </div> */}
                      </div>
                    </div>
                  </div>
                </div>
           </>
          )}
        </div>
        {/* )} */}
        {/* Similar Product Drawer */}
        <Drawer
          anchor="right"
          open={this.state.productDrawer}
          onClose={this.closeDrawer}
        >
          <div className="col-12">
            <div className="row d-flex mx-0 mb-3 pb-3 align-items-center drawer_header border-bottom">
              <img src={CROSS_ICON} width="15px" onClick={this.closeDrawer} alt=""/>
              <h5 className="m-0 ml-3">Similar Items</h5>
            </div>

            <div className="similar_container row">
              {this.state.similarProduct &&
                this.state.similarProduct.length > 0 ? (
                this.state.similarProduct.map((product, plIndex) => (
                  <ProductGrid
                    key={plIndex}
                    {...product}
                    product={product}
                    similarItem={true}
                  />
                ))
              ) : (
                <NoProductsFound similarItem={true} />
              )}
            </div>
          </div>
        </Drawer>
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
            <h5>
              Are you sure you want to remove this product from your shopping bag?
            </h5>
            <div className="col-12 pt-3">
              <div className="row">
                <div className="col-6 pl-0">
                  <button className="ok_button" onClick={this.handleOk}>Continue</button>
                </div>
                <div className="col-6 pr-0">
                  <button className="Cancle_button" onClick={this.handleCloseConformModel}>Cancel</button>
                </div>
              </div>
            </div>
          </div>
        </Model>
        <style jsx>
          {`
          .crossIconCss{
            position: absolute;
            right: 15px;
            top: 11px;
          }
          .notify_content{
            width :500px;
            padding :30px;
          }
           .ok_button{
             border:none;
             width:100%;
             height:35px;
             background:${THEME_COLOR};
             color: #2F2F2F;
             font-weight:600;
             font-size:13px;
             border-radius :24px;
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
            .lity_css{
                color: #999;  
            }
            .More_text{
                font-size: 0.856vw;
                // font-weight: 500;
                color: #999;
            }
            .Minus{
                font-size:1.777vw;
                color:${THEME_COLOR};
                cursor:pointer;
            }
            .Plus{
                font-size:1.777vw;
                color:${THEME_COLOR};
                cursor:pointer;
            }
            .number{
                font-size: 1.053vw;
                font-family:${FONT_FAMILY_NEWS}
            }
            .quantity_module{
                display: flex;
                justify-content: space-around;
                width: 8.875vw;
                border: 1px solid #C9CBDD;
                height: 2.304vw;
                align-items: center;
                border-radius: 5px;
                 margin-top: 7px;
                 font-family:${FONT_FAMILY_NEWS}
            }
            :global(.loderSection){
              position: fixed;
              top: 50%;  
              background: white;
              z-index: 9;
              left: 50%;
              transform: translateX(-50%) translateY(-50%);
            }
            .script-price{
                color:#9faab7;
                font-size:0.922vw;
                font-weight:500;
                text-decoration: line-through;
            }
            .real-price{
                font-size: 18px;
                font-family: ${FONT_FAMILY2}

            }
            .variant_details p{
                font-size: 0.856vw;
                color: #A1A4BE;
                text-transform: capitalize;
                font-family: ${FONT_FAMILY_NEWS}

            }
            .variant_details{
              font-size : 0.79vw;
            }
            .ProductName_style h5{
                font-size: 1.185vw;
                //font-weight: 700;
                padding-top: 5px;
                display: -webkit-box;
                -webkit-line-clamp: 2;
                -webkit-box-orient: vertical;
                overflow: hidden;
                text-overflow: ellipsis;
                width: 90%;
                margin:0;
                font-family: ${FONT_FAMILY_NEWS}

            }

            .similar_container {
                width: 500px;
              }
            .brand_style{
                color: #999;
                font-size: 0.856vw;
                //font-weight: 600;
                text-transform: uppercase;
                padding-top: 0.658vw;
            }
            .image_style{
                object-fit: cover;
                border-radius: 8px;
            }
            `}
        </style>
      </Wrapper >
    );
  }
}
// export default ProductCart;
const mapStateToProps = (state) => {
  return {
    myCart: state.myCart,
    locale: state.locale
  };
};

export default connect(mapStateToProps)(ProductCart);
