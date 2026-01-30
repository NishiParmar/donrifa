import * as actionTypes from "../actions/actionTypes";
import { updateObject } from "../../shared/utility";
import { LanguageSet } from "../../translations/LanguageSet";
import { DEFAULT_LANGUAGE, RTL, LANG, MQTT_CHANNEL } from "../../lib/config";
import { getCookie, setCookie } from "../../lib/session";
import { getCountryName } from "../../lib/location/getCountry";
import {
  setupUserCity,
  setupUserLocation,
  setupUserCountry,
  setupTokenOnLoad,
} from "../../lib/data-handler/data-handler";
import { subscribeToSelfTopic } from "../../lib/mqtt/utlis";

let isConnected = false; // to track mqtt

const languages = LanguageSet;

let selectedLang = getCookie(LANG)
  ? Object.keys(LanguageSet).findIndex((lang) => lang === getCookie(LANG)) < 0
    ? DEFAULT_LANGUAGE
    : getCookie(LANG) || DEFAULT_LANGUAGE
  : DEFAULT_LANGUAGE;

export const initialState = {
  selectedLang: selectedLang,
  locale: LanguageSet[selectedLang],
  myCart: {},
  footerData: null,
  brandsMenu: null,
  megaMenu: null,
  menuCategories: [],
  homePageSEO:{},
  cities:{},
  deliveryFeesLoading: false,
  entriesDataLoader: false,
  storesData:[],
  notificationCount: null,
  rtl: getCookie(RTL) || false,
  Promotion: {
    email_id: "",
    Category: "",
    region_applied_on: "",
    currency_symbol: "",
    promo_code: "",
    total_purchase_value: "",
    cart_id: "",
    delivery_fee: "",
    currency_name: "",
    user_id: "",
    currency_details: "",
    pickup_state: "",
    wallet_state: "",
    payment_method_type: "",
  },
  entriesData: [],
  EntriesDetails:[],
  liveStatusOfOrder: {},
  deliveryNote: "",
  totalOrdersRedux: [] /** all orders are stored in this  */,
  orderTracking:
    {} /** this variable will store the data of live order tracking */,
  showTrackingMap: false /** this variable toggle map of order tracking */,
  chatMessages: [] /** this will have all chat messages  */,
  drawerData:
    {} /** when drawer opened, populated data of drawer is stored in this */,
  pickerChatMessages: [],
  pickerBottomDrawer: false,
  pickerBikerDrawer: false,
  drawerOpen: false,
  error:{},
  confirmAddressData: {
    addFirstname: "",
    addLastname: "",
    addNum: null,
  },
  snackBar: {
    vertical: "bottom",
    horizontal: "left",
    message: "",
    variant: "",
    timeout: 3000,
    open: false,
  }
};

const updateLocale = (state, action) => {
  return updateObject(state, {
    locale: languages[action.lang],
    selectedLang: action.lang,
  });
};

const messagesFromPicker = (state, action) => {
  /** this is to store all messages on component mounting */
  if (action.msgType === 2) {
    return updateObject(state, {
      pickerChatMessages: [action.data, ...state.pickerChatMessages],
    });
  } else if (action.msgType === 1) {
    /** this is to store all single messages */
    return updateObject(state, {
      pickerChatMessages: [...action.data],
    });
  }
};

const toggleBikerDrawer = (state, action) => {
  return updateObject(state, {
    pickerBikerDrawer: action.data,
  });
};

const togglePickerBottomDrawer = (state, action) => {
  return updateObject(state, {
    pickerBottomDrawer: action.data,
  });
};

const storeAllOrders = (state, action) => {
  return updateObject(state, { totalOrdersRedux: [...action.data] });
};

const storeAllEntries = (state, action) => {
  return updateObject(state, { entriesData: [...action.data] });
};

const storeFilterEntries = (state, action) => {
  return updateObject(state, { filterEntriesData: [...action.data] });
};

const entriesDataLoading = (state, action) => {
  return updateObject(state, { entriesDataLoader: action.data });
};

const storeSingleEntriesDetails = (state, action) => {
  return updateObject(state, { EntriesDetails: action.data });
};

const updateMessage = (state, action) => {
  return updateObject(state, {
    chatMessages: [action.data, ...state.chatMessages],
  });
};

const storeMessages = (state, action) => {
  return updateObject(state, { chatMessages: [...action.data] });
};

const updateRTLStatus = (state, action) => {
  return updateObject(state, { rtl: action.rtl });
};

const updateBonusPoint = (state, action) => {
  return updateObject(state, { bonusPoint: action.data });
};

const updateCartMainValue = (state, action) => {
  return updateObject(state, { cartMainValue: action.data });
};

