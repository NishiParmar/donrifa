import React from "react";
import dynamic from "next/dynamic";

import { withRouter } from "next/router";
import { connect } from "react-redux";

import { detectDevice } from "../../lib/platform/detect-device";
import { getCookie, getCookiees, getLocalStorage } from "../../lib/session";

import Wrapper from "../../hoc/wrapper";
import Context from "../../context/context";
import { WHITE_COLOR } from "../../lib/config";
import { getUrlSlugs } from "../../lib/url/getSlugs";
import { getEmirateRegion } from "../../services/generic";
import { getOrderSplitDetails } from "../../services/order";
const Header = dynamic(() => import("../../containers/header/home-header"));
const NewMegaMenu = dynamic(() => import("../../containers/mega-menu/home-megaMenu"));
const OrderDetailsEntries = dynamic(() => import("../../containers/user-profile/orders/order-entries-details"),{ ssr: false });
class OrderEntiresDetails extends React.Component {
  state = {
    Loader: false,
  };

  static async getInitialProps(ctx) {
    let tokenFromAPI;
    if (!getCookiees("token", ctx.ctx.req)) {
      const guestSignInData = await initGuestData(ctx.ctx); // get the token data from guest/signIn api

      tokenFromAPI = guestSignInData && guestSignInData.data && guestSignInData.data.token ? guestSignInData.data.token.accessToken : "";
    }
    let isMobileViewServer = detectDevice(ctx.ctx);

    return {
      token,
      isMobileViewServer: Boolean(isMobileViewServer),
    };
  }
  componentDidMount = () => {
    let slugData = getUrlSlugs();

    if (slugData && slugData.length == 2) {
      const productIdArray = slugData?.[1] && slugData?.[1].split("-");
      productIdArray[0] == "POID" && this.handleProductOrderDetails(slugData?.[1]);
    }
    this.setState({
      header: JSON.parse(getLocalStorage("header")) || {},
      footer: JSON.parse(getLocalStorage("footer")) || {},
      Loader: true,
    });
  };

  // If product Id passed then call this Function
  handleProductOrderDetails = (productOrderId) => {
    getOrderSplitDetails(productOrderId)
      .then((data) => {
        const { orderStatus } = data.data.data;
        this.setState({
          selectedOrder: data.data.data,
          shown: false,
          orderDetails: data.data.data,
          orderTrackingData: orderStatus,
          billingEmiratesRegionId: data.data.data?.billingAddress?.emiratesRegionId,
          deliveryEmiratesRegionId: data.data.data?.deliveryAddress?.emiratesRegionId,
          Loader: false,
        });
      })
      .catch((err) => {
        this.setState({ failedFetching: true, selectedOrder: [], noOrderDetails: true, Loader: false });
      });
  };

  handleGetBillinAdressRegion = (emiratesCityId) => {
    let payload = {
      emirateId: emiratesCityId,
    };
    getEmirateRegion(payload).then((data) => {
      this.setState({ emirateBillinAdressRegion: data?.data?.data });
    });
  };

  handleGetDliveryAddressRegion = (emiratesCityId) => {
    let payload = {
      emirateId: emiratesCityId,
    };
    getEmirateRegion(payload).then((data) => {
      this.setState({ emirateDliveryAddressRegion: data?.data?.data });
    });
  };

  render() {
    const { locale } = this.props;
    const { header, slugData, Loader } = this.state;

    return (
      <Wrapper>
        <Context.Provider value={{ locale: this.props.locale }}>
          <Header
            slugData={slugData}
            //   ecomProduct={true}
            newEcom={true}
            ecomheader={header}
            //   tabwidth={tabwidth}
            //   menu={menu}
          />

          {/* Mega Menu Module */}
          <NewMegaMenu newEcom={true} />

          {/* ProductList */}
          <OrderDetailsEntries Loading={Loader} orderDetails={this.state.orderDetails} selectedOrder={this.state.selectedOrder} locale={locale}/>

          {/* SubFooter Module */}
          {/* <div className="pt-5">
              <HomeSubFooter  show={true} />
            </div> */}

          {/* Footer Module */}
          {/* <Footerbottom /> */}
        </Context.Provider>

        <style jsx>{`
          .mobileView .slick-arrow {
            display: none !important;
          }

          .ecom_text {
            font-size: 0.856vw;
            padding-bottom: 5px;
          }

          .sticky-mobile-header {
            // position: sticky;
            top: 0;
            z-index: 99;
            background: ${WHITE_COLOR};
            overflow-x: hidden;
            margin-bottom: 1px;
          }

          :global(.content-css br) {
            display: none;
          }

          :global(.content-css span) {
            padding: 0px 1px;
          }

          :global(.content-css span:first-child) {
            padding: 0px !important;
          }

          .title {
            margin: 0;
            font-size: 16px;
            //font-weight: 700;
          }

          :global(.mobile_loading > div > div){
            padding : 0px !important;
          }
          :global(.mobile_view > div){
            padding : 0px !important;
          }
          :global(.mobile_loadingAnother > div){
            margin-bottom: 0px !important;
          }
          :global(.mobile_loadingAnother){
            margin-right: 10px;
            margin-left: 10px;
            margin-top: 0;
            margin-bottom: 15px;
          }
          .filterContainer {
            box-shadow: 1px 1px 5px 1px rgba(0, 0, 0, 0.3);
            padding: 15px 0px;
          }

          .filterContainer :global(.filterIcons) {
            height: 14px;
            margin: 0 8px;
          }
          .productListHeader{
            padding-left: 31px;
            padding-top: 46px;
          }
          .stick_header {
            position: sticky;
            top: 0;
            z-index: 100;
            background: white;
          }
          :global(.shop_icon) {
            width: 90px;
            height: auto;
            padding-left: 10px;
          }

          .filterName {
            margin: 0;
            font-size: 18px;
          }

          .productHeader_desc {
            // padding-top: ${getCookie("catId") ? "8.427vw" : "8.427vw"};
            //  padding-top: ${getCookie("catId") ? "150px" : "110px"};
             padding-top: ${getCookie("catId") ? "110px" : "110px"};
          }

          .category_name {
            font-size: 1.317vw;
            //font-weight: 600;
          }
        `}</style>
      </Wrapper>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    selectedLang: state.selectedLang,
    locale: state.locale,
    userProfileData: state.userProfileData,
    cartProducts: state.cartProducts,
    myCart: state.myCart,
    megaMenuData: state.megaMenu,
  };
};

export default connect(mapStateToProps)(withRouter(OrderEntiresDetails));
