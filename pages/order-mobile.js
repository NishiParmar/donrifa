import React from "react";
import Wrapper from "../hoc/wrapper";
import GetOrderMobile from "../containers/get-order-mobile/getorder";
class OrderMobile extends React.Component {
  render() {
    return (
      <Wrapper>
        <GetOrderMobile />
      </Wrapper>
    );
  }
}

export default OrderMobile;
