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
import MainDrawer from "../../../../components/Drawer/Drawer";
import InnerFaq from "./InnerFaq";

// Redux Components
import { connect } from "react-redux";
import { left_arrow_icon } from "../../../../lib/config";

const styles = theme => ({});

class Faq extends React.Component {
  state = {
    inputpayload: {},
    InnerFaq: false
  };

  // Close Drawer
  handleClose = () => {
    this.props.onClose("Faq");
  };

  openDrawer = data => {
    this.setState({ InnerFaq: true, faqid: data });
  };

  closeDrawer = () => {
    this.setState({ InnerFaq: false });
  };

  render() {
    const { classes, supportData, locale } = this.props;

    return (
      <Context.Consumer>
        {context => {
          return (
            <Wrapper>
              <div className="card_content">
                {/* Header Module */}
                <MobileHeader
                  Headername={locale?.FAQs}
                  icon="fa fa-arrow-left"
                  onClose={this.handleClose}
                />

                <div className="col-12">
                  {supportData && supportData
                    ? supportData.map((data, index) => (
                        <div
                          className="py-3 row border-bottom"
                          onClick={() => this.openDrawer(data)}
                        >
                          <div className="col">
                            <p className="m-0 faq_title aaa">{data.name}</p>
                          </div>
                          <div className="col-auto text-right d-flex justify-content-right align-items-center"><img src={left_arrow_icon} className="Icons_In" alt=""/></div>
                        </div>
                      ))
                    : ""}
                </div>
              </div>

              {/* Inner Faq Drawer */}
              <MainDrawer
                open={this.state.InnerFaq}
                onClose={this.closeDrawer.bind(this, "InnerFaq")}
              >
                <InnerFaq
                  onClose={this.closeDrawer}
                  supportData={supportData}
                  faqid={this.state.faqid}
                  locale={locale}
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
                .right_icon{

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

export default connect(mapStateToProps)(withStyles(styles)(Faq));
