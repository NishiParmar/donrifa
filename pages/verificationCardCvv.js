import React, { useEffect, useState } from "react";
import Image from "../components/image/image";
import { rakbankCoverLogo } from "../lib/config";
import { useRouter } from 'next/router';
  
const verificationCardCvv = () => {
    const router = useRouter();
    const [cvv, setCvv] = useState("");
    const [query, setQuery] = useState();

    useEffect(() => {
        if(window?.parent?.["0"]?.frameElement) {
            window.parent["0"].frameElement.style.width = "100%"
            window.parent["0"].frameElement.style.height = "100%"
        }
    }, []);

    useEffect(() => {
        setQuery(router.query);
    }, [router.query]);

    const handlePostCvv = (e) => {
        setCvv(e.target.value);
    }

    const submitCvv = () => {
        localStorage.setItem("cardCvv", cvv);
        setTimeout(() => {
            if(typeof window != "undefined" && window){
                window.parent.close();
            } 
        }, 500);
    }

    return (
        <div>
            {query?.routeKey && (
                <>
                    {query?.routeKey == "SUCCESS" ? (
                        <div style={{ fontFamily: "Helvetica,Arial,sans-serif", overflow: "auto", lineHeight: 2 }}>
                            <div style={{ margin: "auto auto", width: "70%", padding: "20px 0" }}>
                                <div className="logoSection pb-2 ml-auto">
                                    <Image
                                        src={rakbankCoverLogo}
                                        alt="rakbankCoverLogo"
                                        className="rakbankLogo"
                                        priority
                                    />
                                </div>
                                <div className="pt-4">
                                    <p style={{ fontSize: "1.1em" }}>Hi,</p>
                                    <p>Spending is now even more fun. Earn while you spend and come away with fantastic bargains. RAKBANK Online Credit / Debit  Cards are packed with benefits that make spending a rewarding experience</p>
                                    <p>Thank you for choosing Your Brand. Please enter cvv of your card and complete your Order procedures.</p>
                                    {/* <h2 style={{ background: "#00466a", margin: "0 auto", width: "max-content", padding: "0 10px", color: "#fff", borderRadius: "4px" }}>324457</h2> */}
                                    <div className="col-9 mx-auto col-md-4">
                                        <div className="d-flex align-items-center">
                                            <div className="pr-2 cvvText">CVV : </div>
                                            <input 
                                                type={'number'}
                                                className="cvvInput"
                                                value={cvv}
                                                onChange={(e) => handlePostCvv(e)}
                                            />                        
                                        </div>
                                        <div className="pt-3">
                                            <button type="button" className="w-100 btn btn-primary" onClick={submitCvv}>Submit</button>
                                        </div>
                                    </div>
                                    <p style={{ fontSize: "0.9em" }}>
                                        Regards,
                                        <br />
                                        RAKBANK
                                    </p>
                                    <hr style={{ border: "none", borderTop: "1px solid #eee" }} />
                                    <div style={{ float: "right", padding: "8px 0", color: "#aaa", fontSize: "0.8em", lineHeight: 1, fontWeight: 300 }}>
                                        <p>© The National Bank of Ras Al Khaimah (P.S.C), 2009 - 2022</p>
                                        <p> Dubai and the UAE</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ) : ( 
                        <div>
                        smothing went wrong
                        </div>
                    )}
                </>
            )}
            <style>{`
                .rakbankLogo{
                    width: 100%;
                    height: 100%;
                }
                .btn-primary {
                    color: #fff;
                    background-color: #4d9bef;
                    border-color: #007bff;
                }
                .logoSection{
                    width: 150px;
                }
                .challengeFrame {
                    height: 100%;
                    width: 100%;
                }
                .cvvInput{
                    padding: 3px 8px;
                    border-radius: 4px;
                    border: 1px solid #7e7e7e;
                    width: 100%;
                }
                .cvvText{
                    font-size: 13px;
                    //font-weight: 700;
                    white-space: nowrap;
                }
                input[type=number]::-webkit-inner-spin-button, 
                input[type=number]::-webkit-outer-spin-button { 
                    -webkit-appearance: none;
                    -moz-appearance: none;
                    appearance: none;
                    margin: 0; 
                }
            `}</style>
        </div>
    );
};

// verificationCardCvv.getInitialProps = async (ctx) => {
//     console.log('eeeeeeeeeeeeeeeeeeeeeee =============++++++++++======>', ctx.ctx.query);
//     console.log('eeeeeeeeeeeeeeeeeeeeeee ========>', ctx.ctx.req.body);
//     return {
//       uiRendering: true,
//     };
// };

export default verificationCardCvv;
