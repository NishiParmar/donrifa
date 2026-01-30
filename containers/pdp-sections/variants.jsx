import React from "react";
import _JSXStyle from "styled-jsx/style";
import SimpleTooltips from "../../components/tooltip/tooltip";
import Image from "../../components/image/image";
import Wrapper from "../../hoc/wrapper";
import { convertToCapital } from "../../lib/text-operation/convert-string";
import {
  THEME_COLOR,
  BLACK_COLOR,
  COLORS_KEY,
  SIZES_KEY,
  FONT_FAMILY,
  FONT_FAMILY_IM,
} from "../../lib/config";
import SizeSelection from "./size-selection";
class Variations extends React.Component {
  state = { sizeColor: "" };

  componentDidMount = () => {
    const { ProductData } = this.props;
     this.props.setupDefaultVariants(ProductData);

    this.setState({
      sizeColor: THEME_COLOR,
    });
  };

  // returns true of the object passed is having the keyname of colors
  isColorObject = (data) => {
    return data.keyName == COLORS_KEY;
  };

  // returns true of the object passed is having the index of color in it
  isColorVariant = (data) => {
    return data.keyName.indexOf("Color") > -1;
  };

  isSizeObject = (data) => {
    return data.keyName == SIZES_KEY;
  };

  // returns true if, any variant data matches with the color selected, else false.
  isVariantAvailable = (data, selectedColorId) => {
    let index =
      data && data.sizeData
        ? data.sizeData.findIndex(
            (item) => item.childProductId == selectedColorId
          )
        : -1;
    return index > -1;
  };

  // generates HTML conditionally based on the data passed into the function.
  getVariantsUI = (variant, selectedColorId) => {
    const {
      handleColorSelection,
      handleThumbnailHover,
      currentImage,
      ProductData,
    } = this.props;

    // this.isVariantAvailable(variant, selectedColorId) ?

    return (
      <div className="ProductColor col-12 mt-2">
        <div className="pt-1 row">
          <div className="col-12">
            <p className="unitName mb-2">{variant.keyName} :</p>
          </div>
          <div className="col-12 d-inline-flex">
            {variant.sizeData &&
              variant.sizeData.length > 0 &&
              variant.sizeData.map(
                (data, Imageid) => (
                  // data.childProductId == selectedColorId ? (
                  <div key={"color-sel-" + Imageid}>
                    <ul className="pl-0 mr-3">
                      <SimpleTooltips>
                        <li
                          onClick={() =>
                            this.props.isGrocery
                              ? this.props.handleChange(data.size)
                              : handleColorSelection(
                                  data.childProductId + "Image" + data.Imageid,
                                  data.childProductId,
                                  ProductData
                                )
                          }
                          onMouseOver={() =>
                            handleThumbnailHover(data.extraLarge || data.image)
                          }
                          className={
                            currentImage === data.image || data.isPrimary
                              ? "active_color variant"
                              : "variant"
                          }
                          data-tip={convertToCapital(data.name)}
                          style={{
                            listStyle: "none",
                            cursor: "pointer",
                            // border: "2px solid #f3f0f0",
                            // padding: 8,
                          }}
                        >
                          {this.isColorObject(variant) ||
                          this.isColorVariant(variant) ? (
                            <Image
                              src={data.image}
                              style={{ maxWidth: "70px" }}
                              height="10px"
                              priority
                            />
                          ) : (
                            <p className="m-0 text-variant att_text">
                              {data.size}
                            </p>
                          )}
                        </li>
                      </SimpleTooltips>
                    </ul>
                  </div>
                )
                // )
                //  : (
                //   ""
                // )
              )}
          </div>
        </div>
      </div>
    );
    // : (
    //   ""
    // );
  };

