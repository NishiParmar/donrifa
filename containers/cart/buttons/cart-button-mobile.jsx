import React from "react";
import { connect } from "react-redux";

import { PLUS, MINUS, THEME_COLOR, WHITE_COLOR } from "../../../lib/config";
import Context from "../../../context/context";
import Image from "../../../components/image/image";
import Wrapper from "../../../hoc/wrapper";
import Model from "../../../components/model/model";

import { manageUserCart } from "../../../lib/cart/cart-operation";
import QuntityExceed from "../../../components/reusable-component/product-quantity-exceed";

const CartButtonsMobile = (props) => {
  const { quantity, cartProducts, myCart, product } = props;

  const [maxQuantity, setMaxQuantity] = useState(false);
  const [productQuantity, setProductQuantity] = useState(0);
  const [productUnits, setProductUnits] = useState("");

  const editCart = (
    event,
    operationType,
    product,
    myCart,
    quantity,
    callback
  ) => {
    event.preventDefault();
    event.stopPropagation();

    if (quantity && quantity + 1 > product.maxQuantity && operationType != 2) {
      // if product quantity is max and you want to decress the quantity this becomes false
      handleOpenQuantity(product);
      return;
    } else {
      manageUserCart(event, operationType, product, myCart, quantity, callback);
    }
  };

  const handleOpenQuantity = (product) => {
    setMaxQuantity(true);
    setProductQuantity(product.maxQuantity);
    setProductUnits(product.moUnit);
  };

  const handleCloseQuantity = () => {
    setMaxQuantity(false);
  };

  return (
    <Wrapper>
      <Context.Consumer>
        {(context) => {
          return (
            // <Zoom>
            <div className="cartButtons">
              <a
                onClick={(event) =>
                  editCart(event, 2, product, myCart, quantity, props.dispatch)
                }
              >
                <div className="minus common">
                  <Image src={MINUS} priority/>
                </div>
              </a>
              <div className="qty common" style={{ fontSize: "17px" }}>
                {quantity}
              </div>
              <a
                onClick={(event) =>
                  editCart(event, 1, product, myCart, quantity, props.dispatch)
                }
              >
                <div className="plus common">
                  <Image src={PLUS} priority/>
                </div>
              </a>
            </div>
            // </Zoom>
          );
        }}
      </Context.Consumer>
      <Model open={maxQuantity} onClose={handleCloseQuantity}>
        <QuntityExceed
          productQuantity={productQuantity}
          productUnits={productUnits}
          handleCloseQuantity={handleCloseQuantity}
          isMobile={true}
        />
      </Model>
      <style>
        {`
          .cartButtons{
            background: ${THEME_COLOR};
            border-radius: 2px;
            width: 100%;
            height: 35px;
            justify-content: space-evenly;
            color: ${WHITE_COLOR};
            float: none;
            height: 30px;
          }

          .minus img{
            height: 14px;
            margin: auto;
            filter: brightness(10);
          }

          .plus img{
            height: 14px;
            margin: auto;
            filter: brightness(10);
          }

         `}
      </style>
    </Wrapper>
  );
};

const mapStateToProps = (state) => {
  return {
    locale: state.locale,
    myCart: state.myCart,
    cartProducts: state.cartProducts,
  };
};

export default connect(mapStateToProps)(CartButtonsMobile);
