import React from "react";
import _JSXStyle from "styled-jsx/style";
import Wrapper from "../../hoc/wrapper";
import { FONT_FAMILY2, FONT_FAMILY3_REGULAR, THEME_COLOR } from "../../lib/config";
import { NumberValidator } from "../../lib/validation/validation";
import ProductCart from "./product-cart";
const CartDetails = (props) => {
  const { myCart, cartData,locale } = props;

  return (
    <Wrapper>
      <div className="col-12">
        <div className="header_container__">
          <h5>
            {locale?.MyBag} (
            {cartData && cartData.length > 0 ? cartData.length : 0} {cartData && cartData.length == 1 ? locale?.item : locale?.item})
          </h5>
        </div>

        <div className="product_card">
          {myCart && myCart.sellers
            ? myCart &&
            myCart.sellers.map((items) =>
              items.products
                ? items.products.map((prod, index) => (
                  <ProductCart
                    product={prod}
                    myCart={myCart}
                    handleAuthOpen={props.handleAuthOpen}
                    handleGetAddress={props.handleGetAddress}
                    handleLoader={props.handleLoader}
                    handlegetSavelaterProduct={props.handlegetSavelaterProduct}
                  />
                ))
                : ""
            )
            : ""}
        </div>
      </div>
      <style jsx>
        {`
          .static_text {
            font-size: 13px;
            color: #999;
          }
          .pin_input {
            position: relative;
          }
          .inputFiled_pin {
            width: 40%;
            height: 40px;
            border-radius: 24px;
            border: 1px solid #9faab7;
            padding-left: 14px;
          }
          .header_container__ {
            margin-top: 13px;
            background: rgb(247, 248, 255);
            padding: 0.658vw;
            border-radius: 6px;
          }
          .header_container__ h5 {
            margin: 0px;
            font-size: 18px;
            text-transform: uppercase;
            font-family: ${FONT_FAMILY2};
          }
          .searc_txt {
            color: ${THEME_COLOR};
            font-size: 12px;
            margin: 0px;
            //font-weight: 600;
            position: absolute;
            top: 12px;
            left: 33%;
          }
          .courier_data > p {
            font-size: 13px;
            // font-weight: 500;
            margin-bottom: 10px;
          }
          ::placeholder {
            color: #9faab7 !important;
            font-weight: 500 !important;
            font-size: 14px !important;
          }
        `}
      </style>
    </Wrapper>
  );
};
export default CartDetails;
