import { INIT_USER_SIGNUP, SETUP_SIGNUP_DATA } from "../actionTypes";

export const initUserSignUp = (data) => {
    return {
        type: INIT_USER_SIGNUP,
        data: data,
    };
}

export const setupSignUpData = (data) => {
    return {
        type: SETUP_SIGNUP_DATA,
        data: data,
    };
}