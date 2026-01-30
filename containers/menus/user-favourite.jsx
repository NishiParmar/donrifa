// Main React Components
import React from "react";
import _JSXStyle from "styled-jsx/style";
import { connect } from "react-redux";
import Router from "next/router";
import dynamic from "next/dynamic";

// Wrappper Components
import Wrapper from "../../hoc/wrapper";
const CircularProgress = dynamic(() => import("@material-ui/core/CircularProgress"));
const Model = dynamic(() => import("../../components/model/model"),{ ssr: false });
const NotifyModel = dynamic(() => import("../pdp-sections/mobile/notify-model"),{ ssr: false });
const CircularUnderLoad = dynamic(() => import("../../components/loader/circular-loader"),{ ssr: false });

// Img && Color
import {
  BLACK_COLOR,
  THEME_COLOR,
  PLACE_HOLDER2,
  No_FAV,
  WHITE_COLOR,
  Selected_Heart,
  FONT_FAMILY,
  DEFAULT_COUNTRY,
} from "../../lib/config";
import { convertToFloat } from "../../lib/math/convertToFloat";
import { getDiscount } from "../../lib/product/product";
import { isUserLoggedIn } from "../../lib/user-actions/isUserLoggedIn";
import { getCookie } from "../../lib/session";
import { getMyIP } from "../../lib/platform/user-platform-data";
import Authmodals from "../authmodals";

class UserFavorites extends React.Component {
  state = {
    notifyModel: false,
    isFavouriteLocal: false,
    loading: false,
    redirectLoader: false,
    wishlist: [],
    favLoading: true
  };

  componentDidMount() {
    this.handleWishList();
  }

  handleViewAll = () => {
    this.handleLoader();
    window.location.href = "/profile/favourites";
  };

  handleLoader = () => {
    this.setState({
      redirectLoader: !this.state.redirectLoader,
    });
  };

  handlePdpPage = (product) => {
    const { productName, childProductId, parentProductId } = product;
    Router.push(
      `/product/${productName && productName
        ?.replace(/\//g, "-")
        .replace("&", '')
        .replace("%", '')
        .replace("0.5%", "")
        .replace(/ /g, "-")
        .replace("10%", "")
        .replace("+", '')
      }?pid=${childProductId}&cpid=${parentProductId}`
    );
  };


  handleWishList = async (status) => {
    this.setState({ favLoading: !status });

    const wishlistListService = await import("../../services/wishlist");
    wishlistListService.getWishlist(this.state.page)
      .then((data) => {
        this.setState({
          wishlist: data && data.data && data.data.data,
          favLoading: false,
        });
      })
      .catch(() => {
        this.setState({ wishlist: [], favLoading: false });
      });
  };

  // Open / Close Notify Model
  handleModel = (selectedProduct) => {
    this.setState({
      notifyModel: !this.state.notifyModel,
      selectedProduct: selectedProduct,
    });
  };

  // Add to Favourite API Call
  handleRemoveFavorite = async (event, product) => {
    const productServices = await import('../../services/products');
    event.preventDefault();
    event.stopPropagation();
    this.setState({
      loading: true,
      parentProductId: product.parentProductId,
    });
    let myIp = await getMyIP();

    let favoritePayload = {
      userid: getCookie("uid"),
      productid: product.childProductId,
      ipaddress: myIp,
      latitude: getCookie("lat") ? parseFloat(getCookie("lat")) : "",
      longitude: getCookie("long") ? parseFloat(getCookie("long")) : "",
      cityid: getCookie("ucity"),
      countryid: getCookie("country") || DEFAULT_COUNTRY,
    };    
    productServices.removeFromFavorite(favoritePayload)
      .then((data) => {
        this.setState({
          isFavouriteLocal: false,
          loading: false,
        });
        this.handleWishList(true);
        setTimeout(() => {
          this.setState({parentProductId: null})      
        }, 1000);
      })
      .catch((err) => {
        this.setState({
          loading: false,
        });
        this.handleWishList(true);
      });
  };

  // Auth Model
  handleAuthOpen = (event) => {
    event.preventDefault();
    event.stopPropagation();
    this.AuthRef.openAuthmodal();
  };

