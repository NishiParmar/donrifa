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
import { parseStringToHtml } from "../../../../lib/parsers/html-parser";

// Redux Components
import { connect } from "react-redux";

const styles = theme => ({});

class FianlFaq extends React.Component {
  state = {
    inputpayload: {}
  };

  // Close Drawer
  handleClose = () => {
    this.props.onClose("InnerFaq");
  };

  render() {
    const { classes, supportData, faq } = this.props;

    return (
      <Context.Consumer>
        {context => {
          return (
            <Wrapper>
              <div className="card_content">
                {/* Header Module */}
                <MobileHeader
                  Headername={faq.name}
                  icon="fa fa-arrow-left"
                  onClose={this.props.onClose}
                  isTruncatedx={true}
                />

                <div className="col-12">
                  <div className="py-3 row border-bottom">
                    <div className="col-12">
                      <p className="m-0 faq_title">
                        {parseStringToHtml(faq.desc)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <style jsx>{`
                .card_content {
                  width: 100vw;
                  height: 100vh;
                }

                .faq_title > p {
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

export default connect(mapStateToProps)(withStyles(styles)(FianlFaq));