  render() {
    const {
      ProductImges,
      handleColorSelection,
      handleThumbnailHover,
      currentImage,
      // activeCapacity,
      productName,
      ProductData,
      handleSizeSelection,
      locale,
      isFavouriteFromPdp,
      addToFavorite,
      isFavouriteLocal,
    } = this.props;

    const { variants } = ProductData;

    let colorVariants = [];
    colorVariants
      ? variants.map((data) => {
          if (this.isColorObject(data)) {
            colorVariants.push(...data.sizeData);
          }
        })
      : "";

    // find the index of image, which is currently primary product
    let indexOfPrimaryColor =
      colorVariants && colorVariants.length > 0
        ? colorVariants.findIndex(
            (primayUnit, primaryIndex) => primayUnit.isPrimary
          )
        : "";

    let colourId =
      indexOfPrimaryColor > -1
        ? colorVariants[indexOfPrimaryColor]
          ? colorVariants[indexOfPrimaryColor].childProductId
          : ""
        : ""; // get the colour id of selected color

    // get the size data of selected image
    // let selectedSizeData =
    //   indexOfPrimaryColor > -1 &&
    //   colorVariants[indexOfPrimaryColor].sizeData &&
    //   colorVariants[indexOfPrimaryColor].sizeData.length > 0
    //     ? colorVariants[indexOfPrimaryColor].sizeData
    //     : [];

    let sizeKey =
      variants && variants.findIndex((variant) => variant.keyName == SIZES_KEY);

    let selectedSizeData = sizeKey > -1 ? variants[sizeKey].sizeData : [];

    let sizeDataArray = [];

    // selectedSizeData &&
    //   selectedSizeData.map(size =>
    //     size.size && size.size.length > 0 ? sizeDataArray.push(size) : ""
    //   );

    // selectedSizeData = [...sizeDataArray];

    // Sorting the size data based on sizes, in ascending
    selectedSizeData
      ? selectedSizeData.sort((size, sizePrev) => size.size - sizePrev.size)
      : "";

    return (
      <Wrapper>
        <div className="row">
          {/* Variants data (only color variants) */}
          {colorVariants && colorVariants.length > 0 ? (
            <div className="ProductColor col-12">
              <div className="pt-1 row">
                <div className="col-12">
                  <p className="unitName mb-2">{locale.colors} :</p>
                </div>
                <div className="col-12 d-flex" style={{ flexWrap: "wrap" }}>
                  {colorVariants.length > 0 &&
                    colorVariants.map((data, Imageid) => (
                      <div key={"color-sel-" + Imageid}>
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
                              // onMouseOver={() =>
                              //   handleThumbnailHover(
                              //     data.extraLarge || data.image
                              //   )
                              // }
                              className={
                                currentImage === data.image || data.isPrimary
                                  ? "active_color colorVariant"
                                  : data.visible
                                  ? "colorVariant"
                                  : "colorVariant blur_Image"
                              }
                              data-tip={convertToCapital(data.name)}
                              style={{
                                listStyle: "none",
                                cursor: "pointer",
                                border: "2px solid #f3f0f0",
                                padding: 8,
                                textAlign: "center",
                              }}
                            >
                              <Image
                                src={data.image}
                                style={{
                                  maxWidth: "100%",
                                  maxHeight: "100%",
                                  height: "auto",
                                  width: "auto",
                                  margin: "auto",
                                }}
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
          ) : (
            ""
          )}

          {/* Variants data (except colors) */}
          {variants && variants.length > 0
            ? variants.map((variant) =>
                !this.isColorObject(variant) && !this.isSizeObject(variant)
                  ? this.getVariantsUI(variant, colourId, currentImage)
                  : ""
              )
            : ""}
        </div>

        {/* Size Chart Module */}
        {selectedSizeData && selectedSizeData.length > 0 ? (
          <SizeSelection
            sizes={selectedSizeData}
            isFavouriteFromPdp={isFavouriteFromPdp}
            addToFavorite={addToFavorite}
            isFavouriteLocal={isFavouriteLocal}
            handleSizeSelection={handleSizeSelection}
            apiCalling={this.props.apiCalling}
            // activeCapacity={this.state.activeCapacity}
            productName={ProductData.productName}
            ProductData={ProductData}
            IsSizeAvaiable={ProductData.sizeChart || []}
            locale={locale}
            sizeColor={this.state.sizeColor}
            cartProducts={this.props.cartProducts}
            setupDefaultVariants={this.props.setupDefaultVariants}
          />
        ) : (
          ""
        )}

        <style jsx>
          {`
            :global(.unitName) {
              color: #000000!important;
              text-transform: uppercase;
              font-family: ${FONT_FAMILY_IM} !important;
              font-size:16px;
            }

            :global(.blur_Image) {
              opacity: 0.4;
              border: 2px dashed #c7c2c2 !important;
              color: #c7c2c2;
            }

            :global(.ProductColor li.active_color) {
              border: 1.5px solid ${this.state.sizeColor} !important;
            }

            .active_color::marker {
              content: "";
              // width: 30px;
              // height: 3px;
              // background: #000;
              // position: absolute;
              // bottom: 0px;
            }

            :global(.text-variant) {
              font-size: 12px;
              color: #000;
            }

            :global(.variant) {
              padding: 7px 23px !important;
              border: 1.5px solid #d9dae2 !important;
            }

            :global(.colorVariant) {
              cursor: pointer;
              padding: 5px;
              width: auto;
              height: 4.937vw;
              display: flex;
            }
          `}
        </style>
      </Wrapper>
    );
  }
}

export default Variations;
