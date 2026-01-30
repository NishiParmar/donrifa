import React from "react";
import _JSXStyle from "styled-jsx/style";

import SimpleTooltips from "../../components/tooltip/tooltip";
import Image from "../../components/image/image";

import Wrapper from "../../hoc/wrapper";
import { convertToCapital } from "../../lib/text-operation/convert-string";
import { THEME_COLOR } from "../../lib/config";

export const ColorSelection = props => {
  const {
    ProductImges,
    handleColorSelection,
    handleThumbnailHover,
    currentImage,
    productName,
    ProductData
  } = props;

  return (
    <Wrapper>
      <div className="ProductColor">
        <div className="pt-1 row">
          <div className="col-12">
            <p className="mb-2">Colors :</p>
          </div>

          <div className="col-12 d-inline-flex">
            {ProductImges &&
              ProductImges.length > 0 &&
              ProductImges.map((data, Imageid) => (
                <div key={"color-sel-" + data.childProductId}>
                  <ul className="pl-0 mr-3 mb-1">
                    <SimpleTooltips>
                      <li
                        onClick={() =>
                          handleColorSelection(
                            data.childProductId + "Image" + data.Imageid,
                            data.childProductId,
                            ProductData
                          )
                        }
                        // onMouseOver={() => handleThumbnailHover(data.image)}
                        className={
                          currentImage === data.image || data.isPrimary
                            ? "active_color"
                            : ""
                        }
                        data-tip={convertToCapital(data.name)}
                        style={{
                          listStyle: "none",
                          cursor: "pointer",
                          border: "2px solid #f3f0f0",
                          padding: 8
                        }}
                      >
                        <Image
                          src={data.image}
                          style={{ maxWidth: "70px" }}
                          height="60px"
                          priority
                        />
                      </li>
                    </SimpleTooltips>
                  </ul>
                </div>
              ))}
          </div>
        </div>
      </div>

      <style jsx>
        {`
          .ProductColor :global(li.active_color) {
            border: 1.5px solid ${THEME_COLOR} !important;
          }

          .active_color::marker {
            content: "";
            // width: 30px;
            // height: 3px;
            // background: #000;
            // position: absolute;
            // bottom: 0px;
          }
        `}
      </style>
    </Wrapper>
  );
};

export default ColorSelection;
