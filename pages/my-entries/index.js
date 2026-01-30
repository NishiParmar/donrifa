import React from "react";
import dynamic from "next/dynamic";
import Router, { withRouter } from "next/router";
import { connect } from "react-redux";
import { detectDevice } from "../../lib/platform/detect-device";
import Wrapper from "../../hoc/wrapper";
import Context from "../../context/context";
import {RIGHTARROW } from "../../lib/config";
import { getWindowSlug } from "../../lib/url/getSlugs";
import StaticMobileHeader from "../../containers/header/static-mobile-header";
const MyEntriesList = dynamic(()=> import("../../containers/user-profile/my-entries/my-entries-list"))

class MyEntries extends React.Component {
  state ={
    isMobile: this.props.isMobileViewServer,
  }

  static async getInitialProps({ ctx }) {
   
    let isMobileViewServer = detectDevice(ctx) //returns booelan, true for mobile view.


    return {
      isMobileViewServer,
    };
  }
  componentDidMount = () => {
    let windowPath = getWindowSlug();
  }



  GoBackURL = () => {
    Router.back();
  };
  render() {
    const {locale } = this.props;
    const { isMobile} = this.state;
    
    return (
      <Wrapper>
        {isMobile ? (
          <Context.Provider
            value={{ locale: this.props.locale}}
          >
          <Wrapper>
            <StaticMobileHeader
              HeaderName={'My Entries'}
              img={RIGHTARROW}
              onClose={ this.GoBackURL}
            />
            <MyEntriesList  isMobile={isMobile} />
          </Wrapper>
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
    locale: state.locale,
  };
};

export default connect(mapStateToProps)(withRouter(MyEntries));
