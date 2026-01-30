import React from "react";
import dynamic from "next/dynamic";
import _JSXStyle from "styled-jsx/style";
import { connect } from "react-redux";
import Router from "next/router";
import Head from "next/head";
const CircularProgress = dynamic(() => import("@material-ui/core/CircularProgress"));
const ProductMobile = dynamic(() => import("../../pages/product-mobile"));
const ProductWeb = dynamic(() => import("../../pages/product-web"));
// Content Components
import Wrapper from "../../hoc/wrapper";

// Imported Components
import { getCookie, getLocalStorage } from "../../lib/session";
import CustomHead from "../../components/html/head";
import { MOBILE_SIZE, OG_IMAGE } from "../../lib/config";
import { RESIZE } from "../../listeners/listener";
class MainProductBody extends React.Component {
  state = {
    tabwidth: this.props.props.isMobileViewServer ? 570 : 1200,
    productLoading: true,
    isLoaded: true,
  };

  componentDidMount = async () => {
    const listners = await import('../../lib/eventManagement')
    const { pid, cpid } = Router.query || {};
    const { productDetail } = this.props.props;

    // this.getSellerDataFunc(pid, cpid); // Other Seller API Call
    this.setCurrentWindowSize(); // setup current window size on load
    this.handleSimilarProduct(cpid); // Similiar Product API Call

    const productName = productDetail?.data?.productData?.data?.[0]
        ? productDetail?.data?.productData?.data?.[0].productName
        : null;

    this.setState({
      header: JSON.parse(getLocalStorage("header")) ||{},
      footer: JSON.parse(getLocalStorage("footer")) ||{},
      pid: pid,
      cpid: cpid,
    });
    setTimeout(() => {
      this.setState({ isLoaded: false });
    }, 500);
    // attach event listeners
    listners.attachListener(window, RESIZE, this.handleResize);

    getCookie("UserRef")
      ? window.history.replaceState(
        window.history.state,
        "",
        `/product/${productName && productName
          .replace(/\//g, "-")
          .replace("0.5%", "")
          .replace("&", "")
          .replace("%", "")

          .replace("10%", "")
          .replace(/#/g, "%23")}?pid=${pid}`
          .replace(/%20/g, "")
          .replace(/,/g, "")
          .replace(/ /g, "-") +
        `&cpid=${cpid}&referralId=${getCookie("UserRef")}`
      )
      : "";

    window.scrollTo(0, 0);
  };

  // Similiar Product API Call
  handleSimilarProduct = async (cpid) => {
    const SessionService = await import("../../services/similar-product");
    SessionService.getSimilarProduct(cpid)    
      .then((data) => {
        this.setState({
          SimiarProduct: data?.data?.products || [],
          SimiarProductCount: data?.data?.penCount || "",
          productLoading: false,
        });
      })
      .catch((err) => {
        this.setState({
          SimiarProduct: [],
          SimiarProductCount: "",
          productLoading: false,
        });
      });
  };

  // Product API Call on Varient Change
  getDetailsData = async (childProductId, parentProductId) => {
    this.setState({
      apiCalling: true
    })
    const SessionService = await import("../../services/products");
    SessionService.getProductDetails(childProductId, parentProductId).then((data) => {
      console.log('on click merchandise',data)
      localStorage.setItem('merchandise',JSON.stringify(data))
      let pdpData = data?.data?.data ? data?.data?.data?.productData : {};
       console.log('on click merchandise',pdpData)
      this.setState(
        { latestProductDetail: pdpData, isBlurLoading: false, 
          apiCalling: false },
        () => {
          this.ProductModule.setupDefaultVariants(
            pdpData && pdpData.data && pdpData.data[0] ? pdpData.data[0] : []
          );
        }
      );
    }).catch((err) => {
      this.setState({
        apiCalling: false
      })
    });
  };

  getDetailedProductData = (data, parentProductId) => {
    this.setState({ isBlurLoading: true }, () => {
      this.getSellerDataFunc(data, parentProductId);
      this.getDetailsData(data, parentProductId);
    });
  };

