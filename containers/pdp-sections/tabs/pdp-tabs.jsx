import React from "react";
import _JSXStyle from "styled-jsx/style";

// Resusble Components
import Tabs from "../../../components/tabs/tabs";
import Wrapper from "../../../hoc/wrapper";
import { THEME_COLOR, WHITE_COLOR } from "../../../lib/config";
import ProductSpecificationsMedicine from "./product-specificationsMedicin";
import ProductDescription from "./product-description";
import ProductSpecification from "./product-specifications";

export const PdpTabs = (props) => {
  const { ProductData, locale } = props;

  let tabData = [];
  let tabContent = [];

  ProductData && ProductData.attributes && ProductData.attributes.length > 0
    ? tabData.push({ label: locale.specs })
    : "";

  ProductData && ProductData.detailDesc && ProductData.detailDesc.length > 0
    ? tabData.push({ label: locale.description })
    : "";

  ProductData && ProductData.htmlAttributes && ProductData.htmlAttributes[0]
    ? ProductData.htmlAttributes[0].innerAttributes.map((data) =>
        tabData.push({ label: data.name })
      )
    : "";


  ProductData && ProductData.attributes && ProductData.attributes.length > 0
    ? tabContent.push({
        content: <ProductSpecification ProductData={ProductData} />,
      })
    : "";

  ProductData && ProductData.detailDesc && ProductData.detailDesc.length > 0
    ? tabContent.push({
        content: <ProductDescription ProductData={ProductData} />,
      })
    : null;

  ProductData && ProductData.htmlAttributes && ProductData.htmlAttributes[0]
    ? ProductData.htmlAttributes[0].innerAttributes.map((data) =>
        tabContent.push({
          content: <ProductSpecificationsMedicine ProductData={data.value} />,
        })
      )
    : "";

  return (
    <Wrapper>
      <div>
        <Tabs tabs={tabData} tabContent={tabContent} />
      </div>

      <style jsx>
        {`
          .ProductCapacity > div > div:nth-child(1) p {
            color: #6c6c6c;
            font-size: 14px;
            padding-top: 5px;
          }

          .ProductCapacitybox {
            padding-left: 0;
            margin-right: 1rem;
          }

          .ProductCapacitybox > li {
            border: 1px solid #C9CBDD;
            padding: 5px 25px;
            list-style: none;
            cursor: pointer;
            color:#9599B9;
          }

          .active_capacity {
            background: ${THEME_COLOR};
            color: ${WHITE_COLOR};
            transition: all 0.6s ease 0s;
          }
        `}
      </style>
    </Wrapper>
  );
};

export default PdpTabs;
