import React from "react";
import _JSXStyle from "styled-jsx/style";

// Content Components
import Context from "../../../../context/context";
import Wrapper from "../../../../hoc/wrapper";

// Material-UI Components
import { withStyles } from "@material-ui/core/styles";

// Imported Components
import MobileHeader from "../../../../components/mobile-header/header";
import CircularProgressButton from "../../../../components/loader/progress-loader";
import FianlFaq from "./finalfaq";
import MainDrawer from "../../../../components/Drawer/Drawer";
import { parseStringToHtml } from "../../../../lib/parsers/html-parser";

// Redux Components
import { connect } from "react-redux";
import { left_arrow_icon } from "../../../../lib/config";

const styles = theme => ({});

class InnerFaq extends React.Component {
  state = {
    inputpayload: {},
    FianlFaq: false
  };

  openInnerDrawer = data => {
    this.setState({ FianlFaq: true, faq: data });
  };

  closeInnerDrawer = () => {
    this.setState({ FianlFaq: false });
  };

  render() {
    const { classes, supportData, faqid } = this.props;

    return (
      <Context.Consumer>
        {context => {
          return (
            <Wrapper>
              <div className="card_content">
                {/* Header Module */}
                <MobileHeader
                  Headername={faqid.name}
                  icon="fa fa-arrow-left"
                  onClose={this.props.onClose}
                  isTruncated={true}
                />

                <div className="col-12">
                  {faqid && faqid.subcat
                    ? faqid.subcat.map((data, index) => (
                        <div
                          className="py-3 row border-bottom"
                          onClick={() => this.openInnerDrawer(data)}
                        >
                          <div className="col">
                            <p className="m-0 faq_title">
                              {parseStringToHtml(data.name)}
                            </p>
                          </div>
                          <div className="col-auto text-right d-flex justify-content-right align-items-center"><img src={left_arrow_icon} className="Icons_In" alt=""/></div>
                        </div>
                      ))
                    : ""}
                </div>
              </div>

              {/* Inner Faq Drawer */}
              <MainDrawer
                open={this.state.FianlFaq}
                onClose={this.closeInnerDrawer}
              >
                <FianlFaq
                  onClose={this.closeInnerDrawer}
                  supportData={supportData}
                  faq={this.state.faq}
                />
              </MainDrawer>

              <style jsx>{`
                .card_content {
                  width: 100vw;
                  height: 100vh;
                }

                .faq_title {
                  font-size: 15px;
                }
              `}</style>
            </Wrapper>
          );
        }}
      </Context.Consumer>
    );
  }
}

const mapStateToProps = state => {
  return {
    selectedLang: state.selectedLang,
    locale: state.locale
  };
};

export default connect(mapStateToProps)(withStyles(styles)(InnerFaq));
