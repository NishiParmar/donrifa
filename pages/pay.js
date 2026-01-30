import React from "react";
import _JSXStyle from "styled-jsx/style";
import Router from "next/router";
import { connect } from "react-redux";
import CustomHead from "../components/html/head";

// Wrapper Components
import Wrapper from "../hoc/wrapper";

// Imported Components
import StaticMobileHeader from "../containers/header/static-mobile-header";
import { convertToFloat } from "../lib/math/convertToFloat";
// import CircularProgressButton from "../components/loader/progress-loader";
import CircularProgressButton from "../components/button-loader/button-loader";
import CircularUnderLoad from "../components/loader/circular-loader";

// Material-UI Components
import Checkbox from "@material-ui/core/Checkbox";
import { withStyles } from "@material-ui/core/styles";
import {
  RadioGroup,
  FormControlLabel,
  Radio,
} from "@material-ui/core";
import AddCart from "../containers/Profile/mobile-view/wallet-drawer/add-card";
import AddMoney from "../containers/Profile/mobile-view/wallet-drawer/add-money";
import MainDrawer from "../components/Drawer/Drawer";

// Img && Color
import {
  checkoutPage_wallet,
  THEME_COLOR,
  WALLET,
  WHITE_COLOR,
  PayOnDelievryIcon,
  COD,
  CARD,
  mobileWidth,
  tabletWidth,
  MOBILE_LEFTARROW_LIGHT,
  FONT_FAMILY,
  font_clanpro_book,
  FONT_FAMILY2,
  ATH,
  COPY_ICON,
} from "../lib/config";