  // Other Seller API Call
  getSellerDataFunc = async (pid, cpid) => {
    this.setState({
      apiCalling: true
    })
    const SessionService = await import("../../services/seller");
    SessionService.getSellerData(pid, cpid).then((data) => {
        let otherSellers = data?.data?.data?.[0]?.supplier;
        this.setState({ otherSellers: otherSellers || [], apiCalling: false });
      })
      .catch((err) => {
        this.setState({ otherSellers: [], apiCalling: false});
      });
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
    const {
      myCart,
      locale,
      cartProducts,
      userProfileData,
    } = this.props;
    const {
      tabwidth,
      latestProductDetail,
      isBlurLoading,
      SimiarProduct,
      productLoading,
      footer,
      isLoaded,
    } = this.state; 
    const { productData, review, substituteData } =
      productDetail && productDetail?.data ? productDetail.data : {};

    const latestProductData = latestProductDetail || productData;

    const productSeo =
      latestProductData && latestProductData?.data?.[0]?.productSeo?.title != ""
        ? latestProductData?.data?.[0]?.productSeo.title
        : productData?.data?.[0]?.productName;

    const productSeoDec =
        latestProductData?.data?.[0]?.productSeo &&
        latestProductData?.data?.[0]?.productSeo?.description != ""
        ? latestProductData?.data?.[0]?.productSeo?.description
        : productData?.data?.[0]?.detailDesc;

        const websiteSchema = {
      "@context": "https://schema.org",
      "@type": "WebSite",
      url: productData?.data?.[0]?.shareLink,
    };

    const productSchema = {
      "@context": "https://schema.org/",
      "@type": "Product",
      name: productSeo,
      image:
        productData?.data?.[0]?.images?.[0]?.extraLarge ||
        productData?.data?.[0]?.images?.[0]?.large ||
        productData?.data?.[0]?.images?.[0]?.medium ||
        OG_IMAGE,
      description: productSeoDec,
    };

    const breadcrumbSchema = {
      "@context": "https://schema.org/",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.meolaa.com/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Store",
          item: productData?.data?.[0]?.shareLink,
        },
      ],
    };


    return (
      <Wrapper>
       <Head>
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{
      __html: JSON.stringify(websiteSchema),
    }}
  />

  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{
      __html: JSON.stringify(productSchema),
    }}
  />

  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{
      __html: JSON.stringify(breadcrumbSchema),
    }}
  />
</Head>

        <CustomHead
          ogTitle={productSeo}
          ogImage={
              productData?.data?.[0]?.images
              ? productData?.data?.[0]?.images?.[0]?.extraLarge ||
              productData?.data?.[0]?.images[0]?.large ||
              productData?.data?.[0]?.images[0]?.medium
              : OG_IMAGE
          }
          title={productSeo}
          description={productSeoDec && productSeoDec?.substring(0,150)}
          url={productData?.data?.[0]?.shareLink}
          brandName={productData?.data?.[0]?.brandName}
        />

        {tabwidth > MOBILE_SIZE ? (
          <Wrapper>              
            {/* Body Module */}
            <ProductWeb
              onRef={(ref) => (this.ProductModule = ref)}
              productDetail={latestProductData}
              getDetailedProductData={this.getDetailedProductData}
              apiCalling={this.state.apiCalling}
              reviewData={review}
              substituteData={substituteData && substituteData.data}
              handleAuthOpen={this.handleAuthOpen}
              myCart={myCart}
              cartProducts={cartProducts}
              isBlurLoading={isBlurLoading}
              SimiarProduct={SimiarProduct}
              footer={footer}
              cpid={this.state.cpid}
              pid={this.state.pid}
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
          <ProductMobile
            onRef={(ref) => (this.ProductModule = ref)}
            productDetail={latestProductData}
            getDetailedProductData={this.getDetailedProductData}
            reviewData={review}
            cartProducts={cartProducts}
            myCart={myCart}
            userProfileData={userProfileData}
            locale={locale}
            dispatch={dispatch}
            otherSellers={[]}
            handleAuthOpen={this.handleAuthOpen}
            SimiarProduct={SimiarProduct}
            productLoading={productLoading}
            cpid={this.state.cpid}
            pid={this.state.pid}
          />
        )}

        <style jsx>
          {`
            .supermarket_space {
              margin-bottom: 15px;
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
    cartProducts: state.cartProducts,
    myCart: state.myCart,
    userProfileData: state.userProfileData,    
    selectedLang: state.selectedLang,
  };
};

export default connect(mapStateToProps)(MainProductBody);
