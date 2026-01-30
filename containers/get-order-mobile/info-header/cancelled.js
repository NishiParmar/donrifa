import React from "react";
import { Shopping_check } from "../../../lib/config";
import _JSXStyle from "styled-jsx/style";
import { connect } from "react-redux";

const Cancelled = ({ data, drawerData }) => {

  return (
    <section>
      <div className="pl-3 pr-3 mb-2 cancelled-bg d-flex align-items-center justify-content-between" style={{ height: "25px" }}>
        <span className="cancelled-header">REJECTED</span>
      </div>
      {data &&
        data.map((itemInfo, i) => (
          <div className={`pl-1 pr-3 mb-2 details d-flex`} key={i}>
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
                {itemInfo && itemInfo.status && itemInfo.status.status === 3 ? (
                  <span style={{ color: "red" }}>
                    Reason:{" "}
                    {itemInfo.reason ||
                      (itemInfo && itemInfo.status && itemInfo.status.updatedBy == "user"
                        ? "Rejected By You"
                        : itemInfo && itemInfo.status && itemInfo.status.updatedBy == "manager"
                        ? drawerData && drawerData.storeCategory == "Restaurants"
                          ? "Rejected By Restaurant"
                          : "Rejected By Store"
                        : "")}
                  </span>
                ) : (
                  <span>
                    {itemInfo && itemInfo.currencySymbol}{" "}
                    {itemInfo && itemInfo.singleUnitPrice && itemInfo.singleUnitPrice.finalUnitPrice.toFixed(2)}
                  </span>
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
            .cancelled-bg {
                background: #FDABAB34;
            }
            .cancelled-header {
                color: #FC0808;
                //font-weight: 700;
            }
            `}
      </style>
    </section>
  );
};

const mapStateToProps = (state) => {
  return {
    drawerData: state.drawerData,
  };
};

export default connect(mapStateToProps, null)(Cancelled);
