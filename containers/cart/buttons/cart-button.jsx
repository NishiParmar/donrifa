// React Component
import React from "react";
import { connect } from "react-redux";
import dynamic from "next/dynamic";

//Wrapper hoc
import Wrapper from "../../../hoc/wrapper";

// img & color Component
import {
  DEFAULT_COUNTRY,
  Header_Heart,
  THEME_COLOR,
  WHITE_COLOR,
} from "../../../lib/config";

//imported Component
const Model = dynamic(() => import("../../../components/model/model"),{ ssr: false });
const QuntityExceed = dynamic(() => import("../../../components/reusable-component/product-quantity-exceed"),{ ssr: false });
const CircularProgress = dynamic(() => import("@material-ui/core/CircularProgress"));

// service component
import { manageUserCart } from "../../../lib/cart/cart-operation";
import { isMeatFlow } from "../../../lib/flow-manager/flow-detection";
import { isUserLoggedIn } from "../../../lib/user-actions/isUserLoggedIn";
import { getMyIP } from "../../../lib/platform/user-platform-data";
import Authmodals from "../../authmodals";
import { getCookie } from "../../../lib/session";
class CartButtons extends React.Component {
  state = {
    maxQuantity: false,
    productQuantity: 0,
    productUnits: "",
    isFavouriteLocal: false,
  };

  componentDidMount() {
    const { product } = this.props;

    this.setState({
      ShowBtn: true,
      isFavouriteLocal: product.isFavourite,
    });
  }

  editCart = (event, operationType, product, myCart, quantity, callback) => {
    event.preventDefault();
    event.stopPropagation();

    if (quantity && quantity + 1 > product.maxQuantity && operationType != 2) {
      // if product quantity is max and you want to decress the quantity this becomes false
      this.handleOpenQuantity(product);
      return;
    } else {
      manageUserCart(event, operationType, product, myCart, quantity, callback);
    }
  };

  // Function to open a Model
  handleAuthOpen = () => {
    this.AuthRef.openAuthmodal();
  };

  // Function to close a Model
  handleAuthClose = () => {
    this.AuthRef.closeAuthmodal();
  };

  handleOpenQuantity = (product) => {
    this.setState({
      maxQuantity: true,
      productQuantity: product.maxQuantity,
      productUnits: product.moUnit,
    });
  };

  handleCloseQuantity = () => {
    this.setState({
      maxQuantity: false,
    });
  };

