import Axios from "axios";
import { API_NY_URL } from "../lib/config";

export const refreshAccessToken = (payload) => {
    return Axios.post(`${API_NY_URL}/generateTokekldsfn`, payload);
}