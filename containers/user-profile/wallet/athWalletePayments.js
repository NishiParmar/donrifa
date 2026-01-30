"use client";

import { useEffect } from "react";
import { connect } from "react-redux";
import { getCookie } from "../../../lib/session";

function Page(props) {
  const {userProfileData,amount,rechargeWalletWithAthmovile} = props;

  useEffect(() => {
    // Only initialize if we have required data
    if (!myCart || !userProfileData) {
      console.log("Waiting for Redux data...");
      return;
    }

    // // Prevent double initialization
    // if (window.ATHM_Checkout) {
    //   console.log("ATH Movil already initialized");
    //   return;
    // }

    console.log("Setting up ATH Movil...");

    // Set configuration with Redux data
    window.ATHM_Checkout = {
      env: "production",
      publicToken: getCookie("ATHPtoken"),
      timeout: 600,
      theme: "btn-dark",
      lang: "en",
      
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

      onCompletedPayment: function (res) {
        console.log("Payment Success:", res);
        rechargeWalletWithAthmovile(amount);
      },

      onCancelledPayment: function (res) {
        console.log("Payment Cancelled:", res);
      },

      onExpiredPayment: function (res) {
        console.log("Payment Expired:", res);
      }
    };
    // Load script
    const script = document.createElement('script');
    script.src = 'https://payments.athmovil.com/api/js/athmovil_base.js';
    document.head.appendChild(script);

    script.onload = () => {
      setTimeout(() => {
        const domEvent = new Event('DOMContentLoaded', { bubbles: true });
        document.dispatchEvent(domEvent);
        
        const loadEvent = new Event('load', { bubbles: true });
        window.dispatchEvent(loadEvent);
      }, 300);
    };

    script.onerror = (error) => {
      console.error("Failed to load script:", error);
    };

  }, [myCart, userProfileData, handleATHmovilePayments]);

 

  // Show loading if data isn't ready
  if (!myCart || !userProfileData) {
    return <div style={{ padding: '20px' }}>Loading payment data...</div>;
  }

  return (
    <>
    <div className="ATH_Movil">
      <div id="ATHMovil_Checkout_Button_payment">
        {/* ATH Movil button will appear here */}
      </div>
    </div>
    <style>
      {`
        .athm-principal-button{
          width : 100% !important
        }
        #ATHMreopen-modal {
          z-index: 9999 !important;
        }
      `}
    </style>
    </>
    
  );
}

// Connect to Redux
const mapStateToProps = (state) => ({
  selectedLang: state.selectedLang,
  locale: state.locale,
  myCart: state.myCart,
  bonusPoint: state.bonusPoint,
  cartData: state.cartData,
  userProfileData: state.userProfileData,
});

export default connect(mapStateToProps)(Page);