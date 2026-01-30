import { call, put } from "redux-saga/effects";
import { setActionCart } from "../../actions/cart/cart";
import { setPromotionSucess } from "../../actions/promotion/promotion";

export function* getPromotionSaga(data) {
    try {
        const PromotionServices = yield call(() => import("../../../services/promotion"));
        const PromoCodeResponce = yield PromotionServices.getPromoCode(data.data);
        if (PromoCodeResponce)
            // yield put(setPromotion(PromoCodeResponce.data));
            yield put(setPromotionSucess(PromoCodeResponce.data));
            yield put(setActionCart(PromoCodeResponce.data));
    } catch (ex) {
        yield put(setPromotionSucess(ex ? ex.response.data : ""));
    }
}