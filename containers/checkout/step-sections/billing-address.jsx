import React, { useState, useEffect } from "react";
import _JSXStyle from "styled-jsx/style";
import Wrapper from "../../../hoc/wrapper";
import Button from "../../../components/button/button";
import { THEME_COLOR, WHITE_COLOR } from "../../../lib/config";
import CircularProgressButton from "../../../components/loader/progress-loader";
import { getCookie } from "../../../lib/session";

const BillingAddressSection = (props) => {
  const {
    UserAddress,
    locale,
    loading,
    handleAddress,
    openeditaddressdrawer,
    handleDeleteAddress,
    checkedAddress,
    DeliveryAddress,
    handleBillingAddress,
  } = props;

  const [selectedIndex, setIndex] = useState(-1);

  useEffect(() => {
    let defaultIndex =
      UserAddress && UserAddress.findIndex((addr) => addr.default);
    if (defaultIndex > -1) {
      setIndex(defaultIndex);
    }
  }, []);

  return (
    <Wrapper>
      <div className="pl-0">
        {checkedAddress ? (
          <Wrapper>
            <div className="row pt-4">
              <div className="col-8">
                <label className="container">
                  <div className="p-0 col-12">
                    <div className="row align-items-center">
                      <div className="col-auto">
                        <p className="addressTitle">{DeliveryAddress.name}</p>
                      </div>
                      <div className="p-0 text-center col-auto">
                        <p className="addressTitle markaddress">
                          {DeliveryAddress.taggedAs}
                        </p>
                      </div>
                    </div>
                  </div>
                  <p className="userAddress mt-2 mb-1">
                    {DeliveryAddress.flatNumber &&
                    DeliveryAddress.flatNumber.length > 0
                      ? DeliveryAddress.flatNumber + ", "
                      : ""}{" "}
                    {DeliveryAddress.addLine1} {DeliveryAddress.locality},{" "}
                    {DeliveryAddress.city} - {DeliveryAddress.pincode}.
                  </p>
                  {DeliveryAddress.landmark.length > 0 ? (
                    <p className="userAddress m-0">
                      {locale.landmarkaddress} : {DeliveryAddress.landmark}
                    </p>
                  ) : (
                    " "
                  )}
                  <p className="userAddress m-0">
                    {locale.Mobile} :{" "}
                    {DeliveryAddress.mobileNumberCode +
                      DeliveryAddress.mobileNumber}
                  </p>
                  <input
                    type="radio"
                    // onClick={ChnagedRadioValue}
                    name="temp1"
                  />
                  <span className="checkmark"></span>
                </label>
              </div>
              <div className="col-4 text-center">
                <div className="py-2 row justify-content-end">
                  <div className="col-10 text-right">
                    <Button
                      onClick={() => handleBillingAddress(DeliveryAddress)}
                      className={`deliverHereBtn`}
                    >
                      Confirm
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </Wrapper>
        ) : UserAddress && UserAddress.length > 0 ? (
          UserAddress.map((data, addressIndex) => (
            <div className="row pt-4">
              <div className="col-8">
                <label
                  className="container"
                  for={"address-list-" + addressIndex}
                >
                  <div className="p-0 col-12">
                    <div className="row align-items-center">
                      <div className="col-auto">
                        <p className="addressTitle">{data.name}</p>
                      </div>
                      <div className="p-0 text-center col-auto">
                        <p className="addressTitle markaddress">
                          {data.taggedAs}
                        </p>
                      </div>
                    </div>
                  </div>
                  {data.countryCode == "AE" ? (
                    <p className="userAddress mt-2 mb-1">
                      {data.flatNumber && data.flatNumber.length > 0
                        ? (
                          <>
                            {data.flatNumber},{" "}
                          </>
                        )
                        : ""}
                      {data.addLine1 && data.addLine1.length > 0
                        ? (
                          <>
                            {data.addLine1},{" "}
                          </>
                        )
                        : ""}
                        {data.city && data.city.length > 0
                        ? (
                          <>
                            {data.city},{" "}
                          </>
                        )
                        : ""}
                        {data.emiratesRegionName && data.emiratesRegionName.length > 0
                        ? (
                          <>
                            {data.emiratesRegionName},{" "}
                          </>
                        )
                        : ""}
                        {data.pincode && data.pincode.length > 0
                        ? (
                          <>
                            {data.pincode},{" "}
                          </>
                        )
                        : ""}
                        {data.country && data.country.length > 0
                        ? (
                          <>
                            {data.country}
                          </>
                        )
                        : ""}.
                        {/* {data.locality},{" "}  */}
                    </p>
                  ) : (
                    <p className="userAddress mt-2 mb-1">
                      {/* {data.flatNumber && data.flatNumber.length > 0
                        ? data.flatNumber
                        : ""}{" "}
                      {data.addLine1},{" "}{data.locality},{" "}{data.city},{" "}{data.state},{" "}
                      {data?.emiratesRegionName},{" "}{data.pincode},{" "} {data.country}. */}

                        {data.flatNumber && data.flatNumber.length > 0
                        ? (
                          <>
                            {data.flatNumber},{" "}
                          </>
                        )
                        : ""}
                        {data.addLine1 && data.addLine1.length > 0
                        ? (
                          <>
                            {data.addLine1},{" "}
                          </>
                        )
                        : ""}
                      {data.locality && data.locality.length > 0
                        ? (
                          <>
                            {data.locality},{" "}
                          </>
                        )
                        : ""}
                        {data.city && data.city.length > 0
                        ? (
                          <>
                            {data.city},{" "}
                          </>
                        )
                        : ""}
                        {data.state && data.state.length > 0
                        ? (
                          <>
                            {data.state},{" "}
                          </>
                        )
                        : ""}
                        {data.pincode && data.pincode.length > 0
                        ? (
                          <>
                            {data.pincode},{" "}
                          </>
                        )
                        : ""}
                        {data.country && data.country.length > 0
                        ? (
                          <>
                            {data.country}
                          </>
                        )
                        : ""}.
                    </p>
                  )}
                  {data.landmark.length > 0 ? (
                    <p className="userAddress m-0">
                      {locale.landmarkaddress} : {data.landmark}
                    </p>
                  ) : (
                    " "
                  )}
                  <p className="userAddress m-0">
                    {locale.Mobile} :{" "}
                    {data.mobileNumberCode + data.mobileNumber}
                  </p>
                 
                  <input
                    type="radio"
                    // onClick={ChnagedRadioValue}
                    name="temp1"
                    checked={selectedIndex === addressIndex}
                    id={"address-list-" + addressIndex}
                    onClick={() => setIndex(addressIndex)}
                  />
                  <span className="checkmark"></span>
                </label>
              </div>
              <div className="col-4 text-center">
                <div className="py-2 row justify-content-end">
                  <div className="col-10 text-right">
                    <Button
                      onClick={() => handleBillingAddress(data)}
                      disabled={selectedIndex !== addressIndex}
                      title={
                        selectedIndex !== addressIndex
                          ? "Please select address to get the delivery"
                          : ""
                      }
                      className={`deliverHereBtn ${
                        selectedIndex === addressIndex ? "active-address" : ""
                      }`}
                    >
                      Confirm
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p
            style={{ fontSize: "13px", paddingLeft: "34px", margin: "10px 0" }}
          >
            {/* Please add an address to enjoy the seamless checkout experience. */}
            {locale.addAddressMsg}
          </p>
        )}
      </div>

      <style jsx>
        {`
          :global(.active-address) {
            transition: 0.3s;
            background: ${THEME_COLOR} !important;
            color: ${WHITE_COLOR} !important;
          }

          :global(button:disabled) {
            cursor: not-allowed;
          }
        `}
      </style>
    </Wrapper>
  );
};

export default BillingAddressSection;
