import React from "react";

import Image from "../../components/image/image";

import { NO_CART_ORDER_FOUND } from "../../lib/config";

export const EmptyCart = props => {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        background: "#fff",
        boxShadow: "0px 1px 6px rgba(0,0,0,0.1)"
      }}
    >
      <Image
        src={NO_CART_ORDER_FOUND}
        style={{ display: "block", margin: "0px auto", height: "70%", width: "100px" }}
        priority
      />
      <p className="mt-3" style={{ fontSize: "14px", fontWeight: 500 }}>
        {props.message}
      </p>
    </div>
  );
};

export default EmptyCart;
