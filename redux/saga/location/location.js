import { put, call } from "redux-saga/effects";

import { setCurrentLocation } from "../../actions/location/location";

export function* getUserLocation() {
    try {
        const GeoServices = yield call(() => import("../../../services/cart"));
        let x = yield GeoServices.getLocation();
        yield put(setCurrentLocation(x));
    }
    catch (ex) {
    }
}
