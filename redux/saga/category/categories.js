import { call, put } from "redux-saga/effects";
import { setMenuCategories } from "../../actions/categories/categories"

export function* getCategoriesSaga(data) {
    try {
        const CategoryService = yield call(() => import("../../../services/categories"));
        const CategoriesResponse = yield CategoryService.getMenuCategories();
        if (CategoriesResponse)
            yield put(setMenuCategories(CategoriesResponse.data.data));
    } catch (ex) {
        // console.log("GET CART SAGA -->", ex);
    }
}
