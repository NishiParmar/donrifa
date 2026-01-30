import React from "react";
import _JSXStyle from "styled-jsx/style";
import Button from "../../../components/button/button";
import Wrapper from "../../../hoc/wrapper";
import { STORE_ORDER } from "../../../fixtures/orders/order-types";
import { REPLACEMENT } from "../../../fixtures/orders/order-status-codes";

const getProductStatus = (product) => {
  return product.status ? product.status.status : 99;
};

export const FlowTracking = (props) => {
  const {
    handleReorder,
    product,
    orderData,
    currentOrder,
    openTrackOrder,
    toggleStatusDrawer,
    storeOrderDetailsFunc,
    StoreType,
    handlDeliveryRating,
    orders,
    handleReorderMaster,
  } = props;

  const drawerHandler = (product, orderData) => {
    if (
      orderData.storeType === 6 ||
      orderData.storeType === 2 ||
      orderData.storeType === 11 ||
      orderData.storeType === 2
    ) {
      toggleStatusDrawer();
      storeOrderDetailsFunc(product);
    } else {
      toggleStatusDrawer();
      storeOrderDetailsFunc(product);
      // openTrackOrder(product, { storeName: orderData.storeName });
    }
  };

  const deliveryRating = (orders) => {
    handlDeliveryRating(orders);
  };

  return (
    <Wrapper>
      <Wrapper>
        {StoreType == 8 ? (
          ""
        ) : getProductStatus(product) == 7 ? (
          <Button
            className="intial_rating"
            style={{ marginRight: "12px" }}
            onClick={() => deliveryRating(orders)}
          >
            Rate Service
          </Button>
        ) : (
          ""
        )}

        {StoreType == 8 ? (
          ""
        ) : getProductStatus(product) == 7 ? (
          <Button
            className="intial_rating"
            style={{ marginRight: "12px" }}
            onClick={() => handleReorderMaster(STORE_ORDER, orderData)}
          >
            Reorder
          </Button>
        ) : (
          ""
        )}

        {StoreType == 8 ? (
          ""
        ) : getProductStatus(product) == 3 ? (
          <Button
            className="intial_rating"
            style={{ marginRight: "12px" }}
            onClick={() => handleReorderMaster(STORE_ORDER, orderData)}
          >
            Reorder
          </Button>
        ) : (
          ""
        )}

        {getProductStatus(product) == 1 ||
        getProductStatus(product) == 2 ||
        getProductStatus(product) == 11 ||
        getProductStatus(product) == 9 ||
        getProductStatus(product) == 5 ||
        getProductStatus(product) == 6 ||
        getProductStatus(product) == 8 ||
        getProductStatus(product) == REPLACEMENT ? (
          <div className="reorder col text-right">
            {StoreType == 8 ? (
              ""
            ) : (
              <Button onClick={() => drawerHandler(product, orderData)}>
                Track
              </Button>
            )}
          </div>
        ) : (
          ""
        )}
      </Wrapper>
    </Wrapper>
  );
};
