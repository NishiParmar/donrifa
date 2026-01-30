import React from "react";
import _JSXStyle from "styled-jsx/style";

// Content Components
import Context from "../context/context";
import Wrapper from "../hoc/wrapper";

// Material-UI Components
import { withStyles } from "@material-ui/core/styles";

// Imported Components
import dynamic from "next/dynamic";
const Header = dynamic(
  () => import("../containers/header/home-header"),
  {
    ssr: false,
  }
);
import ItemDetails from "../containers/cancel-order/item-details";
import CancelOrderStepper from "../containers/cancel-order/cancel-stepper";
import CartMobile from "./cart-mobile";
import NewMegaMenu  from "../containers/mega-menu/home-megaMenu";
// Actions
import { getCartAction } from "../redux/actions/cart/cart";

// Services
import {
  getOrderDetails,
  getCanellationReason,
} from "../services/order";

import { connect } from "react-redux";
import Router from "next/router";

import {
  MOBILE_SIZE,
  CROSS_ICON,
} from "../lib/config";
import {  getLocalStorage } from "../lib/session";
import SubFooter from "../components/subfooter/home-subFooter";
import Footerbottom from "../components/Footer/footer";
import CustomHead from "../components/html/head";
import { getMegaMenu } from "../services/menu";
import { SET_MEGA_MENU_DATA } from "../redux/actions/actionTypes";


const styles = (theme) => ({
  root: {
    display: "flex",
    flexWrap: "wrap",
  },
  formControl: {
    margin: 0,
    minWidth: 140,
  },
  selectEmpty: {
    marginTop: 0,
    border: "1px solid",
    textAlign: "center",
    height: "40px",
    borderRadius: "4px",
  },
});

class CancelOrder extends React.Component {
  state = {
    Product: "",
    labelWidth: 0,
    windowSize: 1200,
    menu: [],
  };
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
  componentDidMount() {
    this.props.dispatch(getCartAction());
    this.setState({
      header: JSON.parse(getLocalStorage("header")) || {},
      slugData: Router.query,
    });

    this.setCurrentWindowSize();
    this.handleOrderDetail(Router.query); // Get order Details API Call
    this.getCancellationReasonFunc(); // Get Reason API Call
    this.handleMegaMenu()

  }

  // Go to Order Page
  handleOrders = () => {
    window.location.href = "/profile/orders";
  };

  handleOrderDetail = (orderData) => {
    const { moid, poid } = orderData || {};

    getOrderDetails(moid)
        .then((data) => {
            let orderData = data.data.data;
            let selectedItemToCancel = {};
            let singleProductReturn = {};
            this.setState({ deliveryAddress: orderData.deliveryAddress, OrderData: orderData })
            if (poid) {
                orderData &&
                    orderData.storeOrders &&
                    orderData.storeOrders.map((storeOrder) => {
                        storeOrder.products &&
                            storeOrder.products.map((product, productIndex) => {
                                if (product.productOrderId == poid) {
                                    selectedItemToCancel = product;
                                    singleProductReturn = {
                                      ...storeOrder, product
                                  }
                                }
                            });
                    });

                this.setState({
                    selectedItemToCancel: selectedItemToCancel,
                    singleProductReturn: singleProductReturn,
                    masterOrderId: moid,
                    productOrderId: poid,
                });
            } else {
                this.setState({
                    masterOrderDetail: orderData.storeOrders,
                    masterOrderId: moid,
                    productOrderId: poid,
                });
            }
        })
        .catch((err) => {
        });
};

  // Get Reason API Call
  getCancellationReasonFunc = () => {
    getCanellationReason()
      .then((data) => {
        this.setState({
          cancelReasons:
            data && data.data && data.data.data ? data.data.data : [],
        });
      })
      .catch((err) => {
        this.setState({ cancelReasons: [] });
      });
  };

  setCurrentWindowSize = () => {
    this.setState({ windowSize: window.outerWidth });
  };

  handleChange = (event) => {
    this.setState({ [event.target.name]: event.target.value });
  };

  // update the window size in state
  handleResize = () => {
    this.setState({ windowSize: window.outerWidth });
  };

