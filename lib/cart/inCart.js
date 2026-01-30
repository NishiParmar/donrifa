// Returns true if the product is already in cart, false otherwise
export const inCart = (product, cart) => {
  // let existIndex = cart ? cart.findIndex((cartItem) => cartItem._id === product || cartItem.childProductId === product || cartItem.centralProductId === product) : -1;
  let existIndex = cart
    ? cart.findIndex(
        cartItem =>
          cartItem._id === product ||
          cartItem.childProductId === product ||
          cartItem.centralProductId === product
      )
    : -1;
  return existIndex;
};

export const inCartPDP = (product, cart) => {
  // console.log("inCartPDPRafflesinCartPDPRaffles",product)
  // let existIndex = cart ? cart.findIndex((cartItem) => cartItem._id === product || cartItem.childProductId === product || cartItem.centralProductId === product) : -1;
  let existIndex = cart
    ? cart.findIndex(
        cartItem =>
          
          cartItem.unitId === product ||
          cartItem._id === product
      )
    : -1;
  return existIndex;
};

export const inCartPDPRaffles = (product, cart) => {
  // let existIndex = cart ? cart.findIndex((cartItem) => cartItem._id === product || cartItem.childProductId === product || cartItem.centralProductId === product) : -1;
  let existIndex = cart
    ? cart.findIndex(
        cartItem =>
          cartItem?.ticketDetails?.ticketId === product 
      )
    : -1;
  return existIndex;
};
