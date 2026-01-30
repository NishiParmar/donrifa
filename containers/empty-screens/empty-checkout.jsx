import React from "react";
import Image from "../../components/image/image";
import Button from "../../components/button/button";
import CustomLink from "../../components/link/link";
import {
  BLACK_COLOR,
  NO_CART_ORDER_FOUND,
  THEME_COLOR,
  WHITE_COLOR,
} from "../../lib/config";

export const EmptyCart = (props) => {
  const {locale} = props;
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
        style={{ display: "block", margin: "0px auto", height: "70%", width: "100px" }} priority
      />
      <p className="mt-3 mb-1" style={{ fontSize: "14px", fontWeight: 600 }}>
        {props.message}
      </p>

      {/* <span style={{ fontSize: "12px" }}>Add items to it now.</span> */}

      <CustomLink href={"/"}>
        <Button
          style={{
            background: THEME_COLOR,
            color: BLACK_COLOR,
            border: "none",
            borderRadius: "24px",
            padding: "10px 48px",
            margin: "10px 0",
            fontSize: "14px",
          }}
        >
          {locale?.ShopNow}
        </Button>
      </CustomLink>
    </div>
  );
};

export default EmptyCart;
