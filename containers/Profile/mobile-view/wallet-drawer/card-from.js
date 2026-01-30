import React, { useState } from "react";
import {
  Elements,
  CardElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import _JSXStyle from "styled-jsx/style";
import Wrapper from "../../../../hoc/wrapper";
import {
  THEME_COLOR,
  FONT_FAMILY_IM,
  WHITE_COLOR,
  BLACK_COLOR,
} from "../../../../lib/config";
import { getUserId } from "../../../../lib/user-actions/getUserId";
import { postNewCard } from "../../../../services/payment";
import CircularProgress from "@material-ui/core/CircularProgress";
import CircularProgressButton from "../../../../components/loader/progress-loader";

const CARD_ELEMENT_OPTIONS = {
  style: {
    base: {
      color: THEME_COLOR,
      fontFamily: `${FONT_FAMILY_IM}`,
      fontSmoothing: "antialiased",
      fontSize: "16px",
      "::placeholder": {
        color: "#aab7c4",
      },
    },
    invalid: {
      color: "#fa755a",
      iconColor: "#fa755a",
    },
  },
};

export const CardForm = (props) => {
  const stripe = useStripe();
  const elements = useElements();
  const [loader, handleloader] = useState(false);

  const handleCard = () => {
    props.props.onClose("AddCard");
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

    const cardElement = elements.getElement(CardElement);

    // Use your card Element with other Stripe.js APIs
    const { error, paymentMethod } = await stripe.createPaymentMethod({
      type: "card",
      card: cardElement,
    });

    if (error) {
    } else {
      let { id } = paymentMethod;
      let payload = {
        userId: getUserId(),
        paymentMethod: id,
      };

      // postNewCard(payload)
      //   .then((data) => {
      //     handleloader(false);
      //     props.props.PaymentCard ? props.handleCloseCard() : handleCard(); // Props if user Come here from payment page
      //   })
      //   .catch((err) => {
      //     handleloader(false);
      //   });
    }
  };

  return (
    <Wrapper>
      <form onSubmit={handleSubmit}>
        <CardElement options={CARD_ELEMENT_OPTIONS} />
        {loader ? (
          <div className="loading_card">
            <CircularProgress />
          </div>
        ) : (
          <button className="addCardCss">{props.locale?.AddCard}</button>
        )}
      </form>

      <style jsx>
        {`
          .card_content {
            width: auto;
            height: 80vh;
          }

          .loading_card {
            height: 70vh;
            display: flex;
            justify-content: center;
            align-items: center;
          }

          .addCardCss {
            width: 92%;
            position: fixed;
            bottom: 15px;
            background: ${THEME_COLOR};
            color: ${BLACK_COLOR};
            border: none;
            border-radius: 4px;
            padding: 10px !important;
          }

          :global(.addcard_btn > div > div > button) {
            background: ${THEME_COLOR};
            color: ${WHITE_COLOR};
            width: 100%;
          }

          .card_title {
            font-size: 16px;
            // font-weight: 500;
          }

          .saved_cards {
            box-shadow: 0 2px 3px 2px rgba(0, 0, 0, 0.2);
            margin-top: 20px;
          }

          .saved_cards > div {
            height: 50px;
          }
        `}
      </style>
    </Wrapper>
  );
};

export default CardForm;

// checkout payment 
// import React, { useState } from "react";
// import { Frames, CardNumber,CardFrame , ExpiryDate, Cvv } from 'frames-react';
// import {
//   Elements,
//   CardElement,
//   useStripe,
//   useElements,
// } from "@stripe/react-stripe-js";
// import _JSXStyle from "styled-jsx/style";
// import Wrapper from "../../../../hoc/wrapper";
// import {
//   THEME_COLOR,
//   FONT_FAMILY_IM,
//   WHITE_COLOR,
// } from "../../../../lib/config";
// import { getUserId } from "../../../../lib/user-actions/getUserId";
// import { postCard, postNewCard } from "../../../../services/payment";
// import CircularProgress from "@material-ui/core/CircularProgress";
// import CircularProgressButton from "../../../../components/loader/progress-loader";
// import { useSelector } from "react-redux";
// import Snackbar from "../../../../components/snackbar-new/snackbar";

// const CARD_ELEMENT_OPTIONS = {
//   style: {
//     base: {
//       color: THEME_COLOR,
//       fontFamily: `${FONT_FAMILY_IM}`,
//       fontSmoothing: "antialiased",
//       fontSize: "16px",
//       "::placeholder": {
//         color: "#aab7c4",
//       },
//     },
//     invalid: {
//       color: "#fa755a",
//       iconColor: "#fa755a",
//     },
//   },
// };

// export const CardForm = (props) => {
//   const { ConfigDataKeyData } = props;
//   // const stripe = useStripe();
//   // const elements = useElements();
//   const [errMsg, seterrMsg] = useState("");
//   const [loadFrames, setLoadFrames] = useState(true);
//   const [loader, handleloader] = useState(false);
//   const userProfileData = useSelector(state => state.userProfileData);
//   const [cardErr, setcardErr] = useState(false);

//   const handleCard = () => {
//     props.props.onClose("AddCard");
//   };

//   const handleSnackbarClose = () => {
//     setcardErr(false);
//   };

//   const handleSubmitCard = async (event) => {

//     handleloader(true);

//     event.preventDefault();

//     await Frames.submitCard().then((tokenData) => {
//       let { token } = tokenData;
//       const usercountryCode = userProfileData && userProfileData.countryCode.replace("+","");
//       let payload = {
//         token: token,
//         email: userProfileData.email,
//         name: userProfileData.name,
//         countryCode: usercountryCode,
//         mobile: userProfileData.number
//       };

//       postCard(payload)
//         .then(() => {
//           props.showSnackbar(
//             `Card Added Successfully`,
//             "success",
//             3000,
//             "center",
//             "bottom"
//           );
//           handleloader(false);
//           props.props.PaymentCard ? props.handleCloseCard() : handleCard(); // Props if user Come here from payment page
//         })
//         .catch(() => {
//           handleloader(false);
//         });
//     }).catch((error) => {
//       handleloader(false);
//       setcardErr(true);
//       seterrMsg(error);
//     });
//     // console.log('paymentMethod', paymentMethod);
//   }


//   // const handleSubmit = async (event) => {
//   //   handleloader(true);

//   //   // We don't want to let default form submission happen here,
//   //   // which would refresh the page.
//   //   event.preventDefault();

//   //   if (!stripe || !elements) {
//   //     // Stripe.js has not yet loaded.
//   //     // Make sure to disable form submission until Stripe.js has loaded.
//   //     return;
//   //   }

//   //   const cardElement = elements.getElement(CardElement);

//   //   // Use your card Element with other Stripe.js APIs
//   //   const { error, paymentMethod } = await stripe.createPaymentMethod({
//   //     type: "card",
//   //     card: cardElement,
//   //   });

//   //   if (error) {
//   //   } else {
//   //     let { id } = paymentMethod;
//   //     let payload = {
//   //       userId: getUserId(),
//   //       paymentMethod: id,
//   //     };

//   //     postNewCard(payload)
//   //       .then((data) => {
//   //         props.showSnackbar({
//   //           variant: "success",
//   //           message: "Card Added Successfully",
//   //           open: true,
//   //         });
//   //         handleloader(false);
//   //         props.props.PaymentCard ? props.handleCloseCard() : handleCard(); // Props if user Come here from payment page
//   //       })
//   //       .catch((error) => {
//   //         handleloader(false);
//   //         setcardErr(true);
//   //         seterrMsg(error);
//   //       });
//   //   }
//   // };

//   return (
//     <Wrapper>
//       {loadFrames && (
//         <div className="mainLoaderSection">
//           <CircularProgress />
//         </div>
//       )}
//         <Frames
//           config={{
//               publicKey: ConfigDataKeyData.CHECKOUT_PUBLIC_KEY,
//           }}
//           frameActivated={(e) => {
//             setLoadFrames(!loadFrames);
//           }}
//           cardTokenized={(e) => {
//               // alert(e.token);
//           }}
//         >
//             <div className="checkoutFrames">
//               <CardFrame />
//             </div>
//             {loader ? (
//               <div className="loading_card">
//               <CircularProgress />
//             </div>
//             ) : (
//               <button className="addCardCss"
//                 onClick={(e) => handleSubmitCard(e)}
//               >
//                 Add Card
//               </button>
//             )}
//         </Frames>
//       {/* <form onSubmit={handleSubmit}>
//         <CardElement options={CARD_ELEMENT_OPTIONS} />
//         {loader ? (
//           <div className="loading_card">
//             <CircularProgress />
//           </div>
//         ) : (
//           <button className="addCardCss">Add Card</button>
//         )}
//       </form> */}

//       <Snackbar
//         open={cardErr}
//         type={"error"}
//         message={errMsg}
//         autoHideDuration={3500}
//         onClose={handleSnackbarClose}
//       />

//       <style jsx>
//         {`
//           .card_content {
//             width: auto;
//             height: 80vh;
//           }

//           .loading_card {
//             height: 70vh;
//             display: flex;
//             justify-content: center;
//             align-items: center;
//           }

//           .addCardCss {
//             width: 92%;
//             position: fixed;
//             bottom: 15px;
//             background: ${THEME_COLOR};
//             color: ${WHITE_COLOR};
//             width: 92%;
//             border: none;
//             padding: 10px !important;
//           }
//           .checkoutFrames{
//             visibility: ${loadFrames ? 'hidden' : 'visible'};
//           }

//           .mainLoaderSection{
//             display: flex;
//             justify-content: center;
//             // align-items: center;
//             position: absolute;
//             top: 10%;
//             left: 50%;
//             transform: translateX(-50%) translateY(-10%);
//           }

//           :global(.addcard_btn > div > div > button) {
//             background: ${THEME_COLOR};
//             color: ${WHITE_COLOR};
//             width: 100%;
//           }

//           .card_title {
//             font-size: 16px;
//             // font-weight: 500;
//           }

//           .saved_cards {
//             box-shadow: 0 2px 3px 2px rgba(0, 0, 0, 0.2);
//             margin-top: 20px;
//           }

//           .saved_cards > div {
//             height: 50px;
//           }
//         `}
//       </style>
//     </Wrapper>
//   );
// };

// export default CardForm;
