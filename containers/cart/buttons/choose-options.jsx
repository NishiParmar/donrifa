import React, { useState } from "react";
import Zoom from "react-reveal/Zoom";
import { connect } from "react-redux";

import Model from "../../../components/model/model";

import { PLUS, MINUS, GREY_VARIANT_7 } from "../../../lib/config";
import Context from "../../../context/context";
import Image from "../../../components/image/image";
import Button from "../../../components/button/button";
import Wrapper from "../../../hoc/wrapper";

import { manageUserCart } from "../../../lib/cart/cart-operation";

const ChooseOptions = props => {
  const [modalOpen, setModal] = useState(false);
  const { locale } = props;

  const setModalFunc = event => {
    // event ? event.preventDefault() : "";
    // event ? event.stopPropagation() : "";
    // setModal(!modalOpen);
  };

  return (
    <Wrapper>
      <Context.Consumer>
        {context => {
          return (
            <Wrapper>
              <Button className="chooseOptions" 
                disabled={props.isDisabled}
                style={{opacity : props.isDisabled ? "0.5": "1"}}
                onClick={setModalFunc} 
              >
                {locale.ChooseOptions}
              </Button>

              <Model open={modalOpen} onClose={setModalFunc}>
                <h5>{locale.ChooseOptions}</h5>
              </Model>
            </Wrapper>
          );
        }}
      </Context.Consumer>
      <style>
        {`
           .chooseOptions{
            background: none;
            border: 0.5px solid ${GREY_VARIANT_7};
            font-size: 12px;
            border-radius: 20px;
            padding: 5px 15px;
          }

          .chooseOptions:focus{
            outline: none !important;
          }

         `}
      </style>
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

export default connect(mapStateToProps)(ChooseOptions);

// export default CartButtons;
