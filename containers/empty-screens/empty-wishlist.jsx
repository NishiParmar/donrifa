import React from "react";
import Image from "../../components/image/image";
import Button from "../../components/button/button";
import CustomLink from "../../components/link/link";
import {
  NO_CART_ORDER_FOUND,
  THEME_COLOR,
  WHITE_COLOR,
  NoFavroduct_VAR_1,
  No_FAV,
} from "../../lib/config";

export const EmptyWishList = (props) => {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        padding: "50px 10px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        background: "#fff",
      }}
    >
      <Image src={No_FAV} style={{ display: "block", margin: "0px auto" }} priority/>
      {props.message && (
        <p className="mt-3 mb-1" style={{ fontSize: "14px", fontWeight: 500 }}>
          {props.message}
        </p>
      )}

      {props.productData &&
      props.productData &&
      props.productData.data &&
      props.productData.data.length == 0 ? (
        <div className="col-12 text-center">
          <span style={{ fontSize: "14px", fontWeight: 500 }}>
            No Search result found!
          </span>
        </div>
      ) : (
        <div className="col-12 text-center">
          <p className="m-0" style={{ fontSize: "14px", fontWeight: 500 }}>
            No Product found!
          </p>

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
              Add Now
            </Button>
          </CustomLink>
        </div>
      )}
    </div>
  );
};

export default EmptyWishList;
