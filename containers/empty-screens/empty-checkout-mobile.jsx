import React from "react";
import _JSXStyle from "styled-jsx/style";
import Image from "../../components/image/image";
import { NO_CART_ORDER_FOUND, BLACK_COLOR } from "../../lib/config";
import CircularProgressButton from "../../components/loader/progress-loader";

export const EmptyCartMobile = (props) => {
  const categoryHandler = () => {
    window.location.href = "/";
  };

  return (
    <div className="centerScreenCss pt-3">
      <Image src={NO_CART_ORDER_FOUND} style={{ width: "150px" }} priority/>
      <p className="m-0 CartMsg">{props.message}</p>
      <p className="subText mt-2">{props.locale?.AddItemToIt}</p>
      <div className="shopNowBtn">
        <CircularProgressButton
          buttonText={props.locale?.ShopNow}
          onClick={categoryHandler}
          type={"submit"}
        />
      </div>

      <style jsx>{`
        .CartMsg {
          font-size: 16px;
          // font-weight: 500;
          padding-top: 15px;
          color: ${BLACK_COLOR};
        }
        .subText {
          font-size: 12px;
        }
        :global(.shopNowBtn button) {
          font-size: 12px;
          padding: 10px 15px;
          text-transform: capitalize;
        }
        .centerScreenCss {
         
        }
      `}</style>
    </div>
  );
};

export default EmptyCartMobile;
