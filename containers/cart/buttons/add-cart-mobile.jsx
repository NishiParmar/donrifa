import React from "react";
import Zoom from "react-reveal/Zoom";
import _JSXStyle from "styled-jsx/style";
import { connect } from "react-redux";

import Context from "../../../context/context";
import Image from "../../../components/image/image";
import { PLUS } from "../../../lib/config";
import Wrapper from "../../../hoc/wrapper";

import { manageUserCart } from "../../../lib/cart/cart-operation";

const AddCartButtonMobile = props => {
  const { product, cartProducts, myCart } = props;

  return (
    <Wrapper>
      <Context.Consumer>
        {context => {
          return (
            <div onClick={props.addToCart} title={context.locale.addToCart}>
              <div className="btnContainer">
                <button
                  onClick={event =>
                    manageUserCart(event, 0, product, myCart, 1, props.dispatch)
                  }
                >
                  Add
                </button>
                {/* <button>Choose options</button> */}
                {/* <div className="Additems">
                <div className="row justify-around">
                  <div className="col-auto">-</div>
                  <div className="col-auto">3</div>
                  <div className="col-auto">+</div>
                </div>
              </div> */}
                {/* <div className="col-auto"><Image src={PLUS} /></div> */}
              </div>
            </div>
          );
        }}
      </Context.Consumer>
      <style jsx>{``}</style>
    </Wrapper>
  );
};

const mapStateToProps = state => {
  return {
    locale: state.locale,
    myCart: state.myCart,
    cartProducts: state.cartProducts
  };
};

export default connect(mapStateToProps)(AddCartButtonMobile);
