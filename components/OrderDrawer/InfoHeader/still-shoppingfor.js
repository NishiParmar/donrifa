import React from "react";
import { Shopping_check } from "../../../lib/config";
import _JSXStyle from "styled-jsx/style";

const StillShoppingFor = ({ data, accordionNumber }) => {
  return (
    <section>
      <div
        className={`pl-3 pr-3 mb-2 ${accordionNumber === 1 ? "accepted-bg" : "stillshopping-class"} d-flex align-items-center justify-content-between`}
        style={{ height: "25px" }}
      >
        <span className={`${accordionNumber === 1 ? "accepted-header" : "state_heading_stillShopping"}`}>
          {accordionNumber === 1 ? "APPROVED" : "STILL SHOPPING FOR"}
        </span>
      </div>
      {data &&
        data.map((itemInfo, i) => (
          <div className={`pl-1 pr-3 mb-2 details d-flex`}>
            <div className="d-flex justify-content-center align-items-start" style={{ width: "15%" }}>
              <img
                src={itemInfo && itemInfo.images && itemInfo.images.small}
                height={36}
                width={36}
                alt={itemInfo && itemInfo.images && itemInfo.images.altText}
              />
            </div>
            <div style={{ width: "75%" }}>
              <div style={{ fontWeight: 700 }}>{itemInfo && itemInfo.name}</div>

              <div style={{ fontSize: "10px", color: "#858AA8" }}>
                <span>Qty: {itemInfo && itemInfo.quantity && itemInfo.quantity.value} </span>
                <span>
                  {itemInfo && itemInfo.packageType ? itemInfo.packageType : itemInfo && itemInfo.quantity && itemInfo.quantity.value} *{" "}
                  {itemInfo && itemInfo.singleUnitPrice && itemInfo.singleUnitPrice.finalUnitPrice.toFixed(2)}
                  {/* {itemInfo && itemInfo.packaging && itemInfo.packaging.unitType} */}
                </span>
              </div>

              <div style={{ fontWeight: 700 }}>
                {itemInfo && itemInfo.currencySymbol} {itemInfo && itemInfo.singleUnitPrice && itemInfo.singleUnitPrice.finalUnitPrice.toFixed(2)}
              </div>
            </div>
            {(itemInfo && itemInfo.status && itemInfo.status.status === 8) ||
            (itemInfo && itemInfo.status && itemInfo.status.status === 4) ||
            (itemInfo && itemInfo.status && itemInfo.status.status === 5) ||
            (itemInfo && itemInfo.status && itemInfo.status.status === 6) ? (
              <div className="d-flex justify-content-between align-items-center" style={{ width: "15%" }}>
                <img src={Shopping_check} style={{ width: "10px" }} alt="founds" />
                <p style={{ color: "#0AC452", margin: 0, fontSize: "10px" }}>Found</p>
              </div>
            ) : (
              ""
            )}
          </div>
        ))}
      <style>
        {`
            .accepted-header {
              color: #16B59D;
              //font-weight: 700;
            }
            .accepted-bg {
              background: #DCFFFA;
            }
            .state_heading_stillShopping {
              color: #3a3abf !important;
              //font-weight: 700 !important;
            }
            .stillshopping-class {
              background: #f4f4f4 !important;
            }
            `}
      </style>
    </section>
  );
};

export default StillShoppingFor;
