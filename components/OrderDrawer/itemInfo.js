import React from "react";
import { Shopping_check, orderSummary_replaceIcon, orderSummary_replaceTimer } from "../../lib/config";
import RemovePurchase from "./removePurchase.js";
import _JSXStyle from "styled-jsx/style";
import Button from "../../components/button/button";
import { acceptReplacedOrder } from "../../services/order";
import { convertSecondsToMinutesTwoPads } from "../../fixtures/orders/timeConvertor";

let intervalId = "";

class ItemInfo extends React.Component {
  state = {
    currentCount: "",
  };

  componentDidMount() {
    let calc =
      this.props.itemInfo &&
      this.props.itemInfo.status &&
      this.props.itemInfo.status.expiryTimeForConfirmation * 1000 - new Date().getTime();
    calc = calc / 1000;
    intervalId = setInterval(this.timer, 1000);
  }

  static getDerivedStateFromProps(props, state) {
    let calc;
    if (props && props.itemInfo && props.itemInfo.status && props.itemInfo.status.status === 10) {
      calc = props.itemInfo && props.itemInfo.status && props.itemInfo.status.expiryTimeForConfirmation * 1000 - new Date().getTime();
      calc = calc / 1000;
      setInterval(intervalId, 1000);
      if (calc > 0) {
        return {
          currentCount: parseInt(calc),
        };
      }
    }
    return null;
  }

  timer = () => {
    var newCount = this.state.currentCount - 1;
    if (newCount >= 0) {
      this.setState({ currentCount: newCount });
    } else {
      clearInterval(this.state.intervalId);
    }
  };

  acceptReplaceOrderHandler = (orderId) => {
    acceptReplacedOrder({ orderId: orderId })
      .then((res) => {
        this.props.onClose();
      })
      .catch((err) => {});
  };

