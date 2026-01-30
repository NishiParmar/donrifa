import { INIT_USER_LOGIN, SET_USER_PROFILE } from "../actionTypes";

export const initUserLogin = (data) => {
    return {
        type: INIT_USER_LOGIN,
        data: data,
    };
}

