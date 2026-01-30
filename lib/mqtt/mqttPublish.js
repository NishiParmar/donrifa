const hasUndefined = (target) => {
  for (var member in target) {
    if (target[member] === undefined || target[member] === null) return true;
  }
  return false;
};

export const subscribeToDriverUtils = (payload, client, store) => {
  if (hasUndefined(payload)) {
    console.log("some fields are missing message cannot be sent over mqtt");
  } else {
    try {
      client?.subscribe(payload);
    } catch (e) {
      console.log("failed to subscribe driver");
    }
  }
};

export const subscribeToSelfUtils = (payload, client, store) => {
  if (hasUndefined(payload)) {
    console.log("some fields are missing message cannot be sent over mqtt");
  } else {
    // try {
    client?.subscribe(payload);
    // } catch (e) {
    //   console.log("failed to subscribe self");
    // }
  }
};

export const subscribeToPickerUtils = (payload, client, store) => {
  if (hasUndefined(payload)) {
    console.log("some fields are missing message cannot be sent over mqtt");
  } else {
    try {
      client?.subscribe(payload);
    } catch (e) {
      console.log("failed to subscribe picker");
    }
  }
};
