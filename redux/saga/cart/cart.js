import { put, call } from "redux-saga/effects";
import { SHOW_SNACKBAR } from "../../actions/actionTypes";
import {
  getCartAction,
  cartLoading,
  setCartAction,
  setCartProducts,
  productStock,
  itemAddedtoCart,
} from "../../actions/cart/cart";
import { deliveryFeesLoading, getDeliveryFeesAction, setDeliveryFees } from "../../actions/deliveryFees/deliveryFees";

export function* addToCartSaga(action) {
  const { data, DeliveryFeesPayload, meta = {} } = action;
  const { onSuccess, onError } = meta;

  yield put(cartLoading(true));
  yield put(itemAddedtoCart(false));
  let checkCardAction = data?.data?.cartStatus;
  try {
    const CartServices = yield call(() =>
      import("../../../services/cart")
    );

    const response = yield call(CartServices.addToCart, data);

    if (response?.name === "error") {
      yield put({
        type: SHOW_SNACKBAR,
        data: {
          vertical: "bottom",
          horizontal: "left",
          message: response.message,
          variant: "error",
          timeout: 2000,
          open: true,
        },
      });

      yield put(cartLoading(false));
      yield put(productStock(true));

      // 🔥 THIS IS WHAT MAKES .catch() WORK
      onError?.(response);
      return;
    }

    yield put({
      type: SHOW_SNACKBAR,
      data: {
        vertical: data?.isMobile ? "top" : "bottom",
        horizontal: "left",
        message: checkCardAction == "removedcart" ? "Product Removed Sucessfully" : "Product Added Sucessfully",
        variant: checkCardAction == "removedcart" ? "warning" : "success",
        timeout: 2000,
        open: true,
      },
    });

    yield put(getCartAction());
    if (DeliveryFeesPayload) {
      yield put(getDeliveryFeesAction(DeliveryFeesPayload));
    }

    yield put(cartLoading(false));
    yield put(itemAddedtoCart(true));

    // 🔥 THIS IS WHAT MAKES .then() WORK
    onSuccess?.(response);
  } catch (err) {
    yield put(cartLoading(false));

    // 🔥 SAFETY NET
    onError?.(err);
  }
}

// use if went to call DeliveryFee api from redux saga
export function* getDeliveryFeesSaga(data) {
  try {
    const CartServices = yield call(() => import("../../../services/cart"));
    yield put(deliveryFeesLoading(true));
    const addToCartResponse = yield CartServices.getInvetoryCart(data?.data?.cartId, data?.data?.deliveryAddressId);
    const calculateFee = addToCartResponse?.data?.data ? addToCartResponse?.data?.data?.deliveryFee : 0;
    yield put(setDeliveryFees(calculateFee));
    yield put(deliveryFeesLoading(false));
    // if (addToCartResponse?.name == "error") {
    //   yield put(itemAddedtoCart(false));
    // } else {
    //   yield put(getCartAction());
    //   yield put(itemAddedtoCart(true));
    // }
  } catch (ex) {
    // yield put(itemAddedtoCart(false));
    yield put(deliveryFeesLoading(false));
  }
}

export function* getCartSaga(data) {
  try {
    const CartServices = yield call(() => import("../../../services/cart"));
    const getCartResponse = yield CartServices.getCart();

    if (getCartResponse) {
      let cartData = getCartResponse.data.data;
      let cartProducts = [];

      // take all sellers products into 1 array, so we can identify easily - cart products
      cartData &&
        cartData.sellers &&
        cartData.sellers.map((seller, sellerIndex) => {
          seller &&
            seller.products &&
            seller.products.map((product, productIndex) => {
              cartProducts.push(product);
            });
        });

      yield put(setCartAction(cartData));
      yield put(setCartProducts(cartProducts));
    }
  } catch (ex) {
    yield put(setCartAction({}));
    yield put(setCartProducts([]));
  }
}

export function* getCartInventorySaga(data) {
  try {
    const CartServices = yield call(() => import("../../../services/cart"));
    const getCartResponse = yield CartServices.getInvetoryCart();

    if (getCartResponse) {
      let cartData = getCartResponse.data.data;
      let cartProducts = [];

      // take all sellers products into 1 array, so we can identify easily - cart products
      cartData &&
        cartData.sellers &&
        cartData.sellers.map((seller, sellerIndex) => {
          seller &&
            seller.products &&
            seller.products.map((product, productIndex) => {
              cartProducts.push(product);
            });
        });

      yield put(setCartAction(cartData));
      yield put(setCartProducts(cartProducts));
    }
  } catch (ex) {
    yield put(setCartAction({}));
    yield put(setCartProducts([]));
  }
}
