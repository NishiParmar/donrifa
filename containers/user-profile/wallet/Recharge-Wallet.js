import React from "react";
import _JSXStyle from "styled-jsx/style";
import { InputGroup } from "reactstrap";

// Material-UI Components
import { withStyles } from "@material-ui/core/styles";
import {
  RadioGroup,
  FormControlLabel,
  Radio,
  FormControl,
} from "@material-ui/core";

// Redux Components
import { connect } from "react-redux";

// Content Components
import Context from "../../../context/context";
import Wrapper from "../../../hoc/wrapper";

// Imported Components
import ProfileHeader from "../../../components/profile-header/ProfileHeader";
import InputBox from "../../../components/input-box/input-box";
import AddCardSection from "../credit-debit/add-card-section";
import Button from "../../../components/button/button";
import { getAppConfig } from "../../../redux/actions/config/config";
// Images
import {
  DEFAULT_CURRENCY,
  LIGHTER_GREY,
  BLACK_COLOR,
  WHITE_COLOR,
  GREY_VARIANT_7,
  THEME_COLOR_OPACITY,
  THEME_COLOR,
  Edit,
  Delete,
  GREY_VARIANT_4,
  Card,
  VisaCard,
  AmericanCard,
  DEFAULT_CURRENCY_INDIA,
  Cart_Delete,
  CROSS,
  Stripe_Key,
  PLUS_ICON,
  PROFILE_MASTER_CARD,
  PROFILE_AMEX_CARD,
  PROFILE_DINNER_CARD,
  PROFILE_DISCOVER_CARD,
  CardPlacholder,
  FONT_FAMILY2,
  FONT_FAMILY,
  PLUS_THEME_ICON,
} from "../../../lib/config";
import { getUserId } from "../../../lib/user-actions/getUserId";

// Validation functions
import { NumberValidator } from "../../../lib/validation/validation";
import { convertToFloat } from "../../../lib/math/convertToFloat";

// Services Components
import CustomSnackbar from "../../../components/snackbar/snackbar";
import NormalProgressButton from "../../../components/loader/normal-button-with-loader";
import ConfirmationDialog from "../../../containers/dialogs/confirmation-dialogs";
import {
  rechargeWallet,
  getUserWallet,
} from "../../../services/payment";
import ConfirmationDialogs from "../../../containers/dialogs/confirmation-dialogs";
import { loadStripe } from "@stripe/stripe-js";
import { SHOW_SNACKBAR } from "../../../redux/actions/actionTypes";
import Model from "../../../components/model/model";
import AthMovileWallete from "./athWalletePayments";

// material-ui styles
const styles = (theme) => ({
  radioRoot: {
    color: '#999',
    width: "8px",
    height: "8px",
    margin: "0",
  },
  checked: {
    color: `${THEME_COLOR} !important`,
    "&:focus, &:active": {
      color: `${THEME_COLOR} !important`,
    },
  },
  label: {
    fontSize: "12px",
    width: "250px",
    margin: "0 !important",
  },
  formControl: {
    width: "100%",
  },
  labelRoot: {
    margin: "0 !important",
    alignItem: "baseline !important",
  },
  RadioGroup: {
    position: "relative",
    width: "100%",
    margin: "0",
  },
});

 let stripePromise;
 const  getStripe = () => {
    if (!stripePromise) {
      stripePromise = loadStripe(Stripe_Key);
    }
    return stripePromise;
  };

class RechargeWallet extends React.Component {
  
  state = {
    inputpayload: {},
    value: "",
    openDeleteModal: false,
    address: false,
    card2: false,
    card1: false,
    userCards: [],
    selectedCard: {},
    walletApiData: {},
    cardOpen : false,
    cardLoading: true,
  };
  componentDidMount = () => {
    this.getUserCardsFunc();
    this.getWalletDetail();
    this.props.dispatch(getAppConfig());
  };

  handleCardDrawer = () => {
    this.setState({cardOpen : !this.state.cardOpen})
  };
  getUserCardsFunc = () => {
    // getUserCards(getUserId())
    //   .then((data) => {
    //     this.setState({ userCards: data.data.data });
    //     this.setState({cardLoading :false});
    //   })
    //   .catch((err) => {
    //     this.setState({ userCards: [] });
    //     this.setState({cardLoading :false});
    //   });
  };

