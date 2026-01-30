import React from "react";
import _JSXStyle from "styled-jsx/style";
import { FONT_FAMILY_IM } from "../../../lib/config";

const ItemDetails = ({ data, finalData, onError }) => {

  return (
    <div className="col-12 px-4">
      {finalData ? (
        <div className="row">
          {data &&
            data.products &&
            data.products.map((v, w) => (
              <div className="w-100 d-flex" key={w}>
                <div className="itemDetails-img d-flex justify-content-center align-items-center">
                  <img
                    onError={onError}
                    src={v && v.images && v.images.small}
                    alt={v && v.images && v.images.altText}
                    height={36}
                    width={36}
                  />
                </div>
                <div className="itemDetails-desc pt-2">
                  <div className="itemDetails-tabNameV2 pl-2 pt-1">{v.name}</div>
                  <div className="pl-2">
                    {v &&
                      v.attributes &&
                      v.attributes.map((w) =>
                        w.isAddOn === true ? (
                          <span style={{ color: "rgb(133, 138, 168)", fontSize: "11px", paddingRight: "5px" }}>{w.attrname}</span>
                        ) : (
                          ""
                        )
                      )}
                  </div>
                  <div className="itemDetails-finalPriceV2 pt-1 pl-2">
                    {v.quantity && v.quantity.value} {v.quantity && v.quantity.unit} x {v.accounting && v.accounting.currencyCode}{" "}
                    {v.singleUnitPrice && v.singleUnitPrice.subTotal && v.singleUnitPrice.subTotal.toFixed(2)}
                  </div>
                </div>
              </div>
            ))}
        </div>
      ) : (
        <div className="row">
          {data &&
            data.storeOrders &&
            data.storeOrders.map(
              (k, i) =>
                k &&
                k.products &&
                k.products.map((v, w) =>
                  v && v.status && v.status.status != 3 ? (
                    <div className="w-100 d-flex mb-1" key={w}>
                      <div className="itemDetails-img d-flex justify-content-center align-items-center">
                        <img
                          onError={onError}
                          src={v && v.images && v.images.small}
                          alt={v && v.images && v.images.altText}
                          height={36}
                          width={36}
                        />
                      </div>
                      <div className="itemDetails-desc pt-2">
                        <div className="itemDetails-tabName pl-2 pt-1">{v.name}</div>
                        <div className="pl-2">
                          {v &&
                            v.attributes &&
                            v.attributes.map((w) =>
                              w.isAddOn === true ? (
                                <span style={{ color: "rgb(133, 138, 168)", fontSize: "11px", paddingRight: "5px" }}>{w.attrname}</span>
                              ) : (
                                ""
                              )
                            )}
                        </div>
                        <div className="itemDetails-finalPrice pt-1 pl-2">
                          {v.quantity && v.quantity.value} {v.quantity && v.quantity.unit} x {v.accounting && v.accounting.currencyCode}{" "}
                          {v.singleUnitPrice && v.singleUnitPrice.subTotal && v.singleUnitPrice.subTotal.toFixed(2)}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="w-100 d-flex mb-1" key={w}>
                      <div className="itemDetails-img d-flex justify-content-center align-items-center">
                        <img
                          onError={onError}
                          src={v && v.images && v.images.small}
                          alt={v && v.images && v.images.altText}
                          height={36}
                          width={36}
                        />
                      </div>
                      <div className="itemDetails-desc pt-2">
                        <div className="itemDetails-tabName pl-2 pt-1">{v.name}</div>

                        <div className="pt-1 pl-2" style={{ color: "red", fontFamily: "Poppins", fontSize: "14px", fontWeight: "900" }}>
                          {(v && v.reason) ||
                            (v.status && v.status.updatedBy === "manager"
                              ? data.storeCategory === "Restaurants"
                                ? "Rejected By Restaurant"
                                : "Rejected By Store"
                              : "Rejected By You")}
                        </div>
                      </div>
                    </div>
                  )
                )
            )}
        </div>
      )}
      <style jsx>{`
        :global(.itemDetails-img) {
          width: 51px;
        }
        :global(.itemDetails-desc) {
          width: 280px;
        }
        :global(.itemDetails-finalPrice) {
          font-size: 14px;
          color: #000;
          //font-weight: 600;
          font-family: ${FONT_FAMILY_IM} !important;
        }
        :global(.itemDetails-finalPriceV2) {
          font-size: 12px;
          color: #000;
          font-weight: 100;
          font-family: ${FONT_FAMILY_IM} !important;
        }
        :global(.itemDetails-tabDesc) {
          font-size: 11px !important;
          color: #858aa8;
          font-family: ${FONT_FAMILY_IM} !important;
        }
        :global(.itemDetails-tabNameV2) {
          font-size: 12px;
          // font-weight: 500;
          font-family: ${FONT_FAMILY_IM} !important;
          color: #000000;
        }
        :global(.itemDetails-tabName) {
          font-size: 14px;
          //font-weight: 600;
          font-family: ${FONT_FAMILY_IM} !important;
          color: #000000;
        }
      `}</style>
    </div>
  );
};

export default ItemDetails;
