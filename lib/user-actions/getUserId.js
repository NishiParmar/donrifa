import { getCookie } from "../session";
import { UID } from "../config";

export const getUserId = (userProfileData) => {
    return userProfileData ? userProfileData.userType : getCookie(UID) || 1;
}