import {
  PROD_LIST_PAGE,
  CAT_URL,
  OFFERS_URL,
  BRAND_URL,
  ATTR_URL,
  STORE_URL,
} from "../../fixtures/path/path";
import { setLocalStorage } from "../session";

// Mega Menu Module
export const ProductListPath = (rowData) => {
  // console.log("rowData", rowData)
  switch (rowData.entityLinkedWith) {
    case 1:
      return `${PROD_LIST_PAGE}/${BRAND_URL}/${rowData.entity &&
        rowData.entity[0] &&
        rowData.entity[0].name.replace(/ /g, "-").replace(/%26/g, "&")
        }`;

    case 2:
      if (rowData.level == 1) {
        return `${PROD_LIST_PAGE}/${CAT_URL}/${rowData.firstCategoryName
          .replace("-", "_")
          .replace(/ /g, "-")
          .replace(/%26/g, "&")}/id/${rowData.firstCategoryId
            .replace("-", "_")
            .replace(/ /g, "-")
            .replace(/%26/g, "&")}`;
      } else if (rowData.level == 2) {
        return `${PROD_LIST_PAGE}/${CAT_URL}/${rowData.firstCategoryName
          .replace("-", "_")
          .replace("é", "e")
          .replace(/ /g, "-")
          .replace(/%26/g, "&")}/${rowData.secondCategoryName
            .replace("-", "_")
            .replace("é", "e")
            .replace(/ /g, "-")
            .replace(/%26/g, "&")}/id/${rowData.firstCategoryId
              .replace("-", "_")
              .replace("é", "e")
              .replace(/ /g, "-")
              .replace(/%26/g, "&")}/${rowData.secondCategoryId
                .replace("-", "_")
                .replace("é", "e")
                .replace(/ /g, "-")
                .replace(/%26/g, "&")}`;
      } else if (rowData.level == 3) {
        return `${PROD_LIST_PAGE}/${CAT_URL}/${rowData.firstCategoryName
          .replace("-", "_")
          .replace("é", "e")
          .replace(/ /g, "-")
          .replace(/%26/g, "&")}/${rowData.secondCategoryName
            .replace("-", "_")
            .replace("é", "e")
            .replace(/ /g, "-")
            .replace(/%26/g, "&")}/${rowData.thirdCategoryName
              .replace("-", "_")
              .replace("é", "e")
              .replace(/ /g, "-")
              .replace(/%26/g, "&")}/id/${rowData.firstCategoryId
                .replace("-", "_")
                .replace("é", "e")
                .replace(/ /g, "-")
                .replace(/%26/g, "&")}/${rowData.secondCategoryId
                  .replace("-", "_")
                  .replace("é", "e")
                  .replace(/ /g, "-")
                  .replace(/%26/g, "&")}/${rowData.thirdCategoryId
                    .replace("-", "_")
                    .replace("é", "e")
                    .replace(/ /g, "-")
                    .replace(/%26/g, "&")}`;
      }

    case 3:
      return `${PROD_LIST_PAGE}/${OFFERS_URL}/${rowData.text
        .replace(/%/g, "-percentage")
        .replace(/ /g, "-")
        .replace(/%26/g, "&")}}?o_id=${rowData.entity && rowData.entity[0] && rowData.entity[0].id
        }`;

    case 5:
      return `${PROD_LIST_PAGE}/${STORE_URL}/${rowData.entity &&
        rowData.entity[0] &&
        rowData.entity[0].name.replace(/ /g, "-").replace(/%26/g, "&")
        }/${rowData.entity && rowData.entity[0] && rowData.entity[0].id}`;

    case 6:
      return `${PROD_LIST_PAGE}/${ATTR_URL}/${rowData.entity &&
        rowData.entity[0] &&
        rowData.entity[0].name.replace(/ /g, "-").replace(/%26/g, "&")
        }`;
  }
};

// Clear query
export const clearQuery = () => {
  setLocalStorage("query", JSON.stringify([]));
};