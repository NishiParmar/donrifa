import { QTY_UNITS } from "../config";
import { inCartPDP, inCart, inCartPDPRaffles } from "./inCart";

import { CartQtyOptions } from "../../fixtures/cart/cart";

// return cart product quantity unit based on type of user - pdp page
export const getCartProductUnitPDP = (
  cartProducts,
  isDistributor,
  ProductData,
  selectedColorVariant,
  selectedSizeVariant
) => {

  let currentProductQtyUnit =
    ProductData && ProductData.packageType
      ? ProductData.packageType
      : ProductData &&
        ProductData.mouData &&
        ProductData.mouData.mesurmentQuantity
        ? ProductData.mouData.mesurmentQuantity
        : "Quantity";

  return currentProductQtyUnit
    ? currentProductQtyUnit.charAt(0).toUpperCase() +
    currentProductQtyUnit.slice(1)
    : currentProductQtyUnit;
};

// return cart product quantity unit based on type of user - any pages other than pdp
export const getCartProductUnit = (
  cartProducts,
  ProductData,
  isDistributor
) => {
  let currentProductQtyUnit =
    ProductData && ProductData.packageType
      ? ProductData.packageType
      : "Quantity";

  return currentProductQtyUnit
    ? currentProductQtyUnit.charAt(0).toUpperCase() +
    currentProductQtyUnit.slice(1)
    : currentProductQtyUnit;
};

// return cart product quantity unit based on type of user
export const getCartProductQtyPDP = (
  cartProducts,
  ProductData,
  selectedColorVariant,
  selectedSizeVariant
) => {
  let currentProductQty =
    cartProducts &&
      inCartPDP(
        selectedSizeVariant
          ? getCompareKey(selectedSizeVariant)
          : selectedColorVariant
            ? getCompareKey(selectedColorVariant)
            : getCompareKey(ProductData),
        cartProducts
      ) >= 0
      ? cartProducts[
        inCartPDP(
          selectedSizeVariant
            ? getCompareKey(selectedSizeVariant)
            : selectedColorVariant
              ? getCompareKey(selectedColorVariant)
              : getCompareKey(ProductData),
          cartProducts
        )
      ].quantity
      : 0;

  return currentProductQty;
};

export const getExtraQuantity = (minQty) => {
  return Array.from(new Array(minQty - 1)).map((item, index) => {
    return CartQtyOptions.length + index + 1;
  });
};

const getCompareKey = (product) => {
  return product && product.childProductId;
};

export const getRafflesCartQtyPDP = (
  cartProducts,
  ProductData,
  SelectedTicket,
) => {
  let currentProductQty =
    cartProducts &&
      inCartPDPRaffles(
        SelectedTicket
          ? getCompareKeyRaffles(SelectedTicket)
          : getCompareKeyRaffles(ProductData),
        cartProducts
      ) >= 0
      ? cartProducts[
        inCartPDPRaffles(
          SelectedTicket
            ? getCompareKeyRaffles(SelectedTicket)
            : getCompareKeyRaffles(ProductData),
          cartProducts
        )
      ].quantity
      : 0;

  return currentProductQty;
};


const getCompareKeyRaffles = (product) => {
  return product && product;
};


// Returns all ticket quantities as a key-value object where key = ticketId, value = quantity
// export const getCartProductticketQtyPDP = (
//   cartProducts = [],
//   productData = {}
// ) => {
//   const ticketQtyMap = {};

//   // If no cart products or tickets, return empty map
//   if (!cartProducts.length || !productData?.tickets?.length) {
//     return ticketQtyMap;
//   }

//   // Iterate through all cart products and map quantities by ticketId
//   cartProducts.forEach((item) => {  
//     console.log('Cart Item:', item);
//     const ticketId = item?.ticketDetails?.ticketId;
//     if (ticketId) {
//       // Store quantity object with ticket ID as key
//       ticketQtyMap[ticketId] = item.quantity;
//       ticketQtyMap[ticketId] = item.addToCartOnId || null; // Store addToCartOnId if available
//     }
//   });

//   return ticketQtyMap;
// };

export const getCartProductticketQtyPDP = (
  cartProducts = [],
  productData = {}
) => {
  const ticketQtyMap = {};

  if (!cartProducts.length || !productData?.tickets?.length) {
    return ticketQtyMap;
  }

  cartProducts.forEach((item) => {
    const ticketId = item?.ticketDetails?.ticketId;

    if (ticketId) {
      ticketQtyMap[ticketId] = {
        quantity: item.quantity || 0,
        addToCartOnId: item.addToCartOnId || null,
      };
    }
  });

  return ticketQtyMap;
};


// Helper function to get quantity for a specific ticket
export const getTicketQtyFromMap = (ticketQtyMap = {}, ticketId = "") => {
  return ticketQtyMap[ticketId] || 0;
};
