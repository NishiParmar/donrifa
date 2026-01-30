import React from "react";
import { Shopping_check } from "../../../lib/config";
import _JSXStyle from "styled-jsx/style";
import Button from "../../../components/button/button";
import { acceptReplacedOrder } from "../../../services/order";
import { convertSecondsToMinutesTwoPads } from "../../../fixtures/orders/timeConvertor";
import { orderSummary_replaceTimer, orderSummary_replaceIcon } from "../../../lib/config";
import { connect } from "react-redux";
import { funcToStoreDataInDrawer } from "../../../redux/actions/orders/orders";

let intervalId = "";

class NewRecommendation extends React.Component {
  state = {
    currentCount: "",
    incomingObject: {},
  };

  componentDidMount() {
    if (this.props && this.props.liveStatusOfOrder && this.props.liveStatusOfOrder.action === 3) {
      let array = this.props && this.props.data;
      // let index = array.findIndex((k) => k.productOrderId === this.props.liveStatusOfOrder.product_order_id);
      // if (index > -1) {
      let length = this.props && this.props.data.length - 1;
      let calc =
        array && array[length] && array[length].status && array[length].status.expiryTimeForConfirmation * 1000 - new Date().getTime();
      calc = calc / 1000;
      this.setState({ currentCount: calc });
      intervalId = setInterval(this.timer, 1000);
      // }
    } else {
      let array = this.props && this.props.data;
      let length = this.props && this.props.data.length - 1;
      let calc =
        array && array[length] && array[length].status && array[length].status.expiryTimeForConfirmation * 1000 - new Date().getTime();
      calc = calc / 1000;
      this.setState({ currentCount: calc });
      intervalId = setInterval(this.timer, 1000);
    }
  }

  componentWillMount() {
    clearInterval(intervalId);
  }

  static getDerivedStateFromProps(props, state) {
    let calc;
    if (props && props.liveStatusOfOrder && props.liveStatusOfOrder.action === 3) {
      let array = props && props.data;
      let length = props && props.data.length - 1;
      // let index = array.findIndex((k) => k.productOrderId === props.liveStatusOfOrder.product_order_id);

      // if (index > -1) {
      calc = array && array[length] && array[length].status && array[length].status.expiryTimeForConfirmation * 1000 - new Date().getTime();
      calc = calc / 1000;
      if (calc > 0) {
        return {
          currentCount: parseInt(calc),
          incomingObject: props.liveStatusOfOrder,
        };
      }
      // }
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
    let obj = { ...this.props.drawerData };
    let array = obj && obj.products;
    let index = array.findIndex((k) => k.productOrderId === this.props.liveStatusOfOrder.product_order_id);
    // array[index].status.status = 8;
    acceptReplacedOrder({ orderId: orderId })
      .then((res) => {
      
        // this.props.storeOrderDataOnDrawer(obj);
        this.setState({ currentCount: 0 });
        this.props.onClose();
      })
      .catch((err) => {});
  };
  render() {
    let { data } = this.props;
    return (
      <section>
        <div className="pl-3 pr-3 mb-2 newRecommendation-bg d-flex align-items-center justify-content-between" style={{ height: "25px" }}>
          <span className="newRecommendation-header">NEW RECOMMENDATION</span>
        </div>
        {data &&
          data.map((itemInfo, i) =>
            itemInfo && !("subsitute" in itemInfo) ? (
              <section>
                <div key={i}>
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
                          {itemInfo && itemInfo.packageType
                            ? itemInfo.packageType
                            : itemInfo && itemInfo.quantity && itemInfo.quantity.value}{" "}
                          * {itemInfo && itemInfo.singleUnitPrice && itemInfo.singleUnitPrice.finalUnitPrice.toFixed(2)}
                          {/* {itemInfo && itemInfo.packaging && itemInfo.packaging.unitType} */}
                        </span>
                      </div>
                      {itemInfo &&
                      itemInfo.status &&
                      itemInfo.status.expiryTimeForConfirmation * 1000 < new Date().getTime() &&
                      itemInfo &&
                      itemInfo.status &&
                      !itemInfo.status.customerConfirm ? (
                        <div className="rejectedText">Rejected</div>
                      ) : (
                        <div style={{ fontWeight: 700 }}>
                          {itemInfo && itemInfo.currencySymbol}{" "}
                          {itemInfo && itemInfo.singleUnitPrice && itemInfo.singleUnitPrice.finalUnitPrice.toFixed(2)}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                {/********************************************************** action handlers *******************************************************/}
                {this.state.currentCount > 0 && !itemInfo.status.customerConfirm && 10 === itemInfo.status.status ? (
                  <div className={`pl-3 pr-3 mb-2 details d-flex`}>
                    <Button className="rep_btn1" onClick={() => this.acceptReplaceOrderHandler(itemInfo && itemInfo.productOrderId)}>
                      Accept
                    </Button>
                    <Button className="rep_btn2" onClick={() => this.props.handleCancelOrder(itemInfo)}>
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
              </section>
            ) : (
              ""
            )
          )}
        {/* {this.state.currentCount > 0 &&
                !itemInfo.status.customerConfirm &&
                this.state.incomingObject.product_order_id === itemInfo.productOrderId &&
                10 === itemInfo.status.status ? (
                  <div className={`pl-3 pr-3 mb-2 details d-flex`}>
                    <Button className="rep_btn1" onClick={() => this.acceptReplaceOrderHandler(itemInfo && itemInfo.productOrderId)}>
                      Accept
                    </Button>
                    <Button className="rep_btn2" onClick={() => this.props.handleCancelOrder(itemInfo)}>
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
              </section>
            ) : (
              ""
            )
          )} */}

        <style>
          {`
              .newRecommendation-bg {
                  background: #DCBAF4;
              }
              .newRecommendation-header {
                  color: #891AC9;
                  //font-weight: 700;
              }
              .rep_btn1 {
                padding: 5px 8px;
                border: 1px solid #000;
                cursor: pointer;
                color: #000;
                background: #fff;
                border-radius: 5px;
                font-size: 12px;
              }
              .rep_btn2 {
                padding: 5px 8px;
                border: 1px solid #000;
                cursor: pointer;
                color: #000;
                background: #fff;
                border-radius: 5px;
                font-size: 12px;
                margin-left: 15px;
              }
              .timeEndsCounter {
                font-size: 12px;
                color: #fa081b;
                //font-weight: 700;
              }
              .rejectedText {
                color:  #fa081b;
                font-size: 10px;
                // font-weight: 500;
              }
              `}
        </style>
      </section>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    liveStatusOfOrder: state.liveStatusOfOrder,
    drawerData: state.drawerData,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    storeOrderDataOnDrawer: (data) => dispatch(funcToStoreDataInDrawer(data)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(NewRecommendation);
