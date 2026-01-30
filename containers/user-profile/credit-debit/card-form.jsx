import React, { useState } from "react";
import { Elements, CardElement, useStripe, useElements, CardNumberElement, CardExpiryElement, CardCvcElement } from "@stripe/react-stripe-js";
import _JSXStyle from "styled-jsx/style";

import Wrapper from "../../../hoc/wrapper";
import { THEME_COLOR, FONT_FAMILY_IM, BLACK_COLOR } from "../../../lib/config";
import { getUserId } from "../../../lib/user-actions/getUserId";
import { postNewCard } from "../../../services/payment";
import CircularProgress from "@material-ui/core/CircularProgress";
import Snackbar from "../../../components/snackbar-new/snackbar";
import NormalProgressButton from "../../../components/loader/normal-button-with-loader";
import { useDispatch } from "react-redux";
import { SHOW_SNACKBAR } from "../../../redux/actions/actionTypes";
import useLang from "../../../hoc/Languages"

const CARD_ELEMENT_OPTIONS = {
  style: {
    base: {
      color: "#32325d",
      fontFamily: `${FONT_FAMILY_IM}`,
      fontSmoothing: "antialiased",
      fontSize: "16px",
      "::placeholder": {
        color: "#aab7c4"
      }
    },
    invalid: {
      color: "#fa755a",
      iconColor: "#fa755a"
    }
  }
};

const inputStyle = {
  iconColor: '#c4f0ff',
  color: '#000',
  fontWeight: '500',
  fontFamily: 'Roboto, Open Sans, Segoe UI, sans-serif',
  fontSize: '16px',
  backgroundColor:"#000",
  fontSmoothing: 'antialiased',
  ':-webkit-autofill': {
    color: '#fce883',
  },
  '::placeholder': {
    color: 'red ',
  },
}

export const CardForm = (props) => {
  const stripe = useStripe();
  const elements = useElements();
  const [loader, handleloader] = useState(false);
  const [errMsg, seterrMsg] = useState("");
  const [cardErr, setcardErr] = useState(false);
  const [lang] = useLang();
  const dispatch = useDispatch();

  const handleSnackbarClose = () => {
    setcardErr(false);
  };

  const handleSubmit = async (event) => {
    handleloader(true);

    // We don't want to let default form submission happen here,
    // which would refresh the page.
    event.preventDefault();

    

    if (!stripe || !elements) {
      // Stripe.js has not yet loaded.
      // Make sure to disable form submission until Stripe.js has loaded.
      return;
    }

    const {  error, paymentMethod } = await stripe.createPaymentMethod({
        type: 'card',
        card: elements.getElement(CardNumberElement),
        card: elements.getElement(CardExpiryElement),
        card: elements.getElement(CardCvcElement),
      });
      
      // const cardElement = elements.getElement(CardElement);

    // Use your card Element with other Stripe.js APIs
    // const { error, paymentMethod } = await stripe.createPaymentMethod({
    //   type: "card",
    //   card: cardElement,
    // });
    
    if (error) {
      handleloader(false);
      setcardErr(true);
      seterrMsg(error.message);
    } else {
      let { id } = paymentMethod;
      let payload = {
        userId: getUserId(),
        paymentMethod: id,
      };

      // postNewCard(payload)
      //   .then(() => {
      //     handleloader(false);
      //     props.getUserCardsFunc();
      //     dispatch({
      //       type: SHOW_SNACKBAR, 
      //       data:{
      //         vertical: "bottom",
      //         horizontal: "left",
      //         message: lang?.ADDCARDMSG,
      //         variant: "success",
      //         timeout: 2000,
      //         open: true,
      //       }
      //     });
      //     props?.onClose && props?.onClose();

      //   })
      //   .catch(() => {
      //     handleloader(false);
      //     dispatch({
      //       type: SHOW_SNACKBAR, 
      //       data:{
      //         vertical: "bottom",
      //         horizontal: "left",
      //         message: lang?.ADDCARDERRMSG,
      //         variant: "error",
      //         timeout: 2000,
      //         open: true,
      //       }
      //     });
      //     props?.onClose && props?.onClose();
      //   });
    }
  };


  return (
    <Wrapper>
       <form onSubmit={handleSubmit}>
        {/* <CardElement options={CARD_ELEMENT_OPTIONS} /> */}
        <div className="Newaddnewcard">
          <label className="w-100 m-0">
            Card Number
          </label>
            <CardNumberElement options={{ style: CARD_ELEMENT_OPTIONS, placeholder: "1111-2222-3333-4444" }} className="common-input-style-btm" />
          <div className="row mt-2">
            <div className="col-6">
              <label className="w-100">
                Expire date
                <CardExpiryElement options={{ style: CARD_ELEMENT_OPTIONS, placeholder: "MM/YYYY" }} className="ExpireDate" />
              </label>
            </div>
            <div className="col-6 pl-0">
              <label className="w-100">
                CVV
                <CardCvcElement options={{ style: CARD_ELEMENT_OPTIONS, placeholder: "123" }} className="ExpireDate" />
            </label>
            </div>

          </div>
        

        </div>
         <div className="row mx-3 my-2 card-submit">
            <NormalProgressButton
                loading={loader}
                type="submit"
                styles={{margin:"0px"}}
                >
                Submit
            </NormalProgressButton>

         </div>
      </form>

      <Snackbar open={cardErr} type={"error"} message={errMsg} onClose={handleSnackbarClose} />

      <style jsx>
        {`
          .add-card-btn {
            margin: 30px auto;
            display: block;
            background: ${THEME_COLOR};
            border: none;
            color: ${BLACK_COLOR};
            padding: 7px 20px;
            border-radius: 4px;
            font-size: 14px;
            width: 100%;
          }
          .Newaddnewcard {
            padding-right: 20px;
            padding-left:20px;
          }

          :global (.loading_card) {
            height: 85vh;
            display: flex;
            justify-content: center;
            align-items: center;
          }

          .loading_card {
            height: 85vh;
            display: flex;
            justify-content: center;
            align-items: center;
          }
          :global(.common-input-style-btm::placeholder) {
            font-weight: 100 !important;
            font-size: 0.72916vw;
            color: var(--font-color) !important;
          }
          :global(.common-input-style-btm:focus) {
            outline-width: 0;
            outline: none;
            color: var(--font-color)!important;
          }
          :global(.common-input-style-btm) {
            border: 2px solid #C9CBDD;
            padding: 0.52083vw 0.8333vw;
            border-radius: 4px;
            margin-top: 0.52083vw;
            margin-bottom: 0.52083vw;
            font-size: 0.72916vw;
            background : var(--background-3);
            color: var(--font-color) !important;
          }
          :global(.ExpireDate) {
            border: 2px solid #C9CBDD;
            padding: 0.52083vw 0.8333vw;
            border-radius: 4px;
            margin-top: 0.52083vw;
            margin-bottom: 0.52083vw;
            font-size: 0.72916vw;
            background : var(--background-3);
            color: var(--font-color) !important;
          }
          :global(.ElementsApp input) {
            color:#FFFFFF !important;
          }
        `}
      </style>
    </Wrapper>
  );
};

export default CardForm;
