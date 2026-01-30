import React from "react";
import _JSXStyle from "styled-jsx/style";

// Content Components
import Context from "../../../../context/context";
import Wrapper from "../../../../hoc/wrapper";

// Material-UI Components
import { withStyles } from "@material-ui/core/styles";

// Assect && Color
import { SUCCESS } from "../../../../lib/config";

// Redux Components
import { connect } from "react-redux";

const styles = theme => ({});

class Success extends React.Component {
  state = {};

  // to go back Drawer
  handleGoBack = () => {
    this.props.onClose("Success");
  };

  render() {
    const { classes } = this.props;

    return (
      <Context.Consumer>
        {context => {
          return (
            <Wrapper>
              <div className="card_content">
                <img src={SUCCESS} alt=""/>
                <h5 className="pt-3">{this.props.message}</h5>
              </div>

              <style jsx>{`
                .card_content {
                  width: 100vw;
                  height: 100vh;
                  display: flex;
                  justify-content: center;
                  align-items: center;
                  flex-direction: column;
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

export default connect(mapStateToProps)(withStyles(styles)(Success));