// Action Module
import { getCartAction, setActionCart } from "../redux/actions/cart/cart";
import {
  getBankDetails,
  getConvertedCurrency,
  getCurrencyConvert,
  getUserWallet,
} from "../services/payment";
import { getUserId } from "../lib/user-actions/getUserId";
import { getConfigData, getConfigKeyData } from "../services/app";
import { setBonusPoint } from "../redux/actions/deliveryFees/deliveryFees";
import { setPromotion } from "../redux/actions/promotion/promotion";
import { getUserProfile } from "../redux/actions/profile/profile";
import ConfirmationDialogs from "../containers/dialogs/confirmation-dialogs";
import { getCookie, getLocalStorage, setCookie } from "../lib/session";
import { SHOW_SNACKBAR } from "../redux/actions/actionTypes";
import { isEmpty } from "lodash";
import CopyToClipboard from "react-copy-to-clipboard";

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
    // margin: 0,
  },
  root: {
    display: "flex",
  },
  formControl: {
    margin: 0,
  },
  group: {
    margin: 0,
    width: '100%'
  },
  labellabel: {
    margin: 0,
    margin: 0,
    border: "1px solid #d7d9e0", 
    marginTop:"5px",
    borderRadius:"5px",
    display: "flex",
    justifyContent: "space-between",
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
    ConfigDataKeyData: null,
    showBank:false,
    bankDetails:[],
    selectedBank:[],
    userReceipt:[],
    confirmFile:false
  };

  componentDidMount = async () => {
    const { myCart, cartData } = await this.props;
    this.handleBankTransfer();
    let CurrenySymbol = await this.props.myCart;
    this.props.dispatch(getUserProfile());
    if (!cartData) {
      window.location.href = "/cart";
    } else {
      
      this.getUserCardsFunc(); // Get User Card API Call
      let cartTotal = convertToFloat(
        myCart && myCart.accounting && myCart.accounting.finalTotal,
        2
      );

      cartTotal = Number(cartTotal);

      this.setState({
        cartTotal: cartTotal,
        currencyCode: CurrenySymbol ? CurrenySymbol.currencyCode : "",
        currencySymbol: CurrenySymbol ? CurrenySymbol.currencySymbol : "",
        amountUsedArray: cartData?.paymentArray ?? [],
        btnloading: false,
        loaded: false,
        cardLoader: false
      });

      let cartValue =
        myCart && myCart.accounting
          ? (myCart.accounting.finalTotal * 10) / 100
          : "";

      let RewardPont = await this.getConfig();
      let userBonusPoint = RewardPont && RewardPont.usageLimitMax;

      if (cartValue > userBonusPoint) {
        this.setState({
          userBonusValue: userBonusPoint,
        });
      } else {
        this.setState({ userBonusValue: cartValue });
      }

      let BonusPoint = await this.getWalletDetail();
      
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

        // get CHECKOUT_PUBLIC_KEY
        if(!this.state.ConfigDataKeyData){
          let ConfigDataKeyDatas = await this.getConfigKey();
          // this.setState({
            //   ConfigDataKeyData: ConfigDataKeyDatas
            // })
          }


      this.setState(
        {
          bonysBalance:
            BonusPoint &&
              BonusPoint.walletEarningData &&
              BonusPoint.walletEarningData[0]
              ? BonusPoint.walletEarningData[0]
              : {},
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

      this.props.dispatch(getCartAction()); // Get Cart Action

      (cartData && cartData.Wallet) || (cartData && cartData.methodType)
        ? this.checkAmountUsed()
        : "";
    }
  };

  handleBankTransfer = async() => {
    getBankDetails(getCookie('C_id'))
        .then((data) => {
          if(data && data.data && data.data.data){
              this.setState({ bankDetails: data.data.data.bankDetails})
             console.log('bankDetails',this.state.bankDetails)
          }
        })
        .catch(() => {
          // this.setState({ walletHistory: [], Loading: false });
        });
  }

  handleBankClick = (event,amount) => {
    this.setState({selectedBank: event})
    this.getConvertedAmount(event,amount);
  }

  
    getConvertedAmount = (selectedBank,amount) => {
       getCurrencyConvert(selectedBank.acceptedCurrencyCode,amount)
            .then((data) => {
              if(data){
                this.setState({convertedAmount : data.data.data});
              }
            })
            .catch(() => {
              // this.setState({ walletHistory: [], Loading: false });
            });
    }

  handleCopy = () => {
        const { locale } = props;
        props.dispatch({
          type: SHOW_SNACKBAR,
          data: {
            vertical: "bottom",
            horizontal: "left",
            message: locale?.codeCopyMsg,
            variant: "success",
            timeout: 3000,
            open: true,
          },
        });
  };

  handleStoreImg = (event) => {
      let fileData = event.target.files;
      if (
        fileData &&
        fileData[0] &&
        (fileData[0].type == "image/jpeg" ||
          fileData[0].type == "image/webp" ||
          fileData[0].type == "image/png" ||
          fileData[0].type == "image/jpg")
      ) {
        
        if (fileData) {
          const url = URL.createObjectURL(fileData[0]);
          // UserReceiptImage(url);
          this.setState({userReceipt : url})
           this.setState(
            {
              uploadFile : fileData[0]
            },
          )
          // UserReceiptImageStore(fileData[0])
        }
    }
  };

  handleBank = (event,type) => {
     this.setState(
      {
        SelectedMethod: event.target.value,
        methodType: type,
      },
    )
    this.setState({showBank :true})
  }
  

  // App Config API Call
  getConfig = () => {
    return new Promise((resolve, reject) => {
      getConfigData()
        .then((data) => {
          this.setState({
            rewardValue:
              data && data.data && data.data.data
                ? data.data.data.rewardSetting
                : {},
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
  
  // Get User Wallet Balance for Payment Screen
  getConfigKey = () => {
    // return new Promise((resolve, reject) => {
      getConfigKeyData().then((data) => {
        this.setState({ ConfigDataKeyData: data.data.data });
      }).catch((err) => { 
        this.setState({ ConfigDataKeyData: "" });
      });
    // });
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
    Router.back();
  };

  // Get User Card API Call
  getUserCardsFunc = () => {
    // getAllCards()
    this.setState({
      cardLoader: true
    });
    // getUserCards(getUserId())
    //   .then((data) => {
    //     this.setState(
    //       { userCardData: data.data.data, CardLoding: true, loading: true, cardLoader: false },
    //       () => {
    //         let deafultindex =
    //           this.state.userCardData &&
    //           this.state.userCardData.findIndex((data) => data.isDefault);
    //         if (deafultindex > -1) {
    //           this.setState({
    //             selectedCard: this.state.userCardData[deafultindex],
    //           });
    //         }
    //       }
    //     );
    //   })
    //   .catch((err) => {
    //     this.setState({ userCardData: [], cardLoader: false });
    //   });
  };

  // getUserCardsFunc = () => {
  //   getUserCards(getUserId())
  //     .then((data) => {
  //       this.setState(
  //         { userCardData: data.data.data, CardLoding: true, loading: true },
  //         () => {
  //           let deafultindex =
  //             this.state.userCardData &&
  //             this.state.userCardData.findIndex((data) => data.isDefault);
  //           if (deafultindex > -1) {
  //             this.setState({
  //               selectedCard: this.state.userCardData[deafultindex],
  //             });
  //           }
  //         }
  //       );
  //     })
  //     .catch((err) => {
  //       this.setState({ userCardData: [] });
  //     });
  // };

  openDeleteCard = (data) => {
    this.setState({ cardToDelete: data }, () => {
      this.DeleteCardConf.openmodal();
    });
  };

  closeDeleteCard = (data) => {
    this.DeleteCardConf.closemodal();
  };

  showSnackbar = (message, type, timeout, horizontal, vertical) => {
    this.props.dispatch({
      type:SHOW_SNACKBAR,
      data:{
        message: message,
        variant: type,
        timeout: 3000,
        horizontal: "left",
        vertical: "bottom",
        open:true,
      }
    });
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
    //       type:SHOW_SNACKBAR,
    //       data:{
    //         message: `${this.props.locale?.CardDeleteMsg}`,
    //         variant:  "success",
    //         timeout: 3000,
    //         horizontal: "left",
    //         vertical: "bottom",
    //         open:true,
    //       }
    //     });
       
    //   })
    //   .catch(() => {
    //     this.props.dispatch({
    //       type:SHOW_SNACKBAR,
    //       data:{
    //         message: `${this.props.locale?.CardDeleteFail}`,
    //         variant: "erro",
    //         timeout: 3000,
    //         horizontal: "left",
    //         vertical: "bottom",
    //         open:true,
    //       }
    //     });
    //   });
  };

  // deleteCardFunc = () => {
  //   const { id } = this.state.cardToDelete;
  //   let payload = {
  //     cardId: id
  //   }
  //   deleteUserCard(payload)
  //     .then(() => {
  //       this.getUserCardsFunc();
  //       this.closeDeleteCard();
  //       // let snackBarConfig = {
  //       //   message: `Card Deleted Successfully`,
  //       //   variant: "success",
  //       //   timeout: 2000,
  //       //   horizontal: "center",
  //       //   vertical: "bottom",
  //       // };
  //       // this.setState({ ...snackBarConfig }, () => {
  //       //   this.SBarRef.show();
  //       // });
  //     })
  //     .catch(() => {
  //       this.getUserCardsFunc();
  //       // let snackBarConfig = {
  //       //   message: `Failed to Delete Card, Please try again later.`,
  //       //   variant: "error",
  //       //   timeout: 2000,
  //       //   horizontal: "center",
  //       //   vertical: "bottom",
  //       // };
  //       // this.setState({ ...snackBarConfig }, () => {
  //       //   this.SBarRef.show();
  //       // });
  //     });
  // };

  // Wallet Amount Recharge Module
  isWalletAmountLarge = () => {
    const { walletApiData } = this.state;
    const { myCart } = this.props;
    const { walletData, walletEarningData } = walletApiData || {};
    const { balance } = (walletData && walletData[0]) || {};
    let amount =
      walletEarningData && walletEarningData[0]
        ? convertToFloat(balance || 0.0, 2)
        : 0.0;
    amount = Number(amount);

    let isValid = this.state.cartTotal < amount;
    let isMethodtype =
      this.state.methodType == "online" || this.state.methodType == COD
        ? true
        : false;
    if (isMethodtype) {
      this.setState({ isAddressFormValid: (this.state.Wallet && isValid) || isMethodtype })
    }
    this.setState(
      {
        // isAddressFormValid: (this.state.Wallet && isValid) || isMethodtype,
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
        this.props.dispatch(
          setActionCart(
            "bonusPay",
            this.state.bonusPay ? this.state.bonusPay : false
          )
        );

        this.checkAmountUsed();
      }
    );
  };

  // Wallel Checkbox button Event
  handleWalletChange = (isChecked, name) => {
    this.setState({ Wallet: isChecked, }, () => {
      this.props.dispatch(
        setPromotion("wallet_state", this.state.Wallet ? 1 : 0)
      );
      this.props.dispatch(
        setActionCart("Wallet", this.state.Wallet ? this.state.Wallet : 0)
      );

      // if wallet selected and balance sufficient then remove Selected method and methodType
      if (
        (this.state.walletSufficient && this.state.Wallet) ||
        this.state.methodType == COD
      ) {
        this.setState({ SelectedMethod: "", methodType: "" });
      }
      this.isWalletAmountLarge();
    });
  };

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
        confirmFile: type == 'BankTransfer' ? true : false
       },
      () => {
        this.checkAmountUsed();
      }
    );
  };
  handleOnlinePyment = (event, type) => {
    this.setState(
      {
        SelectedMethod: event.target.value,
        methodType: type,
      },
      () => {
        this.checkAmountUsed();
      }
    );
  }

  // ATH Radio button event
  handleChangeATH = (event, type) => {

    this.setState(
      {
        SelectedMethod: event.target.value,
        methodType: type,
      },
      () => {
        this.checkAmountUsed();
        this.ATHMovileToken();
      }
    );
  };

  ATHMovileToken = async () => {
    if (isEmpty(getCookie("ATHPtoken")) || getCookie("ATHPtoken") == "undefined") {
      const atHPaymentService = await import("../services/athMovilToken");
      atHPaymentService
        .ATHMovileToken()
        .then((data) => {
          let PublickToken = data?.data?.data?.publicToken;
          setCookie("ATHPtoken", PublickToken);
        })
        .catch((error) => {
          console.log("errro", error);
        });
    }
  }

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
    this.props.dispatch(
      setActionCart("paymentArray", this.state.amountUsedArray)
    );
    // Passing Data Action Dispatch
    this.props.dispatch(setActionCart("availableAddress", true));
    this.props.dispatch(setActionCart("uploadFile",this.state.uploadFile))

    Router.push("/confrim-order");
  };

  // Making Array to Send in Post Order API Call
  checkAmountUsed = () => {
    // let { amountUsedArray } = this.state;
    let amountUsedArray = [];
    const isBonusUsed =
      this.state.bonusPay &&
      (this.props.bonusPoint != 0 || this.props.bonusPoint != "");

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
        amount: isBonusUsed
          ? convertToFloat(this.state.cartTotal - this.props.bonusPoint, 2)
          : convertToFloat(this.state.cartTotal, 2),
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
        } else if (this.state.methodType == "online") {
          let obj = {
            type:
              "Online Payment",
            amount: isBonusUsed
              ? convertToFloat(this.state.cartTotal - this.props.bonusPoint, 2)
              : this.state.totalWalletAmount ? convertToFloat(this.state.cartTotal - this.state.totalWalletAmount || 0, 2) : convertToFloat(this.state.cartTotal, 2),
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
          amount: isBonusUsed
            ? convertToFloat(this.state.cartTotal - this.props.bonusPoint, 2)
            : convertToFloat(this.state.cartTotal, 2),
        };
        amountUsedArray.push(obj);
      } else if (this.state.methodType == CARD) {
        let obj = {
          type:
            "Card (ending " +
            (this.state.SelectedMethod &&
              this.state.SelectedMethod.substr(0, 4)) +
            ")",
          amount: isBonusUsed
            ? convertToFloat(this.state.cartTotal - this.props.bonusPoint, 2)
            : convertToFloat(this.state.cartTotal, 2),
          card: true,
        };

        amountUsedArray.push(obj);
      } else if (this.state.methodType == "online") {
        let obj = {
          type:
            "Online Payment",
          amount: isBonusUsed
            ? convertToFloat(this.state.cartTotal - this.props.bonusPoint, 2)
            : convertToFloat(this.state.cartTotal, 2),
          card: true,
        };

        amountUsedArray.push(obj);
      }
    }

    this.setState({
      amountUsedArray: amountUsedArray,
    });
  };

  // Open Add Money Module
  handleAddMoney = () => {
    // this.setState({
    //   addMoney: true,
    // });
    Router.push('/add-money')
  };

  // Close Add Money Module
  handleCloseDrawer = () => {
    this.setState({
      addMoney: false,
    });
    this.getWalletDetail();
  };

  render() {
    const { locale, myCart, classes, bonusPoint, cartData  ,userProfileData} = this.props;
    const {
      finalCartValue,
      RewardPont,
      userCardData,
      loaded,
      SelectedMethod,
      methodType,
      cardLoader,
      showBank,
      bankDetails,
      selectedBank,
      userReceipt,
      convertedAmount,
      uploadFile,
      confirmFile
    } = this.state;
    const { walletData, walletEarningData } = this.state.walletApiData || {};
    const { balance, currencyCode, currency , currency_symbol } = (walletData && walletData[0]) || {};
    return (
      <Wrapper>
        <CustomHead />

        {loaded ? (
          <div
            className="col-12 d-flex justify-content-center align-items-center"
            style={{ height: "100vh" }}
          >
            <CircularUnderLoad
              loaderStyle={{
                color: THEME_COLOR,
              }}
              thickness={3}
            />
          </div>
        ) : (
          <Wrapper>
            {/* Header Module */}
            <StaticMobileHeader
              HeaderName={locale?.paymentMethod}
              onClose={this.handleAddress}
              img={MOBILE_LEFTARROW_LIGHT}
            />
            <div className="heigt_class">
              {/* Total Amount to be paid */}
              <div className="pb-2 amount_container text-left">
                <div className="py-3 col-12 amount_header">
                  <span className="wallet_amountTitle d-flex justify-content-between">
                    <span>
                      {locale.TotalAmtMsg}:{" "}
                    </span>
                    <span className="amount_total">
                      <span className="currencyCodeText">
                        {myCart && myCart.currencyCode}{" "}
                      </span>
                      {convertToFloat(
                        myCart.accounting ? myCart.accounting.finalTotal : "",
                        2
                      )}
                    </span>
                  </span>
                </div>
              </div>

              {/* Body Module */}
              <div className="payment_content">

                {/* Wallet Module */}
                <Wrapper>
                  <div className="pt-2 pb-1 pt-md-4 pb-md-2 col-12 ">
                    <div className="row m-0">
                      <div className="col-auto pl-0 d-flex align-items-center">
                        <img src={checkoutPage_wallet} width="18px" alt=""/>
                        <span className="ml-3 amount_total wallet_amountTitle">
                            {locale?.DonrifaWallet}
                        </span>
                      </div>

                      <div className="col pr-0 text-right user_wallet d-flex align-items-center">
                        <span className="m-0">
                          <span className="subcurrencyCodeText">
                            {currency || getCookie("currencyCode") ? getCookie("currencyCode") :
                              (userProfileData && userProfileData.currencyCode)
                                ? userProfileData?.currencyCode
                                : ""}{" "}
                                {/* {currency_symbol}{" "} */}
                          </span>
                          {/* {walletEarningData && walletEarningData[0]
                            ? convertToFloat(balance || 0.0, 2)
                            : 0.0}{" "} */}

                            {walletEarningData && walletEarningData[0] && userProfileData && userProfileData.currencyCode
                                    ? Number.isFinite(Number(balance))
                                      ? new Intl.NumberFormat().format(Number(balance))
                                      : "0.00"
                                    : "0.00"}

                            
                          {/* {this.state.NoData ? (
                            ""
                          ) : this.state.currencyCode ==
                            this.state.WalletCurrency ? (
                            ""
                          ) : (
                            <span className="m-0 ml-2 wallet_balance">
                              ({currencyCode || currency || getCookie("currencyCode") ? getCookie("currencyCode") : "AED"}{" "}
                              {convertToFloat(
                                this.state.convertedMoney
                                  ? this.state.convertedMoney.estimateAmount
                                  : "0.00" || 0.0,
                                2
                              )}
                              )
                            </span>
                          )} */}
                        </span>
                        <div className="pl-3 pr-2 user_checkbox">
                          <Checkbox
                            checked={
                              this.state.Wallet ? this.state.Wallet : false
                            }
                            onChange={(event) =>
                              this.handleWalletChange(
                                event.target.checked,
                                WALLET
                              )
                            }
                            value={WALLET}
                            disabled={myCart.accounting.finalTotal == 0}
                            classes={{
                              checked: classes.checked,
                              disabled: classes.disabled,
                            }}
                          // disabled={this.state.methodType == COD ? true : false}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="col-12 px-5 pb-2 payment_borderbottom">
                    <p className="m-0 px-1 py-1 wallet_amount wallet_description">
                    {locale?.WalletDesc}
                    </p>

                    {/* <div className="col-5 col-md-3 col-lg-2 p-0 add_money">
                      <CircularProgressButton
                        buttonText={locale?.AddMoney}
                        onClick={this.handleAddMoney}
                        btnCss="addMneyCss"
                      />
                    </div> */}
                  </div>
                </Wrapper>

              {/* ATH MOVILE Payment Module */}
                <Wrapper>
                  <div className="py-1 my-2 pb-3 col-12 payment_header d-flex">
                    <div className="col-auto pl-0 d-flex align-items-center">
                      <img src={PayOnDelievryIcon} width="18px" alt=""/>
                    </div>
                    <RadioGroup
                      name="ATH"
                      className={classes.group}
                      onChange={(e) => this.handleChangeATH(e, ATH)}
                      value={SelectedMethod}
                    >
                      <FormControlLabel
                        // key={"rating-desk-price" + ratingIndex}
                        value={"ATH Movile Payments"}
                        classes={{
                          root: classes.labelRoot,
                          label: classes.label,
                        }}
                        className="sortTitle"
                        labelPlacement="start"
                        checked={
                          methodType === ATH
                        }
                        control={
                          <Radio
                           disabled={myCart.accounting.finalTotal == 0}
                            classes={{
                              root: classes.radioRoot,
                              checked: classes.checked,
                            }}
                          />
                        }
                        // label={rating.name}
                        label={<div className={`${methodType === ATH ? `activeColor` : ``}`}>{locale?.PayWithATHMovil}</div>}
                      />
                    </RadioGroup>
                  </div>
                </Wrapper>

              
               {/* PAY With Place to Pay */}
               <Wrapper>
                  <div className="py-1 my-2 pb-3 col-12 payment_header">
                    <div className="d-flex">
                      <div className="col-auto pl-0 d-flex align-items-center">
                        <img src={PayOnDelievryIcon} width="18px" alt=""/>
                      </div>
                      <RadioGroup
                        name="placeToPay"
                        className={classes.group}
                        onChange={(e) => this.handleChangeCod(e, "P2P")}
                        value={SelectedMethod}
                      >
                        <FormControlLabel
                          // key={"rating-desk-price" + ratingIndex}
                          value={"place to pay"}
                          classes={{
                            root: classes.labelRoot,
                            label: classes.label,
                          }}
                          className="sortTitle"
                          labelPlacement="start"
                          checked={
                            methodType === "P2P"
                          }
                          control={
                            <Radio
                             disabled={myCart.accounting.finalTotal == 0}
                              classes={{
                                root: classes.radioRoot,
                                checked: classes.checked,
                              }}
                            />
                          }
                          // label={rating.name}
                          label={<div className={`${methodType === "P2P" ? `activeColor` : ``}`}>{locale?.PayWithPlaceToPay}</div>}
                        />
                      </RadioGroup>
                    </div>
                    <div className="payment_inner">
                            <img className="mr-2" src="/icons/masterCard.png" alt=""></img>
                            <img className="mr-2" src="/icons/visa.png" alt=""></img>
                            <img className="mr-2" src="/icons/ATH.jpg" alt=""></img>
                            <img className="mr-2" src="/icons/amex.jpeg" alt=""></img>
                          </div>
                  </div>
                </Wrapper>

                {/* PAY with Manual Payment */}
                <Wrapper>
                   <div className="py-1 my-2 pb-2 col-12 payment_header d-flex">
                    <div className="col-auto pl-0 d-flex align-items-center">
                      <img src={PayOnDelievryIcon} width="18px" alt=""/>
                    </div>
                    <RadioGroup
                      name="bankTransfer"
                      className={classes.group}
                      onChange={(e) => this.handleBank(e,'BankTransfer')}
                      value={SelectedMethod}
                    >
                      <FormControlLabel
                        // key={"rating-desk-price" + ratingIndex}
                        value={"BankTransfer"}
                        classes={{
                          root: classes.labelRoot,
                          label: classes.label,
                        }}
                        className="sortTitle"
                        labelPlacement="start"
                        checked={
                          methodType === "BankTransfer"
                        }
                        control={
                          <Radio
                           disabled={myCart.accounting.finalTotal == 0}
                            classes={{
                              root: classes.radioRoot,
                              checked: classes.checked,
                            }}
                          />
                        }
                        // label={rating.name}
                        label={<div className={`${methodType === "BankTransfer" ? `activeColor` : ``}`}>{locale?.ManualPaymentMethod}</div>}
                      />
                    </RadioGroup>
                  </div>
                  {showBank && 
                      <div>
                        <div className="row mb-3">
                          <div className="col-sm-12 col-md-12 col-lg-12 col-xl-6">
                            <div className="bank-icon-wrapper">
                              {bankDetails && bankDetails.map((item, key) => (
                                <div className="bank-icon-inner">
                                    <img src={item.paymentMethodLogo} height={40} width={60} onClick={(event) => this.handleBankClick(item,myCart.accounting?.finalTotal)} alt=""/>
                                    <div className="selected-bank">
                                        {item._id == selectedBank._id &&  <svg width="16px" height="16px" xmlns="http://www.w3.org/2000/svg"viewBox="0 0 2.54 2.54"fillRule="evenodd"><g><circle cx="1.27" cy="1.27" r="1.27" fill="#f6cd46" /><path fill="#2f2f2f" d="M.873 1.89.41 1.391a.17.17 0 0 1 .008-.24.17.17 0 0 1 .24.009l.358.383.567-.53a.17.17 0 0 1 .016-.013l.266-.249a.17.17 0 0 1 .24.008.17.17 0 0 1-.008.24l-.815.76-.283.263-.125-.134z"/></g></svg>}
                                    </div>
                                  </div>
                                ))}
                              
                              </div>
                            {selectedBank && selectedBank._id &&
                              <div className="bank-detail-wrapper">
                                <h3 className="bank-header">{selectedBank.bankName}</h3>
                                {selectedBank.bankPaymentNumber ? 
                                <div className="bank-code-wrapper mb-3">
                                  <h5 className="bank-code m-0">
                                    {selectedBank.bankPaymentNumber}
                                  </h5>
                                  <CopyToClipboard text={selectedBank.bankPaymentNumber} onCopy={() => this.handleCopy()}>
                                    <img src={COPY_ICON} className="link_btn" width="18" height="18" alt="menu image" />
                                  </CopyToClipboard> 
                                </div>
                                : 
                                  <a href={selectedBank.bankPaymentURL} target="_blank"  className="bank-link mb-3">
                                    <span>{selectedBank.bankPaymentURL}</span> <i className="fa fa-external-link link_btn" aria-hidden="true"></i> 
                                  </a>
                                }

                                <div className="mb-2">
                                  <p className="m-0">{locale?.ID} : </p>
                                  <div className="bank-code-wrapper">
                                    <h6 className="mb-0">222-996-6974</h6>
                                    <CopyToClipboard text='222-996-6974' onCopy={() => this.handleCopy()}>
                                      <img src={COPY_ICON} className="link_btn" width="18" height="18" alt="menu image" />
                                    </CopyToClipboard> 
                                  </div>
                                </div>

                                <div className="mb-2">
                                  <p className="m-0">{locale?.Holder}</p>
                                  <h6>{selectedBank.accountHolderName}</h6>
                                </div>
                                <div>
                                  {convertedAmount && 
                                    <h5 className="total_inner d-inline-block mb-2">
                                      {locale?.Total} : {convertedAmount.convertedCurrencySymbol}
                                      {convertedAmount.TotalconvertedValue}
                                      {" "}
                                      {convertedAmount.to_currency}
                                    </h5>
                                  }
                                </div>
                              </div>
                            }
                          </div>
                          {selectedBank && selectedBank._id && <div className="col-sm-12 col-md-12 col-lg-12 col-xl-6 border-left">
                            <div className="upload-file-main flex-column">
                              <label>{locale?.ProofOfPayment}</label>
                              <div className="upload-file-wrapper">
                                <div className="upload-file-custom-input">
                                  <div className="upload-icon-inner">
                                      <div className="upload-icon">
                                        <svg width="24px" height="24px" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"><path d="M11.293 3.293a1 1 0 0 1 1.414 0l4 4a1 1 0 0 1-1.414 1.414L13 6.414V16a1 1 0 1 1-2 0V6.414L8.707 8.707a1 1 0 0 1-1.414-1.414l4-4Z" fill="#000000"></path><path d="M6 17a1 1 0 1 0-2 0v.6C4 19.482 5.518 21 7.4 21h9.2c1.882 0 3.4-1.518 3.4-3.4V17a1 1 0 1 0-2 0v.6c0 .778-.622 1.4-1.4 1.4H7.4c-.778 0-1.4-.622-1.4-1.4V17Z" fill="#000000"></path></g></svg>
                                      </div>
                                      <h6 className="m-0">{locale?.PHOTOSCREENSHOT}</h6>
                                    </div>
                                  </div>
                                  <input
                                  type="file"
                                  id="File"
                                  onChange={(event) => this.handleStoreImg(event)}
                                  />
                              </div>
                            </div>
                            <div className="upload-file-block">
                              <img src={userReceipt} style={{ width: "200px", height: "450px" }} alt=""/>
                            </div>
                          </div>
                          }
                        </div>
                        {selectedBank && selectedBank._id && 
                          <div className="col-lg-2 ml-auto px-3 mt-4">
                            <CircularProgressButton 
                              buttonText= {locale?.confirm}
                              value={6}   
                              type={"button"}
                              onClick={(e) => this.handleChangeCod(e, "BankTransfer")} 
                              disabled={uploadFile == undefined} />
                          </div>
                        }                     
                      </div>
                    }
                </Wrapper>

                {/* btn Module */}
                <div className="col-12 focus_line">
                  <div className="save_mobilepaybtn">
                    {myCart.accounting.finalTotal > 0 ? 
                      <CircularProgressButton
                        buttonText={locale?.continue}
                        onClick={this.handleProductOrder}
                        type={"submit"}
                        loading={this.state.btnloading}
                          disabled={
                            (this.state.methodType  != 'BankTransfer'  ? (this.state.SelectedMethod && this.state.SelectedMethod.length > 0  && this.state.SelectedMethod  != 'BankTransfer'||
                            (this.state.Wallet && this.state.walletSufficient)
                            ? false
                            : this.state.isAddressFormValid) : false) 
                            || (this.state.methodType  == 'BankTransfer' && !confirmFile)
                        }
                      />
                      :
                      <CircularProgressButton
                        buttonText={locale?.continue}
                        onClick={this.handleProductOrder}
                        type={"submit"}
                        loading={this.state.btnloading}
                      />
                    }
                  </div>
                </div>
              </div>
            </div>
          </Wrapper>
        )}

        <ConfirmationDialogs
          onRef={(ref) => (this.DeleteCardConf = ref)}
          title={locale?.DeleteCard}
          message={locale?.DeleteCardMsg}
          onConfirmation={this.deleteCardFunc}
          onCancellation={this.closeDeleteCard}
        />

        {/* Add Card Drawer */}
        <MainDrawer open={this.state.addCard} onClose={this.handleCloseCard}>
          <AddCart 
            handleCloseCard={this.handleCloseCard}
            ConfigDataKeyData={this.state.ConfigDataKeyData}
            PaymentCard={true}
            showSnackbar={this.showSnackbar}
          />
        </MainDrawer>

        {/* Add Money Drawer */}
        <MainDrawer open={this.state.addMoney} onClose={this.handleCloseDrawer}>
          <AddMoney
            onClose={this.handleCloseDrawer}
            WalletValue={this.WalletValue}
            PaymentWallet={true}
          />
        </MainDrawer>
        <style jsx>
          {`
          .payment_border {
            // border: 1px solid var(--border-color2);
            border-radius: 4px;
            padding: 4px;
            align-items: center;
          }
            .currencyCodeText{
              font-size: 15px;
            }

            .subcurrencyCodeText{
              font-size: 15px;
              font-family:${FONT_FAMILY2};
            }
            .payment_borderbottom {
              border-bottom: 7px solid #F7F8FF;
            }
            .wallet_description{
              color: #9CA2C6;
            }
            
            .amount_header{
              background: ${THEME_COLOR};
              color:var(--font-color);
              text-transform:uppercase;
            }

            :global(.addMoneyBtn){
              height: 7.304vw;
              left: 20px;
              border: none;
              padding: 1px 9px;
              -webkit-border-radius: 24px;
              -moz-border-radius: 24px;
              border-radius: 24px;
              font-size: .79;
              color: #fff;
              background: #b68150;
              width: 100%;
              margin-top: 5px;
              top: 18px;
              font-size: 2.856vw;
            }

            .loading_card {
              width: 100%;
              display: flex;
              justify-content: center;
              align-items: center;
            }

            .amount_total {
              //font-weight: 700;
              font-size: 16px;
            }

            :global(.MuiTypography-body1) {
              // position: absolute;
              right: 0;
              font-size: 17px;
              //font-weight: 600;
            }
            
            @media screen and (max-width: ${tabletWidth}) {
              .wallet_amount {
                font-size: 19px;
                font-family:${font_clanpro_book};
                color:#9599B9;
              }
              .wallet_amountTitle{
                font-size: 21px;
                font-family:${FONT_FAMILY};
              }
              .cardNumbers {
                font-size: 19px;
              }
              :global(.MuiTypography-body1) {
                // position: absolute;
                right: 0;
                font-size: 21px;
                //font-weight: 600;
              }
              :global(.add_Card > div > div > button) {
                font-size: 16px;
                border-radius:33px;
              }
            }
            @media screen and (max-width: ${mobileWidth}) {
              .wallet_amount {
                font-size: 12px;
                font-family:${font_clanpro_book};
                color:#9599B9;
              }
              .cardNumbers {
                font-size: 14px;
              }
              .wallet_amountTitle{
                font-size: 15px;
                font-family:${FONT_FAMILY};
              }
              :global(.MuiTypography-body1) {
                // position: absolute;
                right: 0;
                font-size: 14px;
                //font-weight: 600;
              }
              :global(.add_Card > div > div > button) {
                font-size: 10px;
                border-radius:4px;
                background:transparent;
                border:1px solid ${THEME_COLOR};
                color:${THEME_COLOR};
              }
              :global(.add_money > div > div > button) {
                border-radius:4px;
                background:transparent;
                border:1px solid ${THEME_COLOR};
                color:${THEME_COLOR};
              }
            }
           

            .focus_line:focus,
            .save_mobilepaybtn:focus,
            .payment_content:focus {
              outline: none;
            }

            .focus_line {
              position: fixed;
              width: 100%;
              bottom: 0;
              -webkit-align-items: center;
              -webkit-box-align: center;
              -ms-flex-align: center;
              align-items: center;
              background: #fff;
              box-shadow: rgba(0, 0, 0, 0.1) 10px 20px 20px 20px;
              padding-top: 5px;
              padding-bottom: 5px;
            }

            .user_wallet {
              display: flex;
              justify-content: flex-end;
            }

            :global(.user_checkbox > span) {
              padding: 0;
            }

            :global(.add_Card > div > div > button) {
              border: 1px solid ${THEME_COLOR};
              box-shadow: none;
              background-color: #fff !important;
              color: ${THEME_COLOR} !important;
              width: 100%;
              border-radius:4px;
              font-size:0.875rem;
            }
            :global(.add_Card > div > div > button:disabled) {
              font-size:0.875rem;
              border-radius:4px;
              background:transparent;
              border:none;
              border: 1px solid transparent;
            }

            :global(.sortTitle){
              margin: 0!important;
            }

            :global(.MuiButtonBase-root, .MuiFormControlLabel-labelPlacementStart) {
              margin: 0;
            }

            :global(.MuiFormControlLabel-labelPlacementStart > span) {
              margin: 0;
            }

            :global(.add_Card > div > div > button:hover, .add_Card
                > div
                > div
                > button:focus, .add_Card > div > div > button:active) {
              border: 1px solid ${THEME_COLOR};
              box-shadow: none;
              background-color: #fff !important;
              color: ${THEME_COLOR} !important;
              font-size: 10px;
              margin-top: 5px;
              border-radius:33px;
            }
            .heigt_class{
              height:100vh;
              width:100%;
              overflow: auto;
            }
            .payment_content {
              margin-bottom: 70px;
            }

            :global(.payment_loader > div) {
              width: 20px !important;
              height: 20px !important;
            }

            :global(.save_mobilepaybtn > div > div > button) {
              width: 100%;
              padding: 7px 0px;
              border-radius: 4px;
              color:#2F2F2F;
              text-transform: uppercase;
            }
            :global(.save_mobilepaybtn > div > div > button:disabled) {
              text-transform: uppercase !important;
            }

            .amount_container {
              padding-top: 55px !important;
              position: sticky;
              top: 0;
              background: ${WHITE_COLOR};
              z-index: 10;
            }

            :global(.addMneyCss){
              background-color: #fff!important;
              color: ${THEME_COLOR}!important;
            }
            .bank-icon-wrapper {
              display: flex;
              gap: 10px;
              padding: 0px 15px;
            }

            .bank-icon-wrapper .bank-icon-inner img {
              width: auto;
              height: auto;
              max-width: 64px;
            }

            .bank-icon-wrapper .bank-icon-inner {
              border: 1px solid #999;
              border-style: dashed;
              border-radius: 8px;
              padding: 4px;
              position: relative;
            }
            .selected-bank{
              position: absolute;
              top: -8px;
              right: -5px;
              background-color: #fff;
            }
            .bank-detail-wrapper {
              display: flex;
              flex-direction: column;
              padding: 15px;
            }

            .bank-header{
              font-size: 16px;
              color: #8b8b8b;
              font-weight: 400;
              margin-bottom: 4px;
            }

            .bank-code-wrapper{
              display: flex;
              align-items: center;
              gap: 10px;
              cursor: pointer;
            }

            .bank-code{
              font-size: 18px;
              line-height: 22px;
            }

            .link_btn{
              display: inline-flex;
              align-items: center;
              width: 28px;
              height: 24px;
              justify-content: center;
              padding: 4px;
              box-shadow: 0 0 18px #0000004a;
              border-radius: 8px;
              transition: ease-in-out .25s;
            }

            .link_btn.jsx-86398361:hover{
              background: #f5cc46;
            }

            .bank-detail-wrapper p{
              font-family: "clanpro-medium";
              font-size: 10px;
              color: #8b8b8b;
            }

            .bank-code-wrapper h6{
              font-size: 1rem;
            }

            .total_inner{
              padding: 4px 16px;
              background: #f6cd46;
              color: #2f2f2f;
              -webkit-border-radius: 10px;
              -moz-border-radius: 10px;
              border-radius: 10px;
            }

            .upload-file-main {
              padding: 0px 15px;
            }

            .upload-file-wrapper {
              position: relative;
              flex: 1;
            }

            .upload-file-custom-input{
              z-index: -1;
              position: absolute;
              width: 100%;
              height: 100%;
              top: 0;
              display: flex;
              align-items: center;
              justify-content: center;
              border: 1px dashed #999;
              border-radius: 10px;
            }

            .upload-icon-inner{
              position: absolute;
              top: 0;
              text-align: center;
              z-index: -1;
              display: flex;
              align-items: center;
              gap: 20px;
              height: 100%;
            }

            .upload-icon{
              background: #212529;
              border-radius: 50%;
              padding: 4px;
            }

            .upload-icon svg path {
              fill: #fff !important;
            }

            .upload-file-wrapper input{
              width: 100%;
              opacity: 0;
              cursor: pointer;
              padding: 12px;
            }

            .upload-file-block {
              flex: 1;
              height: 210px;
              width: calc(100% - 30px);
              margin: auto;
              margin-top: 10px;
              overflow: auto;
              border-radius: 12px;
            }

            .upload-file-block img {
              width: 100% !important;
              height: auto !important;
            }

            .conformWalletBtn {
              border: none;
              padding: 6px 9px;
              -webkit-border-radius: 4px;
              -moz-border-radius: 4px;
              border-radius: 4px;
              color: #2f2f2f;
              background: #F6CD46;
              width: 100%;
              font-size: 16px;
              font-family: BebasKai;
            }
            .payment_inner {
              display: flex;
              margin-left: 34px;
            }

            .payment_inner img {
              width: 35px;
              height: 22px;
              object-fit: cover;
              border-radius: 4px;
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
    userProfileData : state.userProfileData
  };
};

export default connect(mapStateToProps)(withStyles(styles)(PayAmount));
