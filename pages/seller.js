import React from "react";
import _JSXStyle from "styled-jsx/style";
import CustomHead from "../components/html/head";
import { connect } from "react-redux";
import Router from "next/router";

// Wrapper Components
import Wrapper from "../hoc/wrapper";
import Context from "../context/context";

// Imported Components
import Header from "../containers/header/header";
import { detectDevice } from "../lib/platform/detect-device";
import { getCookiees, getLocalStorage } from "../lib/session";
import {
  API_PY_URL,
  DARK_GREY,
  Ecom_Star,
  FONT_FAMILY,
  LARGE_SIZE,
  MOBILE_SIZE,
  THEME_COLOR,
  WHITE_COLOR,
} from "../lib/config";
import NewMegaMenu  from "../containers/mega-menu/home-megaMenu";
import { convertToFloat } from "../lib/math/convertToFloat";
import Button from "@material-ui/core/Button";
import Subfooter from "../components/subfooter/home-subFooter";
import Footerbottom from "../components/Footer/footer";
import CustomLink from "../components/link/link";
import EcomNewHeader from "../containers/header/Ecom-header";

// Services Components
import { getMegaMenu } from "../services/menu";
import { ParseToken } from "../lib/parsers/token-parser";
import { RESIZE } from "../listeners/listener";
import { attachListener, removeListener } from "../lib/eventManagement";
import StaticMobileHeader from "../containers/header/static-mobile-header";
import { SET_MEGA_MENU_DATA } from "../redux/actions/actionTypes";
import { getCurrentLanguage } from "../lib/language/getCurrentLanguage";
// import { getUserProfile } from "../services/profile";
// import { getCartAction } from "../redux/actions/cart/cart";

class SellerIndex extends React.Component {
  static async getInitialProps({ ctx }) {
    let productId = ctx.query.pid;
    let centralProdId = ctx.query.cpid;
    let currencyCode = getCookiees("currencyCode", ctx.req);
    let token = getCookiees("token", ctx.req);
    let language = getCurrentLanguage();
    const getSellerDetails = await fetch(
      API_PY_URL +
        `/seller/list?productId=${productId}&parentProductId=${centralProdId}&timestamp=${Date.now()}`,
      {
        method: "get",
        headers: {
          "content-type": "application/json",
          authorization: ParseToken(token),
          language: language,
          currencycode: currencyCode,
        },
      }
    );

    const sellerDetails = await getSellerDetails.json();
    let isMobileViewServer = detectDevice(ctx); //returns booelan, true for mobile view.

    return {
      sellerDetails,
      isMobileViewServer,
    };
  }

  state = {
    tabwidth: this.props.isMobileViewServer ? 570 : 1200,
    menu: [],
    loading: false,
  };

  componentDidMount = async () => {
    this.setState({
      header: JSON.parse(getLocalStorage("header")) || {},
      footer: JSON.parse(getLocalStorage("footer")) || {},
      sellerList: this.props.sellerDetails && this.props.sellerDetails.data,
      productDetails:
        this.props.sellerDetails && this.props.sellerDetails.productData,
      loading: true,
    });

    attachListener(window, RESIZE, this.handleResize); // attach event listeners
    this.setCurrentWindowSize(); // setup current window size on load
    this.handleMegaMenu(); // Get Mega Menu Details New API Call
    // this.props.dispatch(getUserProfile());
    // this.props.dispatch(getCartAction());
  };

  setCurrentWindowSize = () => {
    this.setState({ tabwidth: window.outerWidth });
  };

  componentWillUnmount = () => {
    removeListener(window, RESIZE, this.handleResize);
  };

  // update the window size in state
  handleResize = () => {
    this.setState({ tabwidth: window.outerWidth });
  };