  getWalletDetail = () => {
    getUserWallet(getUserId()).then((data) => {
      this.setState({ walletApiData: data?.data?.data }, () => { });
      this.stopRechargeLoader();
    });
  };

  getUserCardsFunc = () => {
    // getUserCards(getUserId())
    //   .then((data) => {
    //     this.setState({ userCards: data.data.data }, () => {
    //     this.setState({cardLoading :false});

    //       // setup default card on page load
    //       let defaultCardIndex =
    //         this.state.userCards &&
    //         this.state.userCards.findIndex((item) => item.isDefault);
    //       if (defaultCardIndex > -1) {
    //         this.setState({
    //           selectedCard: this.state.userCards[defaultCardIndex],
    //         });
    //       }
    //     });
    //   })
    //   .catch((err) => {
    //     this.setState({ userCards: [] });
    //     this.setState({cardLoading :false});
    //   });
  };

  // used to create inputpayload
  handleRechargeInput = (name) => (e) => {
    this.setState({ rechargeAmount: e.target.value });
  };

  // used to create inputpayload for selection inputs and append to inputpayload
  handleOnSelectInput = (name, fieldname) => (e) => {
    let inputControl = e.value;
    this.setState(
      {
        [name]: inputControl,
      },
      () => {
        let temppayload = this.state.inputpayload;
        temppayload[fieldname] = this.state[fieldname] + this.state[name];
        this.setState({
          inputpayload: temppayload,
        });
      }
    );
  };

  handleCardOpen = (cardId) => {
    this.setState({
      openCard: this.state.openCard === cardId ? false : cardId,
    });
  };

  // Patch Deafult Card API Call
  handleCardSelection = (card) => {
    let payload = {
      userId: getUserId(),
      paymentMethod: card.id,
    };
    // patchDefaultCard(payload);
    this.setState({ selectedCard: card });
  };

  startRechargeLoader = () => {
    this.setState({ rechargeLoading: true });
  };

  stopRechargeLoader = () => {
    this.setState({ rechargeLoading: false });
  };

  rechargeWalletFunc = (card) => {
    const { userProfileData } = this.props;

    let payload = {
      cardId: card.id,
      currency:
        userProfileData && userProfileData.currencyCode
          ? userProfileData.currencyCode || "US$"
          : "US$",
      amount: this.state.rechargeAmount,
    };
    this.startRechargeLoader();
    rechargeWallet(payload)
    .then(() => {
      this.stopRechargeLoader();
      this.props.getWalletDetail();
      this.props.handleConvertedAmount && this.props.handleConvertedAmount();
      this.props.dispatch({
        type: SHOW_SNACKBAR, 
        data:{
          message: `${payload.amount} ${payload.currency} Recharge Wallet succesfully`,
          variant: "success",
          vertical: "bottom",
          horizontal: "left",
          timeout: 3000,
          open: true,
        }
      });
      setTimeout(() => {
        this.props.onClose();
      }, 1000)

        
      })
      .catch(() => {
        this.props.dispatch({
          type: SHOW_SNACKBAR, 
          data:{
            message: `Something Went Wrong Please Try After Sometime`,
            variant: "success",
            vertical: "bottom",
            horizontal: "left",
            timeout: 3000,
            open: true,
          }
        });
        this.stopRechargeLoader();
      });
  };

  rechargeWalletWithAthmovile = (amount) => {
      this.props.getWalletDetail();
      this.props.handleConvertedAmount && this.props.handleConvertedAmount();
      this.props.dispatch({
        type: SHOW_SNACKBAR, 
        data:{
          message: `${amount} ${this.props.userProfileData?.currencyCode} Recharge Wallet succesfully`,
          variant: "success",
          vertical: "bottom",
          horizontal: "left",
          timeout: 3000,
          open: true,
        }
      });
      setTimeout(() => {
        this.props.onClose();
      }, 1000)
  }

  // Function for store selectedAddress data
  handleSelectAddress = () => {
    this.setState({
      value: event.target.value,
    });
  };

  getCardImg = (brand) => {
    switch(brand) {
      case "visa" : 
        return <img src={VisaCard} id="cardImg" alt=""/>
      case "mastercard" : 
        return <img src={PROFILE_MASTER_CARD} id="cardImg" alt=""/>
      case "amex" : 
        return <img src={PROFILE_AMEX_CARD} id="cardImg" alt=""/>
      case "diners" : 
        return <img src={PROFILE_DINNER_CARD} id="cardImg" alt=""/>
      case "discover" : 
        return <img src={PROFILE_DISCOVER_CARD} id="cardImg" alt=""/>
      default :
        return <img src={CardPlacholder} id="cardImg" alt=""/>
      
    }
  }

