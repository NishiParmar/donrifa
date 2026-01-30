export const subscribeToDriverTopic = async (payload) => {
  const RxjsSubjects = await import("./subject");
  const { subscribeToDriverSubject } = RxjsSubjects;
  try {
    if (payload.length === 0 || payload === "") {
      console.log("empty");
    } else {
      console.log("%c DRIVER CONNECTED", "background: #000000; color: #FFFFFF; font-size: 18px;");
      subscribeToDriverSubject.next(payload);
    }
  } catch (e) {
    console.log("%c DRIVER FAILED", "background: #000000; color: #FFFFFF; font-size: 18px;");
    console.log("err", e);
  }
};

export const subscribeToPickerTopic = async (payload) => {
  const RxjsSubjects = await import("./subject");
  const { subscribeToPickerSubject } = RxjsSubjects;
  try {
    if (payload.length === 0 || payload === "") {
      console.log("empty");
    } else {
      console.log("%c PICKER CONNECTED", "background: #FF0000; color: #FFFFFF; font-size: 18px;");
      subscribeToPickerSubject.next(payload);
    }
  } catch (e) {
    console.log("%c PICKER FAILED", "background: #FF0000; color: #FFFFFF; font-size: 18px;");
    console.log("err", e);
  }
};

export const subscribeToSelfTopic = async (payload) => {
  const RxjsSubjects = await import("./subject");
  const { subscribeToSelfSubject } = RxjsSubjects;
  try {
    if (payload.length === 0 || payload === "") {
      console.log("empty");
    } else {
      console.log("%c SELF CONNECTED", "background: #0000FF; color: #FFFFFF; font-size: 18px;");
      subscribeToSelfSubject.next(payload);
    }
  } catch (e) {
    console.log("%c SELF FAILED", "background: #0000FF; color: #FFFFFF; font-size: 18px;");
    console.log("err", e);
  }
};
