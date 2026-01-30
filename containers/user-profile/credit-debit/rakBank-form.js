import { CircularProgress } from '@material-ui/core';
import React, { useEffect, useRef, useState } from 'react'
import { getSessionKeyData, postSessionId } from '../../../services/app';
import _JSXStyle from "styled-jsx/style";
import CustomSnackbars from "../../../components/snackbar/snackbar";
import Wrapper from '../../../hoc/wrapper';
import { SHOW_SNACKBAR } from '../../../redux/actions/actionTypes';
import { useDispatch } from 'react-redux';

const rakBankform = (props) => {
    const { rakBankSession, loader, getRakBanksCardsHandler, setRakBankcardDrawer, showSnackbar } = props;

    const dispatch = useDispatch();
    const [cardSession, setSardSession] = useState();
    const [lazyLoad, setLazyLoad] = useState(true);
    // const [isApiCalling, setisApiCalling] = useState(true);
    
    useEffect(() => {
        window.addEventListener("message", receiveMessage, false);
        
        setTimeout(() => {
            setLazyLoad(false); 
        }, 500);

      return () => {
        window.removeEventListener("message", receiveMessage);
      }
    }, []);

    const receiveMessage = (event) => {
        event && finalResult(event?.data);
    }

    const finalResult = async (data) => {
        if (data?.session?.id == rakBankSession?.sessionId && data?.status === "ok") {
            setSardSession(data);
            // cardTokenApiCall(data);
            await cardTokenApiCall(data);
        }
    }

    const cardTokenApiCall = async (data) => {
        // const objectiveRating = [];
        try {
            const cardNumber = data?.sourceOfFunds?.provided?.card;
            setLazyLoad(true); 
            // const last4 = cardNumber.slice(-4); // 👉️ '5678'
            const last4Again = cardNumber?.number?.slice(cardNumber?.number?.length - 4); // 👉️ '5678'
            
            let payload = {
                sessionId: data?.session?.id,
                last4: last4Again,
                expiryMonth: cardNumber?.expiry?.month,
                year: cardNumber?.expiry?.year,
                brand: cardNumber?.brand,
                fundingMethod: cardNumber?.fundingMethod,
                cardHolderName: cardNumber?.nameOnCard,
                scheme: cardNumber?.scheme,
            };

            const response = await postSessionId(payload);
            dispatch({
                type:SHOW_SNACKBAR,
                data:{
                    message: `Card Deleted Successfully`,
                    variant: 'success',
                    timeout: 3000,
                    horizontal: "left",
                    vertical: "bottom",
                    open:true,
                }
            });
            getRakBanksCardsHandler();
            setRakBankcardDrawer(false);
            setLazyLoad(false); 
            // setisApiCalling(false);
            return response;
            
        } catch (error) {
            console.log(error);
            dispatch({
                type:SHOW_SNACKBAR,
                data:{
                    message: `Try again`,
                    variant: 'error',
                    timeout: 3000,
                    horizontal: "left",
                    vertical: "bottom",
                    open:true,
                }
            });
            setLazyLoad(false); 
        }
        // return objectiveRating;
    }; 

    // const cardTokenApiCall = (data) => {
    //     const cardNumber = data?.sourceOfFunds?.provided?.card;

    //     // const last4 = cardNumber.slice(-4); // 👉️ '5678'
    //     const last4Again = cardNumber?.number?.slice(cardNumber?.number?.length - 4); // 👉️ '5678'
        
    //     let payload = {
    //         sessionId: data?.session?.id,
    //         last4: last4Again,
    //         expiryMonth: cardNumber?.expiry?.month,
    //         year: cardNumber?.expiry?.year,
    //         brand: cardNumber?.brand,
    //         fundingMethod: cardNumber?.fundingMethod,
    //         cardHolderName: cardNumber?.nameOnCard,
    //         scheme: cardNumber?.scheme,
    //     };

    //     postSessionId(payload)
    //     .then((data) => {
    //         showSnackbar(
    //             `Card Deleted Successfully`,
    //             "success",
    //             3000,
    //             "left",
    //             "bottom"
    //         );
    //         getRakBanksCardsHandler();
    //         setRakBankcardDrawer(false);
    //     })
    //     .catch((err) => {
    //         showSnackbar(
    //             `Try again`,
    //             "success",
    //             3000,
    //             "left",
    //             "bottom"
    //         );
    //     });
    // }

    return (
        <Wrapper>
            <div className="h-100">
                {loader || lazyLoad ? (
                <div className="loading_card">
                    <CircularProgress />
                </div>
                ) : (
                <iframe
                    scrolling="no"
                    style={{ border: "0px solid black", width: "100%", height: "500px" }}
                    id="iframe"
                    src={rakBankSession && rakBankSession?.url}
                    loading
                ></iframe>
                )}
            </div>
      
            <style jsx>{`
                .loading_card{
                    height: calc(100% - 59px);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    overflow: hidden;
                }                
            `}</style>
        </Wrapper>
    )
}

export default rakBankform