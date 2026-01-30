import React from "react";
import _JSXStyle from "styled-jsx/style";
import { getCookie } from "../../lib/session";
import FormControlLabel from "@material-ui/core/FormControlLabel";
import Checkbox from "@material-ui/core/Checkbox";
import { connect, useDispatch } from "react-redux";
import { FONT_FAMILY, FONT_FAMILY2, FONT_FAMILY3_REGULAR, FONT_FAMILY_NEWS, THEME_COLOR } from "../../lib/config";
import { withStyles } from "@material-ui/core/styles";
import PaymentAmount from "./payment-types";
import Router from "next/router";
import { setActionCart } from "../../redux/actions/cart/cart";
const styles = () => ({
  root: {
    display: "flex",
    flexWrap: "wrap",
  },
  formControl: {
    margin: 0,
    minWidth: 85,
  },
  selectEmpty: {
    marginTop: 0,
    border: "1px solid #CFCFCF",
    padding: "3px 15px",
    fontSize: "12px",
  },
  checked: {
    color: `${THEME_COLOR} !important`,
  },
});
const CheckoutDetails = (props) => {
  const  {locale} = props;
  const [MaterialLoading, setMaterialLoading] = React.useState(false);
  const [checkedAddress, setcheckedAddress] = React.useState(
    cartData && cartData.confirmOrder == 1 ? false : true
  );
  const [type, setType] = React.useState();
  const dispatch = useDispatch();
  React.useEffect(() => {
    setMaterialLoading(true);
    setcheckedAddress(
      props.cartData && (props.cartData?.confirmOrder == 1 || props.cartData?.confirmOrder == 2 )? false : true
    );
  }, []);
  const handleChange = (event) => {
    setcheckedAddress(event.target.checked);
    props.handleSameAsSeliveryChange(event);
    // event.target.checked ? setType(true) : setType(false)
  };
  const handleDeliveryAddress = () => {
    Router.push("/shipping-address");
    dispatch(setActionCart("confirmOrder", checkedAddress ? 3 : 1));
  };

  const handleBillingAddress = () => {
    Router.push("/shipping-address");
    dispatch(setActionCart("confirmOrder", 2));
  };
  const { classes, cartData } = props;
  const deliveryAddress = cartData && cartData.deliveryAddress;
  const billingAddress = cartData && cartData.billingAddress;
  return (
    <>
      <div className="col-12 cart_sticky">
        <div className="row m-0 header_container__">
          <div className="pl-2 col-6">
            <h5>{locale?.ShippingInformation}</h5>
          </div>
          <div className="col-6 pl-4">
            <h5>{locale?.BillingInformation}</h5>
          </div>
        </div>
        <div className="row m-0">
          <div className="pt-3 pl-3 col-6" style={{ position: "relative" }}>
            <div className="">
              {deliveryAddress && deliveryAddress?.name && (
                <p className="m-0 addressDetails">
                  <span className="addressTitles">{locale?.Name} :</span> {deliveryAddress && deliveryAddress?.name}
                </p>
              )}
              {deliveryAddress?.countryCode == "AE" ? (
                <p className="userAddress addressDetails mt-2 mb-1">
                  <span className="addressTitles">
                    {locale?.Address} : {" "}
                  </span>
                  {deliveryAddress?.flatNumber && deliveryAddress?.flatNumber.length > 0
                    ? (
                      <>
                        {deliveryAddress?.flatNumber},{" "}
                      </>
                    )
                    : ""}
                  {deliveryAddress?.addLine1 && deliveryAddress?.addLine1.length > 0
                    ? (
                      <>
                        {deliveryAddress?.addLine1},{" "}
                      </>
                    )
                    : ""}
                    {deliveryAddress?.city && deliveryAddress?.city.length > 0
                    ? (
                      <>
                        {deliveryAddress?.city},{" "}
                      </>
                    )
                    : ""}
                    {deliveryAddress?.emiratesRegionName && deliveryAddress?.emiratesRegionName.length > 0
                    ? (
                      <>
                        {deliveryAddress?.emiratesRegionName},{" "}
                      </>
                    )
                    : ""}
                    {deliveryAddress?.pincode && deliveryAddress?.pincode.length > 0
                    ? (
                      <>
                        {deliveryAddress?.pincode},{" "}
                      </>
                    )
                    : ""}
                    {deliveryAddress?.country && deliveryAddress?.country.length > 0
                    ? (
                      <>
                        {deliveryAddress?.country}
                      </>
                    )
                    : ""}.
                </p>
              ) : (
                <p className="userAddress addressDetails mt-2 mb-1">
                    <span className="addressTitles">
                      {locale?.Address} : {" "}
                    </span>
                    {deliveryAddress?.flatNumber && deliveryAddress?.flatNumber.length > 0
                    ? (
                      <>
                        {deliveryAddress?.flatNumber},{" "}
                      </>
                    )
                    : ""}
                    {deliveryAddress?.addLine1 && deliveryAddress?.addLine1.length > 0
                    ? (
                      <>
                        {deliveryAddress?.addLine1},{" "}
                      </>
                    )
                    : ""}
                  {deliveryAddress?.locality && deliveryAddress?.locality.length > 0
                    ? (
                      <>
                        {deliveryAddress?.locality},{" "}
                      </>
                    )
                    : ""}
                    {deliveryAddress?.city && deliveryAddress?.city.length > 0
                    ? (
                      <>
                        {deliveryAddress?.city},{" "}
                      </>
                    )
                    : ""}
                    {deliveryAddress?.state && deliveryAddress?.state.length > 0
                    ? (
                      <>
                        {deliveryAddress?.state},{" "}
                      </>
                    )
                    : ""}
                    {deliveryAddress?.pincode && deliveryAddress?.pincode.length > 0
                    ? (
                      <>
                        {deliveryAddress?.pincode},{" "}
                      </>
                    )
                    : ""}
                    {deliveryAddress?.country && deliveryAddress?.country.length > 0
                    ? (
                      <>
                        {deliveryAddress?.country}
                      </>
                    )
                    : ""}.
                </p>
              )}
              {deliveryAddress && deliveryAddress?.mobileNumber && (
                <p className="addressDetails m-0">
                  <span className="addressTitles">
                    {locale?.phoneNumber} : {" "}
                  </span>
                  <span className="addressDetails">
                    {deliveryAddress?.mobileNumberCode && (
                      <>{"+"}{deliveryAddress?.mobileNumberCode} {" "} </>
                    )}
                    {deliveryAddress && deliveryAddress?.mobileNumber}
                  </span>
                </p>
              )}
              {/* <p className="m-0 header_subtxt">
                {deliveryAddress &&
                deliveryAddress?.flatNumber &&
                deliveryAddress &&
                deliveryAddress?.flatNumber.length > 0
                  ? deliveryAddress && deliveryAddress?.flatNumber + ", "
                  : ""}{" "}
                {deliveryAddress && deliveryAddress?.addLine1}{" "}
              </p> */}
              
              {/* <p className="m-0 header_subtxt">
                {deliveryAddress && deliveryAddress?.locality}{" "}
                {deliveryAddress && deliveryAddress?.city}{" "}
                {deliveryAddress && deliveryAddress?.pincode}
              </p> */}
            </div>
            <div className="edit_button" onClick={handleDeliveryAddress}>
              {locale?.editbtn}
            </div>
          </div>
          {/* <div className="header_container__">
            <h5>Billing Information</h5>
          </div> */}

          <div className="col-6">
            {MaterialLoading ? (
              <div className="pt-3 pl-3 externalCss">
                <div className="deliveryEdit">
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={checkedAddress}
                        onChange={handleChange}
                        value="checkedAddress"
                        classes={{
                          checked: classes.checked,
                        }}
                      />
                    }
                    label="Same as Delivery Address"
                  />
                  {!checkedAddress &&
                    <div className="edit_button pb-2" onClick={handleBillingAddress}>
                      {locale?.editbtn}
                    </div>
                  }
                </div>
              </div>
            ) : (
              ""
            )}

            <div className=" pl-3" style={{ position: "relative" }}>
              <div className="">
                {billingAddress && billingAddress?.name && (
                  <p className="m-0 addressDetails">
                    <span className="addressTitles">{locale?.Name} :</span> {billingAddress && billingAddress?.name}
                  </p>
                )}
                {billingAddress?.countryCode == "AE" ? (
                  <p className="userAddress addressDetails mt-2 mb-1">
                    <span className="addressTitles">
                      {locale?.Address} : {" "}
                    </span>
                    {billingAddress?.flatNumber && billingAddress?.flatNumber.length > 0
                      ? (
                        <>
                          {billingAddress?.flatNumber},{" "}
                        </>
                      )
                      : ""}
                    {billingAddress?.addLine1 && billingAddress?.addLine1.length > 0
                      ? (
                        <>
                          {billingAddress?.addLine1},{" "}
                        </>
                      )
                      : ""}
                      {billingAddress?.city && billingAddress?.city.length > 0
                      ? (
                        <>
                          {billingAddress?.city},{" "}
                        </>
                      )
                      : ""}
                      {billingAddress?.emiratesRegionName && billingAddress?.emiratesRegionName.length > 0
                      ? (
                        <>
                          {billingAddress?.emiratesRegionName},{" "}
                        </>
                      )
                      : ""}
                      {billingAddress?.pincode && billingAddress?.pincode.length > 0
                      ? (
                        <>
                          {billingAddress?.pincode},{" "}
                        </>
                      )
                      : ""}
                      {billingAddress?.country && billingAddress?.country.length > 0
                      ? (
                        <>
                          {billingAddress?.country}
                        </>
                      )
                      : ""}.
                  </p>
                ) : (
                  <p className="userAddress addressDetails mt-2 mb-1">
                      <span className="addressTitles">
                        {locale?.Address} : {" "}
                      </span>
                      {billingAddress?.flatNumber && billingAddress?.flatNumber.length > 0
                      ? (
                        <>
                          {billingAddress?.flatNumber},{" "}
                        </>
                      )
                      : ""}
                      {billingAddress?.addLine1 && billingAddress?.addLine1.length > 0
                      ? (
                        <>
                          {billingAddress?.addLine1},{" "}
                        </>
                      )
                      : ""}
                    {billingAddress?.locality && billingAddress?.locality.length > 0
                      ? (
                        <>
                          {billingAddress?.locality},{" "}
                        </>
                      )
                      : ""}
                      {billingAddress?.city && billingAddress?.city.length > 0
                      ? (
                        <>
                          {billingAddress?.city},{" "}
                        </>
                      )
                      : ""}
                      {billingAddress?.state && billingAddress?.state.length > 0
                      ? (
                        <>
                          {billingAddress?.state},{" "}
                        </>
                      )
                      : ""}
                      {billingAddress?.pincode && billingAddress?.pincode.length > 0
                      ? (
                        <>
                          {billingAddress?.pincode},{" "}
                        </>
                      )
                      : ""}
                      {billingAddress?.country && billingAddress?.country.length > 0
                      ? (
                        <>
                          {billingAddress?.country}
                        </>
                      )
                      : ""}.
                  </p>
                )}
                {billingAddress && billingAddress?.mobileNumber && (
                  <p className="addressDetails m-0">
                    <span className="addressTitles">
                     {locale?.PhoneNumber} : {" "}
                    </span>
                    <span className="addressDetails">
                      {billingAddress?.mobileNumberCode && (
                        <>{"+"}{billingAddress?.mobileNumberCode}{" "}</>
                      )}
                      {billingAddress && billingAddress?.mobileNumber}
                    </span>
                  </p>
                )}
                {/* <p className="m-0 header_subtxt">
                  {billingAddress &&
                  billingAddress?.flatNumber &&
                  billingAddress &&
                  billingAddress?.flatNumber.length > 0
                    ? billingAddress && billingAddress?.flatNumber + ", "
                    : ""}{" "}
                  {billingAddress && billingAddress?.addLine1}{" "}
                </p>
                <p className="m-0 header_subtxt">
                  {billingAddress && billingAddress?.locality}{" "}
                  {billingAddress && billingAddress?.city}{" "}
                  {billingAddress && billingAddress?.pincode}
                </p> */}
              </div>
              
            </div>
          </div>
        </div>

        {/* Payment Method Module */}
        <div className="header_container__">
          <h5>{locale?.paymentMethod}</h5>
        </div>

        <PaymentAmount
          handlePaymentCard={props.handlePaymentCard}
          contactLessDeliverytrue={props.contactLessDeliverytrue}
          handleRazorPayOrder={props.handleRazorPayOrder}
          cardType={props.cardType}	
          rakBankSession={props.rakBankSession}
          frameLoader={props.frameLoader}
        />
      </div>

      <style jsx>
        {`

          .userAddress{
            // width: 45vw;
          }

          .mobileNumberColor{
            color: #999999;
          }

          .edit_button {
            color: ${THEME_COLOR};
            left: 15px;
            bottom: 0px;
            font-size: 0.922vw;
            cursor: pointer;
            font-family: ${FONT_FAMILY2};
          }
          .deliveryEdit{
            display: flex;
            justify-content: space-between;
            width: 100%;
            align-items: center;
          }
          .header_subtxt {
            font-size: 0.856vw;
            // font-weight: 500;
            padding-top: 5px;
          }
          .header_txt {
            font-size: 0.922vw;
            //font-weight: 600;
          }
          .addressTitles{
            //font-weight: 700;
            color: #000;
          }
          .addressDetails{
            font-size: 14px;
            color: black;
            font-family:${FONT_FAMILY2}
          }
          .userAddress {
            font-size:10px;
            font-family: ${FONT_FAMILY_NEWS};
            color:#333333;
          }
          .cart_sticky{
            top: 266px;
            position: sticky;
          }
          .header_container__ {
            margin-top: 13px;
            background: rgb(247, 248, 255);
            padding: 0.658vw;
            border-radius: 6px;
            text-transform: uppercase;
            
          }
          .header_container__ h5 {
            margin: 0px;
            font-size: 18px;
            text-transform: uppercase;
            font-family: ${FONT_FAMILY2};
          }
          :global(.externalCss .MuiTypography-root) {
            left: 60px !important;
            font-size: 0.922vw !important;
            font-family: ${FONT_FAMILY}
          }
        `}
      </style>
    </>
  );
};

const mapStateToProps = (state) => {
  return {
    locale:state.locale
  };
}
export default connect(
  mapStateToProps,
  null
)(withStyles(styles)(CheckoutDetails));

