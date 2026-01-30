import React from "react";
import { Shopping_check } from "../../../lib/config";
import _JSXStyle from "styled-jsx/style";
import Button from "../../../components/button/button";

const RejectedItems = ({ data, handleCancelOrder, accordionNumber }) => {
  return (
    <section>
      <div className="pl-3 pr-3 mb-2 cancelled-bg d-flex align-items-center justify-content-between" style={{ height: "25px" }}>
        <span className="cancelled-header">REJECTED ITEMS</span>
      </div>
      {data &&
        data.map((itemInfo, i) => (
          <div>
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
            {itemInfo && itemInfo.reason && itemInfo.reason.length > 0 ? (
              <div className={`${accordionNumber === 1 ? "item_not_available" : "item_not_available mb-2"}`}>Reason: {itemInfo && itemInfo.reason}</div>
            ) : (
              ""
            )}
            {accordionNumber === 1 && itemInfo && itemInfo.reason && itemInfo.reason.length > 0 ? (
              <Button
                className="item_not_available_cancel_btn mt-1 mb-3"
                onClick={() => (itemInfo && itemInfo.status && itemInfo.status.status !== 3 ? handleCancelOrder(itemInfo) : "")}
              >
                {itemInfo && itemInfo.status && itemInfo.status.status === 3 ? "Cancelled by User" : "Remove"}
              </Button>
            ) : (
              ""
            )}
          </div>
        ))}
      <style>
        {`
            .cancelled-bg {
                background: #FDABAB34;
            }
            .cancelled-header {
                color: #FC0808;
                //font-weight: 700;
            }
            .item_not_available {
                font-size: 13px !important;
                color: #fc0b1e !important;
                font-weight: 500 !important;
                padding-left: 52px !important;
              }
            .item_not_available_cancel_btn {
                font-size: 13px !important;
                color: #fc0b1e !important;
                font-weight: 500 !important;
                margin-left: 52px !important;
                border: 1px solid #fc0b1e !important;
                padding: 4px 14px !important;
                background: white !important;
              }
            `}
      </style>
    </section>
  );
};

export default RejectedItems;
