import React from "react";
import _JSXStyle from "styled-jsx/style";
import Router from "next/router";
import { connect } from "react-redux";
import CustomHead from "../../components/html/head";
import ConfirmationDialog from "../../containers/dialogs/confirmation-dialogs";
import PaymentSections from "../checkout/step-sections/payment-section";
// Wrapper Components
import Wrapper from "../../hoc/wrapper";

// Imported Components
import StaticMobileHeader from "../../containers/header/static-mobile-header";
import { convertToFloat } from "../../lib/math/convertToFloat";
import CircularProgressButton from "../../components/loader/progress-loader";
import CircularUnderLoad from "../../components/loader/circular-loader";

// Material-UI Components
import Checkbox from "@material-ui/core/Checkbox";
import { withStyles } from "@material-ui/core/styles";
import { FormControl, RadioGroup, FormControlLabel, Radio } from "@material-ui/core";
import AddCart from "../../containers/Profile/mobile-view/wallet-drawer/add-card";
import AddMoney from "../../containers/Profile/mobile-view/wallet-drawer/add-money";
import MainDrawer from "../../components/Drawer/Drawer";
import CustomSnackbar from "../../components/snackbar/snackbar";
// Img && Color
import {
  AmericanCard,
  Card,
  BONUS_POINT,
  checkoutPage_wallet,
  GREEN_COLOR,
  PaymentCardIcon,
  RIGHTARROW,
  THEME_COLOR,
  VisaCard,
  WALLET,
  WHITE_COLOR,
  PayOnDelievryIcon,
  COD,
  CARD,
  GREY_VARIANT_4,
  BLACK_COLOR,
  GREY_VARIANT_7,
  FONT_FAMILY,
  GREY_VARIANT_3,
  GREY_VARIANT_1,
  FONT_FAMILY3_REGULAR,
  FONT_FAMILY2,
  DEFAULT_LANGUAGE,
} from "../../lib/config";

// Action Module
import { getCartAction, setActionCart } from "../../redux/actions/cart/cart";
import { deleteCard, deleteUserCard, getAllCards, getBankDetails, getConvertedCurrency, getExchangeAmount, getRakBanksCards, getUserWallet, patchDefaultCard, rakBankDeleteCard } from "../../services/payment";
import { getUserId } from "../../lib/user-actions/getUserId";
import { getConfigData } from "../../services/app";
import { razorPayKey, setBonusPoint, setDriverTip, walletBalance } from "../../redux/actions/deliveryFees/deliveryFees";
import { setPromotion } from "../../redux/actions/promotion/promotion";
import { redirectIfNotAuthenticatedOrder } from "../../lib/auth/auth";
import { getAppConfig } from "../../redux/actions/config/config";
import { SHOW_SNACKBAR } from "../../redux/actions/actionTypes";
import { getCookie } from "../../lib/session";
import { ParseToken } from "../../lib/parsers/token-parser";

const styles = (theme) => ({
  radioRoot: {
    width: "2px !important",
    height: "2px !important",
    margin: "10px",
  },
  checked: {
    color: `${THEME_COLOR} !important`,
  },
  disabled: {
    opacity: 0.5,
  },
  label: {
    fontSize: "10px",
    width: "100%",
  },
  formControl: {
    width: "100%",
  },
  labelRoot: {
    padding: "5px 0",
  },
  root: {
    display: "flex",
  },
  formControl: {
    margin: 0,
  },
  group: {
    margin: 0,
  },
  labellabel: {
    margin: 0,
  },
});

class PayAmount extends React.Component {
  // static async getInitialProps(ctx) {
  //   if (redirectIfNotAuthenticatedOrder(ctx.ctx)) {
  //     return {};
  //   }

  //   return {};
  // }

  state = {
    finalCartValue: 0,
    loaded: true,
    isAddressFormValid: true,
    addMoney: false,
    bonusPoint: 0,
    cardLoader: false,
  };

  componentDidMount = async () => {
    // this.handlePaymentChange("","COD")
    this.props.dispatch(getCartAction());
    // Get Cart Action
    this.getUserCardsFunc(); // Get User Card API Call
    this.getRakBanksCardsHandler();
    this.props.dispatch(getAppConfig());
    const { myCart, cartData } = await this.props;
    let CurrenySymbol = await this.props.myCart;

    let cartTotal = convertToFloat(myCart && myCart?.accounting && myCart?.accounting?.finalTotal, 2);

    cartTotal = Number(cartTotal);

    this.setState({
      cartTotal: cartTotal,
      currencyCode: CurrenySymbol ? CurrenySymbol.currencyCode : "",
      currencyCode: CurrenySymbol ? CurrenySymbol.currencyCode : "",
      amountUsedArray: cartData?.paymentArray ?? [],
      btnloading: false,
      loaded: false,
    });

    let cartValue = myCart && myCart.accounting ? (myCart.accounting.finalTotal * 10) / 100 : "";

    let RewardPont = await this.getConfig();
    this.props.dispatch(razorPayKey(RewardPont)); // Store Config Amount
    let userBonusPoint = RewardPont && RewardPont.rewardSetting?.usageLimitMax;

    if (cartValue > userBonusPoint) {
      this.setState({
        userBonusValue: userBonusPoint,
      });
    } else {
      this.setState({ userBonusValue: cartValue });
    }

    let BonusPoint = await this.getWalletDetail();
    this.props.dispatch(walletBalance(BonusPoint)); // Store Wallet Amount

    this.setState(
      {
        bonusBalance: BonusPoint && BonusPoint.walletEarningData && BonusPoint.walletEarningData[0] ? BonusPoint.walletEarningData[0] : {},
      },
      () => {
        if (this.state.userBonusValue < this.state.bonusBalance.balance) {
          this.setState({ finalCartValue: this.state.userBonusValue }, () => {
            this.props.dispatch(setBonusPoint(this.state.finalCartValue)); // Main Bonus Point Value Action
          });
        } else {
          this.setState(
            {
              finalCartValue: this.state.bonusBalance.balance,
            },
            () => {
              this.props.dispatch(setBonusPoint(this.state.finalCartValue)); // Main Bonus Point Value Action
            }
          );
        }
      }
    );
    const { walletData } = BonusPoint || {};
    const { balance, currency } = (walletData && walletData[0]) || {};
    this.setState({ WalletAmount: balance, WalletCurrency: currency });

    const { currencyCode, WalletCurrency } = this.state;

    if (myCart.currencyCode == WalletCurrency) {
    } else {
      getConvertedCurrency(currency, "USD", balance)
        .then((data) => {
          this.setState({
            convertedMoney: data && data.data && data.data.data,
          });
        })

        .catch((err) => {
          this.setState({ convertedMoney: "", NoData: true });
        });
    }

    this.setState(
      {
        bonysBalance: BonusPoint && BonusPoint.walletEarningData && BonusPoint.walletEarningData[0] ? BonusPoint.walletEarningData[0] : {},
        RewardPont: RewardPont,

        methodType: cartData && cartData.methodType,
        SelectedMethod: cartData && cartData.SelectedMethod,
        bonusPay: cartData && cartData.bonusPay,
        Wallet: cartData && cartData.Wallet,
      },
      () => {
        if (this.state.userBonusValue < this.state.bonysBalance.balance) {
          this.setState({ finalCartValue: this.state.userBonusValue }, () => {
            this.props.dispatch(setBonusPoint(this.state.finalCartValue)); // Main Bonus Point Value Action
          });
        } else {
          this.setState(
            {
              finalCartValue: this.state.bonysBalance.balance,
            },
            () => {
              this.props.dispatch(setBonusPoint(this.state.finalCartValue)); // Main Bonus Point Value Action
            }
          );
        }
      }
    );

    (cartData && cartData.Wallet) || (cartData && cartData.methodType) ? this.checkAmountUsed() : "";
  };