  render() {
    const { wishlist, favLoading } = this.state;

    const {locale} = this.props;

    return (
      <Wrapper>
        {this.state.redirectLoader  ? (
          <div className="loaderPosition loaderMainDiv">
            <CircularUnderLoad
              loaderStyle={{ color: THEME_COLOR }}
              thickness={3}
            />
          </div>
        ) : (
        <div className="">
          <div className="col-12 mainDiv">
            <h6 className="mb-3 py-3 title__name__hdr border-bottom stickyClass bg-white">
              {locale?.Favourites}
            </h6>

            {favLoading ? (
              <div className="loading_cotainer">
                <CircularUnderLoad
                  loaderStyle={{ color: THEME_COLOR }}
                  thickness={3}
                />
              </div>
            ) : wishlist && wishlist.data && wishlist.data.length > 0 ? (
              wishlist.data?.slice(0, 2).map((data, index) => (
                <div
                  className="form-row align-items-center mb-3 pb-3 border-bottom"
                  key={index}
                >
                  <div
                    className="col-3"
                    onClick={() => this.handlePdpPage(data)}
                  >
                    <img
                      src={
                        data.images && data.images[0]
                          ? data.images[0].extraLarge ||
                            data.images[0].large ||
                            data.images[0].medium ||
                            data.images[0].small
                          : PLACE_HOLDER2
                      }
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = PLACE_HOLDER2;
                      }}
                      alt={
                        data.images && data.images[0]
                          ? data.images[0].altText
                          : "Product Image"
                      }
                      className="item__img"
                    />
                  </div>
                  <div className="col-9">
                    <div className="form-row">
                      <div className="col">
                        <p className="mb-0 title__dyna">{data.brandName}</p>
                        <h6
                          className="mb-0 title__hdr productNameCss"
                          onClick={() => this.handlePdpPage(data)}
                        >
                          {data.productName}
                        </h6>
                        <p className="mt-1 mb-0 varientTextCss">
                          {data?.variantData?.length > 0 &&
                            data?.variantData.map((varient, index) => (
                              <span>
                                {varient.attrname + ": " + varient.value}{" "}
                                {data?.variantData?.length > index + 1
                                  ? ", "
                                  : ""}
                              </span>
                            ))}
                        </p>
                      </div>
                      <div
                        className="col-auto"
                        onClick={
                          isUserLoggedIn()
                            ? (event) => this.handleRemoveFavorite(event, data)
                            : (event) => this.handleAuthOpen(event)
                        }
                      >
                        {this.state.parentProductId == data.parentProductId ? (
                          this.state.loading ? (
                            <CircularProgress size={24} />
                          ) : (
                            ""
                          )
                        ) : (
                          <img
                            src={Selected_Heart}
                            width="30px"
                            height="30px"
                            alt="item image"
                          />
                        )}
                      </div>
                    </div>

                    {/* Out of Stock Module */}
                    {data.outOfStock ? (
                      <div className="my-1">
                        <span className="out_stock">{locale?.outOfStock}</span>
                        <span
                          className="notify_user"
                          onClick={() => this.handleModel(data)}
                        >
                          {locale?.notifyMe}
                        </span>
                      </div>
                    ) : (
                      ""
                    )}

                    <div className="form-row mt-1 mb-2">
                      <div className="col-auto final__price">
                        {data.currency}{" "}
                        {convertToFloat(
                          data.finalPriceList && data.finalPriceList.finalPrice,
                          2
                        )}
                      </div>

                      <div className="col-auto old__price">
                        {convertToFloat(
                          data.finalPriceList &&
                            data.finalPriceList.discountPrice,
                          2
                        ) > 0
                          ? data.currency
                          : ""}{" "}
                        {convertToFloat(
                          data.finalPriceList &&
                            data.finalPriceList.discountPrice,
                          2
                        ) > 0
                          ? convertToFloat(
                              data.finalPriceList &&
                                data.finalPriceList.basePrice,
                              2
                            )
                          : ""}
                      </div>

                      <div className="col-auto">
                        {getDiscount(
                          data.finalPriceList,
                          data.currencyCode,
                          data.discountType
                        ) ? (
                          <p className="offer__discount m-0">
                            (
                            {getDiscount(
                              data.finalPriceList,
                              data.currency,
                              data.discountType
                            )}
                            ){" "}
                          </p>
                        ) : (
                          ""
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="loading_cotainer">
                <img
                  src={No_FAV}
                  width="140px"
                  height="140px"
                  className="mb-2"
                  alt=""
                />
                <p className="m-0" style={{ fontSize: "15px" }}>
                  {locale?.Noproductfound}
                </p>
              </div>
            )}

            {favLoading ? (
              ""
            ) : wishlist && wishlist.data && wishlist.data.length > 3 ? (
              <button
                className="btn btn__cart w-100 mb-3"
                onClick={this.handleViewAll}
              >
                {locale?.VIEWALLPRODUCTS}
              </button>
            ) : (
              ""
            )}
          </div>
        </div>
        )}


        {/* Web Auth Model */}
        <Authmodals onRef={(ref) => (this.AuthRef = ref)} />

        {/* Notify Me Model */}
        {this.state.notifyModel && <Model open={this.state.notifyModel} onClose={this.handleModel}>
          <NotifyModel
            userProfileData={this.props.userProfileData}
            closeModel={this.handleModel}
            ProductData={this.props.selectedProduct}
          />
        </Model>}

        <style jsx>
          {`
            .w-400 {
              width: 400px;
              display: flex;
              justify-content: center;
              flex-direction: column;
              z-index: 9999;
              height: auto;
              overflow-y: scroll;
            }
            .mainDiv {
              width: 400px;
              max-height: 80vh;
              overflow: auto;
            }
            .loaderMainDiv{
              width: 400px;
              max-height: 80vh;
              overflow: auto;
              height: 80vh;
              display: flex;
              align-items: center;
              justify-content: center;
            }
            .stickyClass {
              position: sticky;
              top: -1px;
              z-index: 1020;
            }

            .out_stock {
              font-size: 11px;
              color: ${WHITE_COLOR};
              background: red;
              padding: 1px 5px;
            }
            .notify_user {
              color: ${THEME_COLOR};
              margin-left: 15px;
              text-decoration: underline;
            }
            .productNameCss {
              display: -webkit-box;
              -webkit-line-clamp: 2;
              -webkit-box-orient: vertical;
              overflow: hidden;
              text-overflow: ellipsis;
            }
            .varientTextCss {
              color: #707070;
            }
            .title__name__hdr {
              color: ${BLACK_COLOR};
              font-size: 15px;
              font-family: ${FONT_FAMILY};
            }

            .loading_cotainer {
              height: 25vh;
              display: flex;
              justify-content: center;
              align-items: center;
              flex-direction: column;
            }

            .item__img {
              width: 81px;
              height: 108px;
              border-radius: 6px;
              object-fit: cover;
            }

            .title__dyna {
              color: #808080;
              font-size: 11px;
            }

            .title__hdr {
              color: ${BLACK_COLOR};
              font-size: 14px;
            }

            .final__price {
              color: ${BLACK_COLOR};
              font-size: 14px;
              // font-weight: 500;
            }

            .old__price {
              color: #c9cbdd;
              font-size: 13px;
              text-decoration: line-through;
            }

            .offer__discount {
              color: ${THEME_COLOR};
              font-size: 13px;
            }

            .btn__cart,
            .btn__cart:hover {
              border: 1px solid ${THEME_COLOR};
              color: ${THEME_COLOR};
              border-radius: 20px;
              font-size: 12px;
              // font-weight: 500;
              height: 35px;
              min-width: 105px;
            }

            .btn.focus,
            .btn:focus {
              outline: 0 !important;
              box-shadow: none !important;
            }

            .cart__icon {
              vertical-align: baseline;
            }

            .add-remove-btn {
              color: ${THEME_COLOR};
              font-size: 16px;
            }
          `}
        </style>
      </Wrapper>
    );
  }
}

const mapStateToProp = (state) => {
  return {
    cartProducts: state.cartProducts,
    locale: state.locale,
  };
};

export default connect(mapStateToProp, null)(UserFavorites);
// height: ${wishlist && wishlist.data && wishlist.data.length == 0
//   ? "40vh"
//   : "71vh"};
