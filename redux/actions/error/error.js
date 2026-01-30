import { ERROR } from "../actionTypes";

const setError = (data) => {
  return {
    type: ERROR,
    data
  }
}

export default setError;