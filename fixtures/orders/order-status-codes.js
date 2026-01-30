export const Payment = 0;
export const NEW = 1;
export const CANCELLED = 3;
export const ACCEPTED = 2;
export const PACKED = 4;
export const READY_FOR_PICKUP = 5;
export const IN_DISPATCH = 6;
export const COMPLETED = 7;
export const PICKED = 8;
export const PICKING = 11;
export const REPLACEMENT = 10;
export const PENDING_CONFROM = 9;
export const RETURN_INITIATE = 12;
export const RETURN_COMPLETED = 13;
export const RETURN_CANCELLED = 23;
export const IN_QC_RETURN_ORDER = 24;

export const ORDER_STATUS_OF_MAIN_ORDER = (action) => {
  if (action === 1 || action === "1") {
    return "Pending Accept";
  } else if (action === 2 || action === "2") {
    return "Picking Started";
  } else if (action === 3 || action === "3") {
    return "Cancelled";
  } else if (action === 9 || action === "9") {
    return "Pending Confirmation";
  } else if (action === 8 || action === "8") {
    return "Picking Completed";
  } else if (action === 4 || action === "4") {
    return "Checkout";
  } else if (action === 5 || action === "5") {
    return "Ready For Pickup";
  } else if (action === 6 || action === "6") {
    return "Driver Assigned";
  } else if (action === 7 || action === "7") {
    return "Completed";
  } else if (action === 11 || action === "11") {
    return "Picker Assigned";
  } else if (
    action === 14 ||
    action === "14" ||
    action === 16 ||
    action === "16" ||
    action === 17 ||
    action === "17" ||
    action === 18 ||
    action === "18"
  ) {
    return "Checkout";
  }
};

const commonStyle = { fontSize: "14px", textTransform: "uppercase", fontWeight: 700 };

export const ORDER_STATUS_OF_MAIN_ORDER_COLOR = (action) => {
  if (action === 1 || action === "1") {
    return { color: "#EFC20C", ...commonStyle };
  } else if (action === 2 || action === "2" || action === 11 || action === "11" || action === 8 || action === "8") {
    return { color: "#0C5BEF", ...commonStyle };
  } else if (action === 3 || action === "3") {
    return { color: "#ff4c15", ...commonStyle };
    // } else if (action === 9 || action === "9") {
    //   return "Pending Confirmation";
    // } else if (action === 8 || action === "8") {
    //   return "Picking";
  } else if (action === 4 || action === "4") {
    return { color: "#527D47", ...commonStyle };
  } else if (action === 5 || action === "5") {
    return { color: "#527D47", ...commonStyle };
  } else if (action === 6 || action === "6") {
    return { color: "#527D47", ...commonStyle };
  } else if (action === 7 || action === "7") {
    return { color: "#00B939", ...commonStyle };
  }
};

const orderStatus = (action) => {
  if (action === 1 || action === "1") {
    return "Pending";
  } else if (action === 2 || action === "2") {
    return "Accepted";
  } else if (action === 3 || action === "3") {
    return "Cancelled";
  } else if (action === 9 || action === "9") {
    return "Pending Confirmation";
  } else if (action === 8 || action === "8") {
    return "Picking";
  } else if (action === 4 || action === "4") {
    return "Delivery";
  } else if (action === 5 || action === "5") {
    return "Ready For Pickup";
  } else if (action === 6 || action === "6") {
    return "In Dispatch";
  } else if (action === 7 || action === "7") {
    return "Completed";
  }
};

// action: 8
// body: "Manager has done picking for order no 1831604140181548."
// categoryIdentifier: "order"
// orderFor: 1
// orderForText: "Delivery"
// orderId: "1831604140181548"
// package_id: ""
// product_order_id: ""
// store_order_id: "10371604140181600"
// title: "Shoppd"

