import Router from "next/router";
import {
  BRAND_URL,
  CAT_URL,
  PROD_LIST_PAGE,
  OFFERS_URL,
  PROD_DETAIL_PAGE,
  STORE_URL,
} from "../../fixtures/path/path";
import { setCookie } from "../../lib/session";

export const handleEcomClick = (item) => {
  // console.log("item in handleEcomClick", item.plpResponse.raffle_details);

  // linkedwith 1 -> Product
  // linkedwith 2 -> Category
  // linkedwith 3-> offer
  // linkedwith 4 -> blog
  // linkedwith 5 -> brands
  // linkedwith 6 -> seller

  
  switch (item.linkedWith) {
    case 1:
      if(item.plpResponse.raffle_details._id){
        let productName = item.name.replace(/\//g, "-").replace("&", "").replace("%", "").replace("0.5%", "").replace(/ /g, "-").replace("10%", "").replace("+", "").replace(/#/g, "%23").trim();
         Router.push(
        `/raffelse-details/${productName}?pid=${item?.plpResponse?.raffle_details?._id}&cpid=${item.plpResponse?.raffle_details?.childProductId}`
      );
      }else{
        Router.push(
          `${PROD_DETAIL_PAGE}/${item.name}?pid=${item.productId}&cpid=${item.parentProductId}`
        );
      }
     
      break;
    case 2:
      // Router.push(
      //   `${PROD_LIST_PAGE}/${CAT_URL}/${item.firstCategoryName
      //     .replace(/ /g, "-")
      //   // .replace(/&/g, "%26")
      //   }/${item.secondCategoryName
      //     .replace(/ /g, "-")
      //   // .replace(/&/g, "%26")
      //   }/${item.thirdCategoryName
      //     .replace(/ /g, "-")
      //   // .replace(/&/g, "%26")
      //   }/id/${item.firstCategoryId
      //     .replace(/ /g, "-")
      //   // .replace(/&/g, "%26")
      //   }/${item.secondCategoryId
      //     .replace(/ /g, "-")
      //   // .replace(/&/g, "%26")
      //   }/${item.thirdCategoryId
      //     .replace(/ /g, "-")
      //   // .replace(/&/g, "%26")
      //   }`
      // );
      Router.push(
        `${PROD_LIST_PAGE}/${CAT_URL}/${formatForUrl(item.firstCategoryName)
        }/${formatForUrl(item.secondCategoryName)
        }/${formatForUrl(item.thirdCategoryName)
        }/id/${formatForUrl(item.firstCategoryId)
        }/${formatForUrl(item.secondCategoryId)
        }/${formatForUrl(item.thirdCategoryId)
        }`
      );
      break;
    case 3:
      Router.push(
        `${PROD_LIST_PAGE}/${OFFERS_URL}/${item.name}/o_id/${item.offerId}`
          .replace(/%/g, "-percentage")
          .replace(/ /g, "-")
        // .replace(/&/g, "%26")
      );
      break;
    case 4:
      Router.push(
        `/blog-details/${item.name.replace(/ /g, "-").replace("?", "")}?bid=${item.blogId
        }`
      );
      break;
    case 5:
      Router.push(
        `${PROD_LIST_PAGE}/${BRAND_URL}/${item.name
          .replace(/ /g, "-")
        // .replace(/&/g, "%26")
        }/id/${item.brandId
          .replace(/ /g, "-")
        // .replace(/&/g, "%26")
        }`
      );
      break;
    case 6:
      setCookie("storeId", item?.sellerId);
      setCookie("storeName", item?.name)
      Router.push(
        `/${STORE_URL}/${item?.name
          // .replace(/&/g, "%26")
          .replace(/ /g, "-")}/${item?.sellerId}`
      );
      break;
  }

  const formatForUrl = (val) => {
    if (typeof val === "object" && val !== null) {
      val = val.en || "";
    }
    return String(val || "").replace(/ /g, "-").replace(/&/g, "%26");
  };

  const productData = item?.data?.[0];
  console.log("item in handleEcomClick:", item.linkWith);
  switch (item.linkWith) {
    case "URL":
      const redirectUrl = productData?.name?.en;
      if (redirectUrl) {
        window.location.href = redirectUrl;
      }
      break;

    case "Product":
      if (productData) {
        const productId = productData.id;
        const centralProductId = productData.centralProductId;
        const productName = formatForUrl(productData.name?.en);

        if (productId && productName && centralProductId) {
          Router.push(`${PROD_DETAIL_PAGE}/${productName}?pid=${productId}&cpid=${centralProductId}`);
        }
      }
      break;

    case "Brand":
      if (productData) {
        const brandId = formatForUrl(productData.id);
        const brandName = formatForUrl(productData.name?.en);
        Router.push(`${PROD_LIST_PAGE}/${BRAND_URL}/${brandName}/id/${brandId}`);
      } else {
        console.warn("No brand data found for item:", item);
      }
      break;

    case "Category":
      const allDataIds = (item.data || []).map(d => d.id).join(",");
      const categoryUrl = `${PROD_LIST_PAGE}/${CAT_URL}/cname=${allDataIds}`;
      Router.push(categoryUrl);
      break;

    default:
      console.warn("Unknown link type:", item.linkWith);
  }
};
