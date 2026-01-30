import React from "react";
import _JSXStyle from "styled-jsx/style";
import { connect } from "react-redux";
import Head from "next/head";
import NewMegaMenu  from "../containers/mega-menu/home-megaMenu";
// Content Components
import Context from "../context/context";

// Wrapper Components
import Wrapper from "../hoc/wrapper";

// Imported  Components
// import Header from "../components/NewService/header";
import CustomHead from "../components/html/head";
import SubFooter from "../components/subfooter/home-subFooter";
import Footerbottom from "../components/Footer/footer";
import JoinAsSellerPage from "../containers/join-as-seller-new";
import Header from "../containers/header/header";
import { getAppConfig } from "../redux/actions/config/config";
import { getMyIP } from "../lib/platform/user-platform-data";
import { getLocalStorage } from "../lib/session";
import { getMegaMenu } from "../services/menu";
import { SET_MEGA_MENU_DATA } from "../redux/actions/actionTypes";
class JoinAsSeller extends React.Component {
  state = {
    materialUI: false,
  };

  componentDidMount() {
    this.setState({
      materialUI: true,
    });
    this.props.dispatch(getAppConfig());

    this.setState({
      header: JSON.parse(getLocalStorage("header")) || {},
    });


    this.handleGetMegaMenu(); // Mega Menu API Call

    let myIp = getMyIP();
    this.setState({ userip: myIp && myIp });
  }
  handleGetMegaMenu = () => {
    if(this.props.megaMenu && this.props.megaMenu.length > 0){
      this.setState({
        menu: this.props.megaMenu,
      });
    } else {
      getMegaMenu()
        .then((data) => {
          let response = data && data.data && data.data.data;
          this.props.dispatch({type: SET_MEGA_MENU_DATA, data: response});
          this.setState({
            menu: response,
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
    const { materialUI } = this.state;
    const { appConfig } = this.props;
    const { contactUs } = appConfig ? appConfig : [];
    const {
      ContactAddress,
      Contactdata,
      loading,
      isFormValid,
      isMobileView,
      menu,
      header,
      windowSize,
    } = this.state;
    return (
      <Wrapper>
        <Head>
          <link rel="stylesheet" href="/css/other/phone-input.css" />

          <link
            rel="stylesheet"
            type="text/css"
            href="https://cdnjs.cloudflare.com/ajax/libs/antd/4.4.3/antd.css"
          />

          <script
            async
            src="https://cdnjs.cloudflare.com/ajax/libs/cropperjs/1.5.6/cropper.min.js"
          ></script>
          <link
            rel="stylesheet"
            href="https://cdnjs.cloudflare.com/ajax/libs/cropperjs/1.5.6/cropper.min.css"
          />
        </Head>

        <CustomHead
          description={"Join as a brand and sell on Meolaa. Join Meolaa by filling your brands personal information, general information, contact details and company information."}
          title={"Become A Fashion Seller. Grow Your Brand on Meolaa."}
          ogTitle={"Be Part of A Community Join Us As A Seller - Meolaa"}
        />

        {materialUI ? (
          <Context.Provider value={{ locale: this.props.locale }}>
            {/* <Header
              userProfileData={this.props.userProfileData}
              cartProducts={this.props.cartProducts}
              Store={true}
            /> */}
            {/* <h1 style={{display:"none"}}> Become A Fashion Seller. Grow Your Brand on Meolaa.</h1> */}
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
            {/* Join As Seller Page */}
            <JoinAsSellerPage />

            {/* SubFooter Module */}
            <SubFooter />

            {/* Footer Module */}
            <Footerbottom />
          </Context.Provider>
        ) : (
          ""
        )}
        <style jsx>
          {`
            :global(.inputControlGroup .intl-tel-input input){
              // top: -32px !important;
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
    appConfig: state.appConfig,
    cartProducts: state.cartProducts,
    userProfileData: state.userProfileData,
  };
};

export default connect(mapStateToProps)(JoinAsSeller);
