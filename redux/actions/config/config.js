import { SET_APP_CONFIG, GET_APP_CONFIG, SET_FOOTER_DATA, SET_BRANDS_MENU_DATA, SET_MEGA_MENU_DATA } from "../actionTypes";

export const getAppConfig = (data) => {
    return {
        type: GET_APP_CONFIG,
        data: data,
    }
}

export const setAppConfig = (data) => {
    return {
        type: SET_APP_CONFIG,
        data: data,
    }
}

export const setFooterData = (data) => ({
    type: SET_FOOTER_DATA,
    data
});

export const setBrandsMenuData = (data) => ({
    type: SET_BRANDS_MENU_DATA,
    data
});

export const setMegaMenuData = (data) => ({
    type: SET_MEGA_MENU_DATA,
    data
});