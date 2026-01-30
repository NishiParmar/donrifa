"use client";

import { useEffect, useState } from "react";
import { connect } from "react-redux";
import { getCookie } from "../../lib/session";

function Page(props) {
  const { userProfileData, myCart, handleATHmovilePayments, locale } = props;
  const [responses, setResponses] = useState([]);

  // Helper: Add response to state
  const addResponse = (res) => {
    setResponses((prev) => [...prev, res]);
  };
  const cancelATHM = async () => {
    console.log("Cancel ATHM called");
    try {
      const responseCancel = await findPaymentATHM();
      if (!responseCancel) {
        addResponse("Payment cancelled (no response).");
        return;
      }
      console.log("cancelATHM:", responseCancel);
      addResponse(JSON.stringify(responseCancel));
    } catch (err) {
      console.error(err);
      addResponse("Error cancelling payment");
    }
  };


  // Authorization Payment
  const authorizationATHM = async () => {
    console.log("Authorization ATHM called");
    try {
      const responseAuth = await authorization();
      console.log("authorizationATHM:", responseAuth);
      addResponse(JSON.stringify(responseAuth));

      if (responseAuth?.ecommerceStatus === "COMPLETED") {
        if (handleATHmovilePayments) await handleATHmovilePayments(responseAuth);
      } else {
        console.log("Ecommerce status is not COMPLETED, skipping payment handling");
      }

    } catch (err) {
      console.error(err);
      addResponse("Error authorizing payment");
    }
  };

  // Expired Payment
  const expiredATHM = async () => {
    console.log("Expired ATHM called");
    try {
      const responseExpired = await findPaymentATHM();
      console.log("expiredATHM:", responseExpired);
      addResponse(JSON.stringify(responseExpired));
    } catch (err) {
      console.error(err);
      addResponse("Error: payment expired");
    }
  };

  useEffect(() => {
    if (!myCart || !userProfileData) {
      console.log("Waiting for Redux data...");
      return;
    }

    console.log("Setting up ATH Movil...");

    // Expose functions globally if needed
    window.cancelATHM = cancelATHM;
    window.authorizationATHM = authorizationATHM;
    window.expiredATHM = expiredATHM;

    // ATH Movil configuration
    window.ATHM_Checkout = {
      env: "production",
      publicToken: getCookie("ATHPtoken"),
      timeout: 600,
      theme: "btn-dark",
      lang: "en",
      callbackUrl: `${process.env.NEXT_PUBLIC_APP_WEBSITE}/thank-you`,
      cancelUrl: `${process.env.NEXT_PUBLIC_APP_WEBSITE}/secure-checkout`,
      total: myCart?.accounting?.finalTotal,
      tax: 0,
      subtotal: myCart?.accounting?.finalTotal,
      items: [
        {
          name: "currency",
          description: "",
          quantity: "1",
          price: "1",
          tax: "0",
          metadata: myCart?.currencySymbol
        },
        {
          name: "userId",
          description: "",
          quantity: "1",
          price: "1",
          tax: "0",
          metadata: userProfileData?.userId
        },
        {
          name: "amount",
          description: "",
          quantity: "1",
          price: "1",
          tax: "0",
          metadata: myCart?.accounting?.finalTotal
        },
        {
          name: "paymentAction",
          description: "",
          quantity: "1",
          price: "1",
          tax: "0",
          metadata: "USD"
        },
        {
          name: "appName",
          description: "",
          quantity: "1",
          price: "1",
          tax: "0",
          metadata: "SUPERAPP"
        },
        {
          name: "userType",
          description: "",
          quantity: "1",
          price: "1",
          tax: "0",
          metadata: "1"
        },
        {
          name: "isOrder",
          description: "",
          quantity: "1",
          price: "1",
          tax: "0",
          metadata: "true"
        }
      ],
      onCompletedPayment: async (res) => {
        console.log("Payment Success:", res);
        addResponse(JSON.stringify(res));
        if (handleATHmovilePayments) await handleATHmovilePayments(res);
      },
      onCancelledPayment: async (res) => {
        if (!res) {
          console.log("Payment Cancelled: No response from ATH");
          addResponse("Payment cancelled by user.");
          window.location.href = `${process.env.NEXT_PUBLIC_APP_WEBSITE}/secure-checkout`;
          return;
        }
        console.log("Payment Cancelled:", res);
        addResponse(JSON.stringify(res));
      },
      onExpiredPayment: async (res) => {
        console.log("Payment Expired:", res);
        addResponse(JSON.stringify(res));
      },
      cancelATHM,
      authorizationATHM,
      expiredATHM,
    };

    // Load ATH Movil SDK if not already loaded
    if (!document.getElementById("athmovil-sdk")) {
      const script = document.createElement("script");
      script.src = "https://payments.athmovil.com/api/js/athmovil_base.js";
      script.id = "athmovil-sdk";
      document.head.appendChild(script);

      script.onload = () => {
        console.log("ATH Movil SDK loaded");
        setTimeout(() => {
          document.dispatchEvent(new Event("DOMContentLoaded", { bubbles: true }));
          window.dispatchEvent(new Event("load", { bubbles: true }));
        }, 300);
      };

      script.onerror = (error) => {
        console.error("Failed to load ATH Movil SDK:", error);
      };
    }else{
        setTimeout(() => {
          document.dispatchEvent(new Event("DOMContentLoaded", { bubbles: true }));
          window.dispatchEvent(new Event("load", { bubbles: true }));
        }, 300);
    }
  }, [myCart, userProfileData, handleATHmovilePayments]);

  // Show loading if data isn't ready
  if (!myCart || !userProfileData) {
    return <div style={{ padding: "20px" }}>Loading payment data...</div>;
  }

  return (
    <>
      <div className="ATH_Movil">
        <div id="ATHMovil_Checkout_Button_payment" />
      </div>

      {/* Response Panel */}
      <div
        id="ATHMovil_Response"
        style={{
          background: "#f8f9fa",
          borderRadius: "8px",
          padding: "15px",
          marginTop: "10px",
          maxHeight: "300px",
          overflowY: "auto",
        }}
      >
        {responses.length === 0 ? (
          <p>No responses yet.</p>
        ) : (
          responses.map((res, idx) => (
            <div key={idx} style={{ marginBottom: "10px" }}>
              <code>{res}</code>
            </div>
          ))
        )}
      </div>

      <style>
        {`
          .athm-principal-button {
            width: 100% !important;
          }
          #ATHMreopen-modal {
            z-index: 9999 !important;
          }
        `}
      </style>
    </>
  );
}

const mapStateToProps = (state) => ({
  selectedLang: state.selectedLang,
  locale: state.locale,
  myCart: state.myCart,
  bonusPoint: state.bonusPoint,
  cartData: state.cartData,
  userProfileData: state.userProfileData,
});

export default connect(mapStateToProps)(Page);