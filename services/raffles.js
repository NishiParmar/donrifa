import { get } from "../lib/request";
import { getCookie } from "../lib/session";

export const AllRaffles = (catId) => {
  return get(
    `/home/raffles/all?countryId=${getCookie("C_id") || "633a6c3dd17f0000ea00102e"}${catId ? `&subCategoryId=${catId}` : ''}`
  );
};

// export const AllRafflesList = (skip = 0, limit = 100) => {
//   return get(
//     `/home/raffles/all?countryId=${getCookie("C_id") || "633a6c3dd17f0000ea00102e"}&skip=${skip}&limit=${limit}`
//   );
// };


export const HomeRaffles = () => {
  return get(
    `/home/raffles?categoryId=634fafd52b78504df10a7777&countryId=${getCookie("C_id") || "633a6c3dd17f0000ea00102e"}`
  );
};

export const StoreRaffles = (storeid) => {
  return get(`/store/raffle?storeId=${storeid}`);
}

export const RafflseDetails = (campaignId) => {
  return get(
    `/raffleCampaignDetail?campaignId=${campaignId}&countryId=${getCookie("C_id") || "633a6c3dd17f0000ea00102e"}`
  );
};

