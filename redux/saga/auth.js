import { put, call } from "redux-saga/effects";

import { setCookie } from "../../lib/session";
import { AUTH_PASS } from "../../lib/config";
import * as ProfileActions from "../actions/profile/profile";
import * as ConfigActions from "../actions/config/config";

export function* initUserLoginSaga(data) {
  const AuthServices = yield call(() => import("../../services/userAuth"));
  const loginResponse = yield AuthServices.authUserLogin(data.data);
  yield put(ProfileActions.setUserProfile(loginResponse.data.data)); // dispatch the action to set user data in redux
}

export function* initUserSignUpSaga(data) {
  const AuthServices = yield call(() => import("../../services/userAuth"));
  const signUpResponse = yield AuthServices.authUserSignUp(data.data);

  if (signUpResponse && signUpResponse.data && signUpResponse.data.data) {
    const TokenServices = yield call(() => import("../../lib/data-handler/data-handler"));
    TokenServices.setupToken("token", signUpResponse.data.data.token.accessToken);
    setCookie(AUTH_PASS, true);
    yield put(ProfileActions.setUserProfile(signUpResponse.data.data)); // dispatch the action to set user data in redux
  }
}

export function* initAppConfig() {
  try {
    const AppServices = yield call(() => import("../../services/app"));
    const appConfigResponse = yield AppServices.getConfigData();

    if (appConfigResponse && appConfigResponse.data && appConfigResponse.data.data) {
      yield put(ConfigActions.setAppConfig(appConfigResponse.data.data)); // dispatch the action to set app config data in redux
    }
  } catch (ex) {
  }
}