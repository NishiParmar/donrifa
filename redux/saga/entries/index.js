import { put, call } from "redux-saga/effects";
import { setEntriesDataFunc, setEntriesDataLoader } from "../../actions/entries";

export function* getEntriesDataSaga({ limit, skip, listType, callbacksuccess }) {
    try {
        const entriesServices = yield call(() => import("../../../services/merchandise"));
        yield put(setEntriesDataLoader(true));
        const getEntriesDataResp = yield entriesServices.GetMyEntries(
            limit,
            skip,
            listType
        );
        
        if (getEntriesDataResp) {
            let entriesData = getEntriesDataResp.data.data;
            yield put(setEntriesDataLoader(false));
            yield put(setEntriesDataFunc(entriesData));
            if(callbacksuccess) {
                callbacksuccess(entriesData);
            }
        }
    }
    catch (ex) {
        yield put(setEntriesDataLoader(false));
    }
}