const addNewTimeStamp = (mainObject, data) => {
  if (mainObject.storeCategory === "Restaurants") {
    if (data.action === 1) {
      mainObject.orderStatus[0].time = parseInt(new Date().getTime() / 1000);
    } else if (data.action === 2) {
      mainObject.orderStatus[1].time = parseInt(new Date().getTime() / 1000);
    } else if (data.action === 4 || data.action === 5) {
      mainObject.orderStatus[3].time = parseInt(new Date().getTime() / 1000);
    } else if (
      data.action === 6 ||
      data.action === 13 ||
      data.action === 14 ||
      data.action === 16 ||
      data.action === 17 ||
      data.action === 18
    ) {
      mainObject.orderStatus[4].time = parseInt(new Date().getTime() / 1000);
    } else if (data.action === 7) {
      mainObject.orderStatus[5].time = parseInt(new Date().getTime() / 1000);
    }
  } else {
    if (data.action === 1) {
      mainObject.orderStatus[0].time = parseInt(new Date().getTime() / 1000);
    } else if (data.action === 2) {
      mainObject.orderStatus[1].time = parseInt(new Date().getTime() / 1000);
    } else if (data.action === 8) {
      mainObject.orderStatus[3].time = parseInt(new Date().getTime() / 1000);
    } else if (data.action === 4 || data.action === 5) {
      mainObject.orderStatus[4].time = parseInt(new Date().getTime() / 1000);
      mainObject.orderStatus[5].time = parseInt(new Date().getTime() / 1000);
    } else if (
      data.action === 6 ||
      data.action === 13 ||
      data.action === 14 ||
      data.action === 16 ||
      data.action === 17 ||
      data.action === 18
    ) {
      mainObject.orderStatus[6].time = parseInt(new Date().getTime() / 1000);
    } else if (data.action === 7) {
      mainObject.orderStatus[7].time = parseInt(new Date().getTime() / 1000);
    }
  }
};