  // App Config API Call
  getConfig = () => {
    return new Promise((resolve, reject) => {
      getConfigData()
        .then((data) => {
          this.setState({
            rewardValue: data && data.data && data.data.data ? data.data.data : {},
          });
          resolve(this.state.rewardValue);
        })
        .catch((err) => {
          this.setState({
            rewardValue: {},
          });
          reject(this.state.rewardValue);
        });
    });
  };

  // Get User Wallet Balance for Payment Screen
  getWalletDetail = () => {
    return new Promise((resolve, reject) => {
      getUserWallet(getUserId()).then((data) => {
        this.setState({ walletApiData: data?.data?.data }, () => {
          resolve(this.state.walletApiData);
          this.isWalletAmountLarge();
        });
      });
    });
  };

  // Open Add Card Module
  handleAddCard = () => {
    this.setState({ addCard: true });
  };

  // Close Add Card Module
  handleCloseCard = () => {
    this.setState({ addCard: false }, () => {
      this.getUserCardsFunc();
    });
  };

  // Go to Cart Page
  handleAddress = () => {
    Router.push("/manage-address");
  };

  // Get User Card API Call
  // getUserCardsFunc = () => {
  //   getUserCards(getUserId())
  //     .then((data) => {
  //       this.setState({ userCards: data.data.data }, () => {
  //         let deafultindex =
  //           this.state.userCards &&
  //           this.state.userCards.findIndex((data) => data.isDefault);
  //         if (deafultindex > -1) {
  //           this.setState(
  //             { selectedCard: this.state.userCards[deafultindex] },
  //             () => {
  //               // this.props.handlePaymentCard(this.state.selectedCard);
  //             }
  //           );
  //         }
  //       });
  //     })
  //     .catch((err) => {
  //       this.setState({ userCards: [] });
  //     });
  // };

  getUserCardsFunc = () => {
    this.setState({
      cardLoader: true,
    });
    // getAllCards()
    // getUserCards(getUserId())
    //   .then((data) => {
    //     this.setState({ userCards: data.data.data, cardLoader: false }, () => {
    //       let deafultindex = this.state.userCards && this.state.userCards.findIndex((data) => data.isDefault);
    //       if (deafultindex > -1) {
    //         this.setState({ selectedCard: this.state.userCards[deafultindex] }, () => {
    //           // this.props.handlePaymentCard(this.state.selectedCard);
    //         });
    //       } else {
    //         this.setState(
    //           {
    //             selectedCard: this.state.userCards && this.state.userCards.length > 0 && this.state.userCards[0],
    //             selectedCardid: this.state.userCards && this.state.userCards.length > 0 && this.state.userCards?.[0]?.id,
    //           },
    //           () => {
    //             this.props.handlePaymentCard(this.state.selectedCard);
    //             // this.props.handlePaymentCard(this.state.selectedCard, "Card");
    //             if (this.state.SelectedMethod == 5) {
    //               // this.handleCard(this.state.selectedCard, "Card");
    //               this.handleCard(this.state.selectedCard, "stripe");
    //             }
    //           }
    //         );
    //       }
    //     });
    //   })
    //   .catch((err) => {
    //     this.setState({ userCards: [], cardLoader: false });
    //   });
  };

  // Get Rak Bank Cards
  getRakBanksCardsHandler = () => {
    this.setState({
      cardLoader: true,
    });
    getRakBanksCards()
      .then((data) => {
        this.setState({ rakBankCards: data.data.data?.[0], cardLoader: false }, () => {
          let deafultindex = this.state.rakBankCards?.cards && this.state.rakBankCards?.cards.findIndex((data) => data.isDefault);
          if (deafultindex > -1) {
            this.setState({ selectedRakBankCard: this.state.rakBankCards?.cards[deafultindex] }, () => {
              // this.props.handlePaymentCard(this.state.selectedRakBankCard);
            });
          } else {
            this.setState(
              {
                selectedRakBankCard: this.state.rakBankCards?.cards && this.state.rakBankCards?.cards.length > 0 && this.state.rakBankCards?.cards[0],
                selectedRakBankCardid: this.state.rakBankCards?.cards && this.state.rakBankCards?.cards.length > 0 && this.state.rakBankCards?.cards?.[0]?.cardId,
              },
              () => {
                this.props.handlePaymentCard(this.state.selectedRakBankCard);
                // this.props.handlePaymentCard(this.state.selectedRakBankCard, "Card");
                if (this.state.SelectedMethod == 6) {
                  this.handleCard(this.state.selectedRakBankCard, "rakBank");
                  // this.handleCard(this.state.selectedCard, "Card");
                }
              }
            );
          }
        });
      })
      .catch((err) => {
        this.setState({ userCards: [], cardLoader: false });
      });
  };

