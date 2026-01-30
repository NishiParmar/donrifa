import React from "react";
import Zoom from "react-reveal/Zoom";
import _JSXStyle from "styled-jsx/style";
import { connect } from "react-redux";
import Context from "../../../context/context";
import Image from "../../../components/image/image";
import { PLUS, THEME_COLOR } from "../../../lib/config";
import Wrapper from "../../../hoc/wrapper";
import Authmodals from "../../authmodals/index";
import Model from "../../../components/model/model";
import MainDrawer from "../../../components/Drawer/Drawer";
import {
  isCannbisFlow,
  isPharmacy,
  isSuperMarket,
  isLiquorFlow,
  isMeatFlow,
  isRetailMall,
} from "../../../lib/flow-manager/flow-detection";
// Actions
import { addToCartAction } from "../../../redux/actions/cart/cart";
import Snackbar from "../../../components/snackbar-new/snackbar";
import { manageUserCart } from "../../../lib/cart/cart-operation";
import { getCookie } from "../../../lib/session";
import { analytics_addToCart } from "../../../components/Pixel/Google-Analytics";
class AddCartButton extends React.Component {
  state = {
    vertical: "",
    CartError: false,
    ShowBtn: false,
    authLogin: false,
    themeColor: "",
  };

  componentDidMount() {
    this.setState({
      ShowBtn: true,
      themeColor: THEME_COLOR,
    });
  }

  

  // ADD TO CART Module
  addToCart = (event, operationType, product, myCart, newQty, callback) => {
    event.preventDefault();
    event.stopPropagation();

    analytics_addToCart(product);

    // this.props.updateCartAlreadyData
    //   ? this.setState({ CartError: true })
    //   : this.setState({ CartError: false });

    let finalQty =
      product.mouData && product.mouData.mouQty ? product.mouData.mouQty : 1;

    manageUserCart(event, operationType, product, myCart, finalQty, callback);
  };

  // Close Cart Model
  handleCartClose = () => {
    this.setState({ CartError: false });
  };

  // Function to open a Model
  handleClickOpen = (event) => {
    event.stopPropagation();
    event.preventDefault();
    if (this.props.isMobile) {
      this.LoginDrawerClose();
    } else {
      this.handleAuthOpen();
    }
  };

  // Function to close a Model
  handleClose = () => {
    this.setState({ open: false });
  };

  LoginDrawerClose = () => {
    this.setState({ authLogin: !this.state.authLogin });
  };

  // Function to open a Model
  handleAuthOpen = () => {
    this.AuthRef.openAuthmodal();
  };

  // Function to close a Model
  handleAuthClose = () => {
    this.AuthRef.closeAuthmodal();
  };

  // Function for the Notification (Snakbar)
  handleSnackbarClose = (reason) => {
    if (reason === "clickaway") {
      return;
    }
    this.setState({ open: false });
  };