  renderViewBasedOnStatus = () => {
    let { STATUS, itemInfo, handleCancelOrder } = this.props;
    if (STATUS === 1) {
      return (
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
            <div className="" style={{ width: "75%" }}>
              <div style={{ fontWeight: 700 }}>{itemInfo && itemInfo.name}</div>
              <div style={{ fontSize: "10px", color: "#858AA8" }}>
                <span>Qty: {itemInfo && itemInfo.packaging && itemInfo.packaging.packageType}</span>
                <span>
                  {itemInfo && itemInfo.packaging && itemInfo.packaging.unitValue}{" "}
                  {itemInfo && itemInfo.packaging && itemInfo.packaging.unitType} in{" "}
                  {itemInfo && itemInfo.quantity && itemInfo.quantity.unit}
                </span>
              </div>
              <div style={{ fontWeight: 700 }}>
                {itemInfo && itemInfo.currencySymbol} {itemInfo && itemInfo.singleUnitPrice && itemInfo.singleUnitPrice.subTotalAmount}
              </div>
            </div>
            {/* <div className="d-flex justify-content-between align-items-center" style={{ width: "15%" }}>
              <img src={Shopping_check} style={{ width: "10px" }} alt="founds" />
              <p style={{ color: "#0AC452", margin: 0, fontSize: "10px" }}>Found</p>
            </div> */}
          </div>
          {itemInfo && itemInfo.reason && itemInfo.reason.length > 0 ? (
            <div className="item_not_available">Reason: {itemInfo && itemInfo.reason}</div>
          ) : (
            ""
          )}
          {itemInfo && itemInfo.reason && itemInfo.reason.length > 0 ? (
            <Button
              className="item_not_available_cancel_btn mt-1 mb-3"
              onClick={() => (itemInfo && itemInfo.status && itemInfo.status.status !== 3 ? handleCancelOrder(itemInfo) : "")}
            >
              {itemInfo && itemInfo.status && itemInfo.status.status === 3 ? "Cancelled by User" : "Cancel"}
            </Button>
          ) : (
            ""
          )}
        </div>
      );
    } else if (STATUS === 2) {
      return itemInfo && itemInfo.status && itemInfo.status.status !== 10 ? (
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
                {itemInfo && itemInfo.sellerSingleUnitPrice && itemInfo.sellerSingleUnitPrice.finalUnitPrice.toFixed(2)}
                {/* {itemInfo && itemInfo.packaging && itemInfo.packaging.unitType} */}
              </span>
            </div>

            <div style={{ fontWeight: 700 }}>
              {itemInfo && itemInfo.currencySymbol}{" "}
              {itemInfo && itemInfo.sellerAccounting && itemInfo.sellerAccounting.finalUnitPrice.toFixed(2)}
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
      ) : (
        <>
          <div className={`pl-1 pr-3 mb-2 details d-flex`}>
            <div className="d-flex justify-content-center align-items-start" style={{ width: "15%" }}>
              <img
                src={itemInfo && itemInfo.subsituteWith && itemInfo.subsituteWith.images && itemInfo.subsituteWith.images.small}
                height={36}
                width={36}
                alt={itemInfo && itemInfo.subsituteWith && itemInfo.subsituteWith.images && itemInfo.subsituteWith.images.altText}
              />
            </div>
            <div style={{ width: "75%" }}>
              <div style={{ fontWeight: 700 }}>{itemInfo && itemInfo.subsituteWith && itemInfo.subsituteWith.name}</div>

              <div style={{ fontSize: "10px", color: "#858AA8" }}>
                <span>
                  Qty: {itemInfo && itemInfo.subsituteWith && itemInfo.subsituteWith.quantity && itemInfo.subsituteWith.quantity.value}{" "}
                </span>
                <span>
                  {itemInfo && itemInfo.subsituteWith && itemInfo.subsituteWith.quantity && itemInfo.subsituteWith.quantity.unit} *{" "}
                  {itemInfo &&
                    itemInfo.subsituteWith &&
                    itemInfo.subsituteWith.sellerSingleUnitPrice &&
                    itemInfo.subsituteWith.sellerSingleUnitPrice.finalUnitPrice.toFixed(2)}
                  {/* {itemInfo && itemInfo.packaging && itemInfo.packaging.unitType} */}
                </span>
              </div>

              <div style={{ fontWeight: 700 }}>
                {itemInfo && itemInfo.currencySymbol}{" "}
                {itemInfo &&
                  itemInfo.subsituteWith &&
                  itemInfo.subsituteWith.sellerAccounting &&
                  itemInfo.subsituteWith.sellerAccounting.finalUnitPrice.toFixed(2)}
              </div>
            </div>
            {itemInfo && itemInfo.status && itemInfo.status.status === 8 ? (
              <div className="d-flex justify-content-between align-items-center" style={{ width: "15%" }}>
                <img src={Shopping_check} style={{ width: "10px" }} alt="founds" />
                <p style={{ color: "#0AC452", margin: 0, fontSize: "10px" }}>Found</p>
              </div>
            ) : (
              ""
            )}
          </div>
          <div className={`pl-1 pr-3 mb-2 details d-flex`}>
            <div className="d-flex justify-content-center align-items-start" style={{ width: "15%" }}>
              <img src={orderSummary_replaceIcon} height={40} alt="replace-item" />
            </div>
            <div style={{ width: "75%" }}>
              <div className="replaceItem_text h-100 d-flex align-items-center">Replace Item</div>
            </div>
          </div>
          <div className={`pl-1 pr-3 mb-2 details pt-1 d-flex`}>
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
                  {itemInfo && itemInfo.sellerSingleUnitPrice && itemInfo.sellerSingleUnitPrice.finalUnitPrice.toFixed(2)}
                  {/* {itemInfo && itemInfo.packaging && itemInfo.packaging.unitType} */}
                </span>
              </div>

              <div style={{ fontWeight: 700 }}>
                {itemInfo && itemInfo.currencySymbol}{" "}
                {itemInfo && itemInfo.sellerAccounting && itemInfo.sellerAccounting.finalUnitPrice.toFixed(2)}
              </div>
            </div>
            {/* {itemInfo && itemInfo.status && itemInfo.status.status !== 3 ? (
              <div className="d-flex justify-content-between align-items-center" style={{ width: "15%" }}>
                <img src={Shopping_check} style={{ width: "10px" }} alt="founds" />
                <p style={{ color: "#0AC452", margin: 0, fontSize: "10px" }}>Found</p>
              </div>
            ) : (
              ""
            )} */}
          </div>

          {this.state.currentCount > 0 && itemInfo && itemInfo.status && itemInfo.status.status === 10 ? (
            <div className={`pl-3 pr-3 mb-2 details d-flex`}>
              <Button className="rep_btn1" onClick={() => this.acceptReplaceOrderHandler(itemInfo && itemInfo.productOrderId)}>
                Accept
              </Button>
              <Button
                className="rep_btn2"
                onClick={() => (itemInfo && itemInfo.status && itemInfo.status.status === 10 ? handleCancelOrder(itemInfo) : "")}
              >
                Reject
              </Button>
              <div className="w-100 text-right timeEndsCounter">
                <span className="mr-1">
                  <img src={orderSummary_replaceTimer} height={12} alt="timer" />
                </span>
                {convertSecondsToMinutesTwoPads(this.state.currentCount)}
              </div>
            </div>
          ) : (
            ""
          )}
        </>
      );
    } else if (STATUS === 3) {
      return (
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
                {itemInfo && itemInfo.sellerSingleUnitPrice && itemInfo.sellerSingleUnitPrice.finalUnitPrice.toFixed(2)}
                {/* {itemInfo && itemInfo.packaging && itemInfo.packaging.unitType} */}
              </span>
            </div>

            <div style={{ fontWeight: 700 }}>
              {itemInfo && itemInfo.currencySymbol}{" "}
              {itemInfo && itemInfo.sellerAccounting && itemInfo.sellerAccounting.finalUnitPrice.toFixed(2)}
            </div>
          </div>
          {itemInfo && itemInfo.status && itemInfo.status.status !== 3 ? (
            <div className="d-flex justify-content-between align-items-center" style={{ width: "15%" }}>
              <img src={Shopping_check} style={{ width: "10px" }} alt="founds" />
              <p style={{ color: "#0AC452", margin: 0, fontSize: "10px" }}>Found</p>
            </div>
          ) : (
            ""
          )}
        </div>
      );
    }
  };
  render() {
    return (
      <div className="">
        {this.renderViewBasedOnStatus()}
        <style>
          {`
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
        .replaceItem_text {
          color: #A1A8D6 !important;
          font-size: 10px !important;
        }
        .rep_btn1 {
          padding: 5px 8px;
          border: 1px solid #000;
          cursor:pointer;
          color: #000;
          background: #FFF;
          border-radius: 5px;
          font-size: 12px;
        }
        .rep_btn2 {
          padding: 5px 8px;
          border: 1px solid #000;
          cursor:pointer;
          color: #000;
          background: #FFF;
          border-radius: 5px;
          font-size: 12px;
          margin-left: 15px;
        }
        .timeEndsCounter {
          font-size: 12px;
          color: #FA081B;
          //font-weight: 700;
        }
        `}
        </style>
      </div>
    );
  }
}

export default ItemInfo;