  render() {
    const {
      windowSize,
      selectedItemToCancel,
      cancelReasons,
      singleProductReturn,
      slugData,
      masterOrderDetail,
      masterOrderId,
      productOrderId,
      header,
      menu
    } = this.state;
    const { locale } = this.props;
    return (
      <Wrapper>
        <CustomHead />

        {windowSize > MOBILE_SIZE ? (
          <Wrapper>
            <Context.Provider value={{ locale: locale }}>
              {/* Header Module */}
              <Header
                ecomProduct={true}
                newEcom={true}
                ecomheader={header}
                menu={menu}
                // tabwidth={tabwidth}
              />
              <NewMegaMenu menu={menu} newEcom={true} />
              {/* Body Module */}
              <div className="pb-5 m-0 row justify-content-center Cart_Continer">
                <div className="pt-4 col-11">
                  <div className="row">
                    {/* Cancel Reasons Module */}
                    <div className="mt-3 col-8">
                      <CancelOrderStepper
                        cancelReasons={cancelReasons}
                        masterOrderId={masterOrderId}
                        productOrderId={productOrderId}
                        locale ={locale}
                      />
                      {/* <EmptyCart message={locale.emptyCart} /> */}
                    </div>

                    {/* Cancel Item Module */}
                    <div
                      className="mt-3 p-0 col-4"
                      style={{ position: "relative" }}
                    >
                      <div style={{ position: "sticky", top: "75px" }}>
                        <ItemDetails
                          selectedItemToCancel={selectedItemToCancel}
                          locale ={locale}
                          masterOrderDetail={masterOrderDetail}
                          // OrderData={this.state.OrderData ? this.state.OrderData?.sellers[0] :"" } 
                          storeName={slugData && slugData.productCancle ? selectedItemToCancel && selectedItemToCancel?.storeName : this.state.OrderData ? this.state.OrderData?.sellers?.[0].name :""}
                          OrderData={slugData && slugData.productCancle ? selectedItemToCancel && selectedItemToCancel : this.state.OrderData ? this.state.OrderData?.sellers[0] :"" }
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="col-1 pt-2 text-center">
                  <img
                    src={CROSS_ICON}
                    onClick={this.handleOrders}
                    className="ecom_close"
                    alt=""
                  ></img>
                </div>
              </div>

              {/* SubFooter Module */}
              <div className="pt-5">
                <SubFooter />
              </div>

              {/* Footer Module */}
              <Footerbottom />
            </Context.Provider>
          </Wrapper>
        ) : (
          <Wrapper>
            <Context.Provider value={{ locale: locale }}>
              <CartMobile />
            </Context.Provider>
          </Wrapper>
        )}

        <style jsx>
          {`
            .Cart_Continer {
              background: #f2f2f2;
              padding-top:64px;
            }

            .ecom_close {
              width: 15px;
              position: absolute;
              top: 50px;
              cursor: pointer;
            }

            .cart_box {
              background: #fff;
              box-shadow: 0px 1px 6px rgba(0, 0, 0, 0.1);
            }

            .cartpro_header h4 {
              font-size: 20px;
              font-weight: normal;
            }

            .cartpro_header p {
              font-size: 12px;
              color: #7b7b7b;
            }

            .cartpro_seller span:nth-child(1) {
              font-size: 14px;
              color: #7b7b7b;
              text-transform: uppercase;
            }

            .cartpro_seller span:nth-child(2) {
              font-size: 14px;
              color: #20296e;
            }

            .cart_empty {
              clear: both;
              font-size: 14px;
              cursor: pointer;
            }

            .cartPrice p {
              border-bottom: 1px solid #bababa;
              font-size: 18px;
              //font-weight: 600;
            }

            .cart_pricing p {
              color: #000000;
              font-size: 14px;
              // font-weight: 500;
              margin-bottom: 5px !important;
            }

            .cart_terms p {
              color: #979797;
              font-size: 12px;
            }
          `}
        </style>
      </Wrapper>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    megaMenu: state.megaMenu,
    selectedLang: state.selectedLang,
    locale: state.locale,
  };
};

export default connect(mapStateToProps)(withStyles(styles)(CancelOrder));
