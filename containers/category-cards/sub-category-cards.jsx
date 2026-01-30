import React from "react";
import _JSXStyle from "styled-jsx/style";

import Wrapper from "../../hoc/wrapper";

// Components
import CustomLink from "../../components/link/link";

// Fixtures
import {
  PROD_LIST_PAGE,
  CANNABIS_LIST_PAGE,
  BRAND_URL,
  CAT_URL,
  SUB_CAT_LIST,
} from "../../fixtures/path/path";
import { getCookie } from "../../lib/session";
import { BLACK_COLOR, FLOW_TYPE, FONT_FAMILY } from "../../lib/config";

const SubCategoryCards = (props) => {
  const {
    imageUrl,
    logo,
    logoImage,
    name,
    subCategoryName,
    // brandName,
    index,
    productCount,
    className,
    parent,
    isMobile,
    cardStyle,
    id,
    childCount,
    subCatCount,
  } = props;

  const querypath = () => {
    if (isMobile) {
      if (childCount == 0 || subCatCount == 0) {
        return `${PROD_LIST_PAGE}/${CAT_URL}/${parent.replace(
          /&/g,
          "%26"
        )}/${subCategoryName.replace(/&/g, "%26")}`;
      } else {
        return `${SUB_CAT_LIST}/${CAT_URL}/${parent.replace(
          /&/g,
          "%26"
        )}/${subCategoryName.replace(/&/g, "%26")}/${id.replace(/&/g, "%26")}`;
      }
    } else {
      if (getCookie(FLOW_TYPE) == 1) {
        return `${CANNABIS_LIST_PAGE}/${CAT_URL}/${parent.replace(
          /&/g,
          "%26"
        )}/${subCategoryName.replace(/&/g, "%26")}`;
      } else {
        return `${PROD_LIST_PAGE}/${CAT_URL}/${parent.replace(
          /&/g,
          "%26"
        )}/${subCategoryName.replace(/&/g, "%26")}`;
      }
    }
  };
  const getPathForCategory = () => {
    if (getCookie(FLOW_TYPE) == 1) {
      return `${CANNABIS_LIST_PAGE}/${CAT_URL}/${props.parent.replace(
        /&/g,
        "%26"
      )}`;
    }
  }
  const cname = getCookie(FLOW_TYPE) == 1 ? "category_brand" : "itemBrand"
  return (
    <Wrapper>
      <div
        className={className ? className : `col-lg-12 col-md-12 ${cname}`}
        key={"brands-desk-" + index}
        title={name}
        style={cardStyle ? { ...cardStyle } : {}}
      >
        <div className={`${getCookie(FLOW_TYPE) == 1 ? "category_brand" : ""}`}>
          <CustomLink href={props.isCategory ? getPathForCategory() : querypath()}>
            <div className={`itemBrandInner ${getCookie(FLOW_TYPE) == 1 ? "p-3" : "py-3"}`}>
              {getCookie(FLOW_TYPE) == 1 && (
                <div className="">
                  <p className="shop">SHOP</p>
                  <span className="subCategory">{subCategoryName}</span>
                </div>
              )}
              <figure>
                <img
                  src={logo || imageUrl}
                  alt={name}
                  width={isMobile ? "100%" : 150}
                  height={isMobile ? "100%" : 150}
                  style={{ borderRadius: "3px", objectFit: "contain" }}
                />
              </figure>
              {getCookie(FLOW_TYPE) == 1 ? "" : (
                <h5 className="itemBrandTitle py-2">{subCategoryName}</h5>
              )}
              {/* <p className="itemBrandDesc">{productCount} Products</p> */}
            </div>
          </CustomLink>
        </div>
      </div>

      <style jsx>
        {`
          .category_brand {
            text-align: center;
            transform: scale(1);
            transition: 0.2s;
            border-radius: 24px;
            box-shadow: rgba(0, 0, 0, 0.1) 0px 4px 10px;
            width: 100%;
            margin-bottom: 5px !important;
            cursor: pointer;
            margin-top: 10px;
          }
          .itemBrand {
            text-align: center;
            transform: scale(1);
            transition: 0.2s;
            cursor: pointer;
            margin: 10px 0;
          }

          .category_brand:hover img, .itemBrand:hover img {
            transform: scale(1.08);
            transition: 0.3s;
          }

          .shop {
            font-family: ${FONT_FAMILY};
            text-transform: uppercase;
            line-height: 12px;
            color: rgb(175, 177, 178);
            margin: 0px;
            font-size: 11px;
            display: flex;
          }

          .category_brand:hover {
            box-shadow: rgba(0, 0, 0, 0.25) 0px 5px 14px;
          }

          .itemBrandInner {
            min-height: 145px;
          }

          .category_brand .itemBrandInner :global(figure img),
          .itemBrand .itemBrandInner :global(figure img) {
            object-fit: contain;
            margin: auto;
          }

          .subCategory {
            color: rgb(36, 37, 38);
            font-family: ${FONT_FAMILY};
            font-size: 16px;
            margin: 5px 0px;
            text-align: left;
            display: -webkit-box;
            -webkit-line-clamp: 1;
            -webkit-box-orient: vertical;
            overflow: hidden;
          }

          .itemBrandInner figure {
            height: 142px;
            width: 100%;
          }

          .category_brand .itemBrandTitle,
          .itemBrand .itemBrandTitle {
            font-size: 14px !important;
            text-transform: capitalize !important;
            letter-spacing: 0 !important;
            color: $normal_black;
          }

          .category_brand .itemBrandDesc,
          .itemBrand .itemBrandDesc {
            font-size: 12px;
            text-transform: capitalize;
            color: $grey;
            margin-bottom: 0px;
          }
        `}
      </style>
    </Wrapper>
  );
};

export default SubCategoryCards;