  render() {
    const {
      product,
      cartProducts,
      myCart,
      userProfileData,
      Meatflow,
      isMobile,
    } = this.props;
    return (
      <Wrapper>
        <Context.Consumer>
          {(context) => {
            return userProfileData && userProfileData.name ? (
              this.state.ShowBtn ? (
                <div
                  className="addBtnSec"
                  onClick={(event) =>
                    this.addToCart(
                      event,
                      0,
                      product,
                      myCart,
                      1,
                      this.props.dispatch
                    )
                  }
                  title={context.locale.addToCart}
                >
                  {isMeatFlow() ? (
                    <button
                      className={`${
                        this.props.isMobile
                          ? "plp_addcart-mobile"
                          : "plp_addcart"
                      }`}
                    >
                      ADD TO CART
                    </button>
                  ) : isMobile ? (
                    <button className="btn btn-default addBtn form-control">
                      <span>Add</span>
                    </button>
                  ) : (
                    <div className="btnContainer">
                      <Image src={PLUS} priority/>
                    </div>
                  )}
                </div>
              ) : (
                ""
              )
            ) : (
              <div
                className={`addBtnSec ${!isMobile ? "col-12" : ""} text-right`}
                title={context.locale.addToCart}
                onClick={
                  isRetailMall()
                    ? (event) =>
                        this.addToCart(
                          event,
                          0,
                          product,
                          myCart,
                          1,
                          this.props.dispatch
                        )
                    : this.handleClickOpen
                }
              >
                {isMeatFlow() ? (
                  <button
                    className={`${
                      this.props.isMobile ? "plp_addcart-mobile" : "plp_addcart"
                    }`}
                  >
                    ADD TO CART
                  </button>
                ) : isMobile ? (
                  <button
                    className="btn btn-default addBtn form-control"
                    onClick={this.LoginDrawerClose}
                  >
                    <span>Add</span>
                  </button>
                ) : isMobile ? (
                  <button
                    className="btn btn-default addBtn form-control"
                    onClick={this.LoginDrawerClose}
                  >
                    <span>Add</span>
                  </button>
                ) : (
                  <div className="btnContainer">
                    <Image src={PLUS} priority/>
                  </div>
                )}
              </div>
            );
          }}
        </Context.Consumer>

        <Authmodals onRef={(ref) => (this.AuthRef = ref)} />

        {/* Snakbar Module */}
        <Snackbar
          type={this.state.variant}
          message={this.state.usermessage}
          open={this.state.open}
          onClose={this.handleSnackbarClose}
        />

        <MainDrawer open={this.state.authLogin} onClose={this.LoginDrawerClose}>
          <Authmodals
            IsMobile={this.props.isMobile}
            MobileView={this.props.isMobile}
            MobileClose={this.LoginDrawerClose}
          />
        </MainDrawer>

        {/* Error Show Single Store item in Cart */}
        <Model open={this.state.CartError} onClose={this.handleCartClose}>
          <div className="Chart_cotainer">
            <div className="col-12 text-center py-3">
              <h5 className="sucess_text">Single store Item allow in cart.</h5>
              <button onClick={this.handleCartClose} className="email_close">
                Close
              </button>
            </div>
          </div>
        </Model>

        <style jsx>{`
          .addBtnSec {
            width: 100% !important;
          }
          .sucess_text {
            font-size: 17px;
            font-weight: 400;
          }

          .addBtn {
            background-color: #ffff;
            border-radius: 4px !important;
            color: ${this.state.themeColor};
            padding: 4px 0px !important;
            border: 1px solid ${this.state.themeColor} !important;
            font-size: 12px !important;
            //font-weight: 600;
            display: flex;
            align-items: center;
            justify-content: space-around;
          }

          .plp_addcart {
            box-shadow: rgba(0, 0, 0, 0.1) 0px 0px 2px 0px;
            border: 1px solid ${THEME_COLOR};
            border-radius: 12px;
            height: 2.1vw;
            color: ${THEME_COLOR};
            width: 100%;
            margin-top: 15px;
            background: #fff;
            margin: 0;
          }
          .plp_addcart-mobile {
            box-shadow: rgba(0, 0, 0, 0.1) 0px 0px 2px 0px;
            border: 1px solid ${THEME_COLOR};
            border-radius: 12px;
            height: 25px;
            color: ${THEME_COLOR};
            width: 100%;
            margin-top: 15px;
            background: #fff;
            margin: 0;
          }
          .email_close {
            border: 1px solid ${THEME_COLOR};
            background: #fff;
            padding: 6px;
            width: 35%;
            color: ${THEME_COLOR};
            margin-top: 10px;
            // font-weight: 500;
          }
        `}</style>
      </Wrapper>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    locale: state.locale,
    myCart: state.myCart,
    cartProducts: state.cartProducts,
    userProfileData: state.userProfileData,
    updateCartAlreadyData: state.updateCartAlreadyData,
  };
};

export default connect(mapStateToProps)(AddCartButton);
