import { takeEvery, all } from "redux-saga/effects";

import * as actionTypes from "../actions/actionTypes";

import { initUserLoginSaga, initUserSignUpSaga, initAppConfig } from "./auth";
import { getCategoriesSaga } from "./category/categories";
import { getPromotionSaga } from "./promotion/promotion";
import { getUserProfileSaga } from "../saga/profile/profile";
import { addToCartSaga, getCartSaga, getCartInventorySaga, getDeliveryFeesSaga } from "./cart/cart";
import { getUserLocation } from "./location/location";
import { getRecentSearchesSaga } from "./search/search";
import { getEntriesDataSaga } from "./entries";

export function* watchUserLogin() {
  yield takeEvery(actionTypes.INIT_USER_LOGIN, initUserLoginSaga);
}

export function* watchUserSignUp() {
  yield takeEvery(actionTypes.INIT_USER_SIGNUP, initUserSignUpSaga);
}

export function* getMenuCategories() {
  yield takeEvery(actionTypes.GET_MENU_CATEGORIES, getCategoriesSaga);
}

export function* getPromotion() {
  yield takeEvery(actionTypes.GET_PROMOTION, getPromotionSaga);
}

export function* getProfile() {
  yield takeEvery(actionTypes.GET_USER_PROFILE, getUserProfileSaga);
}

export function* initAddToCart() {
  yield takeEvery(actionTypes.INIT_ADD_TO_CART, addToCartSaga);
}

export function* initgetDeliveryFeesCall() {
  yield takeEvery(actionTypes.GET_DELIVERY_FEES, getDeliveryFeesSaga);
}

export function* getCart() {
  yield takeEvery(actionTypes.GET_CART, getCartSaga);
}

export function* getInventoryCart() {
  yield takeEvery(actionTypes.GET_CART_INVENTORY, getCartInventorySaga);
}

export function* getAppConfig() {
  yield takeEvery(actionTypes.GET_APP_CONFIG, initAppConfig);
}

export function* getCurrentLocation() {
  yield takeEvery(actionTypes.GET_GEO_LOCATION, getUserLocation);
}

export function* getRecentSearches() {
  yield takeEvery(actionTypes.GET_RECENT_SEARCHES, getRecentSearchesSaga);
}

export function* getEntriesData() {
  yield takeEvery(actionTypes.GET_ENTRIES, getEntriesDataSaga);
}

export function* rootSaga() {
  yield all([
    watchUserLogin(),
    watchUserSignUp(),
    getMenuCategories(),
    getPromotion(),
    initgetDeliveryFeesCall(),
    getProfile(),
    initAddToCart(),
    getCart(),
    getInventoryCart(),
    getAppConfig(),
    getCurrentLocation(),
    getRecentSearches(),
    getEntriesData(),
  ]);
}
