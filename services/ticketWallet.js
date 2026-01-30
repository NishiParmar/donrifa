import { get, patch, post } from "../lib/request";

export const ticketWalletBalance = (language) => {
    return get(`/ticketWalletAmount`,{
      lan: language,});
};

export const updateTicketBalance = (payload,lan) => {
  return patch(`/ticketBalanceUpdate`, payload , {
     lan: lan
  });
};

export const updateTicketWalletBalance = (payload,lan) => {
  return post(`/storeTicketWalletStatement`, payload , {
     lan: lan
  });
};

export const listTicketWalleTransaction = (payload,lan) => {
  return post(`/listTicketWalletStatement`, payload , {
     lan: lan
  });
};