  openDeleteCard = (data) => {
    if (data?.cardId && this.props.cardType == "rakBank") {
      this.setState({ rakBankcardToDelete: data }, () => {
        this.rakBankDeleteCardConf.openmodal();
      });
    } else {
      this.setState({ cardToDelete: data }, () => {
        this.DeleteCardConf.openmodal();
      });
    }
  };

  closeDeleteCard = (data) => {
    this.DeleteCardConf.closemodal();
  };

  closeRakBankDeleteCard = (data) => {
    this.rakBankDeleteCardConf.closemodal();
  };

  deleteCardFunc = () => {
    const { id } = this.state.cardToDelete;
    // let payload = {
    //   cardId: id
    // }
    // deleteUserCard(payload)
    // deleteCard(id)
    //   .then(() => {
    //     this.getUserCardsFunc();
    //     this.closeDeleteCard();
    //     this.props.dispatch({
    //       type: SHOW_SNACKBAR,
    //       data: {
    //         message: `Card Deleted Successfully`,
    //         variant: "success",
    //         timeout: 3000,
    //         horizontal: "left",
    //         vertical: "bottom",
    //         open: true,
    //       },
    //     });

    //     this.handleCard("");
    //     // let Cardindex =
    //     //     this.state.userCards &&
    //     //     this.state.userCards.filter((data) => data.id == id);
    //     // if (Cardindex > -1) {
    //     //   this.setState(
    //     //     { selectedCard: this.state.userCards[Cardindex] },
    //     //     () => {
    //     //       // this.props.handlePaymentCard(this.state.selectedCard);
    //     //     }
    //     //   );
    //     // }
    //   })
    //   .catch(() => {
    //     this.props.dispatch({
    //       type: SHOW_SNACKBAR,
    //       data: {
    //         message: `Failed to Delete Card, Please try again later.`,
    //         variant: "error",
    //         timeout: 3000,
    //         horizontal: "left",
    //         vertical: "bottom",
    //         open: true,
    //       },
    //     });
    //   });
  };

  rakBankdeleteCardFunc = () => {
    const { cardId } = this.state.rakBankcardToDelete;
    let payload = {
      cardId: cardId,
    };
    // deleteUserCard(payload)
    rakBankDeleteCard(payload)
      .then(() => {
        this.getRakBanksCardsHandler();
        this.closeRakBankDeleteCard();

        this.props.dispatch({
          type: SHOW_SNACKBAR,
          data: {
            message: `Card Deleted Successfully`,
            variant: "success",
            timeout: 3000,
            horizontal: "left",
            vertical: "bottom",
            open: true,
          },
        });

        this.handleCard("");
        // let Cardindex =
        //     this.state.userCards &&
        //     this.state.userCards.filter((data) => data.id == id);
        // if (Cardindex > -1) {
        //   this.setState(
        //     { selectedCard: this.state.userCards[Cardindex] },
        //     () => {
        //       // this.props.handlePaymentCard(this.state.selectedCard);
        //     }
        //   );
        // }
      })
      .catch(() => {
        this.props.dispatch({
          type: SHOW_SNACKBAR,
          data: {
            message: `Failed to Delete Card, Please try again later.`,
            variant: "error",
            timeout: 3000,
            horizontal: "left",
            vertical: "bottom",
            open: true,
          },
        });
      });
  };

  // handleCard = (card) => {
  //   let payload = {
  //     userId: getUserId(),
  //     paymentMethod: card.id,
  //   };
  //   patchDefaultCard(payload);
  //   this.setState({ selectedCard: card, selectedCardid: card.id }, () => {
  //     this.props.handlePaymentCard(this.state.selectedCard, "Card");
  //   });
  // };

  handleCard = (card, cardType) => {
    // note if we want to call patch api then cal upper funcation
    if (cardType == "rakBank") {
      // rak bank card handler
      let payload = {
        userId: getUserId(),
        paymentMethod: card.cardId,
      };
      // patchDefaultCard(payload);
      this.setState({ selectedRakBankCard: card, selectedRakBankCardid: card.cardId }, () => {
        this.props.handlePaymentCard(this.state.selectedRakBankCard, "Card", "rakBank");
      });
    } else {
      // stripe card handler
      let payload = {
        userId: getUserId(),
        paymentMethod: card.id,
      };
      // patchDefaultCard(payload);
      this.setState({ selectedCard: card, selectedCardid: card.id }, () => {
        this.props.handlePaymentCard(this.state.selectedCard, "Card");
      });
    }
  };

  // Wallet Amount Recharge Module
  isWalletAmountLarge = () => {
    const { walletApiData } = this.state;
    const { myCart } = this.props;
    const { walletData, walletEarningData } = walletApiData || {};
    const { balance } = (walletData && walletData[0]) || {};
    let amount = walletEarningData && walletEarningData[0] ? convertToFloat(balance || 0.0, 2) : 0.0;
    amount = Number(amount);

    let isValid = this.state.cartTotal < amount;
    let isMethodtype = this.state.methodType == CARD || this.state.methodType == COD ? true : false;

    this.setState(
      {
        isAddressFormValid: (this.state.Wallet && isValid) || isMethodtype,
        walletSufficient: isValid,
        totalWalletAmount: amount,
      },
      () => {
        this.checkAmountUsed();
      }
    );
  };

  // Bonus Point Checkbox Moudule
  handleBonusPoint = (e, status) => {
    this.setState(
      {
        bonusPay: e,
      },
      () => {
        this.props.dispatch(setActionCart("bonusPay", this.state.bonusPay ? this.state.bonusPay : false));

        this.checkAmountUsed();
      }
    );
  };

  // Wallel Checkbox button Event

  // Radio Button Event
  handleChangeCard = (event, type) => {
    this.setState(
      {
        SelectedMethod: event.target.value,
        methodType: type,
      },
      () => {
        this.checkAmountUsed();
      }
    );
  };

