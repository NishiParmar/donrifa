// Moment Js Components
import moment from "moment";

export const formatDate = (date, format) => {
  return moment(date).format(format);
};

export const momentizedDate = (date) => {
  return moment(date);
};

export const formatOrderDate = (date) => {
  return moment(date).format("Do MMM Y, hh:mm a");
};
export const formatOrderDateUnix = (date) => {
  return moment.unix(date).format("Do MMM Y, hh:mm a");
};

export const formatSlotproduct = (time) => {
  return moment.unix(time).utc().format("hh: mm a");
};

export const formatOrderDateWithYear = (date) => {
  return moment(date).format("Do MMM Y hh:mm a");
};

export const formatTImeSlots = (date) => {
  return moment(date).format("hh:mm a");
};

export const formatDateSlots = (date) => {
  return moment.utc(date).format("Do MMM Y");
};

export const formatOrderDateSlots = (date) => {
  return moment.utc(date).format("hh:mm a");
};

export const formatOrderDatePickup = (date) => {
  return moment.utc(date).format("Do MMM Y hh:mm a");
};

export const formatOrderDateDelivery = (date) => {
  return moment(date).format("HH:mm:ss");
};

export const timestampTomomentizedDate = (timestampDate) => {
  return moment.unix(timestampDate);
};


export const GiveSecondfromTime = (sc) => {
  if(sc > 1) {
    return Math.floor(sc  % 60)
  }
  return 0;
}
export const GiveHourfromTime = (sc) => {
  if(sc > 1) {
    return Math.floor((sc / 60 / 60) % 24);
  }
  return 0;
}
export const GiveMinutesfromTime = (sc) => {
  if(sc > 1) {
    return Math.floor((sc / 60) % 60);
  }
  return 0;
}

export const GiveDayfromTime = (ms) => {
  if(ms > 1) {
    var diff =  moment.duration(ms * 1000);
     return Math.floor(diff.asDays()); 
  }
  return 0;

}
