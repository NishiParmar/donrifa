import React, { useEffect } from "react";
import Image from "../components/image/image";
import {
    APP_NAME,
    BLACK_COLOR,
    CREDIT_TICKET,
    DEFAULT_LANGUAGE,
    RIGHT_TICK,
    THEME_COLOR,
    TRIGGER_ORDER,
} from "../lib/config";
import Router, { useRouter } from "next/router";
import { detectDevice } from "../lib/platform/detect-device";
import { updateTicketWalletBalance } from "../services/ticketWallet";
import { getCookie, getLocalStorage } from "../lib/session";
import { getUserId } from "../lib/user-actions/getUserId";
import { orderStatusUpdate } from "../services/order";

const ThankYou = (props) => {
    const router = useRouter();

    // Update order status
    const orderStatusUpdateFn = async (statusData) => {
        const lang = getCookie("lang") || DEFAULT_LANGUAGE;
        const payload = {
            orderId: getLocalStorage("orderId"),
            statusId: statusData,
            // cartId: statusData === 3 ? getLocalStorage("cartId") : null,
            cartId: getLocalStorage("cartId") || null,
        };
        try {
            const res = await orderStatusUpdate(payload, lang);
            console.log("Order status updated:", res.data);
            return res.data;
        } catch (err) {
            console.error("Order update failed:", err);
        }
    };

    // Update ticket wallet
    const handleUpdateTicketWallet = async () => {
        const lang = getCookie("lang") || DEFAULT_LANGUAGE;
        const payload = {
            userId: getUserId() || 1,
            transactionType: CREDIT_TICKET,
            ticketCount: parseInt(getLocalStorage("TotalFreeTicket") || 0),
            trigger: TRIGGER_ORDER,
            description: "Transaction",
            notes: "Get Free Ticket",
            orderId: getLocalStorage("orderId"),
        };
        try {
            const res = await updateTicketWalletBalance(payload, lang);
            console.log("Wallet updated:", res.data);

            // Cleanup
            localStorage.removeItem("TotalFreeTicket");
            localStorage.removeItem("orderId");
            localStorage.removeItem("cartId");
        } catch (err) {
            console.error("Wallet update failed:", err);
        }
    };

    // Unified Effect
    useEffect(() => {
        const handleFlow = async () => {
            if (router.query.payment === "placetopay") {
                console.log("Redirect flow detected → Approving order");
                await orderStatusUpdateFn(2); // Approved
                await handleUpdateTicketWallet();
            }

            // Redirect after work (or fallback timeout)
            setTimeout(() => {
                if (props.isMobileViewServer) {
                    Router.push("/order-mobile");
                } else {
                    Router.push("/profile/orders");
                }
            }, 5000);
        };

        if (router.isReady) handleFlow();
    }, [router.isReady, router.query.payment, props.isMobileViewServer]);

    return (
        <>
            <div className="main_container">
                <div className="image_container">
                    <Image
                        src={RIGHT_TICK}
                        height="80px"
                        style={{ margin: "20px" }}
                        id="circleLoader"
                        alt="check icon"
                        priority
                    />
                    <div className="content_wrapper text-center">
                        <h2 className="pt-2 h2tag">
                            Thank you for shopping with {APP_NAME}!
                        </h2>
                        <p style={{ fontSize: "14px", color: "#999" }}>
                            Please wait while we redirect you to My Orders page.
                        </p>
                    </div>
                    <button
                        className="buton_container pt-2"
                        onClick={() => Router.push("/")}
                    >
                        Continue to homepage
                    </button>
                </div>
            </div>

            <style jsx>{`
        .content_wrapper {
          margin: 0 30px;
        }
        .main_container {
          height: 100vh;
          width: 100%;
          display: flex;
          justify-content: center;
          align-items: center;
        }
        .image_container {
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
        }
        .h2tag {
          font-size: ${props.isMobileViewServer ? "20px" : "34px"};
          font-weight: 700;
        }
        .buton_container {
          border: none;
          background: ${THEME_COLOR};
          color: ${BLACK_COLOR};
          padding: 10px 60px 8px 60px;
          border-radius: 4px;
          font-size: 16px;
          text-transform: uppercase;
        }
      `}</style>
        </>
    );
};

ThankYou.getInitialProps = async (ctx) => {
    const isMobileViewServer = detectDevice(ctx.ctx);
    return { isMobileViewServer: Boolean(isMobileViewServer) };
};

export default ThankYou;
