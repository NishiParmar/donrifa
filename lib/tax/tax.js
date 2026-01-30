export const isTaxAvailable = (myCart) =>
  myCart &&
  myCart.accounting &&
  myCart.accounting.tax &&
  myCart.accounting.tax.length > 0 &&
  myCart.accounting.tax.filter(
    (tax) => tax.taxName && tax.taxName.length > 0
  ) &&
  myCart.accounting.tax.filter((tax) => tax.taxName && tax.taxName.length > 0)
    .length > 0;

export const cartLength = (cartProducts) => cartProducts && cartProducts.length;
