import React from "react";

import Image from "../../components/image/image";
import Button from "../../components/button/button";
import CustomLink from "../../components/link/link";

import {
  NO_CART_ORDER_FOUND,
  THEME_COLOR,
  WHITE_COLOR,
} from "../../lib/config";

export const EmptyOrdersMobile = (props) => {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        padding: "30px 10px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        background: "#fff",
      }}
    >
      <Image
        src={NO_CART_ORDER_FOUND}
        style={{ display: "block", margin: "0px auto" }}
      priority />
      <p className="mt-3 mb-1" style={{ fontSize: "14px", fontWeight: 500 }}>
        {props.message}
      </p>

      <span style={{ fontSize: "14px" }}>No Order Found.</span>

      <CustomLink href={"/"}>
        <Button
          style={{
            background: THEME_COLOR,
            color: WHITE_COLOR,
            border: "none",
            borderRadius: "2px",
            padding: "8px 30px",
            margin: "10px 0",
            fontSize: "12px",
          }}
        >
          Place Now
        </Button>
      </CustomLink>
    </div>
  );
};

export default EmptyOrdersMobile;