  // Radio Button Event
  handleChangeCod = (event, type) => {
    this.setState(
      {
        SelectedMethod: event.target.value,
        methodType: type,
      },
      () => {
        this.checkAmountUsed();
      }
    );
  };

  // Go to Confrim Order Page Route
  handleProductOrder = () => {
    this.setState({ btnloading: true });

    if (this.state.Wallet && this.state.walletSufficient) {
      this.props.dispatch(setActionCart("SelectedMethod", ""));
      this.props.dispatch(setActionCart("methodType", ""));
    } else {
      this.props.dispatch(setActionCart("SelectedMethod", this.state.SelectedMethod));
      this.props.dispatch(setActionCart("methodType", this.state.methodType));
    }

    // set Payment Payload in redux
    this.props.dispatch(setActionCart("paymentArray", this.state.amountUsedArray));
    // Passing Data Action Dispatch
    this.props.dispatch(setActionCart("availableAddress", true));

    Router.push("/confrim-order");
  };

  // Making Array to Send in Post Order API Call
  checkAmountUsed = () => {
    // let { amountUsedArray } = this.state;
    let amountUsedArray = [];
    const isBonusUsed = this.state.bonusPay && (this.props.bonusPoint != 0 || this.props.bonusPoint != "");

    // Bonus Point Use with all the method e.g Wallet, Card, COD
    if (isBonusUsed) {
      let obj = {
        type: "Bonus Point",
        amount: convertToFloat(this.props.bonusPoint, 2),
      };
      amountUsedArray.push(obj);
    }

    if (this.state.walletSufficient && this.state.Wallet) {
      let obj = {
        type: WALLET,
        amount: isBonusUsed ? convertToFloat(this.state.cartTotal - this.props.bonusPoint, 2) : convertToFloat(this.state.cartTotal, 2),
      };
      amountUsedArray.push(obj);
    } else if (
      // if Wallet Selected but Balance is not Sufficient
      !this.state.walletSufficient &&
      this.state.Wallet &&
      this.state.methodType
    ) {
      [WALLET, this.state.methodType].map((type) => {
        // use Two option wallet + Card but If you select COD, Wallet Will be Disable
        if (type == WALLET) {
          let obj = {
            type: type,
            amount: convertToFloat(this.state.totalWalletAmount, 2),
          };
          amountUsedArray.push(obj);
        } else if (this.state.methodType == "Onine") {
          let obj = {
            type: "Online Payment",
            amount: isBonusUsed
              ? convertToFloat(this.state.cartTotal - this.props.bonusPoint, 2)
              : this.state.totalWalletAmount
              ? convertToFloat(this.state.cartTotal - this.state.totalWalletAmount || 0, 2)
              : convertToFloat(this.state.cartTotal, 2),
            card: true,
          };
          amountUsedArray.push(obj);
        }
      });
    } else if (!this.state.Wallet && this.state.methodType) {
      // wallet is not Selected then use either COD or Card
      if (this.state.methodType == COD) {
        let obj = {
          type: this.state.SelectedMethod && this.state.SelectedMethod,
          amount: isBonusUsed ? convertToFloat(this.state.cartTotal - this.props.bonusPoint, 2) : convertToFloat(this.state.cartTotal, 2),
        };
        amountUsedArray.push(obj);
      } else if (this.state.methodType == CARD) {
        let obj = {
          type: "Card (ending " + (this.state.SelectedMethod && this.state.SelectedMethod.substr(0, 4)) + ")",
          amount: isBonusUsed ? convertToFloat(this.state.cartTotal - this.props.bonusPoint, 2) : convertToFloat(this.state.cartTotal, 2),
          card: true,
        };

        amountUsedArray.push(obj);
      } else if (this.state.methodType == "Onine") {
        let obj = {
          type: "Online Payment",
          amount: isBonusUsed ? convertToFloat(this.state.cartTotal - this.props.bonusPoint, 2) : convertToFloat(this.state.cartTotal, 2),
          card: true,
        };

        amountUsedArray.push(obj);
      }
    }

    this.setState(
      {
        amountUsedArray: amountUsedArray,
      },
      () => {
        this.props.dispatch(setActionCart("paymentArray", this.state.amountUsedArray));
      }
    );
  };

  // Open Add Money Module
  handleAddMoney = () => {
    this.setState({
      addMoney: true,
    });
  };

  // Close Add Money Module
  handleCloseDrawer = () => {
    this.setState({
      addMoney: false,
    });
    this.getWalletDetail();
  };

  handlePaymentChange = (event,type,file) => {
    this.setState(
      {
        SelectedMethod: event.target.value,
        methodType: type,
      },
      () => {
        this.checkAmountUsed();
        if (type == "COD") {
          this.props.handlePaymentCard("", type);
        } else if (type == "ATH") {
          if (this.state.SelectedMethod == 10) {
            this.props.handlePaymentCard("", type);
          }
          else if(type == "P2P") {
            if (this.state.SelectedMethod == 18) {
              this.props.handlePaymentCard("", type);
            }
          }
        } else if (type == "Card") {
          if (this.state.SelectedMethod == 5) {
            this.props.handlePaymentCard(this.state.selectedCard, type);
          } else {
            this.props.handlePaymentCard(this.state.selectedRakBankCard, type, "rakBank");
          }
          // this.getUserCardsFunc(); // Get User Card API Call
        } else if(type == "BANK") {
          this.handleBankTransfer()
        } if(type == "BankTransfer") {
           if (this.state.SelectedMethod == 6) {
              this.props.handlePaymentCard("", type,file);
            }
        }else {
          this.props.handlePaymentCard("", type);
        }
      }
    );
    // this.props.handlepaymentFow(type)
    // this.setState({ CurrentStepper: event.target.value }, () => {
    //   this.props.dispatch(setDriverTip(this.state.CurrentStepper));

    //   if (this.state.CurrentStepper == 2) {
    //     // COD
    //     // this.handleWalletChange(false); // If select COD Option Walletpay is False
    //     // this.props.handleHide(1);
    //   } else {
    //     // this.props.handleHide(2);
    //   }

    //   this.state.CurrentStepper == 5 // Credit/Debit card
    //     ? this.setState({
    //       ShowCard: true,
    //       ShowCOD: false,
    //       OnlinePayment: false,
    //     })
    //     : this.setState({
    //       ShowCard: false,
    //       ShowCOD: true,
    //       OnlinePayment: false,
    //     });

    //   if (this.state.CurrentStepper == 6) {
    //     // Online Payment
    //     this.setState({
    //       ShowCard: false,
    //       ShowCOD: false,
    //       OnlinePayment: true,
    //     });
    //   }
    // });
  };

