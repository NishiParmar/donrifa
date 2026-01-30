import { put, call } from "redux-saga/effects";
import * as ProfileActions from "../../actions/profile/profile";

// export function* getUserProfileSaga(data) {
//   try {
//     const profileResponse = yield getUserProfile(data.data);

//     profileResponse
//       ? yield put(ProfileActions.setUserProfile(profileResponse.data.data))
//       : ""; // dispatch the action to set user data in redux
//   } catch (ex) {
//   }
// }

export function* getUserProfileSaga(data) {
  try {
    const ProfileServices = yield call(() => import("../../../services/profile"));

    const profileResponse = yield ProfileServices.getUserProfile(data.data);
    profileResponse
      ? yield put(ProfileActions.setUserProfile(profileResponse.data.data))
      : ""; // dispatch the action to set user data in redux

    // if (profileResponse) {
    //   const xyz = yield authUserStoreSellerdata(
    //     profileResponse.data.data && profileResponse.data.data._id
    //   );

    //   let Status = {
    //     status: xyz.data && xyz.data.data && xyz.data.data[0].status,
    //   };
    //   yield put(ProfileActions.setUserProfile(Status)); // dispatch the action to set user data in redux
    // }
  } catch (ex) {}
}
