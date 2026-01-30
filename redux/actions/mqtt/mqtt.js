import {
  ORDER_TRACKING,
  STORE_MESSAGES,
  TOGGLE_ORDER_TRACKING_MAP,
  UPDATE_MQTT_MSG,
  LIVE_STATUS_UPDATE,
  STORE_MESSAGES_FOR_PICKER,
  PICKER_BOTTOM_DRAWER,
  PICKER_BIKER_DRAWER,
  IS_DRAWER_OPEN,
} from "../actionTypes";

export const updateMqttMsg = (data) => {
  return {
    type: UPDATE_MQTT_MSG,
    data: data,
  };
};

export const togglePickerBottomDrawer = (data) => {
  return {
    type: PICKER_BOTTOM_DRAWER,
    data: data,
  };
};

export const isDrawerOpen = (data) => {
  return {
    type: IS_DRAWER_OPEN,
    data: data,
  };
};

export const liveStatusUpdate = (data) => {
  return {
    type: LIVE_STATUS_UPDATE,
    data: data,
  };
};

export const orderTracking = (object) => {
  return {
    type: ORDER_TRACKING,
    data: object,
  };
};

export const toggleOrderTrackingMap = (boolean) => {
  return {
    type: TOGGLE_ORDER_TRACKING_MAP,
    data: boolean,
  };
};

export const toggleBikerDrawer = (data) => {
  return {
    type: PICKER_BIKER_DRAWER,
    data: data,
  };
};

export const storeMessages = (data) => {
  return {
    type: STORE_MESSAGES,
    data: data,
  };
};

export const storeMessagesForPicker = (data, msgType) => {
  return {
    type: STORE_MESSAGES_FOR_PICKER,
    data: data,
    msgType: msgType,
  };
};
