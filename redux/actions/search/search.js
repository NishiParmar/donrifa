import { GET_RECENT_SEARCHES, SET_RECENT_SEARCHES } from "../actionTypes";

export const getRecentSearches = (successCallBack) => {
    return {
        type: GET_RECENT_SEARCHES,
        successCallBack
    }
}

export const setRecentSearches = (data) => {
    return {
        type: SET_RECENT_SEARCHES,
        data: data,
    }
}