const updateBonusValue = (state, action) => {
  return updateObject(state, { pointChecked: action.data });
};

const updateCartProductId = (state, action) => {
  return updateObject(state, { addCartProductId: action.data });
};

const updateFinalAmount = (state, action) => {
  return updateObject(state, { FinalAmountCart: action.data });
};

const updateWalletAmount = (state, action) => {
  return updateObject(state, { WalletAmount: action.data });
};

const updateRazorKey = (state, action) => {
  return updateObject(state, { RazorKey: action.data });
};

const updateAddressKey = (state, action) => {
  return updateObject(state, { AddressKey: action.data });
};

const updateCategories = (state, action) => {
  return updateObject(state, { menuCategories: action.data });
};

/** this func will toggle map of order tracking */
const _toggleOrderTrackingModal = (state, action) => {
  return updateObject(state, { showTrackingMap: action.data });
};

const updatePromo = (state, action) => {
  if (action.updateAll) {
    return updateObject(state, {
      Promotion: {
        ...state.Promotion,
        ...action.data,
      },
    });
  } else {
    return updateObject(state, {
      Promotion: {
        ...state.Promotion,
        [action.datatype]: action.data,
      },
    });
  }
};

const updatedPromotion = (state, action) => {
  return updateObject(state, { PromotionData: action.data });
};

const updatedMobilePromo = (state, action) => {
  return updateObject(state, { MobilePromo: action.data });
};

const updateddefaultAddress = (state, action) => {
  return updateObject(state, { DefaultAddress: action.data });
};

const updateSignUpData = (state, action) => {
  return updateObject(state, { userSignUpPayload: action.data });
};

const updateUserProfile = (state, action) => {
  setCookie(MQTT_CHANNEL, action.data.mqttTopic);
  // subscribeToSelfTopic(action.data.mqttTopic);
  subscribeToSelfTopic("message/" + action.data._id);
  return updateObject(state, { userProfileData: action.data });
};

const updateGuestUserProfile = (state, action) => {
  if (action.data) {
    const { city, country, loc, token } = action.data;

    let userLoc = loc;
    userLoc
      ? setupUserLocation(userLoc.split(",")[0], userLoc.split(",")[1])
      : "";

    city ? setupUserCity(city) : "";
    country ? setupUserCountry(getCountryName(country)) : "";

    city ? setupUserCity(city) : "";
    country ? setupUserCountry(getCountryName(country)) : "";

    // setupTokenOnLoad(token ? token.accessToken : "");
  }
  return updateObject(state, { guestUserData: action.data });
};

const updateDistCompanyData = (state, action) => {
  return updateObject(state, { distCompanyData: action.data });
};

const checkForDrawerOpen = (state, action) => {
  return updateObject(state, { drawerOpen: action.data });
};

const updateDistContactData = (state, action) => {
  return updateObject(state, { distContactData: action.data });
};

const updateDistCountryData = (state, action) => {
  return updateObject(state, { distCountryData: action.data });
};

const updateCartAlreadyData = (state, action) => {
  return updateObject(state, { updateCartAlreadyData: true });
};

const updateCartData = (state, action) => {
  return updateObject(state, { myCart: action.data });
};

const updateCartProducts = (state, action) => {
  return updateObject(state, { cartProducts: action.data });
};

const updateCartLoading = (state, action) => {
  return updateObject(state, { cartLoading: action.data });
};

const updateDeliveryFeesLoading = (state, action) => {
  return updateObject(state, { deliveryFeesLoading: action.data });
};

const updateCartStock = (state, action) => {
  return updateObject(state, { outOfstock: action.data });
};

const updateCartProductError = (state, action) => {
  return updateObject(state, { cartError: action.data });
};

const updateCartProductSuccess = (state, action) => {
  return updateObject(state, { cartSucess: action.data });
};

const updateAppConfig = (state, action) => {
  return updateObject(state, { appConfig: action.data });
};

const updateDeliveryConfig = (state, action) => {
  return updateObject(state, { deliveryFees: action.data });
};

const updateDriverFees = (state, action) => {
  return updateObject(state, { driverFees: action.data });
};

const updateCurrentLocation = (state, action) => {
  return updateObject(state, { currentLocation: action.data });
};

const setRecentSearches = (state, action) => {
  return updateObject(state, { recentSearches: action.data });
};
const deleleCart = (state, action) => {
  return updateObject(state, { myCart: {}, cartProducts: [] });
};

const _storeDeliveryNote = (state, action) => {
  return updateObject(state, { deliveryNote: action.data });
};

/** this func will store the data of live order tracking */
const updateOrderTracking = (state, action) => {
  return updateObject(state, { orderTracking: action.data });
};

