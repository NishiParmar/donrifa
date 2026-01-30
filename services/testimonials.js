import { get } from "../lib/request";
import { getCookie } from "../lib/session";

export const Testimonialsdata = () => {
    return get(
      `/caseStudyDetails?storeId=0&limit=0&skip=0`
    );
  };