import { get } from "../lib/request";
import { getCookie } from "../lib/session";

export const AllWinnersAPi = () => {
    return get(
      `/user/winner`
    );
  };