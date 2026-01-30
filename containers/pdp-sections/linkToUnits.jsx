import React from "react";
import _JSXStyle from "styled-jsx/style";

import SimpleTooltips from "../../components/tooltip/tooltip";
import Image from "../../components/image/image";

import Wrapper from "../../hoc/wrapper";
import { convertToCapital } from "../../lib/text-operation/convert-string";
import { THEME_COLOR, GREY_VARIANT_1 } from "../../lib/config";

import SizeSelection from "./size-selection";

class LinkToUnits extends React.Component {
  componentDidMount = () => {
    const { ProductData } = this.props;
    this.props.setupDefaultVariants(ProductData);
  };

  render() {
    const {
      ProductImges,
      handleColorSelection,
      handleThumbnailHover,
      currentImage,
      activeCapacity,
      productName,
      ProductData,
      handleSizeSelection,
      locale,
    } = this.props;

    const { linkToUnit } = ProductData;

    return (
      <Wrapper>
        <div className="ProductColor">
          <div className="pt-1 row">
            <div className="row d-flex">
              {linkToUnit &&
                linkToUnit.length > 0 &&
                linkToUnit.map((data, Imageid) => (
                  <div className="col-12" key={"color-sel-" + Imageid}>
                    <div className="col-12">
                      <p className="unitName mb-2">{data.name} :</p>
                    </div>

                    <ul className="mr-3" style={{ display: "flex" }}>
                      {data.sizeData &&
                        data.sizeData.map((childData, childIndex) => (
                          <SimpleTooltips key={"child-units-" + childIndex}>
                            <li
                              onClick={() =>
                                handleColorSelection(
                                  data.childProductId + "Image" + data.Imageid,
                                  childData.unitId,
                                  ProductData
                                )
                              }
                              onMouseOver={() =>
                                handleThumbnailHover(childData.image)
                              }
                              className={
                                childData.isPrimary ? "active_color" : ""
                              }
                              data-tip={convertToCapital(childData.name)}
                              style={{
                                listStyle: "none",
                                cursor: "pointer",
                                border: "2px solid #f3f0f0",
                                padding: 8,
                                width: "fit-content",
                                marginRight: "10px",
                              }}
                            >
                              <Image
                                src={childData.image}
                                style={{ maxWidth: "70px" }}
                                height="60px"
                                priority
                              />
                            </li>
                          </SimpleTooltips>
                        ))}
                    </ul>
                  </div>
                ))}
            </div>
          </div>
        </div>

        <style jsx>
          {`
            .unitName {
              font-size: 15px;
              //font-weight: 600;
              color: ${GREY_VARIANT_1};
            }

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
  }
}

export default LinkToUnits;
