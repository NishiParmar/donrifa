import { convertToFloat } from "../../../../lib/math/convertToFloat";

// Payment Text Method Module
export const handlePaymentMethod = (order) => {
  let Method = order && order.accounting && order.accounting.payBy;
  let PaymentMethod = [];

  if (Method && Method.rewardWallet) {
    PaymentMethod.push(`Pay By Reward :`);
  } else if (Method && Method.wallet) {
    PaymentMethod.push(`Pay By Wallet :`);
  }

  return PaymentMethod;
};

// Payment Price Method Module
export const handlePaymentMethodPrice = (order) => {
  let Method = order && order.accounting && order.accounting.payBy;

  if (Method && Method.rewardWallet) {
    return `${
      order && order.accounting && order.accounting.currencySymbol
        ? order.accounting.currencySymbol
        : "US$"
    }  ${convertToFloat(Method.rewardWallet, 2)}`;
  }
  else if(Method && Method.wallet) {
    return `${
      order && order.accounting && order.accounting.currencySymbol
        ? order.accounting.currencySymbol
        : "US$"
    }  ${convertToFloat(Method.wallet, 2)}`;
  }
};
