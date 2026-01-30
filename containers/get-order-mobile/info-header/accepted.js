import React from "react";
import { Shopping_check } from "../../../lib/config";
import _JSXStyle from "styled-jsx/style";

const Accepted = ({ data }) => {
  return (
    <section>
      <div className="w-100 mb-2 accepted-bg d-flex align-items-center justify-content-between" style={{ height: "25px" }}>
        <span className="w-100 pl-3 accepted-header py-1">ACCEPTED</span>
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

              <div className="d-flex">
                <p style={{ fontWeight: 700 }}>
                  {itemInfo && itemInfo.currencySymbol}{" "}
                  {itemInfo && itemInfo.singleUnitPrice && itemInfo.singleUnitPrice.finalUnitPrice.toFixed(2)}
                </p>

                {parseInt(itemInfo && itemInfo.singleUnitPrice && itemInfo.singleUnitPrice.normalUnitPrice) ===
                parseInt(itemInfo && itemInfo.singleUnitPrice && itemInfo.singleUnitPrice.finalUnitPrice) ? (
                  <p></p>
                ) : (
                  <p className="pl-2" style={{ fontWeight: 400, color: "#9B9B9B", textDecoration: "line-through" }}>
                    {itemInfo && itemInfo.currencySymbol} {itemInfo && itemInfo.singleUnitPrice && itemInfo.singleUnitPrice.normalUnitPrice}
                  </p>
                )}
                {itemInfo && itemInfo.offerDetails && itemInfo.offerDetails.offerValue === 0 ? (
                  " "
                ) : (
                  <p className="pl-2" style={{ fontWeight: 400, color: "#216f41" }}>
                    {itemInfo && itemInfo.offerDetails && Math.round(itemInfo.offerDetails.offerValue)}%
                  </p>
                )}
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
                background: #DCFFFA;
            }
            .accepted-bg {
                color: #16B59D;
                //font-weight: 700;
            }
            `}
      </style>
    </section>
  );
};

export default Accepted;
