import React from "react";

// Wrapper Components
import _JSXStyle from "styled-jsx/style";
import Wrapper from "../hoc/wrapper";

// material-ui components
import { withStyles } from "@material-ui/core/styles";
import {
  CANCEL_ORDER_URL,
  ORDER_URL,
  CART_URL,
  MOBILE_ORDER_MAINURL
} from "../fixtures/path/path";
import CustomLink from "../components/link/link";

// Assests and color
import { DUMMY_IMAGE } from "../lib/config";

// redux Components
import { connect } from "react-redux";

const styles = {};

class MobileProductDeatils extends React.Component {
  render() {
    return (
      <Wrapper>
        <h1>demo</h1>

        <style jsx>{``}</style>
      </Wrapper>
    );
  }
}

const mapStateToProp = state => {
  return {
    locale: state.locale,
    selectedLang: state.selectedLang
  };
};

export default connect(mapStateToProp)(
  withStyles(styles)(MobileProductDeatils)
);
