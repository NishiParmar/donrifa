import { Both_txt, Later_txt, Now_txt } from "./config";

// utility function to get the booking available types
export const getSheduleBookingType = (storeConfig, cartConfig) => {
  const { scheduleBooking, nowBooking, shiftSelection } = storeConfig || {};

  let StoreData =
    cartConfig && cartConfig.sellers
      ? cartConfig.sellers.map((data) => {
          if (nowBooking === 1 && scheduleBooking === 1) {
            return data.storeIsOpen === true ? "both" : "later";
          } else if (nowBooking === 1 && shiftSelection === 0) {
            return data.storeIsOpen === true ? "now" : "later";
          } else if (nowBooking === 0 && shiftSelection === 1) {
            return data.storeIsOpen === true ? "later" : "later";
          }
        })
      : "";

  return StoreData;
};

// utility function to get the booking available types
export const getStoreBookingType = (storeConfig, storeData) => {
  const { scheduleBooking, nowBooking, shiftSelection } = storeConfig || {};

  let bookingType = "";

  if (nowBooking === 1 && scheduleBooking === 1) {
    bookingType =
      storeData && storeData.storeIsOpen === true ? Both_txt : Later_txt;
  } else if (nowBooking === 1 && shiftSelection === 0) {
    bookingType =
      storeData && storeData.storeIsOpen === true ? Now_txt : Later_txt;
  } else if (nowBooking === 0 && shiftSelection === 1) {
    bookingType =
      storeData && storeData.storeIsOpen === true ? Later_txt : Later_txt;
  }

  return bookingType;
};

// utility function to get the booking available types For Food Flow
export const getSheduleBookingTypeFood = (storeConfig, cartConfig) => {
  const { scheduleBooking, nowBooking, shiftSelection } = storeConfig || {};

  let StoreFoodData =
    cartConfig && cartConfig.sellers && cartConfig.sellers[0]
      ? cartConfig.sellers[0].storeIsOpen
      : "";

  if (nowBooking === 1 && scheduleBooking === 1) {
    return StoreFoodData === true ? "both" : "later";
  } else if (nowBooking === 1 && shiftSelection === 0) {
    return StoreFoodData === true ? "now" : "later";
  } else if (nowBooking === 0 && shiftSelection === 1) {
    return StoreFoodData === true ? "later" : "later";
  }

  return StoreFoodData;
};

// nowBooking 1 and shiftSelection 0 and storeIsOpen open ==> (Direct Payment).

// nowBooking 1 and shiftSelection 0 and storeIsOpen close ==> (delivery later)

// nowBooking 1 and shiftSelection 1 and storeIsOpen open ==> (delivery later/now)

// nowBooking 1 and shiftSelection 1 and storeIsOpen close ==> (delivery later)

// scheduleBooking 1 and nowBooking 0 and storeIsOpen close/open ==> (delivery later)

// utility function to Check data is available or not
export const getSheduleBookingSlotType = (seller) => {
  let ProductArray = [];

  seller
    ? seller.map((data, index) =>
        data && data.products
          ? data.products.map((product) => {
              ProductArray.push({
                pid: product._id,
                SelectedProduct: product,
                available: product.inStock
                  ? true
                  : product.allowOrderOutOfStock
                  ? true
                  : false,
              });
            })
          : ""
      )
    : "";

  return ProductArray;
};