  // Add to Favourite API Call
  handleFavorite = async (event, product) => {
    const productServices = await import('../../../services/products')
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

    if (isUserLoggedIn()) {
      if (this.state.isFavouriteLocal) {
        productServices.removeFromFavorite(favoritePayload)
          .then((data) => {})
          .catch((err) => {});
      } else {
        productServices.addToFavorite(favoritePayload)
          .then((data) => {
            this.handleWishlistDataLayer();
          })
          .catch((err) => {});
      }

    } else {
      this.handleAuthOpen();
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
      quantity,
      cartProducts,
      myCart,
      product,
      navbar,
      isMobile,
      isMobileWeb,
    } = this.props;

    return (
      <Wrapper>
        <>
          <div
            className={
              isMobile
                ? "cartButtons btn btn-default addBtn form-control"
                : isMeatFlow()
                ? `${
                    isMobileWeb
                      ? "cartButtons_meat-mobile"
                      : "cartButtons_meat"
                  } position-relative`
                : "cartButtons"
            }
          >
            {this.props.cartLoading &&
            this.props.addCartProductId == product.parentProductId ? (
              <CircularProgress size={24} />
            ) : (
              <Wrapper>
                <a
                  onClick={(event) =>
                    this.editCart(
                      event,
                      2,
                      product,
                      myCart,
                      quantity.value,
                      this.props.dispatch
                    )
                  }
                >
                  <div className="minus common">–</div>
                </a>
                <div className="qty common">{quantity.value}</div>
                <a
                  onClick={(event) =>
                    this.editCart(
                      event,
                      1,
                      product,
                      myCart,
                      quantity.value,
                      this.props.dispatch
                    )
                  }
                >
                  <div className="plus common">+</div>
                </a>
              </Wrapper>
            )}
          </div>

          {/* Hide Module for Navbar Module */}
          {navbar ? (
            ""
          ) : (
            <div
              className="added_cartfav"
              onClick={(event) => this.handleFavorite(event, product)}
            >
              {this.state.isFavouriteLocal ? (
                <i
                  className="fa fa-heart"
                  style={{ color: THEME_COLOR, fontSize: "19px" }}
                />
              ) : (
                <img
                  src={Header_Heart}
                  width="19"
                  height="17"
                  alt="item image"
                />
              )}
            </div>
          )}
        </>

        <Authmodals onRef={(ref) => (this.AuthRef = ref)} />

        {/* Quantity CHeck */}
        {this.state.maxQuantity && <Model open={this.state.maxQuantity} onClose={this.handleCloseQuantity}>
          <QuntityExceed
            productQuantity={this.state.productQuantity}
            productUnits={this.state.productUnits}
            handleCloseQuantity={this.handleCloseQuantity}
            isMobile={this.props.isMobile}
          />
        </Model>}
        <style>
          {`
          .common{
            font-size: 22px;
            // // font-weight: 500;
          }

          .notAvailble {
            margin: 0;
            font-size: 16px;
          }

          .added_cartfav {
            margin-left: 40px;
            display: flex;
            align-items: center;
          }

          .confromslot {
            height: 35px;
            border: none;
            padding: 1px 15px;
            border-radius: 3px;
            font-size: 12px;
            width: auto;
            margin-top: 15px;
            color: ${WHITE_COLOR};
            background: ${THEME_COLOR};
          }

          .minus img{
            height: 15px;
            margin: auto;
          }

          .addBtn {
            background-color: #ffff;
            border-radius: 4px !important;
            color: ${THEME_COLOR};
            padding: 4px 0px !important;
            border: 1px solid ${THEME_COLOR} !important;
            font-size: 12px !important;
            //font-weight: 600;
            display: flex;
            width: 100%;
            align-items: center;
            justify-content: space-around;
          }

          .addBtn.focus, .addBtn:hover {
            outline: 0;
            box-shadow: none;
            color: ${THEME_COLOR};
          }

          .plus img{
            height: 15px;
            margin: auto;
          }

          .cartButtons_meat {
            box-shadow: rgba(0, 0, 0, 0.1) 0px 0px 2px 0px !important;
            border: 1px solid ${"#999"};
            border-radius: 12px;
            height: 2.1vw !important;
            width: 100% !important;
            background: ${WHITE_COLOR};
            margin: 0;
            color: ${THEME_COLOR};
          }

          .cartButtons_meat-mobile{
            box-shadow: rgba(0, 0, 0, 0.1) 0px 0px 2px 0px !important;
            border: 1px solid ${THEME_COLOR};
            border-radius: 12px;
            height: 29px !important;
            width: 100% !important;
            background: ${WHITE_COLOR};
            margin: 0;
            color: ${THEME_COLOR};
          }

          .cartButtons {
            display: flex;
            align-items: center;
            justify-content: space-around;
            border: 1px solid #999 !important;
            padding: 0px;
            border-radius: 25px !important;
            width: 100%;
            float: right;
            height: ${this.props.isMobile ? "30px" : "1.975vw"} ;
            margin-top: 10px;
          }
          
         .pluscard {
            position: absolute;
            left: 14px;
            top: 5px;
          }

         .minuscard {
            position: absolute;
            right: 10px;
            top: 5px;
          }

          .meat_qty {
            font-size: 16px;
            position: absolute;
            left: 50%;
            top: 2px;
          }
          .qty{
            color:black !important;
          }
         `}
        </style>
      </Wrapper>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    locale: state.locale,
    myCart: state.myCart,
    cartProducts: state.cartProducts,
    cartLoading: state.cartLoading,
    addCartProductId: state.addCartProductId,
  };
};

export default connect(mapStateToProps)(CartButtons);
