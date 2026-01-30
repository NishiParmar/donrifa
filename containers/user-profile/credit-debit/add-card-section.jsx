import React, { useEffect, useRef, useState } from "react";
import { Elements, CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import _JSXStyle from "styled-jsx/style";
import { APP_NAME, BLACK_COLOR, CDN_IMAGE, FONT_FAMILY_NEWS } from "../../../lib/config";
import Button from "../../../components/button/button";
import Wrapper from "../../../hoc/wrapper";
import Drawer from "../../../components/Drawer/Drawer";
import CardForm from "./card-form";
import CustomSnackbar from "../../../components/snackbar/snackbar";
import { American_Express, Visa, Mastercard, Maestro, Rupay, Discover, LIGHTER_GREY, Stripe_Key, WHITE_COLOR, THEME_COLOR, CROSS } from "../../../lib/config";
import Model from "../../../components/model/model";
import Icon from "../../../components/icon/Icon";
import { FONT_FAMILY2 } from "../../../lib/config";

let stripePromise;
const getStripe = () => {
  if (!stripePromise) {
    stripePromise = loadStripe(Stripe_Key);
  }
  return stripePromise;
};

const AddCardSection = (props) => {
  const contentRef = useRef(null);
  const { locale } = props;
  const [cardOpen, cardDrawer] = useState(false);
  const [cardAdded, setCardAdded] = useState(false);
  const [snackbarConfig, handleSnackbar] = useState({
    message: `Card Added Successfully`,
    variant: "success",
    timeout: 2000,
    horizontal: "center",
    vertical: "bottom",
  });
  const { getUserCardsFunc } = props;

  const handleCardDrawer = (config = {}) => {
    cardDrawer(!cardOpen); // toggle drawer
    if (config.open) {
      handleSnackbar({
        ...snackbarConfig,
        ...config,
        open: true,
      });
    }
  };

  const handleAddMoney = () => {
    setCardAdded(!cardAdded)
  };

  useEffect(() => {
    const { current } = contentRef;
    snackbarConfig.open ? current.show() : "";
  }, [snackbarConfig]);

  return (
    <Wrapper>
      <CustomSnackbar ref={contentRef} {...snackbarConfig} />
     
        <div className="addnewcardSec col-12">
            <div>
            <h5 className="m-0">{locale?.MYCARDS}</h5>
            <p className="m-0 py-2 subheading">
              {APP_NAME} {locale?.AccepetCardMsg}
            </p>
            </div>
            <div className="pr-3">
            <Button className="add_card" onClick={handleAddMoney}>
                {locale.AddNew}
            </Button>
            </div>
        </div>
        <div className="col-12 px-3 pt-3 pb-3 d-flex align-item-center">
        {/* <div className="col-6  cardimage"> */}
            <img src={CDN_IMAGE + "card-4.svg"} className="px-1" alt=""/>
            <img src={CDN_IMAGE + "card-6.svg"} className="px-1" alt=""/>
            <img src={CDN_IMAGE + "card-7.svg"} className="px-1" alt=""/>
            <img src={CDN_IMAGE + "card-8.svg"} className="px-1" alt=""/>
            <img src={Mastercard} className="px-1" alt=""/>
        {/* </div> */}
      </div>

      <Drawer open={cardOpen} onClose={handleCardDrawer}>
        <div style={{ minWidth: "400px", height: "100vh" }}>
          <div className="col-12 py-4">
            <div className="d-flex justify-content-between" style={{ alignItems: "flex-start" }}>
              <p className="add-card-caption">{locale.AddNewCard}</p>
              <img src={CROSS} width={30} onClick={handleCardDrawer} className="pr-3" style={{ cursor: "pointer" }} alt=""/>
            </div>
            <Elements stripe={getStripe()}>
              <CardForm onClose={handleCardDrawer} getUserCardsFunc={getUserCardsFunc} />
            </Elements>
          </div>
        </div>
      </Drawer>

       {/* For Model Designe  */}
       <Model open={cardAdded} onClose={handleAddMoney}>
        <div className="add-money-container ADDCard-profile">
          <div className="position-relative p-3 pl-4 mt-0">
            <h5 className="add-card-caption1 text-center">{locale?.ADDNEWCARD}</h5>
            <span className="corner">
            <img src={CROSS} width={30} onClick={handleAddMoney} className="corner" alt=""/>
            </span>
          </div>
          <div className="col-12 addedCard">
          <Elements stripe={getStripe()}>
            <CardForm
               onClose={handleAddMoney}
               getUserCardsFunc={getUserCardsFunc}
            />
          </Elements>
          </div>
        </div>
      </Model>

      <style jsx>
        {`

          .add-money-container{
            width: 430px;
            
          }
          .add-card-caption1 {
            color:${BLACK_COLOR};
            font-size:18px;
            font-family:${FONT_FAMILY2};
          }
          .corner{
            cursor: pointer;
            position:absolute;
            top: 50%;
            width:20px;
            right: 20px;
            transform: translate(0, -50%);
          }
          .addedCard{
                    
            color: var(--font-color)!important;
          }
          .addnewcardSec {
            display: flex;
            justify-content: space-between;
            align-items: center;
          }

          .addnewcardSec h5 {
            font-size: 20px;
            font-family:${FONT_FAMILY2};
            text-transform: capitalize;
          }

          .addnewcardSec .cardDesc h6 {
            margin: 0;
            font-size: 12px;
          }

          .addnewcardSec .cardDesc p {
            font-size: 10px;
          }

          :global(.add_card) {
            background: #F6CD46;
            color: #464646;
            font-size: 11px;
            -webkit-border-radius: 4px;
            -moz-border-radius: 4px;
            border-radius: 4px;
            padding: 5px 20px;
            border: 1px solid #F6CD46;
            text-transform: uppercase;
          }

          .addnewcardSec .cardAcceptedSec {
          }

          .addnewcardSec .cardAcceptedSec img {
            width: 35px;
            margin: 5px;
          }
          .subheading {
            color:#717171;
            font-family:${FONT_FAMILY_NEWS};
          }
        `}
      </style>
    </Wrapper>
  );
};

export default AddCardSection;
