import {
  getPY,
  postWithTokenPy,
  deleteDataPY,
  patchWithTokenPy,
} from "../lib/request";

export const getShoppedData = (header, params) => {
  return getPY(`/shopping/list?q=${params.q}`, header, params);
};

export const createNewListApi = (header, data) => {
  return postWithTokenPy("/shopping/list", data, header);
};

export const deleteWishlistApi = (data) => {
  return deleteDataPY("/product/shopping/list", data);
};

export const editListApi = (data) => {
  return patchWithTokenPy("/product/shopping/list", data);
};

export const deleteList = (data) => {
  return deleteDataPY(`/shopping/list`, data);
};


