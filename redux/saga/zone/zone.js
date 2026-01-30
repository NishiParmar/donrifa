import { put } from "redux-saga/effects";
import { setCurrentLocation, blockCurrentLocation } from "../../actions/location/location";
import { getLocation } from "../../../lib/location/geo-location";
import { getZones } from "../../../services/address";

export function* getZoneData(y) {
    try {
        let x = yield getZones(y.latitude,y.longitude);
        // yield put(setCurrentLocation(x));
    }
    catch (ex) {
        // yield put(blockCurrentLocation(ex));
    }
}
