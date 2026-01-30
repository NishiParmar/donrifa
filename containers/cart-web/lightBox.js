
import React, { useEffect } from 'react';
import { useRouter } from 'next/router';
import { orderStatusUpdate } from '../../services/order';
import { CREDIT_TICKET, DEFAULT_LANGUAGE, TRIGGER_ORDER } from '../../lib/config';
import { getCookie, getLocalStorage } from '../../lib/session';
import { getUserId } from '../../lib/user-actions/getUserId';
import { updateTicketWalletBalance } from '../../services/ticketWallet';
import { trackPurchase } from "../../lib/fbPixel";

const PlacetoPayLightbox = (props) => {
  const { url ,myCart,cartData} = props;
  // const placeref  = React.useRef(null);
  const processUrl = url;
  const router = useRouter();

  // Detect Mac or Safari
  const isMacOrSafari = () => {
    const ua = navigator.userAgent;
    return /Macintosh|Mac OS X|Safari/.test(ua) && !/Chrome/.test(ua);
  };

  useEffect(() => {
    if (!url) return;

    // --- ORDER STATUS UPDATE FN ---
    const orderStatusUpdateFn = async (statusData) => {
      try {
        let lang = getCookie("lang") || DEFAULT_LANGUAGE;

        const orderStatusPayload = {
          orderId: getLocalStorage("orderId"),
          statusId: statusData,
          cartId: statusData == 3 ? getLocalStorage("cartId") : null,
        };

        const res = await orderStatusUpdate(orderStatusPayload, lang);
        console.log("order update response =>", res.data);

        return res.data; // IMPORTANT
      } catch (err) {
        console.log("order update error =>", err);
        return null;
      }
    };

    if (isMacOrSafari()) {
      // On Mac/Safari, open PlacetoPay in the same tab
      window.open(url, '_self', 'noopener,noreferrer');
    } else {
      P.init(processUrl, { opacity: 0.4 });
      P.on("response", async function (data) {
        console.log("data from placetopay =>", data);

        if (data.status.status === "APPROVED") {
          // 1. Update Order Status
          const orderRes = await orderStatusUpdateFn(2);
          console.log("order update final result =>", orderRes);

          if (orderRes) {
            // 2. Wallet update
            await handleUpdateTicketWallet();

            trackPurchase({
              value: myCart.accounting.finalTotalMulti,       
              currency: myCart.currencyCode,    
              order_id: getLocalStorage('orderId'),
              payment_method: "PLACETOPAY",      
              content_ids: cartData[0]._id,    
            });

            // 3. Redirect
            router.push("/thank-you");
          }
        } else {
          // Payment failed OR rejected
          await orderStatusUpdateFn(3);

          if (props.onClose) {
            props.onClose();
          }
        }
      });

      // const orderStatusUpdateFn = async (statusData) => {
      //   let lang = getCookie("lang") || DEFAULT_LANGUAGE;
      //   const orderStatusPayload = {
      //     orderId: getLocalStorage('orderId'),
      //     statusId: statusData,
      //     cartId: statusData == 3 ? getLocalStorage('cartId') : null
      //   }
      //   orderStatusUpdate(orderStatusPayload, lang)
      //     .then((res) => {
      //       const { data } = res
      //       console.log("datadata", data)
      //       return resdata;
      //     })
      //     .catch((err) => {
      //       console.log('error here>? =>', err);
      //     });
      // };
      const handleUpdateTicketWallet = async () => {
        let lang = getCookie("lang") || DEFAULT_LANGUAGE;
        const walletPaymentPayload = {
          userId: getUserId() || 1,
          transactionType: CREDIT_TICKET,
          ticketCount: parseInt(getLocalStorage('TotalFreeTicket')),
          trigger: TRIGGER_ORDER,
          description: "Transaction",
          notes: "Get Free Ticket",
          orderId: getLocalStorage('orderId'),
        }
        updateTicketWalletBalance(walletPaymentPayload, lang)
          .then((res) => {
            const { data } = res
            console.log("datadata", data)
            localStorage.removeItem('TotalFreeTicket')
            localStorage.removeItem('orderId')
          })
          .catch((err) => {
            console.log('error here>? =>', err);
          });
      }
      function openPlacetoPayLightbox() {
        P.open();
      }
      // placeref.current = openPlacetoPayLightbox;
      function initiatePlacetoPay() {
        openPlacetoPayLightbox();
      }
      return () => {
        //   document.body.removeChild(script);
      };
    }
  }, []);
  return (
    <div contentEditable={true}>
      <pre id="lightbox-response" contentEditable={true} />
      {/* <button onClick={() => placeref.current?.()}>Open PlacetoPay Lightbox</button> */}
    </div>
  );
};
export default PlacetoPayLightbox;