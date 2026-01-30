import { SETUP_RTL_MODE } from "../actionTypes";

export const setupRTLMode = (rtl) => {
    return {
        type: SETUP_RTL_MODE,
        rtl: rtl,
    };
}