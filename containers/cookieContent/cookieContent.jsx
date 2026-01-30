import React, { Component } from "react"
import CookieConsent from "react-cookie-consent";
import { FONT_FAMILY, THEME_COLOR } from "../../lib/config";
import { connect } from "react-redux";

class CookieContent extends Component {
  render() {
    const { locale } = this.props;
    return (
      <CookieConsent
        location="bottom"
        buttonText={locale?.AcceptCookie}
        cookieName="myAwesomeCookieName2"
        style={{ background: THEME_COLOR }}
        buttonStyle={{ fontSize: "13px", color: THEME_COLOR, background: "white", borderRadius: "24px", padding: '7px 10px' }}
        expires={150}
      >
        <span className="footerText">{locale?.CookieText}</span>
        {/* <span className="footerText learnMoreOption pl-1">Learn more</span> */}
        <style>{`
          .footerText{
            font-size: 14px;
          }
          .learnMoreOption{
            font-family: ${FONT_FAMILY};

          }
          .CookieConsent div{
            margin: 10px 15px !important;
          }
          .CookieConsent div button{
            margin: 0px !important;
          }
        `}</style>
      </CookieConsent>
    )
  }
}

const mapStateToProps = (state) => {
  return {
    selectedLang: state.selectedLang,
    locale: state.locale,
  };
};
export default connect(mapStateToProps)(CookieContent); 