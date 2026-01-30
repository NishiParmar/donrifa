import React from "react";
import _JSXStyle from "styled-jsx/style";
import Wrapper from "../../hoc/wrapper";
import Banner from "./banner";
import Products from "./products";

class StoreBody extends React.Component {
  render() {
    return (
      <Wrapper>
        <Banner storeData={this.props.storeData} />
        <Products
          storeData={this.props.storeData}
          pageLoad={this.props.pageLoad}
          topLoading={this.props.topLoading}
        />
      </Wrapper>
    );
  }
}

export default StoreBody;
