import React from "react";
import _JSXStyle from "styled-jsx/style";

// Content Components
import Context from "../../../context/context";
import Wrapper from "../../../hoc/wrapper";

// Material-UI Components
import { withStyles } from "@material-ui/core/styles";

// Redux Components
import { connect } from "react-redux";

const styles = () => ({});

class OrdersStatus extends React.Component {
  render() {
    return (
      <Context.Consumer>
        {context => {
          return (
            <Wrapper>
              <div className="Order_content">
                <div className="px-4">
                  {/* Header Module */}
                  <div className="py-3 col-12">
                    <div className="align-items-center deliver_address">
                      <i
                        className="fas fa-long-arrow-alt-left"
                        onClick={this.props.onClose}
                        style={{ fontSize: "20px", cursor: "pointer" }}
                      />
                      <span className="pl-3">Track Order</span>
                      <span className="m-0">Shipped Id: 56654</span>
                    </div>
                  </div>
                </div>
              </div>

              <style jsx>{`
                .Order_content {
                  width: 490px;
                  height: 100vh;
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

export default connect(mapStateToProps)(withStyles(styles)(OrdersStatus));