const liveStatusUpdateFunc = (state, action) => {
  return updateObject(state, { liveStatusOfOrder: action.data });
};

const storeOrderDataDrawerOpened = (state, action) => {
  return updateObject(state, { drawerData: action.data });
};

// Add Store Payload
const updateStorePayload = (state, action) => {
  return updateObject(state, {
    storeDetails: {
      ...state.storeDetails,
      [action.datatype]: action.data,
    },
  });
};

// Add Driver Payload
const updateDriverPayload = (state, action) => {
  return updateObject(state, {
    driverDetails: {
      ...state.driverDetails,
      [action.datatype]: action.data,
    },
  });
};

// Cart / Address / Payment / Order
const updateCartPayload = (state, action) => {
  return updateObject(state, {
    cartData: {
      ...state.cartData,
      [action.datatype]: action.data,
    },
  });
};

// Footer Data Update
const updateFooterData = (state, action) => (
  updateObject(state, {
    footerData: action.data
  })
);

// Brands Data Update
const updateBrandsMenuData = (state, action) => (
  updateObject(state, {
    brandsMenu: action.data
  })
);

const updateMegaMenuData = (state, action) => (
  updateObject(state, {
    megaMenu: action.data
  })
);

const updateError = (state, { data }) => {
  return {
    ...state,
    error: data,
  }
}

const updateCities = (state, action) => {
  return {
    ...state,
    cities: action.data,
  }
}
const updateHomePageSEO = (state, {data}) => {
  return updateObject(state, {homePageSEO: data})
}

const updateNotificationCount = (state, action) => {
  return updateObject(state, {notificationCount: action.data})
}

const updateStoresData = (state, action) => {
  return updateObject(state, {storesData: action.data});
}

const updateAdrsFirstName = (state, action) => {
  return updateObject(state, {"confirmAddressData": {...state.confirmAddressData, addFirstname: action.data}});
}

const updateAdrsLastName = (state, action) => {
  return updateObject(state, {"confirmAddressData": {...state.confirmAddressData, addLastname: action.data}});
}

const updateAdrsNum = (state, { data }) => {
  return {
    ...state,
    confirmAddressData: {
      ...state.confirmAddressData,
      addNum: data,
    },
  }
}

const updateSnackbar = (state, { data }) => {
  return {
    ...state, 
    snackBar: data
  }
}

const closeSnackBar = (state, { data }) => {
  return {
    ...state,
    snackBar: {
      ...state.snackBar,
      open: false,
    }
  }
}