  // Rendering Card UI
  getCardUI = (data) => {
    const { last4, exp_month, exp_year, brand } = data;

    return (
      <div className="select_Card w-100">
        <div>
          <div className="row text-left align-items-center justify-content-around w-100 flex-nowrap cardNameSec">
            <div className="d-flex">
              {this.getCardImg(brand)}
              <p className="m-0 text-nowrap">Card ending with {last4}</p>
            </div>
            <p className="m-0">
              {exp_month}/{exp_year}
            </p>
            <div className="delete_card">
              <img
                src={Delete}
                className="deleteIcon"
                onClick={this.openDeleteCard.bind(this, data)}
                alt=""
              />
              {/* <Icon
                  icon={`${Cart_Delete}#delete_svgIcon`}
                  onClick={this.openDeleteCard.bind(this, data)}
                  class="cursor deleteIcon"
                  size="15px"
                  color="var(--font-light-color)"
                /> */}
            </div>
          </div>
        </div>
      </div>
    );
  };

  openDeleteCard = (data) => {
    this.setState({ cardToDelete: data }, () => {
      this.DeleteCardConf.openmodal();
    });
  };

  closeDeleteCard = (data) => {
    this.DeleteCardConf.closemodal();
  };

  chekoutMsg = (type) => {
    const  snackbarConfig ={
      snackbarMsg :type == 1 ? 'Card Added Successfully' : 'Something went wrong please try after some time',
      variant: type == 1 ? "success" : "error",
      timeout: 2000,
      horizontal: "center",
      vertical: "bottom",
    }
    this.setState({ ...snackbarConfig }, () => {
      this.SBarRef.show();
    });
  }

  

  deleteCardFunc = () => {
    // const { id } = this.state.cardToDelete;
    // deleteCard(id)
    //   .then(() => {
    //     this.getUserCardsFunc();
    //     this.closeDeleteCard();
    //    this.props.dispatch({
    //       type: SHOW_SNACKBAR, 
    //       data:{
    //         message: "Card Deleted Successfully",
    //         variant: "success",
    //         vertical: "bottom",
    //         horizontal: "left",
    //         timeout: 3000,
    //         open: true,
    //       }
    //     });
    //   })
    //   .catch(() => {
    //     this.props.dispatch({
    //       type: SHOW_SNACKBAR, 
    //       data:{
    //         message: "Failed to Delete a Card Please Try After Some Time",
    //         variant: "error",
    //         vertical: "bottom",
    //         horizontal: "left",
    //         timeout: 3000,
    //         open: true,
    //       }
    //     });
       
    //   });
  };

  handleConfirmation = () => {
    this.wishListRef.openmodal();
  };

  handleConfirmationClose = () => {
    this.wishListRef.closemodal();
  };
  handleRozarpay = () => {
    setTimeout(() => {
      this.props.onClose();
    }, 300)

    // this.RazorPay();
  };

  RazorPay = () => {
    const {
      userProfileData,
      myCart,
      PromotionData,
      FinalAmountCart,
      pointChecked,
      bonusPoint,
      cartMainValue,
    } = this.props;

    let userAmount = convertToFloat(this.state.rechargeAmount, 2);
    let amount = userAmount * 100;
    var options = {
      key: `${this.props.appConfig
          ? this.props.appConfig.razorPayKeyId
          : "rzp_test_jYMzLuqNBmUhtP"
        }`, // Enter the Key ID generated from the Dashboard
      amount: amount, // Amount is in currency subunits. Default currency is INR. Hence, 50000 refers to 50000 paise
      currency: "INR",
      name: userProfileData
        ? userProfileData.firstName + " " + userProfileData.lastName
        : "",
      description: "Transaction",
      image: `https://cdn.shoppd.net/FileData/0/0/1644474411954.png`,
     
      //This is a sample Order ID. Pass the `id` obtained in the response of Step 1
      handler: async (response) => {
        let payment_id = response?.razorpay_payment_id;

        setTimeout(() => {
          this.props.getWalletDetail();
        }, 2000);
      },
      prefill: {
        name: userProfileData
          ? userProfileData.firstName + " " + userProfileData.lastName
          : "",
        email: userProfileData && userProfileData.email,
        contact: userProfileData && userProfileData.mobile,
      },
      notes: {
        // razorPayOrderId: this.state.updatedOrderID,
        paymentAction: "2",
        userType: "1",
        userId:
          userProfileData && userProfileData.userId
            ? userProfileData.userId
            : getCookie("uid"),
        amount: convertToFloat(this.state.rechargeAmount, 2), // Amount is in currency subunits. Default currency is INR. Hence, 50000 refers to 50000 paise
        currency: "INR",
      },
      theme: {
        color: `${THEME_COLOR}`,
      },
    };

    var rzp1 = new window.Razorpay(options);
    rzp1.open();
    rzp1.on("payment.failed", function (response) {
      // alert(response.error.code);
      // alert(response.error.description);
      // alert(response.error.source);
      // alert(response.error.step);
      alert(response.error.reason);
      // alert(response.error.metadata.order_id);
      // alert(response.error.metadata.payment_id);
    });
  };
  
