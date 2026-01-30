import Router from "next/router";

export const getUrlSlugs = () => {
  let urlPath = Router.asPath;
  return urlPath
    .split("/")
    .filter((slug) => slug && slug.length > 0)
    .map((slug) => slug.replace(/%20/g, " ").replace(/-percentage/g, "%"));
};

export const getProductListSlugs = () => {
  let urlPath = Router.asPath;
  return urlPath
    .split("/")
    .filter((slug) => slug && slug.length > 0)
    .map((slug) =>
      slug
        .replace(/-percentage/g, "%")
        .replaceAll("-", " ")
        .replaceAll("_", "-")
    );
};

export const getProductSlugs = () => {
  let urlPath = window.location.pathname + window.location.search;
  return urlPath
    .split("/")
    .filter((slug) => slug && slug.length > 0)
    .map((slug) =>
      slug
        .replace(/-percentage/g, "%")
        .replaceAll("-", " ")
        .replaceAll("_", "-")
    );
};

export const getWindowSlug = () => {
  let urlPath = window.location.pathname;

  return urlPath
    .split("/")
    .filter((slug) => slug && slug.length > 0)
    .map((slug) =>
      slug
        .replaceAll("-", " ")
        .replace(/-percentage/g, "%")
        .replaceAll("_", "-")
    );
};
