import React from "react";
import _JSXStyle from "styled-jsx/style";
import { connect } from "react-redux";
import CustomHead from "../components/html/head";

import { withStyles } from "@material-ui/core/styles";
import MuiExpansionPanel from "@material-ui/core/ExpansionPanel";
import MuiExpansionPanelSummary from "@material-ui/core/ExpansionPanelSummary";
import MuiExpansionPanelDetails from "@material-ui/core/ExpansionPanelDetails";
import Typography from "@material-ui/core/Typography";

// Imported  Components
import StaticHeader from "../containers/header/StaticHeader";
// import Footer from "../containers/footer/footer";

// Imported Img
import {
  ABOUT_MOBILE_IMG,
  FONT_FAMILY,
  DEFAULT_HEADER_PADDING,
} from "../lib/config";

// Content Components
import Context from "../context/context";
import Wrapper from "../hoc/wrapper";

// Utilities
import { parseStringToHtml } from "../lib/parsers/html-parser";

// Services
import { getFAQ_Data } from "../services/app";

const ExpansionPanel = withStyles({
  root: {
    border: "1px solid rgba(0, 0, 0, .125)",
    boxShadow: "none",
    "&:not(:last-child)": {
      borderBottom: 0,
    },
    "&:before": {
      display: "none",
    },
    "&$expanded": {
      margin: "auto",
    },
  },
  expanded: {},
})(MuiExpansionPanel);

const ExpansionPanelSummary = withStyles({
  root: {
    backgroundColor: "rgba(0, 0, 0, .03)",
    borderBottom: "1px solid rgba(0, 0, 0, .125)",
    marginBottom: -1,
    minHeight: 56,
    "&$expanded": {
      minHeight: 56,
    },
    fontFamily: FONT_FAMILY,
  },
  content: {
    "&$expanded": {
      margin: "12px 0",
    },
  },
  expanded: {},
})(MuiExpansionPanelSummary);

const ExpansionPanelDetails = withStyles((theme) => ({
  root: {
    padding: theme.spacing(2),
  },
}))(MuiExpansionPanelDetails);

class Faq extends React.Component {
  state = {
    expanded: "",
    supportData: null,
  };

  handleChange = (panel) => {
    this.setState({ expanded: panel });
  };

  componentDidMount = () => {
    getFAQ_Data()
      .then((data) => {
        if (data && data.data && data.data.data) {
          this.setState({ supportData: data.data.data });
        }
      })
      .catch(() => {
        this.setState({ supportData: [] });
      });
  };

  render() {
    const { expanded, supportData } = this.state;
    const { handleChange } = this;

    return (
      <Wrapper>
        <CustomHead />
        <Context.Provider value={{ locale: this.props.locale }}>
          {/* Header Module */}
          <StaticHeader />

          <div className="col-12">
            {/* Banner Module */}
            <div className="row align-items-center bannerSection">
              <div className="col-12"></div>
            </div>

            <div
              className="row justify-content-center"
              style={{ minHeight: 400 }}
            >
              <div className="col-xl-9 contentLayout py-5">
                <h4 className="mb-5">Frequently Asked Question</h4>

                {supportData && supportData.length > 0
                  ? supportData.map(
                      (support, supportIndex) => (
                        // support.usertype == "1" ?
                        <ExpansionPanel
                          square
                          expanded={expanded === supportIndex}
                          onChange={() => handleChange(supportIndex)}
                        >
                          <ExpansionPanelSummary
                            aria-controls="panel1d-content"
                            id="panel1d-header"
                          >
                            <p>{support.name}</p>
                          </ExpansionPanelSummary>
                          <ExpansionPanelDetails>
                            <div>
                              {/* <Typography> */}
                              {support &&
                                support.subcat &&
                                support.subcat.map((subData, subDataIndex) => (
                                  <div
                                    className="px-3"
                                    style={{ margin: "30px 0" }}
                                  >
                                    <h5
                                      style={{ fontSize: 18, margin: "10px 0" }}
                                    >
                                      {subData.name}
                                    </h5>

                                    {parseStringToHtml(subData.desc)}
                                  </div>
                                ))}
                              {/* </Typography> */}
                            </div>
                          </ExpansionPanelDetails>
                        </ExpansionPanel>
                      )
                      // : ''
                    )
                  : ""}
              </div>
            </div>
          </div>

          {/* SubFooter Module */}
          <div className="pt-5">
            <SubFooter />
          </div>

          {/* Footer Module */}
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
            background: url(/images/banner/faqBanner.png);
            box-shadow: rgba(0, 0, 0, 0.12) 0px 1px 6px,
              rgba(0, 0, 0, 0.12) 0px 1px 4px;
            background-repeat: no-repeat;
            background-size: contain;
            background-position: center center;
            height: 200px;
            background-color: #f3f3f3;
            margin-top: ${DEFAULT_HEADER_PADDING};
          }

          .contactUsBannerAnchEmail {
            color: #636363;
            font-size: 15px;
            letter-spacing: 0.3px;
            text-align: center;
            display: block;
          }

          .customRow {
            margin-bottom: 40px;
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

export default connect(mapStateToProps)(Faq);
