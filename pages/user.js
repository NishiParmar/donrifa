import React from "react";
import { connect } from "react-redux";
import _JSXStyle from "styled-jsx/style";
import Head from "next/head";

// Re-usable Components
import Context from "../context/context";
import { MOBILE_SIZE } from "../lib/config";

// IMported Components
import AuthModals from "../containers/authmodals/index";

class Index extends React.Component {
  render() {
    // isCalledAsComponent props is managed for serving this page as components or page.
    const { locale, isCalledAsComponent, onClose } = this.props;
    const IsMobile = MOBILE_SIZE;

    return (
      <Context.Provider value={{ locale: locale }}>
        <AuthModals
          IsMobile={true}
          onClose={this.props.onClose}
          Isopen={this.props.Isopen}
          MobileClose={isCalledAsComponent ? onClose : this.props.MobileClose}
          MobileOpen={this.props.Isopen}
          MobileView={true}
          pdpLogin={this.props.pdpLogin}
        />
      </Context.Provider>
    );
  }
}

const mapStateToProp = (state) => {
  return {
    locale: state.locale,
  };
};

export default connect(mapStateToProp)(Index);
