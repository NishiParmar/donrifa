import { GET_ZONE } from "../actionTypes";

export const setupZoneData = (data) => {


    return {
        type: GET_ZONE,
        data: data,
    };
}