import { SET_GUEST_USER_PROFILE } from "../actionTypes";

export const setGuestUserProfile = (data) => {
    return {
        type: SET_GUEST_USER_PROFILE,
        data: data,
    };
}

