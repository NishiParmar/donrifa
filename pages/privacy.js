import React from "react";
import _JSXStyle from "styled-jsx/style";
import { connect } from "react-redux";
import CustomHead from "../components/html/head";
// Imported  Components
import StaticHeader from "../containers/header/StaticHeader";
// import Footer from "../containers/footer/footer";

// Utilities
import { parseStringToHtml } from "../lib/parsers/html-parser";

// Actions
import { getAppConfig } from "../redux/actions/config/config";

// Imported Img
import { ABOUT_MOBILE_IMG, DEFAULT_HEADER_PADDING } from "../lib/config";
import { getConfigNewData } from "../services/custServices";

// Content Components
import Context from "../context/context";
import Wrapper from "../hoc/wrapper";

// Imported Components for pedija

import SubFooter from "../components/subfooter/home-subFooter";
import Footerbottom from "../components/Footer/footer";

class Privacy extends React.Component {
  state = {
    privacyObj: "",
  };

  componentDidMount = () => {
    this.props.dispatch(getAppConfig());

    getConfigNewData()
      .then((data) => {
        if (data && data.data && data.data.data) {
          this.setState({ PrivacyData: data.data.data.privacyObj });
        }
      })
      .catch(() => {
        this.setState({ privacyObj: {} });
      });
  };

  render() {
    const { appConfig } = this.props;
    const { privacyPolicy, privacyObj } = appConfig ? appConfig : [];

    return (
      <Wrapper>
        <CustomHead />

        <Context.Provider value={{ locale: this.props.locale }}>
          {/* Header Module */}
          <StaticHeader />

          <div className="col-12">
            {/* Banner Module */}
            <div className="row align-items-center bannerSection">
              <div className="col-12">
                {/* <h5 className="mainTitle text-center">Privacy Policy</h5> */}
              </div>
            </div>
            <div className="row justify-content-center">
              <div className="col-xl-auto contentLayout py-5">
                <div className="termsDesc" id="privacyPart">
                  <h5 className="mainTitle">Privacy Policy</h5>

                  {parseStringToHtml(this.state.PrivacyData)}
                </div>
              </div>
            </div>
          </div>

          <SubFooter />
          <Footerbottom />
        </Context.Provider>
        <style jsx>{`
          p,
          h1,
          h2,
          h3,
          h4,
          h5,
          h6 {
            margin-bottom: 0px;
          }
          .bannerSection {
            background: url(/images/banner/privacy-policy.png);
            background-repeat: no-repeat;
            background-size: cover;
            background-position: center center;
            height: 200px;
            margin-top: ${DEFAULT_HEADER_PADDING};
          }

          .customRow {
            margin-bottom: 40px;
          }

          .mainTitle {
            margin-bottom: 20px;
            color: #333;
            font-size: 24px;
            text-transform: capitalize;
          }

          .termsDesc p {
            font-size: 16px;
            line-height: 1.6;
            font-weight: 400;
            color: #707070;
          }

          @media (min-width: 1500px) {
            .contentLayout {
              width: 75%;
            }
          }

          @media (min-width: 1200px) and (max-width: 1499px) {
            .contentLayout {
              width: 77%;
            }
          }

          @media (min-width: 240px) and (max-width: 991.98px) {
            .mainTitle {
              font-size: 16px;
            }

            .bannerSection {
              background-position: center left;
            }

            .termsDesc p {
              font-size: 14px;
            }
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
    appConfig: state.appConfig,
  };
};

export default connect(mapStateToProps)(Privacy);
