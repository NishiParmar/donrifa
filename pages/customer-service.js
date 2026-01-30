import React, { Component } from "react";
import { connect } from "react-redux";
import CustomHead from "../components/html/head";

// context component
import Context from "../context/context";

// wrapping component
import Wrapper from "../hoc/wrapper";

import {
  getFAQ_Data,
  getConfigNewData,
  getConfigOrderData,
  getConfigPaymentsData,
  getConfigReturnsData,
} from "../services/custServices";

// Imported Components
import dynamic from "next/dynamic";
const Header = dynamic(
  () => import("../containers/header/home-header"),
  {
    ssr: false,
  }
);
import SubFooter from "../components/subfooter/home-subFooter";
import Footerbottom from "../components/Footer/footer";
import CustomerServiceIndex from "../containers/CustomerServices/index";
import CircularProgress from "@material-ui/core/CircularProgress";
import { RESIZE } from "../listeners/listener";
import { attachListener, removeListener } from "../lib/eventManagement";
import { getCartAction } from "../redux/actions/cart/cart";
import { getUserProfile } from "../redux/actions/profile/profile";
import { getCookie, getLocalStorage } from "../lib/session";
import { MOBILE_SIZE } from "../lib/config";
import { getMegaMenu } from "../services/menu";
import NewMegaMenu  from "../containers/mega-menu/home-megaMenu";
// import FrequentlyAskedQuestions from "./faq";
import { detectDevice } from "../lib/platform/detect-device";
import { SET_MEGA_MENU_DATA } from "../redux/actions/actionTypes";
import { isUserLoggedIn } from "../lib/user-actions/isUserLoggedIn";
class CustomerService extends Component {
  static async getInitialProps(ctx) {
    let pageUrl = ctx.ctx.asPath.split("/").splice(-1)[0]?.split("-")?.splice(-1)[0]
    let isMobileViewServer = detectDevice(ctx.ctx); //returns boolean, true for mobile view.
    return {
      isMobileViewServer: Boolean(isMobileViewServer),
      pageUrl
    };
  }

  state = {
    FaqData: [],
    TermsData: [],
    OrderData: {},
    PaymentData: {},
    ReturnsData: {},
    loading: true,
    isMobileView: this.props.isMobileViewServer,
    windowSize: this.props.isMobileViewServer ? 570 : 1200
  };

  constructor(props) {
    super(props);
    this.handleChange();
  }
  handleChange = () => {
    const { pageUrl } = this.props;
    let pageContent;
    switch (pageUrl) {
      case "refund":
        pageContent = "Return and Refund policy. Find more information on our return and refund policy for personal care, fashion, home and baby care. Click here for more information."
        break;

      case "orders":
        pageContent = "Our return policy, click here to know about your returns. Tracking your order. Delivery and delivery charges. Estimated delivery time. Delivery by pin code.";
        break;

      case "FAQ":
        pageContent = "Frequently Asked Questions. Get all your queries answered by Meolaa. Account and Order FAQ’s. Return and Cancellation FAQ’s. Reward FAQ’s. Shipping FAQ’s"
        break;

      case "Policy":
        pageContent = "This Privacy Policy describes how Meolaa will collect, use, share or otherwise process your personal information through its website, its mobile application, and m-site."
        break;

      case "Conditions":
        pageContent = "Meolaa reserves the right to refuse access to the website, terminate accounts, and remove or edit content without notice to the end-users. More about Privacy."
        break;

      default:
        pageContent = "";
    }
    return pageContent
  }
  handleChangeTitle = () => {
    const { pageUrl } = this.props;
    let pageContent;
    switch (pageUrl) {
      case "refund":
        pageContent = "Return & Refund Policy"
        break;

      case "orders":
        pageContent = "Orders and Shipping Policy"
        break;

      case "FAQ":
        pageContent = "FAQs on Customer Support"
        break;

      case "Policy":
        pageContent = "Privacy Policy"
        break;

      case "Conditions":
        pageContent = "Terms & Conditions"
        break;

      default:
        pageContent = ""
    }
    return pageContent
  }
  handleChangeOgTitle = () => {
    const { pageUrl } = this.props;
    let pageContent;
    switch (pageUrl) {
      case "refund":
        pageContent = "Everything You Can Know About Returns and Refunds - Meolaa"
        break;

      case "orders":
        pageContent = "Orders and Shipping Protocols for Brands & End User - Meolaa"
        break;

      case "FAQ":
        pageContent = "FAQs That Lets Us Understand Your Concerns Better - Meolaa"
        break;

      case "Policy":
        pageContent = "We don't Misuse Your Information Privacy Policy - Meolaa"
        break;

      case "Conditions":
        pageContent = "Terms and Conditions on Payments End User Agreement - Meolaa"
        break;

      default:
        pageContent = ""
    }
    return pageContent
  }

