// Main React Components
import React from "react";
import _JSXStyle from "styled-jsx/style";
import { connect } from "react-redux";
import Router from "next/router";

// Wrappper Components
import Wrapper from "../../hoc/wrapper";

// Img && Color
import {
  BLACK_COLOR,
  THEME_COLOR,
  PLACE_HOLDER2,
  NO_RECENT,
  WHITE_COLOR,
  Normal_Heart,
  Selected_Heart,
  FONT_FAMILY,
  DEFAULT_COUNTRY,
} from "../../lib/config";

// Imported Components
import { convertToFloat } from "../../lib/math/convertToFloat";
import { getDiscount } from "../../lib/product/product";
import CircularUnderLoad from "../../components/loader/circular-loader";
import Snackbar from "../../components/snackbar-new/snackbar";
import { itemAddedtoCart } from "../../redux/actions/cart/cart";
import Model from "../../components/model/model";
import NotifyModel from "../pdp-sections/mobile/notify-model";
import { isUserLoggedIn } from "../../lib/user-actions/isUserLoggedIn";
import { getMyIP } from "../../lib/platform/user-platform-data";
import { getCookie } from "../../lib/session";
import Authmodals from "../authmodals";
import Image from "../../components/image/image";
import { fetchKeyAndGenLink } from "../../lib/cloudfrontImage";
import CustomSnackbars from "../../components/snackbar/snackbar";
import Link from "next/link";
class UserRecentView extends React.Component {
  state = {
    notifyModel: false,
    isFavouriteLocal: false,
    isLoading: false,
    userView: [],
    menuLoading: true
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

   // Recent View API
   handleRecentView = async (status) => {
    this.setState({ menuLoading: !status });

    const recentViewService = await import("../../services/products");
    recentViewService.getRecentViews()
      .then((data) => {
        this.setState({
          userView: data && data.data && data.data.data,
          menuLoading: false,
        });
      })
      .catch(() => {
        this.setState({ userView: [], menuLoading: false });
      });
  };

  componentDidMount() {
    this.handleRecentView();
  }

  // Close Product Added to cart Sucess Module
  closeSuccessCart = () => {
    this.props.dispatch(itemAddedtoCart(false));
  };

  // Open / Close Notify Model
  handleModel = (selectedProduct) => {
    this.setState({
      notifyModel: !this.state.notifyModel,
      selectedProduct: selectedProduct,
    });
  };

  // Auth Model
  handleAuthOpen = (event) => {
    event.preventDefault();
    event.stopPropagation();

    this.AuthRef.openAuthmodal();
  };

  // Add to Favourite API Call
  handleFavorite = async (event, product) => {
    const productServices = await import('../../services/products')
    event.preventDefault();
    event.stopPropagation();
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

    if (this.state.isFavouriteLocal) {
      productServices.removeFromFavorite(favoritePayload)
        .then((data) => {
          this.setState(
            {
              isFavouriteLocal: false,
            },
            () => {
              this.handleRecentView(true);
            }
          );
        })
        .catch((err) => {
          this.handleRecentView(true);
        });
    } else {
      productServices.addToFavorite(favoritePayload)
        .then((data) => {
          this.setState(
            {
              isFavouriteLocal: true,
            },
            () => {
              this.handleWishlistDataLayer();
              this.handleRecentView(true);
            }
          );
        })
        .catch((err) => {
          this.handleRecentView(true);
        });
    }
  }; 
  handleWishlistDataLayer = () => {
    const  { fbq, gtag } = window;
    if(fbq){
      fbq('track', 'AddToWishlist');
    }
  }

  handleLoader = () => {
    this.setState({
      isLoading: !this.state.isLoading
    })
  }

  render() {
    const { userView, menuLoading } = this.state;
    const {locale} = this.props;

    return (
      <Wrapper>
        {this.state.isLoading ? (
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
              {locale?.RecentlyViewed}
            </h6>
            <div className="contentClass">
              {menuLoading ? (
                <div className="loading_cotainer">
                  <CircularUnderLoad
                    loaderStyle={{ color: THEME_COLOR }}
                    thickness={3}
                  />
                </div>
              ) : userView &&
                userView.categoryData &&
                userView.categoryData.length > 0 ? (
                  userView.categoryData?.slice(0, 3).map((data, index) => (
                    <div
                      className="form-row align-items-center mb-3 pb-3 border-bottom"
                      key={index}
                    >
                      <div
                        className="col-3"
                        // onClick={() => this.handlePdpPage(data)}
                      >
                        <Image
                          src={
                            data.images && data.images[0]
                              ? fetchKeyAndGenLink({
                                URL: data.images[0].extraLarge ||
                                data.images[0].large ||
                                data.images[0].medium ||
                                data.images[0].small, height: 108, width: 81, quality: 100
                              })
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
                          priority
                        />
                      </div>
                      <div className="col-9">
                        <div className="form-row flex-column">
                            <Link
                              className="col" 
                              style={{textDecoration:"none"}} 
                              href={`/product/${data.productName && data.productName
                                ?.replace(/\//g, "-")
                                .replace("&", '')
                                .replace("%", '')
                                .replace("0.5%", "")
                                .replace(/ /g, "-")
                                .replace("10%", "")
                                .replace("+", '')
                                }?pid=${data.childProductId}&cpid=${data.parentProductId}`
                              }
                             >
                              <Wrapper>
                                <p className="mb-0 title__dyna">{data.brandName}</p>
                                <h6
                                  className="mb-0 title__hdr productNameCss"
                                  // onClick={() => this.handlePdpPage(data)}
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
                              </Wrapper>
                            </Link>

                          {/* <div
                            className="col-auto"
                            onClick={
                              isUserLoggedIn()
                                ? (event) => this.handleFavorite(event, data)
                                : (event) => this.handleAuthOpen(event)
                            }
                          >
                            {data.isFavourite ? (
                              <Image
                                src={Selected_Heart}
                                width="30px"
                                height="30px"
                                alt="item image"
                              />
                            ) : (
                              <Image
                                src={Normal_Heart}
                                width="30px"
                                height="30px"
                                alt="item image"
                              />
                            )}
                          </div> */}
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
                              data.finalPriceList &&
                                data.finalPriceList.finalPrice,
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
                              data.currency,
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
                  )
                )
              ) : (
                <div className="loading_cotainer">
                  <Image
                    src={NO_RECENT}
                    width="140px"
                    height="140px"
                    className="mb-2"
                    alt="NO_RECENT"
                    priority
                  />
                  <p className="m-0" style={{ fontSize: "15px" }}>
                   {locale?.Noproductfound}
                  </p>
                </div>
              )}
            </div>

            {menuLoading ? (
              ""
            ) : userView &&
              userView.categoryData &&
              userView.categoryData.length > 0 ? (
                <div className="row p-3">
                  <a
                    href="/recent-view"
                    className="w-100"
                    style={{ color: BLACK_COLOR, textDecoration: "none" }}
                  >
                  <button className="btn btn__cart w-100" onClick={this.handleLoader}>
                    {locale?.VIEWALLPRODUCTS}
                  </button>
                </a>
                </div>
            ) : (
              ""
            )}
          </div>
        </div>
      )}

        {/* Web Auth Model */}
        <Authmodals onRef={(ref) => (this.AuthRef = ref)} />

        {/* Notify Me Model */}
        <Model open={this.state.notifyModel} onClose={this.handleModel}>
          <NotifyModel
            userProfileData={this.props.userProfileData}
            closeModel={this.handleModel}
            ProductData={this.state.selectedProduct}
          />
        </Model>

        {/* Snakbar for Cart Success */}
        <Snackbar
          type={"success"}
          message={this.props.outOfstock}
          open={this.props.cartSucess}
          onClose={this.closeSuccessCart}
        />

        <style jsx>
          {`
            .loader {
              display: flex;
              justify-content: center;
            }
            .mainDiv {
              width: 400px;
              max-height: 80vh;
              overflow: auto;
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
            .varientTextCss {
              color: #707070;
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
            .productNameCss {
              display: -webkit-box;
              -webkit-line-clamp: 2;
              -webkit-box-orient: vertical;
              overflow: hidden;
              text-overflow: ellipsis;
            }
            .loading_cotainer {
              height: 25vh;
              display: flex;
              justify-content: center;
              align-items: center;
              flex-direction: column;
            }

            .title__name__hdr {
              color: ${BLACK_COLOR};
              font-size: 15px;
              font-family: ${FONT_FAMILY};
            }

            :global(.item__img) {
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

            .btn__cart {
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
    outOfstock: state.outOfstock,
    cartSucess: state.cartSucess,
    locale: state.locale,
  };
};

export default connect(mapStateToProp, null)(UserRecentView);