  render() {
    const { classes, userProfileData,locale } = this.props;
    const {
      value,
      userCards,
      selectedCard,
      openCard,
      rechargeAmount,
      walletApiData,
      rechargeLoading,
      cardLoading,
    } = this.state;

    const { walletData, walletEarningData } = walletApiData || {};
    const { balance, currency } = (walletData && walletData[0]) || {};

    const unitoptions = [
      { value: DEFAULT_CURRENCY_INDIA, label: DEFAULT_CURRENCY_INDIA },
      { value: "dollar", label: "dollar" },
      { value: "rupee", label: "rupee" },
    ];
    return (
        <Wrapper>
          <CustomSnackbar
            onRef={(ref) => (this.SBarRef = ref)}
            vertical={this.state.vertical}
            horizontal={this.state.horizontal}
            message={this.state.snackbarMsg}
            variant={this.state.variant}
            timeout={this.state.timeout}
          />

          <div className="row">
            <div className="col-12 pb-3">
              <div className="paymentInputSec">
                <div className="FormInput">
                  <InputGroup className="position-relative w-100">
                    <span className="Inr_module">
                      {userProfileData && userProfileData.currencyCode
                        ? userProfileData.currencyCode
                        : ""}
                    </span>
                    <InputBox
                      placeholder={locale?.EnterAmount}
                      onKeyPress={NumberValidator}
                      className="inputBox mb-4 mr-0"
                      type="text"
                      name="rechargeAmount"
                      onChange={this.handleRechargeInput("rechargeAmount")}
                    />
                  
                  </InputGroup>
                </div>
              </div>

              {/* This one is For ATH Movile Payments */}
               <div>
                  {rechargeAmount ? (
                    <AthMovileWallete  amount={rechargeAmount} rechargeWalletWithAthmovile={this.rechargeWalletWithAthmovile}/>
                  ) : (
                    <NormalProgressButton
                      FclassName="addMoneyBtn"
                      disabled={true}
                      loading={rechargeLoading}
                      
                    >
                      {locale?.AddMoney}
                    </NormalProgressButton>
                  )}
                </div>

              {/* <div className="cardselectionSec">
                {userCards && userCards.length == 0 ? (
                  <h6>{locale?.CardNotADDED}</h6>
                ) : (
                  <h6>{locale?.SavedCards}</h6>
                )}
                {cardLoading ? 
                    <div className="card_loading">
                      <CircularUnderLoad
                            loaderStyle={{ color: THEME_COLOR}}
                            thickness={3}/> 
                      </div>
                :(<Wrapper>
                    <div className="AddressCard px-2">
                      <FormControl
                        classes={{ root: classes.formControl }}
                        component="fieldset"
                      >
                        <RadioGroup
                          className="col-12"
                          classes={{ root: classes.RadioGroup }}
                          value={value}
                          onChange={this.handleSelectAddress}
                          name="Cards"
                        >
                          {userCards &&
                            userCards.map((card, cardIndex) => (
                              <div
                                key={cardIndex}
                                className="card py-2"
                                style={{
                                  background: "var(--background-light)", borderRadius: "4px",}}
                              >
                                <FormControlLabel
                                  className="col-1 justify-content-center"
                                  classes={{
                                    root: classes.labelRoot,
                                  }}
                                  value={card.id}
                                  onChange={this.handleCardSelection.bind(
                                    this,
                                    card
                                  )}
                                  control={
                                    <Radio
                                      classes={{
                                        root: classes.radioRoot,
                                        checked: classes.checked,
                                      }}
                                      checked={
                                        selectedCard &&
                                        selectedCard.id == card.id
                                      }
                                    />
                                  }
                                />
                                <div className="p-0 w-100">
                                
                                  {this.getCardUI(card)}
                                </div>
                              </div>
                            ))}
                        </RadioGroup>
                      </FormControl>
                    </div>
                    </Wrapper>)
                }
                
              </div> */}

                
                {/* <div>
                  {selectedCard &&
                  selectedCard.id ? (
                    <NormalProgressButton
                      FclassName="addMoneyBtn"
                      disabled={!rechargeAmount}
                      loading={rechargeLoading}
                      onClick={this.rechargeWalletFunc.bind(
                        this,
                        selectedCard
                      )}
                    >
                      {locale?.AddMoney}
                    </NormalProgressButton>
                  ) : (
                    ""
                  )}
                </div> */}

                {/* Add card module */}
                {/* <div className="col-12 p-0 mt-4">
                  <div className="button_container card">
                    <button
                      className="text-uppercase"
                      onClick={
                        this.handleCardDrawer
                      }
                    >
                      <img src={PLUS_THEME_ICON} alt="Add Card Image" className="plusIcon"/>
                     {locale?.AddCard}
                    </button>
                  </div>
                </div> */}

                
             
              {/* Razor pay */}
              {/* <div className="col-12 p-0">
                <div className="button_container">
                  <button
                    className=""
                    onClick={
                      this.handleRozarpay
                    }
                  >
                     {locale?.AddMoney}
                  </button>
                </div>
              </div> */}

              <ConfirmationDialog
                onRef={(ref) => (this.wishListRef = ref)}
                message={`${locale?.minimunAmountMsg} ${userProfileData && userProfileData.currencyCode
                    ? userProfileData.currencyCode
                    : ""
                  }`}
                onConfirmation={this.handleConfirmationClose}
                onCancellation={this.handleConfirmationClose}
                confirmButtonText={locale?.Ok}
              />
            </div>
          </div>

          {/* Confrim Dialog */}
          <ConfirmationDialogs
            onRef={(ref) => (this.DeleteCardConf = ref)}
            title={locale?.DeleteCard}
            message={locale?.DeleteCardMsg}
            onConfirmation={this.deleteCardFunc}
            onCancellation={this.closeDeleteCard}
          />
          {/* Card Drawer */}
          {/* <Drawer open={this.state.cardOpen} onClose={this.handleCardDrawer}>
            <div style={{ minWidth: "400px", height: "100vh" }}>
              <div className="col-12 py-4">
              
                  <div className="d-flex justify-content-between" style={{alignItems:"flex-start"}}>
                    <p className="add-card-caption">{locale?.AddNewCard}</p>
                    <img src={CROSS} width={30}   onClick={this.handleCardDrawer} className="pr-3" style={{cursor:"pointer"}}/>
                   
                  </div>
                  <Elements stripe={getStripe()}>
                    <CardForm
                      onClose={this.handleCardDrawer}
                      getUserCardsFunc={this.getUserCardsFunc}
                      displayMsg = {this.props.displayMsg || this.chekoutMsg}
                    />
                  </Elements>
                </div>
              </div>
          </Drawer> */}

          {/* <Model open={this.state.cardOpen} onClose={this.handleCardDrawer}>
                <div className="add-money-container FOrAddCard">
                <div className="position-relative p-3 pl-4 mt-0">
                    <h5 className="add-card-caption1 text-center">{locale?.ADDNEWCARD}</h5>
                    <span className="corner">
                    <img src={CROSS} width={30} onClick={this.handleCardDrawer} className="corner"/>
                    </span>
                  </div>
                  <div className="col-12 addedCard">
                  <Elements stripe={getStripe()}>
                  <CardForm
                        onClose={this.handleCardDrawer}
                        getUserCardsFunc={this.getUserCardsFunc}
                       
                      />
                  </Elements>
                  </div>
                </div>
          </Model> */}
                

          <style jsx>{`
           .add-money-container{
            width: 430px;
            
          }
          .corner{
            cursor: pointer;
            position:absolute;
            top: 50%;
            width:20px;
            right: 20px;
            transform: translate(0, -50%);
          }
          .plusIcon{
            width: 15px;
            margin: 0 15px 0 15px;
          }
          .card :global(.MuiFormControlLabel-root){
            padding-left: 30px!important;
          }
          .card_loading {
            height: 90%;
            display: flex;
            align-items: center;
            justify-content: center;
          }
          .card{
            display: flex;
            flex-direction: row;
            overflow: hidden;
            align-items: center;
            margin: 1% 2% 1% 0%;
            width: 100%;
          }
          .AddressCard :global(.MuiFormGroup-root){
            padding: 0!important;
          }
            .coincotainer {
              display: table;
              width: 100%;
              border-bottom: 1px solid ${LIGHTER_GREY};
            }
            .add-card-caption {
              color: var(--font-color);
            }
            .button_container{
              background-color:  ${THEME_COLOR};
              border: 1px solid ${THEME_COLOR};
            }
            .button_container button {
              border: none;
              text-align:center;
              background-color: ${THEME_COLOR};
              color: ${BLACK_COLOR};
              font-family:${FONT_FAMILY};
              width: ${this.props.fromWallte ? "385px" : "503px"};
              height: 20px;
              border-radius: 4px;
              margin: 10px 10px 10px 0;
            }
            .Inr_module {
              -webkit-box-align: center;
              align-items: center;
              position: absolute;
              left: 0;
              top: 0;
              z-index: 1;
              background: #f3f3f3;
              color: var(--font-color);
              border-radius: 4px;
              border: 0;
              box-shadow: none;
              cursor: default;
              display: flex;
              font-size: 13px;
              width: 70px;
              height: 38px;
              -webkit-box-pack: center;
              justify-content: center;
            }

            .AddressCard {
              position: relative;
              max-height: 180px;
              overflow-y: auto;
            }

            .card:first-child{
              margin-top: 0!important;
            }

            .card:last-child{
              margin-bottom: 0!important;
            }

            [type="radio"]:checked,
            [type="radio"]:not(:checked) {
              position: absolute;
              left: -9999px;
            }

            [type="radio"]:checked + label,
            [type="radio"]:not(:checked) + label {
              position: relative;
              padding-left: 20px;
              cursor: pointer;
              line-height: 20px;
              display: inline-block;
              color: #666;
              margin: 0;
            }

            [type="radio"]:checked + label:before,
            [type="radio"]:not(:checked) + label:before {
              content: "";
              position: absolute;
              left: 0;
              top: 9px;
              width: 18px;
              height: 18px;
              border: 1px solid #9b9b9b;
              border-radius: 100%;
              background: #fff;
            }

            [type="radio"]:checked + label:after,
            [type="radio"]:not(:checked) + label:after {
              content: "";
              width: 12px;
              height: 12px;
              background: ${THEME_COLOR};
              position: absolute;
              top: 12px;
              left: 3px;
              border-radius: 100%;
              -webkit-transition: all 0.2s ease;
              transition: all 0.2s ease;
            }

            [type="radio"]:not(:checked) + label:after {
              opacity: 0;
              -webkit-transform: scale(0);
              transform: scale(0);
            }

            [type="radio"]:checked + label:after {
              opacity: 1;
              -webkit-transform: scale(1);
              transform: scale(1);
            }

            .user_coin {
              text-align: center;
              height: 200px;
              display: table-cell;
              vertical-align: middle;
            }

            .user_coin p {
              color: var(--font-color);
              font-weight: 600;
              font-size: 14px;
              text-transform: capitalize;
              padding: 5px 0px;
            }

            .user_coin h5 {
              width: 35%;
              margin: 0 auto !important;
              font-size: 32px;
              font-weight: 600;
            }

            .user_coin button {
              margin: 10px 0px;
              border: 1px solid black;
              color: black;
              background: white none repeat scroll 0% 0%;
              border-radius: 20px;
              font-size: 11px;
              padding: 5px 20px;
              font-weight: 600;
              cursor: pointer;
              text-transform: uppercase;
              letter-spacing: 0.5px;
            }

            .paymentInputSec,
            .cardselectionSec {
              padding-top: 0;
            }

            .paymentInputSec h6,
            .cardselectionSec h6 {
              font-size: 15px;
              font-family:${FONT_FAMILY2};
              text-transform: capitalize;
              color: var(--font-color);
            }

            :global(.paymentInputSec .FormInput .inputBox) {
              display: block;
              position:relative;
              width: 100%!important;
              height: 38px;
              padding: 2px 18px 0 70px;
              font-size: 13px;
              font-weight: bold;
              line-height: 1.5;
              color: ${BLACK_COLOR};
              caret-color: ${BLACK_COLOR};
              background-color: #f3f3f3;
              background-clip: padding-box;
              border-radius: 4px;
              border: 1px solid #dfdfdf;
            }
            :global(.paymentInputSec .FormInput .inputBox:focus) {
              background-color: var(--background-9);
              color: var(--font-light-color);
            }
            :global(input:-webkit-autofill,
              input:-webkit-autofill:hover, 
              input:-webkit-autofill:focus, 
              input:-webkit-autofill:active){
                  -webkit-box-shadow: 0 0 0 30px var(--background-9) inset !important;
                  -webkit-text-fill-color: var(--font-color) !important;
                  
              }
            .FormInput {
              position: relative;
              padding: 10px 0;
            }

            .dropdownInput {
              width: 60px;
              height: 38px !important;
            }

            .paymentInputSec .FormInput label {
              text-align: left;
              font: bold 12px / 21px Raleway;
              letter-spacing: 0.36px;
              color: rgb(182, 184, 206);
              opacity: 1;
              margin-bottom: 5px;
              margin-top: 5px;
            }

            :global(.paymentInputSec .inputBox:focus) {
              color: #495057;
              background-color: #fff;
              outline: 0;
              box-shadow: none;
            }

            .cardDetailSec {
              border: 1px solid ${GREY_VARIANT_4};
              padding: 10px;
              position: relative;
            }

            .cardDetailSec p {
              font-size: 12px;
              color: var(--font-color);
              font-weight: 600;
            }

            .editIcon {
              width: 16px;
              cursor: pointer;
            }

            .delete_card {
              // position: relative;
            }

            :global(.deleteIcon) {
              width: 16px;
              // position: absolute;
              // right: 30px;
              // top: 12px;
              cursor: pointer;
            }

            .cardDetailSec .BtnSec {
              position: absolute;
              top: 15px;
              right: 10px;
            }

            .cardDetailSec .BtnSec div {
              margin: 0 10px;
            }
            :global(.cardNameSec) {
              margin-left: 0!important;
            }
            :global(.cardNameSec div #cardImg) {
              width: 25px;
              height: 20px;
              margin: 0 5px;
            }

            :global(.cardNameSec) {
              border: 0;
              padding: 10px 0;
              // margin: 10px;
              background: var(--background-light);
            }

            :global(.cardNameSec div) {
              align-items: center;
            }

            :global(.cardNameSec div p) {
              font-size: 11px;
              color: var(--font-color);
            }

            :global(.cardNameSec > p) {
              font-size: 11px;
              margin: 0 20px !important;
              color: var(--font-color);
            }

            :global(.addMoneyBtn) {
              background: ${THEME_COLOR};
              opacity: 0.9;
              font-family: ${FONT_FAMILY2};
              font-size: 16px!important;
              border-radius: 4px !important;
              border: 1px solid ${THEME_COLOR};
              padding: 8px 0!important;
              margin: 40px 0 20px 0; 
              height: 39px;
            }
            :global(.addMoneyBtn:enabled){
              color:${BLACK_COLOR};
              font-family: ${FONT_FAMILY2};
              font-size: 16px!important;
            }
            :global(.addCardBtn) {
              background: var(--background-color);
              color: ${THEME_COLOR};
              font-size: 11px;
              font-weight: 600;
              border-radius: 20px;
              padding: 5px 20px;
              border: 1px solid ${THEME_COLOR};
              position: absolute;
              bottom: -5px;
              left: 10px;
              margin: 0 5px;
            }

            :global(.MuiRadio-colorSecondary.Mui-checked) {
              color: ${THEME_COLOR} !important;
            }
          `}</style>
        </Wrapper>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    selectedLang: state.selectedLang,
    locale: state.locale,
    userProfileData: state.userProfileData,
    appConfig: state.appConfig,
  };
};

export default connect(mapStateToProps)(withStyles(styles)(RechargeWallet));
