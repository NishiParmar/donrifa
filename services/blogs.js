import axios from "axios";

export const getBlog = (Number) => {
  return axios.get(
    `https://ghost.emporium.ae/ghost/api/v3/admin/posts?limit=${12}&page=${Number}`
  );
};

export const getAllBlogs = () => {
  return axios.get(
    `https://ghost.emporium.ae/ghost/api/v3/admin/posts?limit=${12}&page=${1}&filter=store_category_id:620cbd0bd3f999273e4839b3`
  );
};