const reducer = (state = initialState, action) => {
  switch (action.type) {
    case actionTypes.CLOSE_SNACKBAR: 
      return closeSnackBar(state, action);
    case actionTypes.SHOW_SNACKBAR:
      return updateSnackbar(state, action);
    case actionTypes.ADD_NUM:
      return updateAdrsNum(state, action);
    case actionTypes.ADD_LAST_NAME:
      return updateAdrsLastName(state, action);
    case actionTypes.ADD_FIRST_NAME:
      return updateAdrsFirstName(state, action);
    case actionTypes.STORESDATA:
      return updateStoresData(state, action);
    case actionTypes.NOTIFICATION_COUNT:
      return updateNotificationCount(state, action);
    case actionTypes.CITIES:
      return updateCities(state, action)
    case actionTypes.HOMEPAGE_SEO:
      return updateHomePageSEO(state, action);
    case actionTypes.ERROR:
      return updateError(state, action);
    case actionTypes.INIT_LANGUAGE_CHANGE:
      return updateLocale(state, action);
    case actionTypes.SETUP_RTL_MODE:
      return updateRTLStatus(state, action);
    case actionTypes.SET_APP_CONFIG:
      return updateAppConfig(state, action);

    case actionTypes.SET_DELIVERY_FEES:
      return updateDeliveryConfig(state, action);

    case actionTypes.SET_BONUS_POINT:
      return updateBonusPoint(state, action);

    case actionTypes.CART_VALUE:
      return updateCartMainValue(state, action);

    case actionTypes.BONUS_POINT:
      return updateBonusValue(state, action);

    case actionTypes.SET_FINAL_AMOUNT:
      return updateFinalAmount(state, action);

    case actionTypes.SET_WALLET_AMOUNT:
      return updateWalletAmount(state, action);

    case actionTypes.SET_RAZOR_KEY:
      return updateRazorKey(state, action);

    case actionTypes.SET_ADDRESS_KEY:
      return updateAddressKey(state, action);

    case actionTypes.SET_DRIVER_FEES:
      return updateDriverFees(state, action);
    case actionTypes.GET_MENU_CATEGORIES:
      return updateCategories(state, action);
    case actionTypes.SET_MENU_CATEGORIES:
      return updateCategories(state, action);
    case actionTypes.SET_PROMOTION:
      return updatePromo(state, action);
    case actionTypes.SETUP_SIGNUP_DATA:
      return updateSignUpData(state, action);
    case actionTypes.CALL_PROMOTION:
      return updatedPromotion(state, action);
    case actionTypes.GET_PROMO_MOBILE:
      return updatedMobilePromo(state, action);
    case actionTypes.DEAFULT_ADDRESS:
      return updateddefaultAddress(state, action);
    case actionTypes.SET_USER_PROFILE:
      return updateUserProfile(state, action);
    case actionTypes.SET_GUEST_USER_PROFILE:
      return updateGuestUserProfile(state, action);
    case actionTypes.SETUP_DIST_COMPANY_INFO:
      return updateDistCompanyData(state, action);
    case actionTypes.SETUP_DIST_CONTACT_INFO:
      return updateDistContactData(state, action);
    case actionTypes.SETUP_DIST_COUNTRY_INFO:
      return updateDistCountryData(state, action);
    case actionTypes.CART_CREATED:
      return updateCartAlreadyData(state, action);
    case actionTypes.SET_CART:
      return updateCartData(state, action);
    case actionTypes.SET_CART_PRODUCTS:
      return updateCartProducts(state, action);

    // Get / Patch Cart Loading Module
    case actionTypes.CART_LOADING:
      return updateCartLoading(state, action);

    case actionTypes.DELIVERY_FEES_LOADER:
      return updateDeliveryFeesLoading(state, action);

    // Get / Patch Cart Out of Stock Error Module
    case actionTypes.OUT_STOCK:
      return updateCartStock(state, action);

    // Get / Patch Cart Error Module
    case actionTypes.PRODUCT_STOCK:
      return updateCartProductError(state, action);

    // Get / Patch Cart Success Module
    case actionTypes.ITEM_ADDED:
      return updateCartProductSuccess(state, action);

    // Show Loader for PLP pasge While Post Cart API Call
    case actionTypes.SET_PRODUCT_ID:
      return updateCartProductId(state, action);

    case actionTypes.SET_GEO_LOCATION:
      return updateCurrentLocation(state, action);

    case actionTypes.SET_RECENT_SEARCHES:
      return setRecentSearches(state, action);

    case actionTypes.DELETE_CART:
      return deleleCart(state, action);

    case actionTypes.STORE_DELIVERY_NOTE:
      return _storeDeliveryNote(state, action);

    case actionTypes.ORDER_TRACKING:
      return updateOrderTracking(state, action);

    case actionTypes.TOGGLE_ORDER_TRACKING_MAP:
      return _toggleOrderTrackingModal(state, action);

    case actionTypes.STORE_MESSAGES:
      return storeMessages(state, action);

    case actionTypes.UPDATE_MQTT_MSG:
      return updateMessage(state, action);

    case actionTypes.LIVE_STATUS_UPDATE:
      return liveStatusUpdateFunc(state, action);

    case actionTypes.STORE_ORDERS:
      return storeAllOrders(state, action);

    case actionTypes.SET_ENTRIES:
      return storeAllEntries(state, action);

    case actionTypes.SINGLE_ENTRIES_DETAILS:
      return storeSingleEntriesDetails(state, action);

    case actionTypes.FILTER_ENTRIES:
      return storeFilterEntries(state, action);
      
    case actionTypes.ENTRIES_LOADER:
      return entriesDataLoading(state, action);

    case actionTypes.STORE_ORDER_DATA_OPENED_DRAWER:
      return storeOrderDataDrawerOpened(state, action);

    case actionTypes.STORE_MESSAGES_FOR_PICKER:
      return messagesFromPicker(state, action);

    case actionTypes.PICKER_BOTTOM_DRAWER:
      return togglePickerBottomDrawer(state, action);

    case actionTypes.PICKER_BIKER_DRAWER:
      return toggleBikerDrawer(state, action);
    case actionTypes.IS_DRAWER_OPEN:
      return checkForDrawerOpen(state, action);
    // Add Product Module
    case actionTypes.SET_SELLER_STORE_DETAILS:
      return updateStorePayload(state, action);

    case actionTypes.SET_DRIVER_DETAILS:
      return updateDriverPayload(state, action);

    // Cart / Address / Payment / Confirm Orer
    case actionTypes.CART_ACTION:
      return updateCartPayload(state, action);
    case actionTypes.SET_FOOTER_DATA:
      return updateFooterData(state, action);
    case actionTypes.SET_BRANDS_MENU_DATA:
      return updateBrandsMenuData(state, action);
    case actionTypes.SET_MEGA_MENU_DATA:
      return updateMegaMenuData(state, action)
    default:
      return state;
  }
};

export default reducer;
