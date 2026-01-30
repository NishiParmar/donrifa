import React from "react";
import dynamic from "next/dynamic";
import _JSXStyle from "styled-jsx/style";
import { connect } from "react-redux";
import Router from "next/router";
import Head from "next/head";
const CircularProgress = dynamic(() => import("@material-ui/core/CircularProgress"));
const ProductRaffeles = dynamic(() => import("../../pages/product-raffles-details"));
const ProductRaffelesMobile = dynamic(() => import("../../pages/product-raffles-mobile"));

// Content Components
import Wrapper from "../../hoc/wrapper";

// Imported Components
import { getCookie, getLocalStorage } from "../../lib/session";
import CustomHead from "../../components/html/head";
import { MOBILE_SIZE, OG_IMAGE } from "../../lib/config";
import { RESIZE } from "../../listeners/listener";
class MainRafflesDetails extends React.Component {
  state = {
    tabwidth: this.props.props.isMobileViewServer ? 570 : 1200,
    productLoading: true,
    isLoaded: true,
    header: null,
    footer: null,
    pid: null,
    cpid: null
  };

  componentDidMount = async () => {
    const listners = await import('../../lib/eventManagement')
    const { pid, cpid } = Router.query || {};
    const { productDetail } = this.props.props;
    this.setCurrentWindowSize(); // setup current window size on load

    // Safely parse localStorage data
    try {
      const headerData = getLocalStorage("header");
      const footerData = getLocalStorage("footer");

      this.setState({
        header: headerData ? JSON.parse(headerData) : null,
        footer: footerData ? JSON.parse(footerData) : null,
        pid: pid || null,
        cpid: cpid || null
      });
    } catch (error) {
      console.error('Error parsing localStorage data:', error);
      this.setState({
        header: null,
        footer: null,
        pid: pid || null,
        cpid: cpid || null
      });
    }

    setTimeout(() => {
      this.setState({ isLoaded: false });
    }, 500);

    // attach event listeners
    listners.attachListener(window, RESIZE, this.handleResize);
    window.scrollTo(0, 0);
  };
  
  setCurrentWindowSize = () => { // this remains
    this.setState({ tabwidth: window.outerWidth });
  };

  // remove resources in this life cycle
  componentWillUnmount = async () => {
    const listners = await import('../../lib/eventManagement')
    listners.removeListener(window, RESIZE, this.handleResize);
  };

  // update the window size in state
  handleResize = () => {
    this.setState({ tabwidth: window.outerWidth });
  };

  // Function to open a Model
  handleAuthOpen = () => {
    this.AuthRef.openAuthmodal();
  };

  render() {
    const {
      productDetail,
      dispatch,
    } = this.props.props;
    const {timer} = this.props;
    const {
      myCart,
      locale,
      cartProducts,
      userProfileData,
    } = this.props;
    const {
      tabwidth,
      isBlurLoading,
      SimiarProduct,
      productLoading,
      footer,
      isLoaded,
    } = this.state;
    return (
      <Wrapper>
        
        <CustomHead
          ogTitle={productDetail?.data?.raffleCategory?.[0]?.categoryName}
          ogImage={productDetail?.data?.image?.[0]?.medium || OG_IMAGE}
          title={productDetail?.data?.campaignTitle}
          brandName={productDetail?.data?.productName}
        />
        {tabwidth > MOBILE_SIZE ? (
          <Wrapper>              
            <ProductRaffeles
             productDetail ={productDetail}
             timer={timer}
            />
          </Wrapper>
        ) : isLoaded ? (
          <div
            className="position-absolute col-12 d-flex justify-content-center align-items-center"
            style={{ height: "100vh" }}
          >
            <CircularProgress />
          </div>
        ) : (
          <ProductRaffelesMobile
              productDetail ={productDetail}
              timer={timer}
              myCart={this.props.myCart}
          />
        )}
      </Wrapper>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    locale: state.locale,
    cartProducts: state.cartProducts,
    myCart: state.myCart,
    userProfileData: state.userProfileData,    
    selectedLang: state.selectedLang,
  };
};

export default connect(mapStateToProps)(MainRafflesDetails);