  handleOrder = () => {};

  handleConvertedAmount = () => {
    this.getWalletDetail();
  };

  // Checkbox for the to Get Wallet Value from Child to Parent
  handleWalletChange = (isChecked, name) => {
    this.setState(
      {
        Wallet: isChecked,
      },
      () => {
        this.props.dispatch(setPromotion("wallet_state", this.state.Wallet ? 1 : 0));
        this.props.dispatch(setActionCart("Wallet", this.state.Wallet));
        this.props.dispatch(setActionCart("Wallet", this.state.Wallet));
        this.isWalletAmountLarge();
      }
    );
  };
  render() {
    const { locale, myCart, classes, bonusPoint, cartData } = this.props;
    const { finalCartValue, RewardPont, userCardData, loaded, SelectedMethod, methodType, amountUsedArray, selectedCardid, selectedCard } = this.state;

    const { walletData, walletEarningData } = this.state.walletApiData || {};
    const { balance, currency, currency_symbol } = (walletData && walletData[0]) || {};
    return (
      <Wrapper>
        <CustomHead />
        <div className="stepperContainer">
          <PaymentSections
            locale={locale}
            myCart={myCart}
            handlePaymentChange={this.handlePaymentChange}
            handleOrder={this.handleOrder}
            userCards={this.state.userCards}
            cardLoader={this.state.cardLoader}
            handleCard={this.handleCard}
            selectedCardid={this.state.selectedCardid}
            selectedCardDeafult={this.state.selectedCardDeafult}
            getUserCardsFunc={this.getUserCardsFunc}
            getRakBanksCardsHandler={this.getRakBanksCardsHandler}
            rakBankSession={this.props.rakBankSession}
            frameLoader={this.props.frameLoader}
            selectedRakBankCardid={this.state.selectedRakBankCardid}
            rakBankCards={this.state.rakBankCards}
            openDeleteCard={this.openDeleteCard}
            walletApiData={this.state.walletApiData}
            getWalletDetail={this.getWalletDetail}
            handleConvertedAmount={this.handleConvertedAmount}
            handleWalletChange={this.handleWalletChange}
            Walletpay={this.state.Wallet}
            SelectedMethod={SelectedMethod}
            methodType={methodType}
            userProfileData={this.props.userProfileData}
            WalletCurrency={this.state.WalletCurrency}
            currencyCode={this.state.currencyCode}
            NoData={this.state.NoData}
            ShowCOD={this.state.ShowCOD}
            OnlinePayment={this.state.OnlinePayment}
            ShowCard={this.state.ShowCard}
            contactLessDeliverytrue={this.props.contactLessDeliverytrue}
            rewardValue={this.state.rewardValue}
            bonusPoint={this.state.bonusPoint}
            handleBonusPoint={this.handleBonusPoint}
            walletSufficient={this.state.walletSufficient}
            bonusBalance={this.state.bonusBalance}
            handleRazorPayOrder={this.props.handleRazorPayOrder}
          />
        </div>

        {/* Add Card Drawer */}
        <MainDrawer open={this.state.addCard} onClose={this.handleCloseCard}>
          <AddCart handleCloseCard={this.handleCloseCard} PaymentCard={true} />
        </MainDrawer>

        {/* Add Money Drawer */}
        <MainDrawer open={this.state.addMoney} onClose={this.handleCloseDrawer}>
          <AddMoney onClose={this.handleCloseDrawer} WalletValue={this.WalletValue} PaymentWallet={true} />
        </MainDrawer>
        <ConfirmationDialog onRef={(ref) => (this.DeleteCardConf = ref)} title={"Delete Card"} message={"Are you sure you want to delete this card ?"} onConfirmation={this.deleteCardFunc} onCancellation={this.closeDeleteCard} />

        <ConfirmationDialog
          onRef={(ref) => (this.rakBankDeleteCardConf = ref)}
          title={"Delete Card"}
          message={"Are you sure you want to delete this card ?"}
          onConfirmation={this.rakBankdeleteCardFunc}
          onCancellation={this.closeRakBankDeleteCard}
        />
        <style jsx>
          {`
            .product_check {
              width: 430px;
            }

            .remove_product {
              margin: 0;
              font-size: 0.922vw;
              //font-weight: 600;
              color: ${THEME_COLOR};
              cursor: pointer;
              border: 1px solid ${THEME_COLOR};
              text-align: center;
              padding: 5px 0;
            }

            .close_iconproduct {
              font-size: 22px;
              color: ${THEME_COLOR};
              cursor: pointer;
            }

            :global(.close_drawer) {
              position: absolute;
              bottom: 25px;
            }

            :global(.close_drawer button) {
              width: 100%;
              border: none;
              background: ${THEME_COLOR};
              height: 35px;
              color: ${WHITE_COLOR};
              border-radius: 6px;
            }

            .cartProductAttrs {
              font-size: 0.724vw;
              color: #888888;
              margin-bottom: 3px;
              margin: 0;
            }

            .replace_product {
              border: 1px solid #000;
              background: #fff;
              padding: 8px;
            }

            .main_price {
              font-size: 0.922vw;
              //font-weight: 600;
              margin: 0;
            }

            .scarch_price {
              font-size: 0.856vw;
              text-decoration: line-through;
              color: #888888;
              margin: 0;
            }

            .not_foundproduct {
              background: rgb(255, 241, 236);
              padding: 10px;
              color: ${THEME_COLOR};
              font-size: 0.856vw;
              //font-weight: 600;
              text-transform: capitalize;
            }

            .product_name {
              font-size: 15px;
              margin: 0;
              //font-weight: 600;
            }

            .product_img {
              width: 100%;
              height: 92% !important;
              border-radius: 20px;
              background-position: center;
              background-repeat: no-repeat;
              background-size: contain;
              position: relative;
            }

            .stepLabelName {
              font-size: 15px;
            }

            :global(.uploded_img) {
              position: relative;
              padding-left: 5px;
            }

            :global(.uploded_img img) {
              object-fit: contain;
            }

            :global(.uploded_userimg) {
              position: relative;
            }

            :global(.uploded_userimg img) {
              object-fit: contain;
            }

            :global(.close_checkout) {
              position: absolute;
              cursor: pointer;
              width: 25px;
              height: 25px;
              left: 7.5rem !important;
              top: -10px;
            }

            :global(.step-label-cust) {
              // font-weight: 500;
              font-family: ${FONT_FAMILY};
              display: contents;
            }

            :global(.user_address) {
              font-size: 0.856vw;
              height: 70px;
              overflow-y: hidden;
            }

            :global(.slot_date) {
              margin-left: 0;
              display: block;
              width: 100%;
            }

            :global(.food_storedate) {
              position: absolute;
              top: 10px;
              left: 15px;
              color: rgb(156, 156, 156);
            }

            :global(.food_storetime) {
              position: absolute;
              top: 35px;
              left: 15px;
              color: rgb(156, 156, 156);
            }

            :global(.delivery_later) {
              margin-left: 17px;
            }

            :global(.invalid_time) {
              font-size: 0.856vw;
              color: red;
              text-transform: capitalize;
            }

            :global(.delivery_laterbtn) {
              margin-left: 30px;
              margin-top: 10px;
            }

            :global(.MuiCheckbox-colorPrimary.Mui-checked) {
              color: ${THEME_COLOR};
            }

            :global(.MuiPickersToolbar-toolbar) {
              background-color: ${THEME_COLOR} !important;
            }

            :global(.MuiPickersDay-isSelected) {
              background-color: ${THEME_COLOR} !important;
            }

            :global(.MuiDialogActions-root > button > span) {
              color: ${THEME_COLOR} !important;
            }

            :global(.MuiPickersClockPointer-pointer, .MuiPickersClockPointer-noPoint, .MuiPickersClock-pin) {
              background-color: ${THEME_COLOR} !important;
            }

            :global(.MuiPickersClockPointer-thumb) {
              border: 0.922vw solid ${THEME_COLOR} !important;
            }

            :global(.MuiFormControl-marginNormal) {
              margin-top: 10px !imporatant;
            }

            .MuiFormControl-marginNormal {
              margin-top: 10px !imporatant;
            }

            :global(.prescription_header p) {
              font-size: 0.922vw;
              padding-left: 20px;
            }

            :global(.change_slot) {
              position: absolute;
              right: 55px;
            }

            :global(.noTransaction) {
              height: 55vh;
              display: flex;
              align-items: center;
              justify-content: center;
              flex-direction: column;
            }

            :global(.delivery_foodbtn) {
              margin-left: 35px !important;
            }

            :global(.delivery_foodbtn > div > div button) {
              text-transform: capitalize !important;
            }

            :global(.selected-slot) {
              top: 20px;
              height: 5px;
              position: absolute;
              width: 35rem;
            }

            :global(.selected-slot p) {
              color: #999;
              font-weight: 400;
              margin: 0;
            }

            :global(.noTransaction p) {
              margin: 20px 0;
            }

            :global(.noTransaction img) {
              width: 130px;
            }

            :global(.Select_timing) {
              width: 100%;
              padding-left: 20px;
            }

            :gloabl(.main_container) {
              width: 410px;
              height: 160px;
              padding: 15px;
            }

            :global(.main_container_pickup) {
              width: 410px;
              height: 165px;
              padding: 15px;
            }

            :gloabl(.store_text) {
              margin: 0;
              font-size: 16px;
            }

            :global(.Error_File) {
              font-size: 0.856vw !important;
              color: red;
              padding: 0 !important;
              margin-top: 15px;
            }

            :global(.prescription_header span) {
              padding: 7px 20px;
              border: medium none;
              padding: 7px 20px;
              color: rgb(255, 255, 255);
              background: ${THEME_COLOR};
              // font-weight: 500;
              margin-left: 20px;
              cursor: pointer;
              font-size: 0.856vw;
              height: 35px !important;
              display: block;
            }

            :global(.confromslot) {
              height: 35px;
              border: none;
              padding: 1px 15px;
              border-radius: 3px;
              font-size: 12px;
              color: ${WHITE_COLOR};
              background: ${THEME_COLOR};
              width: auto;
              margin-top: 20px;
            }

            :global(.past-prescription) {
              font-size: 0.856vw;
              color: ${THEME_COLOR};
              // font-weight: 500;
              cursor: pointer;
              border-width: medium;
              border-style: none;
              border-color: initial;
              border-image: initial;
              padding: 7px 20px;
              border: 1px solid ${THEME_COLOR};
              background: transparent;
            }

            :global(.tick-container) {
              background: ${THEME_COLOR};
              width: 18px;
              height: 18px;
              display: flex;
              align-items: center;
              justify-content: center;
              border-radius: 4px;
              position: absolute;
              right: 8px;
              top: 2px;
              border-radius: 50%;
            }

            :global(.card_header) {
              font-size: 0.922vw;
              padding-top: 15px;
            }

            :global(.prescrption_show) {
              font-size: 0.856vw;
              height: 70px;
              overflow-y: hidden;
              position: absolute;
              margin-left: 0px;
              width: 74%;
            }

            :global(.addCardBtnpay) {
              height: 35px;
              font-size: 12px;
              width: 100%;
              color: ${WHITE_COLOR} !important;
              margin-top: 5px;
              border-width: initial;
              border-style: none;
              border-color: initial;
              border-image: initial;
              padding: 1px 15px;
              border-radius: 3px;
              background: ${THEME_COLOR};
            }

            :gloabl(.addCardBtnpaydisabled) {
              height: 35px;
              font-size: 12px;
              width: 30%;
              margin-top: 5px;
              border: none;
              padding: 1px 15px;
              border-radius: 3px;
              background: #eaeaea;
              color: ${BLACK_COLOR};
            }

            :global(.redcir) {
              color: red;
            }

            :gloabl(.conformtimebtn) {
              height: 35px;
              border: none;
              padding: 1px 15px;
              border-radius: 3px;
              font-size: 12px;
              color: ${WHITE_COLOR};
              background: ${THEME_COLOR};
              width: 20%;
              margin-top: 5px;
            }

            :global(.addCardBtn) {
              position: absolute;
              left: 22px;
              z-index: 9999;
              width: 100%;
              background: ${THEME_COLOR};
              color: ${BLACK_COLOR};
              font-size: 0.724vw;
              font-family: ${FONT_FAMILY2};
              font-size: 16px;
              padding: 5px;
              border: 1px solid ${THEME_COLOR};
              height: 35px;
              border-radius: 4px;
            }

            :global(.view-link) {
              background: rgba(0, 0, 0, 0.3);
              text-align: center;
              width: 100px;
              position: absolute;
              font-size: 12px;
              bottom: 25px;
              /* right: 8px; */
              height: 20px;
              display: flex;
              align-items: center;
              justify-content: center;
              border-radius: 4px;
              color: #fff;
              margin: 0 5px;
              margin-left: 0;
            }

            :global(.upload_userdata) {
              cursor: pointer;
            }

            :global(.upload_userdata label) {
              margin: 0;
            }

            :global(.presc-image) {
              cursor: pointer;
              height: 100px;
              width: 100px;
              border-radius: 4px;
              object-fit: contain;
            }

            :global(.skip_Prescription) {
              height: 35px !important;
              padding: 1px 15px !important;
              border-radius: 1px !important;
              font-size: 15px !important;
              font-weight: 500 !important;
              background: ${WHITE_COLOR} !important;
              width: 100px !important;
              color: ${THEME_COLOR} !important;
              border: 1px solid ${THEME_COLOR} !important;
              margin-left: 20px;
            }

            :global(.main_cardata) {
              margin: 0px;
              border: 1px solid rgb(225, 225, 225);
              padding: 2px 10px;
              border-radius: 6px;
            }

            :global(.slot_timing) {
              color: #999;
              font-weight: 400;
              margin-left: 10px;
            }

            :global(.active_card) {
              border: 1px solid ${THEME_COLOR} !important;
              background: rgb(248, 248, 248) none repeat scroll 0% 0% !important;
            }

            :global(.card_details) {
              font-size: 0.922vw;
            }

            .stepperContainer :global(.MuiPaper-root > div:nth-child(3)) {
              min-height: 100px;
            }

            .stepperContainer :global(.MuiStepConnector-line, .MuiStepContent-root) {
              border: none !important;
            }

            .stepperContainer :global(.MuiStep-root.MuiStep-vertical.MuiStep-completed) {
              padding: 15px 25px 60px 25px;
            }

            .stepperContainer :global(.MuiStepConnector-root.MuiStepConnector-vertical.MuiStepConnector-active) {
              margin-left: 0 !important;
              padding: 0 0 15px;
            }

            :global(.MuiStepConnector-vertical) {
              padding: 0 0 15px !important;
            }

            .stepperContainer :global(.MuiStep-root.MuiStep-vertical) {
              background: #fff;
              box-shadow: 0px 1px 6px rgba(0, 0, 0, 0.1);
              padding: 25px;
            }

            .stepperContainer :global(.cmn_checkcolor) {
              color: #9c9c9c;
              text-transform: capitalize;
            }

            .stepperContainer :global(.cmn_addresscolor) {
              color: ${THEME_COLOR};
              font-size: 0.856vw;
            }

            .stepperContainer :global(.delivery_check) {
              position: absolute;
              top: 40px;
            }

            .stepperContainer :global(.address_show) {
              position: absolute;
              top: 38px;
              color: rgb(156, 156, 156);
            }

            :global(.wallet_checkbox > label) {
              position: relative;
            }

            :global(.wallet_checkbox > label > span:nth-child(1)) {
              position: absolute;
              top: -32px;
              left: -30px;
            }

            .stepperContainer :global(.Logout_btn) {
              font-size: 0.856vw;
              // font-weight: 500;
              cursor: pointer;
              color: ${THEME_COLOR};
            }

            .stepperContainer :global(.cmn_addbtncheck) {
              height: 28px;
              border: none;
              padding: 1px 15px;
              border-radius: 1px;
              font-size: 12px;
              // font-weight: 500;
              background: #fff;
              width: 100px;
              color: ${THEME_COLOR};
              border: 1px solid ${THEME_COLOR};
              fontweight: 500;
            }

            .stepperContainer :global(.cmn_cursor) {
              cursor: pointer;
            }

            .stepperContainer :global(.login_head) {
              position: absolute;
              top: 20px;
            }

            .stepperContainer :global(p) {
              font-family: ${FONT_FAMILY};
              font-size: 0.724vw;
              color: #8b8b8b;
            }

            .stepperContainer :global(.container) {
              display: block;
              position: relative;
              padding-left: 35px;
              margin-bottom: 15px;
              cursor: pointer;
              font-size: 22px;
              -webkit-user-select: none;
              -moz-user-select: none;
              -ms-user-select: none;
              user-select: none;
            }

            .stepperContainer :global(.container input) {
              position: absolute;
              opacity: 0;
              cursor: pointer;
            }

            .stepperContainer :global(.checkmark) {
              position: absolute;
              top: 3px;
              left: 5px;
              height: 16px;
              width: 16px;
              background-color: #eee;
              border-radius: 50%;
            }

            .stepperContainer :global(.container:hover input ~ .checkmark) {
              background-color: #ccc;
            }

            .stepperContainer :global(.container input:checked ~ .checkmark) {
              background-color: ${THEME_COLOR};
              transition: 0.3s;
            }

            .stepperContainer :global(.checkmark:after) {
              content: "";
              position: absolute;
              display: none;
            }

            .stepperContainer :global(.container input:checked ~ .checkmark:after) {
              display: block;
            }

            .stepperContainer :global(.container .checkmark:after) {
              top: 4px;
              left: 4px;
              width: 8px;
              height: 8px;
              border-radius: 50%;
              background: white;
            }

            .stepperContainer :global(.addressTitle) {
              font-size: 0.922vw;
              // font-weight: 500;
              margin: 0;
              text-transform: capitalize;
              // margin-top: 30px;
            }

            .stepperContainer :global(.caridtitle) {
              font-size: 0.922vw;
              //font-weight: 700;
              margin: 0;
              margin-top: 20px;
              color: black;
            }

            .stepperContainer :global(.markaddress) {
              // position: absolute;
              // left: 11em;
              // top: 1px;
              // bottom: 60px;
              background: #707070;
              opacity: 0.5;
              color: rgb(255, 255, 255);
              padding: 0px 5px;
              font-size: 10px;
              border-radius: 2px;
            }

            .stepperContainer :global(.userAddress) {
              font-size: 0.856vw;
              color: black;
              //font-weight: 600;
            }

            .stepperContainer :global(.deliverHereBtn) {
              // height: 35px;
              padding: 1px 15px;
              border-radius: 2px;
              font-size: 12px;
              color: ${THEME_COLOR};
              width: 100%;
              border: 1px solid ${THEME_COLOR};
              background: #fff;
              // font-weight: 500;
              min-width: 135px;
              height: 32px;
            }

            .stepperContainer :global(.conformBtn) {
              height: 35px;
              border: none;
              padding: 1px 15px;
              border-radius: 3px;
              font-size: 12px;
              color: #fff;
              background: ${THEME_COLOR};
              width: 30%;
              margin-top: 5px;
            }

            :global(.conformBtndisabled) {
              height: 35px;
              font-size: 12px;
              width: 30%;
              margin-top: 5px;
              border: none;
              padding: 1px 15px;
              border-radius: 3px;
              background: #eaeaea;
              color: ${BLACK_COLOR};
            }

            .stepperContainer :global(.conformWalletBtn) {
              height: 2.304vw;
              // position: absolute;
              left: 20px;
              border: none;
              padding: 1px 9px;
              border-radius: 4px;
              font-size: 0.79;
              color: #2f2f2f;
              background: ${THEME_COLOR};
              width: 100%;
              top: 18px;
              font-size: 16px;
              font-family: ${FONT_FAMILY2};
            }

            .stepperContainer :global(.deliverHereeditBtn) {
              height: 30px;
              border: none;
              padding: 1px 15px;
              border-radius: 3px;
              font-size: 12px;
              background: #e8e8ed;
              color: #232323;
              border: none;
              width: 98%;
              opacity: 0.8;
            }

            .stepperContainer :global(.deliverHereBtn:hover) {
              opacity: 1;
              transition: 0.3s;
            }

            .stepperContainer :global(.wallet_balance) {
              font-size: 0.856vw;
              //font-weight: 600;
              color: ${THEME_COLOR};
            }

            .stepperContainer :global(.cart_add) {
              height: 35px;
              border: none;
              padding: 1px 15px;
              font-size: 12px;
              color: #fff;
              background: ${THEME_COLOR};
              width: 115%;
            }

            .stepperContainer :global(.cart_checkoutbtn) {
              height: 30px;
              border: 1px solid rgb(14, 14, 255);
              padding: 1px 15px;
              font-size: 12px;
              color: ${THEME_COLOR};
              background: rgb(255, 255, 255) none repeat scroll 0% 0%;
              width: 115%;
            }

            .stepperContainer :global(.Login_checkout) {
              height: 30px;
              width: 55%;
              font-size: 0.856vw;
              margin: 10px 0;
              border: none;
              padding: 1px 15px;
              color: #fff;
              background: ${THEME_COLOR};
              border-radius: 3px;
              // font-weight: 500;
            }

            .stepperContainer :global(.nextLogin_checkout) {
              height: 35px;
              border: none;
              padding: 1px 15px;
              font-size: 15px;
              color: #fff;
              background: ${THEME_COLOR};
              width: 80%;
              // font-weight: 500;
            }

            .stepperContainer :global(.checkout_ad) {
              font-size: 0.856vw;
            }

            .stepperContainer :global(.checkout_ad > i) {
              color: ${THEME_COLOR};
            }

            .stepperContainer :global(.Checkout_header) {
              font-size: 0.922vw;
              color: #979797;
            }

            .stepperContainer :global(.creditcard input) {
              position: initial;
              opacity: initial;
              font-size: initial;
            }

            .stepperContainer :global(.creditcard > div > div) {
              width: 430px;
              font-size: initial;
              border: 1px solid #000 !important;
              padding: 0 10px !important;
              margin-bottom: 10px;
              cursor: auto;
            }

            :global(.inactiveSquare) {
              height: 22px;
              width: 22px;
              background: ${GREY_VARIANT_3};
              color: ${WHITE_COLOR};
              display: flex;
              align-items: center;
              justify-content: center;
              font-size: 12px;
              border-radius: 1px;
            }

            :global(.stepCustomLable) {
              font-family: ${FONT_FAMILY};
              justify-content: space-between;
            }

            .paymentInputSec,
            .cardselectionSec {
              padding: 0 0 15px 0;
            }

            .paymentInputSec h6,
            .cardselectionSec h6 {
              font-size: 15px;
              //font-weight: 600;
              text-transform: capitalize;
            }

            :global(.paymentInputSec .FormInput .inputBox) {
              display: block;
              width: 40%;
              height: 38px;
              padding: 2px 8px;
              font-size: 12px;
              line-height: 1.5;
              color: #495057;
              background-color: #fff;
              background-clip: padding-box;
              border: 1px solid ${GREY_VARIANT_7};
              border-radius: 4px;
              transition: border-color 0.15s ease-in-out, box-shadow 0.15s ease-in-out;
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
              letter-spacing: 0.5px !important;
              float: left;
              font-size: 12px;
              // font-weight: 500;
              color: ${BLACK_COLOR};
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

            @media only screen and (max-width: 992px) {
              :global(.main_cardata) {
                width: fit-content;
                border-radius: 6px;
              }
            }
          `}
        </style>
      </Wrapper>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    selectedLang: state.selectedLang,
    locale: state.locale,
    myCart: state.myCart,
    bonusPoint: state.bonusPoint,
    cartData: state.cartData,
    userProfileData: state.userProfileData,
  };
};

export default connect(mapStateToProps)(withStyles(styles)(PayAmount));
