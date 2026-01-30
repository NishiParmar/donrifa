export const checkStoreIsSame = (restaurantData, myCart) => {
  if (myCart && myCart.accounting && myCart.accounting.totalQuantity > 0) {
    if (
      (myCart &&
        myCart.sellers &&
        myCart.sellers.length > 0 &&
        myCart.sellers[0].products.length > 0 &&
        myCart.sellers[0].products[0].storeId) ==
      restaurantData.storeData.storeId
    ) {
      return true;
    } else {
      return false;
    }
  } else {
    return true;
  }
};