  // Get Mega Menu Details New API Call
  handleMegaMenu = () => {
    if(this.props.megaMenu && this.props.megaMenu.length > 0){
      this.setState({
        menu: this.props.megaMenu,
      });
    } else {
      getMegaMenu()
        .then((data) => {
          this.props.dispatch({type: SET_MEGA_MENU_DATA, data: data?.data?.data});
          this.setState({
            menu: data && data.data && data.data.data ? data.data.data : [],
          });
        })
        .catch((err) => {
          this.setState({
            menu: [],
          });
        });
    }
  };

  render() {
    const { tabwidth, menu, header, productDetails, sellerList, loading } =
      this.state;
    const { locale, sellerDetails } = this.props;

    return (
      <Context.Provider value={{ locale: locale }}>
        {tabwidth > MOBILE_SIZE ? (
          <Wrapper>
            <CustomHead />

            {/* Header Module */}
            <Header
              ecomProduct={true}
              newEcom={true}
              ecomheader={header}
              menu={menu}
              tabwidth={tabwidth}
            />

            {/* Mega Menu Module */}
            {tabwidth < LARGE_SIZE ? (
              ""
            ) : (
              <NewMegaMenu menu={menu} ecomProduct={true} />
            )}

            {/* Body Module */}
            <div className="bg-light">
              <div className="seller_container">
                <div className="seller_list">
                  <div className="col-12">
                    {/* header Module */}
                    <div className="row py-3 border-bottom align-items-center">
                      <div className="col-6 text-left">
                        <h1 className="seller_details m-0">All Sellers</h1>
                      </div>
                      <div className="col-6 text-right">
                        <div className="row product_details align-items-center">
                          <div className="col-10 p-0 text-right">
                            <p>
                              {productDetails && productDetails.productName}
                            </p>
                          </div>
                          <div className="col-2 text-center">
                            <img
                              src={
                                productDetails &&
                                productDetails.images &&
                                productDetails.images[0]
                                  ? productDetails.images[0].large ||
                                    productDetails.images[0].medium
                                  : ""
                              }
                              width="40px"
                              height="40px"
                              alt=""
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Seller header Module */}
                    <div className="row py-3 border-bottom align-items-center">
                      <div className="col-3">
                        <p className="header_name">Seller</p>
                      </div>
                      <div className="col-3">
                        <p className="header_name">Price</p>
                      </div>
                      <div className="col-3">
                        <p className="header_name">Offer</p>
                      </div>
                      <div className="col-3">
                        <p className="header_name">Add Product</p>
                      </div>
                    </div>

                    {/* Seller Details Module */}
                    {sellerList &&
                    sellerList[0] &&
                    sellerList[0].supplier &&
                    sellerList[0].supplier.length > 0
                      ? sellerList[0].supplier.map((data, index) => (
                          <div className="row py-3 border-bottom align-items-center">
                            <div className="col-3">
                              <a>
                                <span className="seller_name">
                                  {data.supplierName}
                                </span>
                              </a>
                              <span className="ml-3 seller_rating">
                                {convertToFloat(
                                  data.TotalStarRating
                                    ? data.TotalStarRating
                                    : 0,
                                  1
                                )}
                                <img
                                  src={Ecom_Star}
                                  className="ml-2 pb-1"
                                  width="10px"
                                  alt=""
                                />
                              </span>
                            </div>
                            <div className="col-3">
                              <p className="m-0">
                                <span className="main_price">
                                  {data.currencySymbol}{" "}
                                  {convertToFloat(
                                    data.finalPriceList &&
                                      data.finalPriceList.finalPrice,
                                    1
                                  )}
                                </span>
                                {data.finalPriceList.finalPrice ==
                                data.finalPriceList.basePrice ? (
                                  ""
                                ) : (
                                  <span className="old_price px-2">
                                    {data.currencySymbol}{" "}
                                    {convertToFloat(
                                      data.finalPriceList &&
                                        data.finalPriceList.basePrice,
                                      1
                                    )}
                                  </span>
                                )}
                                {data.finalPriceList.finalPrice ==
                                data.finalPriceList.basePrice ? (
                                  ""
                                ) : (
                                  <span className="base_discount">
                                    {data.currencySymbol}{" "}
                                    {`${
                                      data.finalPriceList &&
                                      data.finalPriceList.discountPercentage
                                    }% Off`}
                                  </span>
                                )}
                              </p>
                            </div>
                            <div className="col-3">
                              {data.offers &&
                              data.offers.offerName &&
                              data.offers.offerName.en
                                ? data.offers.offerName.en
                                : "No Offer Found!"}
                            </div>
                            <div className="col-3">
                              <CustomLink
                                href={`/product/${productDetails.productName.replace(
                                  /\//g,
                                  "-"
                                )}?pid=${data.childProductId}&cpid=${
                                  data.parentProductId
                                }`}
                                as={
                                  `/product/${productDetails.productName.replace(
                                    /\//g,
                                    "-"
                                  )}?pid=${data.childProductId}`
                                    .replace(/%20/g, "")
                                    .replace(/,/g, "")
                                    .replace(/ /g, "-") +
                                  `&cpid=${data.parentProductId}`
                                }
                              >
                                <button className="seller_buy">
                                  ADD TO CART
                                </button>
                              </CustomLink>
                            </div>
                          </div>
                        ))
                      : ""}
                  </div>
                </div>
              </div>
            </div>

            {/* SubFooter Module */}
            <div className="pt-5">
              <Subfooter footer={this.state.footer} show={true} />
            </div>

            {/* Footer Module */}
            <Footerbottom />
          </Wrapper>
        ) : (
          <Wrapper>
            <CustomHead />

            <StaticMobileHeader
              HeaderName="More Sellers"
              onClose={() => {
                window.history.go(-2);
              }}
            />

            {/* Product Module */}
            <div
              className="col-12 py-3 mb-2 bg-light"
              style={{ marginTop: "50px" }}
            >
              <div className="row align-items-center bg-white py-2">
                <div className="col-3 text-center">
                  <img
                    src={
                      sellerDetails?.productData &&
                      sellerDetails?.productData?.images &&
                      sellerDetails?.productData?.images[0]
                        ? sellerDetails?.productData?.images[0].large ||
                          sellerDetails?.productData?.images[0].medium ||
                          sellerDetails?.productData?.images[0].small
                        : ""
                    }
                    alt="product image"
                    style={{
                      width: "auto",
                      height: "auto",
                      maxWidth: "100%",
                      maxHeight: "100%",
                    }}
                  />
                </div>
                <div className="col-9 product_price">
                  <p className="m-0">
                    {sellerDetails?.productData?.productName}
                  </p>
                  <div className="my-2">
                    <span>
                      {sellerDetails?.productData?.currencySymbol}{" "}
                      {convertToFloat(
                        sellerDetails?.productData?.finalPriceList
                          ? sellerDetails?.productData?.finalPriceList
                              ?.finalPrice
                          : "",
                        2
                      )}
                    </span>
                    {sellerDetails?.productData?.finalPriceList?.finalPrice <
                      sellerDetails?.productData?.finalPriceList?.basePrice && (
                      <span className="mx-2">
                        {sellerDetails?.productData?.currencySymbol}{" "}
                        {convertToFloat(
                          sellerDetails?.productData?.finalPriceList
                            ? sellerDetails?.productData?.finalPriceList
                                ?.basePrice
                            : "",
                          2
                        )}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Seller List */}
            {sellerList &&
            sellerList[0] &&
            sellerList[0].supplier &&
            sellerList[0].supplier.length > 0
              ? sellerList[0].supplier.map((data, index) => (
                  <div className="col-12 border-bottom py-2" key={index}>
                    <div className="row bg-white align-items-center">
                      <div className="col-8 product_price">
                        <span>
                          {data?.currencySymbol}{" "}
                          {convertToFloat(
                            data?.finalPriceList
                              ? data?.finalPriceList?.finalPrice
                              : "",
                            2
                          )}
                        </span>
                        {data?.finalPriceList?.finalPrice <
                          data?.finalPriceList?.basePrice && (
                          <span className="mx-2">
                            {data?.currencySymbol}{" "}
                            {convertToFloat(
                              data?.finalPriceList
                                ? data?.finalPriceList?.basePrice
                                : "",
                              2
                            )}
                          </span>
                        )}

                        <p className="seller_name mt-1 mb-2">
                          {data.supplierName}
                        </p>
                        <p className="m-0 seller_rating">
                          {convertToFloat(
                            data.TotalStarRating ? data.TotalStarRating : 0,
                            1
                          )}
                          <img
                            src={Ecom_Star}
                            className="ml-2 pb-1"
                            width="10px"
                            alt=""
                          />
                        </p>
                      </div>
                      <div className="col-4 text-center">
                        <CustomLink
                          href={`/product/${productDetails.productName.replace(
                            /\//g,
                            "-"
                          )}?pid=${data.childProductId}&cpid=${
                            data.parentProductId
                          }`}
                          as={
                            `/product/${productDetails.productName.replace(
                              /\//g,
                              "-"
                            )}?pid=${data.childProductId}`
                              .replace(/%20/g, "")
                              .replace(/,/g, "")
                              .replace(/ /g, "-") +
                            `&cpid=${data.parentProductId}`
                          }
                        >
                          <a className="seller_btn">Change</a>
                        </CustomLink>
                      </div>
                    </div>
                  </div>
                ))
              : ""}
          </Wrapper>
        )}

        <style jsx>{`
          .seller_container {
            max-width: 1366px;
            min-width: 978px;
            margin: 0 auto;
            padding: 20px 0;
          }

          .product_price p {
            font-size: 16px;
            // font-weight: 500;
          }

          .product_price span:nth-child(1) {
            font-size: 16px;
            // font-weight: 500;
          }

          .product_price span:nth-child(2) {
            color: ${DARK_GREY};
            text-decoration: line-through;
            font-size: 14px;
          }

          .product_price span:nth-child(3) {
            color: #527d47;
            font-size: 14px;
          }

          .seller_list {
            background: ${WHITE_COLOR};
            box-shadow: 0px 1px 6px rgb(0 0 0 / 10%);
            border: 1px solid #dfdfdf;
          }

          .seller_details {
            font-size: 22px;
            vertical-align: middle;
            // font-weight: 500;
          }

          .product_details p {
            margin: 0;
            font-size: 15px;
          }

          .seller_btn {
            background: ${THEME_COLOR};
            color: ${WHITE_COLOR};
            padding: 10px 15px;
            border-radius: 7px;
          }

          .header_name {
            margin: 0;
            font-size: 15px;
            color: #7f7979;
          }

          .seller_name {
            font-size: 13px !important;
            color: ${THEME_COLOR};
            font-weight: 500 !important;
          }

          .main_price {
            font-size: 16px;
            // font-weight: 500;
          }

          .old_price {
            font-size: 13px;
            font-weight: 400;
            text-decoration: line-through;
          }

          .base_discount {
            color: green;
            // font-weight: 500;
          }

          .seller_rating {
            background: ${THEME_COLOR};
            // font-weight: 500;
            color: ${WHITE_COLOR};
            padding: 3px 7px;
            border-radius: 14px;
            font-size: ${tabwidth > MOBILE_SIZE ? "14px" : "11px !important"};
            width: ${tabwidth > MOBILE_SIZE ? "" : "50px"};
          }

          .seller_buy {
            background: ${THEME_COLOR};
            color: ${WHITE_COLOR};
            box-shadow: none;
            width: 150px;
            height: 40px;
            border: 1px solid ${THEME_COLOR};
            font-size: 14px;
            text-transform: uppercase;
            border-radius: 5px;
          }
        `}</style>
      </Context.Provider>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    megaMenu: state.megaMenu,
    locale: state.locale,
  };
};

export default connect(mapStateToProps, null)(SellerIndex);
