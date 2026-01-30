import React from "react";
import _JSXStyle from "styled-jsx/style";

import Wrapper from "../../hoc/wrapper";

// Components
import CustomLink from "../../components/link/link";

// Fixtures
import { PROD_LIST_PAGE, BRAND_URL } from "../../fixtures/path/path";

const Brands = (props) => {
  const {
    imageWeb,
    logo,
    logoImage,
    name,
    brandName,
    index,
    productCount,
    allBrandsList,
  } = props;
  return (
    <Wrapper>
      <div
        className="col-lg-12 col-md-12 itemBrand p-0"
        key={"brands-desk-" + index}
        title={name}
      >
        <CustomLink href={`/${BRAND_URL}/${name}`}>
          {/* <a> */}
          <div className="itemBrandInner">
            <figure>
              <img
                src={
                  logo ||
                  imageWeb ||
                  "https://s3-ap-southeast-1.amazonaws.com/5canale/brandImages/webbannerImages/file2019827144121.png"
                }
                alt={name}
                width={150}
                height={150}
              />
            </figure>
            {/* <h5 className="itemBrandTitle">{name}</h5> */}
            {/* <p className="itemBrandDesc">{productCount} Products</p> */}
          </div>
          {/* </a> */}
        </CustomLink>
      </div>

      <style jsx>
        {`
          .itemBrand {
            text-align: center;
            transform: scale(1);
            transition: 0.2s;
            cursor: pointer;
            margin: 10px 0;
          }

          .itemBrand:hover {
            transform: scale(1.1);
            transition: 0.3s;
          }

          .itemBrandInner {
            // box-shadow: 0 2px 4px 0 rgba(48, 56, 97, 0.2);
            // padding-top: 15px;
            // padding-bottom: 15px;
            min-height: 145px;
            padding: 0;
          }

          .itemBrandInner figure {
            display: flex;
            align-items: center;
            background: #fff;
            border-radius: 5px;
            margin: 0;
          }

          .itemBrand .itemBrandInner :global(figure img) {
            object-fit: contain;
            background: white;
            padding: 15px;
            border-radius: 6px;
            height: 100%;
            width: 100%;
            min-height: 180px;
            margin: auto;
          }

          .itemBrand .itemBrandTitle {
            text-transform: uppercase;
            letter-spacing: 0.6px;
            color: $normal_black;
            font-size: 12px;
            margin-top: 8px;
          }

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

export default Brands;