  componentDidMount() {
    attachListener(window, RESIZE, this.handleResize);
    if(isUserLoggedIn() && getCookie('uid')){
      this.props.dispatch(getCartAction());
      this.props.dispatch(getUserProfile()); 
    }
   //  Get Profile Action
    const { pageUrl } = this.props;
    this.setCurrentWindowSize();
    if(pageUrl === "FAQ"){
      this.handleFaqData(); // Faq API Call
    }
    if(pageUrl === "Conditions" || pageUrl === "Policy"){
      this.handleTermsData();
    } // Terms API Call
    if(pageUrl === "orders"){
      this.handleOrderData(); // Order API Call
    }

    if(pageUrl === "security"){
      this.handlePaymentData(); // Payment API Call
    }

    if(pageUrl === "refund"){
      this.handleReturnsData(); // Returns API Call
    }
    this.handleMegaMenu();
    if( getLocalStorage("header") != undefined && getLocalStorage("header") != "undefined"){
      this.setState({
        header: getLocalStorage("header") ? JSON.parse(getLocalStorage("header")) : {},
      });
    }
   
  }

  // remove resources in this life cycle
  componentWillUnmount = () => {
    removeListener(window, RESIZE, this.handleResize);
  };

  // Faq API Call
  handleFaqData = () => {
    getFAQ_Data()
      .then((res) => {
        this.setState({ FaqData: res.data.data, loading: false, FaqBanner: res?.data?.bannerImages });
      })
      .catch((err) => {
        this.setState({ FaqData: [] });
      });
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

  // Terms & Privacy API Call
  handleTermsData = () => {
    getConfigNewData()
      .then((res) => {
        this.setState({ TermsData: res.data.data, loading: false });
      })
      .catch((err) => {
        this.setState({ TermsData: [], loading: false });
      });
  };

  // Order API Call
  handleOrderData = () => {
    getConfigOrderData()
      .then((res) => {
        this.setState({ OrderData: res.data.data, loading: false });
      })
      .catch((err) => {
        this.setState({ OrderData: {}, loading: false });
      });
  };

  // Payment API Call
  handlePaymentData = () => {
    getConfigPaymentsData()
      .then((res) => {
        this.setState({ PaymentData: res.data.data, loading: false });
      })
      .catch((err) => {
        this.setState({ PaymentData: {}, loading: false });
      });
  };

  // Returns API Call
  handleReturnsData = () => {
    getConfigReturnsData()
      .then((res) => {
        this.setState({ ReturnsData: res.data.data, loading: false });
      })
      .catch((err) => {
        this.setState({ ReturnsData: {}, loading: false });
      });
  };

  handleResize = () => {
    this.setState({ windowSize: window.outerWidth });
  };

  setCurrentWindowSize = () => {
    this.setState({ windowSize: window.outerWidth });
  };

  render() {
    const { locale } = this.props;
    const {
      FaqData,
      TermsData,
      OrderData,
      PaymentData,
      ReturnsData,
      loading,
      menu,
      windowSize,
      header,
      isMobileView
    } = this.state;
    return (
      <Context.Provider value={{ locale: locale }}>
        {windowSize < MOBILE_SIZE ? (
          <div>
            <CustomerServiceIndex
              FaqData={FaqData}
              windowSize={windowSize}
              FaqBanner={this.state.FaqBanner}
              TermsData={TermsData}
              OrderData={OrderData}
              PaymentData={PaymentData}
              ReturnsData={ReturnsData}
              isMobileView={isMobileView}
              handleChangeTitle={this.handleChangeTitle()}
            />
          </div>
        ) : (
          <Wrapper>
            <CustomHead
              description={this.handleChange()}
              title={this.handleChangeTitle()}
              ogTitle={this.handleChangeOgTitle()}
            />

            {loading ? (
              <div
                className="position-absolute col-12 d-flex justify-content-center align-items-center"
                style={{ height: "100vh" }}
              >
                <CircularProgress />
              </div>
            ) : (
              <Wrapper>
                <Header
                  profile={true}
                  HomeBtn={true}
                  newEcom={true}
                  ecomheader={header}
                  tabwidth={windowSize}
                  menu={menu}
                  userProfileData={this.props.userProfileData}
                />
                <NewMegaMenu menu={menu} newEcom={true} />
                {/* Body Module */}
                <div style={{ marginTop: "12px" }}>
                  <CustomerServiceIndex
                    FaqData={FaqData}
                    FaqBanner={this.state.FaqBanner}
                    TermsData={TermsData}
                    OrderData={OrderData}
                    PaymentData={PaymentData}
                    ReturnsData={ReturnsData}
                    handleChangeTitle={this.handleChangeTitle()}
                  />
                </div>
                <SubFooter />
                <Footerbottom />
              </Wrapper>
            )}
          </Wrapper>
        )}
      </Context.Provider>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    megaMenu: state.megaMenu,
    selectedLang: state.selectedLang,
    locale: state.locale,
    cartProducts: state.cartProducts,
    userProfileData: state.userProfileData,
  };
};

export default connect(mapStateToProps)(CustomerService);
