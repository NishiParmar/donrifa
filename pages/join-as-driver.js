import React from "react";
import _JSXStyle from "styled-jsx/style";
import { connect } from "react-redux";
import Head from "next/head";

// Content Components
import Context from "../context/context";

// Wrapper Components
import Wrapper from "../hoc/wrapper";

// Imported  Components
// import Header from "../components/NewService/header";
import CustomHead from "../components/html/head";
import SubFooter from "../components/subfooter/home-subFooter";
import Footerbottom from "../components/Footer/footer";
import JoinAsDriverPage from "../containers/join-as-driver-page";

class JoinAsDriver extends React.Component {
  state = {
    driverLoading: false,
  };

  componentDidMount() {
    this.setState({
      driverLoading: true,
    });
  }

  render() {
    const { driverLoading } = this.state;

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
        </Head>

        <CustomHead />

        {driverLoading ? (
          <Context.Provider value={{ locale: this.props.locale }}>
            {/* <Header
              userProfileData={this.props.userProfileData}
              cartProducts={this.props.cartProducts}
              Store={true}
            /> */}

            {/* Join As Seller Page */}
            <JoinAsDriverPage />

            {/* SubFooter Module */}
            <SubFooter />

            {/* Footer Module */}
            <Footerbottom />
          </Context.Provider>
        ) : (
          ""
        )}
      </Wrapper>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    selectedLang: state.selectedLang,
    locale: state.locale,
    appConfig: state.appConfig,
    cartProducts: state.cartProducts,
    userProfileData: state.userProfileData,
  };
};

export default connect(mapStateToProps)(JoinAsDriver);
