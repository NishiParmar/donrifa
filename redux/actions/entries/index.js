import { SET_ENTRIES, GET_ENTRIES, FILTER_ENTRIES, SINGLE_ENTRIES_DETAILS, ENTRIES_LOADER } from "../actionTypes";

export const setEntriesDataFunc = (data) => {
  return {
    type: SET_ENTRIES,
    data: data,
  };
};

export const getEntriesDataFunc = ({ limit , skip, listType , callbacksuccess }) => (
  {
    type: GET_ENTRIES,
    limit,
    skip,
    listType,
    callbacksuccess,
});

export const setEntriesDataLoader = (data) => {
  return {
    type: ENTRIES_LOADER,
    data: data,
  };
};


export const filterEntriesData = (data) => {
  return {
      type: FILTER_ENTRIES,
      data: data,
  }
}

export const setEntriesDetails =(data) => {
  return {
    type: SINGLE_ENTRIES_DETAILS,
    data: data,
}
}