/** all orders data, mqtt incoming data, mqtt dispatch  */
export const updateStatusOfOrderInLive = (allExisitingOrders, data, handler, isMobile) => {
  try {
    if ((data.product_order_id === "" || data.product_order_id.length === 0) && data.store_order_id.length > 0 && data.orderId.length > 0) {
      for (let i = 0; i < allExisitingOrders.length; i++) {
      
        for (let j = 0; j < allExisitingOrders[i].storeOrders.length; j++) {
        
          if (allExisitingOrders[i].storeOrders[j].storeOrderId === data.store_order_id) {
            /** picking started / status = 11 */
            if (isMobile) {
              allExisitingOrders[i].storeOrders[j].status.status = data.action;
              allExisitingOrders[i].storeOrders[j].status.statusText = orderStatus(data.action);
            }
            for (let k = 0; k < allExisitingOrders[i].storeOrders[j].products.length; k++) {
              allExisitingOrders[i].storeOrders[j].products[k].status.status = data.action;
              allExisitingOrders[i].storeOrders[j].products[k].status.statusText = orderStatus(data.action);
              handler(allExisitingOrders);
            }
          }
        }
      }
    } else if (data.product_order_id === "" && data.store_order_id === "" && data.orderId.length > 0) {
      for (let i = 0; i < allExisitingOrders.length; i++) {
        if (parseInt(allExisitingOrders[i].orderId) === parseInt(data.orderId)) {
          for (let j = 0; j < allExisitingOrders[i].storeOrders.length; j++) {
            for (let k = 0; k < allExisitingOrders[i].storeOrders[j].products.length; k++) {
              if (isMobile) {
                allExisitingOrders[i].storeOrders[j].status.status = data.action;
                allExisitingOrders[i].storeOrders[j].status.statusText = orderStatus(data.action);
              }
              allExisitingOrders[i].storeOrders[j].products[k].status.status = data.action;
              allExisitingOrders[i].storeOrders[j].products[k].status.statusText = orderStatus(data.action);
              handler(allExisitingOrders);
            }
          }
        } else {
          for (let i = 0; i < allExisitingOrders.length; i++) {
            for (let j = 0; j < allExisitingOrders[i].storeOrders.length; j++) {
              if (parseInt(allExisitingOrders[i].storeOrders[j].storeOrderId) === parseInt(data.orderId)) {
                for (let k = 0; k < allExisitingOrders[i].storeOrders[j].products.length; k++) {
                  if (isMobile) {
                    allExisitingOrders[i].storeOrders[j].status.status = data.action;
                    allExisitingOrders[i].storeOrders[j].status.statusText = orderStatus(data.action);
                  }
                  allExisitingOrders[i].storeOrders[j].products[k].status.status = data.action;
                  allExisitingOrders[i].storeOrders[j].products[k].status.statusText = orderStatus(data.action);
                  handler(allExisitingOrders);
                }
              }
            }
          }
        }
      }
    } else if (data.product_order_id.length > 0 && data.store_order_id.length > 0 && data.orderId.length > 0) {
      for (let i = 0; i < allExisitingOrders.length; i++) {
        for (let j = 0; j < allExisitingOrders[i].storeOrders.length; j++) {
          if (isMobile) {
            /** accepted / picking started / checkout status = 2 / status = 4 */
            if (parseInt(allExisitingOrders[i].storeOrders[j].storeOrderId) === parseInt(data.store_order_id)) {
              allExisitingOrders[i].storeOrders[j].status.status = data.action;
              allExisitingOrders[i].storeOrders[j].status.statusText = orderStatus(data.action);
            }
            handler(allExisitingOrders);
          }
          for (let k = 0; k < allExisitingOrders[i].storeOrders[j].products.length; k++) {
            if (parseInt(allExisitingOrders[i].storeOrders[j].storeOrderId) === parseInt(data.store_order_id)) {
              allExisitingOrders[i].storeOrders[j].status.status = data.action;
              allExisitingOrders[i].storeOrders[j].status.statusText = orderStatus(data.action);
            }
            if (parseInt(allExisitingOrders[i].storeOrders[j].products[k].productOrderId) === parseInt(data.product_order_id)) {
              allExisitingOrders[i].storeOrders[j].products[k].status.status = data.action;
              allExisitingOrders[i].storeOrders[j].products[k].status.statusText = orderStatus(data.action);
              handler(allExisitingOrders);
            }
          }
        }
      }
    } else {
    }
  } catch (e) {
  }
};

/** update the drawer data on incoming mqtt */
export const updateDrawerDataOnIncomingMqtt = (storeData, data, handler) => {
  if (data.product_order_id.length > 0 && data.store_order_id.length > 0 && data.orderId.length > 0) {
    addNewTimeStamp(storeData, data);
    storeData.status.status = data.action;
    handler(storeData);
    for (let k = 0; k < storeData.products.length; k++) {
      storeData.status.status = data.action;
      storeData.status.statusText = orderStatus(data.action);
      if (parseInt(storeData.products[k].productOrderId) === parseInt(data.product_order_id)) {
        storeData.products[k].status.status = data.action;
        storeData.products[k].status.statusText = orderStatus(data.action);
        storeData.products[k].status.updatedOnTimeStamp = new Date().getTime() / 1000;
        handler(storeData);
      }
    }
  } else if (
    parseInt(storeData.masterOrderId) === parseInt(data.orderId) ||
    parseInt(storeData.storeOrderId) === parseInt(data.store_order_id) ||
    parseInt(storeData.storeOrderId) === parseInt(data.orderId)
  ) {
    addNewTimeStamp(storeData, data);
    storeData.status.status = data.action;
    storeData.status.statusText = orderStatus(data.action);
    for (let k = 0; k < storeData.products.length; k++) {
      storeData.products[k].status.status = data.action;
      storeData.products[k].status.statusText = orderStatus(data.action);
      storeData.products[k].status.updatedOnTimeStamp = new Date().getTime() / 1000;
      handler(storeData);
    }
  }
};
