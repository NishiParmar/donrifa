import { put, call } from "redux-saga/effects";
import { setRecentSearches } from "../../actions/search/search";


export function* getRecentSearchesSaga(data) {
    try {
        const SearchServices = yield call(() => import("../../../services/search"));
        const getRecentSearchesResp = yield SearchServices.getRecentSearches();

        if (getRecentSearchesResp) {
            let recentSearches = getRecentSearchesResp.data.data;
            yield put(setRecentSearches(recentSearches));
        }
    }
    catch (ex) {
        // console.log("GET CART SAGA -->", ex);
    }
} ``