import { DEFAULT_CURRENCY, PRODUCT_CART } from "../config";
import Wrapper from "../../hoc/wrapper";

export const getStoreLevelPriceCurrency = (storeLevelAccounting) => {
  const { currencyCode } = storeLevelAccounting;
  return (currencyCode && currencyCode) || DEFAULT_CURRENCY;
};

export const getStoreLevelFinalPrice = (storeLevelAccounting) => {
  const { finalTotal } = storeLevelAccounting;
  return finalTotal;
};

export const getProductImage = (product) => {
  return product.images && product.images.small || product.images.thumbnail || product.images.image
    ? product.images.small || product.images.thumbnail || product.images.image
    : PRODUCT_CART;
};

export const getAttributes = (product) => {

  return (
    <div className="">
      {product.attributes &&
        product.attributes.map((attrData, attrIndex) =>
          attrData.value &&
          (attrData.value.length > 0 || attrData.value > 0) ? (
            <Wrapper>
              <span className="cartProductAttrs">
                <span>{attrData.attrname}</span>:{" "}
                <span title={attrData.value}>
                  {" "}
                  {attrData.value} {attrData.measurementUnitName}
                </span>{" "}
              </span>{" "}
            </Wrapper>
          ) : (
            ""
          )
        )}
    </div>
  );
};

export const getDistributorData = (quantity, priceData, packaging) => {
  // * { " "}
  // { priceData.currencyCode }
  // { convertToFloat(priceData.originalPrice, 2) }
  return (
    <div className="">
      <Wrapper>
        <span
          className="cartProductAttrs"
          style={{ color: "#000", margin: "5px 0", fontWeight: 500 }}
        >
          <span>Packaging</span>:{" "}
          {/* {quantity.value} {quantity.unit}(s)  / {quantity.unit} */}
          {packaging.unitValue &&
          packaging.unitType &&
          packaging.packingType ? (
            <span style={{ textTransform: "capitalize" }}>
              {packaging.unitValue} {packaging.unitType} {packaging.packingType}
            </span>
          ) : (
            ""
          )}
        </span>
      </Wrapper>
    </div>
  );
};

export const getDistributorDataMobile = (quantity, priceData, packaging) => {
  return (
    <div className="">
      {/* <Wrapper>
        <p
          style={{
            color: "rgb(151, 151, 151)",
            margin: "0",
            fontWeight: 400,
            fontSize: "10px"
          }}
        >
          <span>Packaging</span>: {quantity.value} {quantity.unit}(s) *{" "}
          {priceData.currencyCode}
          {convertToFloat(priceData.originalPrice, 2)} / {quantity.unit}
          {packaging.unitValue &&
          packaging.unitType &&
          packaging.packingType ? (
            <p
              style={{
                textTransform: "capitalize",
                display: "block",
                marginBottom: "5px"
              }}
            >
              {packaging.unitValue} {packaging.unitType} {packaging.packingType}
            </p>
          ) : (
            ""
          )}
        </p>
      </Wrapper> */}
    </div>
  );
};
