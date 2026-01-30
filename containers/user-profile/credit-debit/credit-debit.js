import React, { Component } from "react";
import { Elements, CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import _JSXStyle from "styled-jsx/style";

import Wrapper from "../../../hoc/wrapper";
import ProfileHeader from "../../../components/profile-header/ProfileHeader";
import Context from "../../../context/context";
import CustomList from "../../../components/nested-list/custom-list";
import Drawer from "../../../components/Drawer/Drawer";
import ConfirmationDialog from "../../../containers/dialogs/confirmation-dialogs";
import AddCardSection from "./add-card-section";
import CustomSnackbar from "../../../components/snackbar/snackbar";

import {
  GREY_VARIANT_4,
  BLACK_COLOR,
  Mastercard,
  WHITE_COLOR,
  THEME_COLOR,
  Stripe_Key,
  CROSS,
  NOCARD_PLACEHOLDER,
  CDN_IMAGE,
  CardPlacholder,
  DELETECARD,
  FONT_FAMILY3_REGULAR,
  FONT_FAMILY2,
} from "../../../lib/config";
import CardForm from "./card-form";
import Image from "../../../components/image/image";
import { connect } from "react-redux";
import Button from "../../../components/button/button";

let stripePromise;
const getStripe = () => {
  if (!stripePromise) {
    stripePromise = loadStripe(Stripe_Key);
  }
  return stripePromise;
};
class creditDebit extends Component {
  state = {
    card2: false,
    card1: false,
    cardDrawer: false,
    snackbarConfig: {
      message: `Card Added Successfully`,
      variant: "success",
      timeout: 2000,
      horizontal: "center",
      vertical: "bottom",
    },
  };

  getUserCardsFunc = () => {
    // getUserCards(getUserId())
    //   .then((data) => {
    //     this.setState({ userCards: data.data.data });
    //   })
    //   .catch((err) => {
    //     this.setState({ userCards: [] });
    //   });
  };

  componentDidMount = () => {
    this.getUserCardsFunc();
  };

  handleNewCardOpen = () => {
    this.setState({ cardDrawer: true });
  };

  handleNewCardClose = () => {
    this.setState({ cardDrawer: false });
  };

  handleCardOpen = (name) => {
    this.setState({
      [name]: !this.state[name],
    });
  };

  openDeleteCard = (data) => {
    this.setState({ cardToDelete: data }, () => {
      this.DeleteCardConf.openmodal();
    });
  };

  deleteCardFunc = () => {
    // const { id } = this.state.cardToDelete;
    // deleteCard(id)
    //   .then(() => {
    //     this.getUserCardsFunc();
    //     this.closeDeleteCard();
    //     this.props.dispatch({
    //       type: SHOW_SNACKBAR,
    //       data: {
    //         message: "Card Deleted Successfully",
    //         variant: "success",
    //         timeout: 3000,
    //         horizontal: "left",
    //         vertical: "bottom",
    //         open: true,
    //       },
    //     });
    //   })
    //   .catch(() => {
    //     this.props.dispatch({
    //       type: SHOW_SNACKBAR,
    //       data: {
    //         message: "Failed to Delete Card, Please try again later.",
    //         variant: "error",
    //         timeout: 3000,
    //         horizontal: "left",
    //         vertical: "bottom",
    //         open: true,
    //       },
    //     });
    //   });
  };

  closeDeleteCard = (data) => {
    this.DeleteCardConf.closemodal();
  };

  getCardImg = (brand) => {
    switch (brand) {
      case "visa":
        return <img src={CDN_IMAGE + "card-6.svg"} className="px-1" alt=""/>;
      case "mastercard":
        return <img src={Mastercard} className="px-1" alt=""/>;
      case "amex":
        return <img src={CDN_IMAGE + "card-4.svg"} className="px-1" alt=""/>;
      case "diners":
        return <img src={CDN_IMAGE + "card-7.svg"} className="px-1" alt=""/>;
      case "discover":
        return <img src={CDN_IMAGE + "card-8.svg"} className="px-1" alt=""/>;
      default:
        return <img src={CardPlacholder} id="cardImg" alt=""/>;
    }
  };

  getCardUI = (data) => {
    const { last4, exp_month, exp_year, brand } = data;
    const { locale } = this.props;
    return (
      <Wrapper>
        <div className="mainclass pl-0 py-2 pr-2">
          <div className="NEWBOrder">
          <div className="cardDiv pb-2 pt-3">
            <div className="imgandTExt pl-2">
              {this.getCardImg(brand)}
              <p className="m-0 pl-2 Number">
                {"****"} {last4}
              </p>
            </div>

            <div className="delete pr-2">
              <img src={DELETECARD} className="deleteIcon cursor" onClick={this.openDeleteCard.bind(this, data)} alt=""/>
            </div>
          </div>
          <p className="m-0 pb-2 Date">
            {exp_month}/{exp_year}
          </p>

          </div>
        </div>

        <style>
          {`
          .Date {
            font-family:${FONT_FAMILY2};
            color:#919191;
            font-size:13px;
            padding-left:13px;
          }
           .Number {
              font-family:${FONT_FAMILY3_REGULAR};
              color: #303643;
              font-size:16px;
             }
             .delete {
                cursor:pointer;
             }
             .mainclass {
                // border:1px solid #E5EBFF ;
                // border-radius:4px;
             }
            .cardDiv {
                background: ${WHITE_COLOR};
                display: flex;
                justify-content: space-between;
                align-items: center; 
                
              }
              .NEWBOrder {
                border:1px solid #E5EBFF ;
                border-radius:4px;
              }
            .imageclass {
              height:100%;
            }
            .imgandTExt {
              display:flex;
              align-items:center;
            }
            `}
        </style>
      </Wrapper>
    );
  };

  render() {
    const { userCards, snackbarConfig } = this.state;
    const { locale } = this.props;

    return (
      <Wrapper>
        <div className="cardDetails">
          <div className="row">
            {/* Add Card Module */}
            <AddCardSection getUserCardsFunc={this.getUserCardsFunc} locale={locale} />
          </div>
          <div>
            <div className={`col-12  pt-3 pb-1 px-0 ${userCards?.length > 0 ? "border-top pt-2" : ""}`} style={{ fontSize: "1rem" }}>
              <h5 className="HeadingMnew">{locale?.SAVEDCARDS} </h5>
            </div>

            <div className={`col-12 pb-2 pt-0 pl-0 pr-3  m-0  ${userCards?.length > 0 ? "CardGrid" : ""}`}>
              {userCards && userCards.length > 0 ? (
                userCards.map((data, cardIndex) => this.getCardUI(data))
              ) : (
                <>
                  <div className="col-12 px-0">
                    <div className="text-center d-flex justify-content-center">
                      <div>
                        <Image src={NOCARD_PLACEHOLDER} alt="NoCards-placeholder" priority/>
                        <p className="cardfont">{locale?.NoCardFound}</p>
                      </div>
                    </div>
                    <div className="addtocard text-center">
                      <Button className="addtocard_button" onClick={() => this.handleCardOpen("cardDrawer")}>
                        {locale?.ADDNEWCARD}
                      </Button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        <ConfirmationDialog onRef={(ref) => (this.DeleteCardConf = ref)} title={"Delete Card"} message={"Are you sure you want to delete this card ?"} onConfirmation={this.deleteCardFunc} onCancellation={this.closeDeleteCard} />
        <Drawer open={this.state.cardDrawer} onClose={this.handleNewCardClose}>
          <div style={{ minWidth: "400px", height: "100vh" }}>
            <div className="col-12 py-4">
              <div className="d-flex justify-content-between">
                <p className="add-card-caption">Add New Card</p>
                <img src={CROSS} width={20} onClick={this.handleNewCardClose} className="pr-3" alt=""/>
              </div>

              <Elements stripe={getStripe()}>
                <CardForm onClose={this.handleNewCardClose} getUserCardsFunc={this.getUserCardsFunc} />
              </Elements>
            </div>
          </div>
        </Drawer>
        <style jsx>
          {`
                  .add-card-caption {
                    margin-top: 5px;
                    margin-bottom: 25px;
                    font-size: 15px;
                  }
                  .HeadingMnew {
                    font-family:${FONT_FAMILY2};
                    color:#000000;
                    font-size:20px;
                  }
                  .CardGrid {
                    display: grid;
                     grid-template-columns: 25%25%25%25%;

                  }
                 
                  :global(.addtocard_button){
                    background: #F6CD46;
                    color: #000000;
                    font-size: 17px;
                    -webkit-border-radius: 4px;
                    -moz-border-radius: 4px;
                    border-radius: 4px;
                    padding: 5px 20px;
                    border: 1px solid #F6CD46;
                    width: 18%;
                }
                  }
                  .card_details {
                    border: 1px solid rgb(195, 195, 195);
                    padding: 10px 0;
                  }
                  .cardDetails {
                    padding: 15px 20px;
                  }
                  .cardDetailSec {
                    border: 1px solid ${GREY_VARIANT_4};
                    padding: 25px;
                    position: relative;
                  }
                  :global(.deleteIcon) {
                    width: 16px;
                    // position: absolute;
                    // right: 30px;
                    // top: 12px;
                    cursor: pointer;
                  }
                  .cardDetailSec p {
                    font-size: 12px;
                    color: ${BLACK_COLOR};
                    //font-weight: 600;
                  }
                  .cardDetailSec .BtnSec {
                    position: absolute;
                    top: 15px;
                    right: 10px;
                  }
                  .cardDetailSec .BtnSec div {
                    margin: 0 10px;
                  }
                  .editIcon {
                    width: 16px;
                    cursor: pointer;
                  }
                  :global(.cardNameSec div #cardImg) {
                    width: 25px;
                    height: 20px;
                    margin: 0 5px;
                  }

                  :global(.cardNameSec) {
                    border: 1px solid rgb(195, 195, 195);
                    padding: 10px 0;
                    background: #f7f8ff;
                    border-radius:4px;
                  }

                  :global(.cardNameSec div) {
                    align-items: center;
                  }

                  :global(.cardNameSec div p) {
                    font-size: 11px;
                  }

                  :global(.cardNameSec > p) {
                    font-size: 11px;
                    margin: 0 20px !important;
                  }

                  .labelSec {
                    padding: 20px 0 5px 0;
                  }
                  .labelSec p {
                    font-size: 12px;
                    //font-weight: 600;
                  }
                  .labelSec > :nth-child(2) {
                    margin: 0 4.5rem !important;
                  }

                  :global(.addCardBtn) {
                    background: ${WHITE_COLOR};
                    color: ${THEME_COLOR};
                    font-size: 11px;
                    //font-weight: 600;
                    border-radius: 20px;
                    padding: 5px 20px;
                    border: 1px solid ${THEME_COLOR};
                    position: absolute;
                    bottom: -25px;
                    left: 10px;
                    margin: 0 5px;
                  }
                `}
        </style>
      </Wrapper>
    );
  }
}

export default connect()(creditDebit);
