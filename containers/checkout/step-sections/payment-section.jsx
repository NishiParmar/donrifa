import React, { useEffect, useRef, useState } from "react";
import { makeStyles } from "@material-ui/core/styles";
import _JSXStyle from "styled-jsx/style";
import { convertToFloat } from "../../../lib/math/convertToFloat";
import Button from "../../../components/button/button";
import { RadioGroup, FormControlLabel, Radio, FormControl, CircularProgress } from "@material-ui/core";
import {
  Card,
  Delete,
  DEFAULT_CURRENCY,
  DEFAULT_CURRENCY_INDIA,
  VisaCard,
  AmericanCard,
  Stripe_Key,
  THEME_COLOR,
  RIGHTARROW,
  CARDS1,
  CARDS2,
  CARDS3,
  CARDS4,
  CARDS6,
  CARDS5,
  CARDS7,
  CARDS8,
  CARDS9,
  Close_icon,
  LIGHTER_GREY,
  CardPlacholder,
  Maestro,
  Discover,
  Rupay,
  verve,
  jcbIcon,
  dankort_icon,
  RakBank_Key,
  Mastercard,
  APP_NAME,
  FONT_FAMILY_NEWS,
  CROSS,
  BLACK_COLOR,
  FONT_FAMILY2,
  COPY_ICON,
  FONT_FAMILY3_BOLD,
} from "../../../lib/config";
import CustomSnackbar from "../../../components/snackbar/snackbar";
import Drawer from "../../../components/Drawer/Drawer";
import { Elements, CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import CardForm from "../../user-profile/credit-debit/card-form";
import RechargeWallet from "../../user-profile/wallet/Recharge-Wallet";
import Checkbox from "@material-ui/core/Checkbox";
import { getCookie, getLocalStorage } from "../../../lib/session";
import { getConfigKeyData, getSessionKeyData, postSessionId } from "../../../services/app";
import Image from "../../../components/image/image";
import Wrapper from "../../../hoc/wrapper";
import { SHOW_SNACKBAR } from "../../../redux/actions/actionTypes";
import { connect } from "react-redux";
import Model from "../../../components/model/model";
import CopyToClipboard from "react-copy-to-clipboard";
import { ParseToken } from "../../../lib/parsers/token-parser";
import { getBankDetails, getCurrencyConvert } from "../../../services/payment";

// material-ui styles
const useStyles = makeStyles((theme) => ({
  radioRoot: {
    color: `${LIGHTER_GREY}`,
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
}));

let stripePromise;
const getStripe = () => {
  if (!stripePromise) {
    // stripePromise = loadStripe(Stripe_Key);
  }
  return stripePromise;
};

const PaymentSections = (props) => {
  const { userProfileData, locale, handlePaymentChange, handleOrder, userCards, cardLoader, rewardValue, bonusPoint, walletSufficient, bonusBalance, selectedCard, SelectedMethod, methodType, openDeleteCard } = props;

  const isWalletValid = walletSufficient && props.Walletpay;
  const { getUserCardsFunc, walletApiData, contactLessDeliverytrue } = props;
  const { walletData, walletEarningData } = walletApiData || {};
  const { balance, currency } = (walletData && walletData[0]) || {};

  const contentRef = useRef(null);

  const classes = useStyles();
  const [cardOpen, cardDrawer] = useState(false);
  const [value, setValue] = useState();
  const [walletOpen, walletDrawer] = useState(false);
  const [cardSession, setSardSession] = useState();
  // const [cardDrawer, setCardDrawer] = useState(false);
  const [selectedUserCard, setSelectedUserCard] = useState();
  const [loader, setLoader] = useState(true);
  const [lazyLoad, setLazyLoad] = useState(true);
  const [userReceipt, UserReceiptImage] = useState('');
  const [userReceiptStore, UserReceiptImageStore] = useState([]);
  const [snackbarConfig, handleSnackbar] = useState({
    message: `Card Added Successfully`,
    variant: "success",
    timeout: 2000,
    horizontal: "center",
    vertical: "bottom",
  });
  const [tabWidth, setTabWidth] = useState(null);
  const [showBank, setShowBank] = useState(false);
  const [bankDetails, setBankDetails] = useState([]);
  const [convertedAmount, setConvertedAmount] = useState([]);
  const [selectedBank, setSelectedBank] = useState([]);
  const [clickConfirm, setClickConfirm] = useState(false);
  const [amount, setAmount] = useState(getLocalStorage('totalAmount'));
  // get CHECKOUT_PUBLIC_KEY
  const [ConfigDataKeyData, setConfigDataKeyData] = useState(null);
  useEffect(() => {
    handleBankTransfer();
    getConfigKeyData()
      .then((data) => {
        setConfigDataKeyData(data?.data?.data);
      })
      .catch((err) => {
        setConfigDataKeyData("");
      });

    setTabWidth(window?.innerWidth);
  }, []);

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

  const handleWalletDrawer = (config = {}) => {
    walletDrawer(!walletOpen); // toggle drawer
    if (config.open) {
      handleSnackbar({
        ...snackbarConfig,
        ...config,
        open: true,
      });
    }
  };

  function debounce(func, timeout = 100) {
    let timer;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        func.apply(this, args);
      }, timeout);
    };
  }

  // let FinalTotal = myCart && myCart.accounting && myCart.accounting.finalTotal;

  useEffect(() => {
    const { current } = contentRef;
    snackbarConfig.open ? current.show() : "";
  }, [snackbarConfig]);

  // Rendering Card UI
  const getCardUI = (data) => {
    const { last4, exp_month, exp_year, scheme } = data;
    return (
      <div className="select_Card">
        <div className="col-12">
          <div className="row text-left align-items-center cardNameSec">
            <div className="d-flex mx-2">
              {scheme && scheme.toLowerCase() == "visa" ? (
                <Image alt="VisaCard" src={VisaCard} className="mr-2" width="20px" priority></Image>
              ) : scheme && scheme.toLowerCase() == "mastercard" ? (
                <Image alt="mastercard" src={Card} className="mr-2" width="20px" priority></Image>
              ) : scheme && scheme.toLowerCase() == "amex" ? (
                <Image alt="amex" src={AmericanCard} className="mr-2" width="20px" priority></Image>
              ) : (
                ""
              )}
              <p className="m-0">Card ending with {last4}</p>
            </div>
            <p className="m-0">
              {exp_month}/{exp_year}
            </p>
            <div className="delete_card">
              <Image src={Delete} alt="deleteIcon" className="deleteIcon" onClick={() => openDeleteCard(data)}  priority/>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Patch Deafult Card API Call
  const handleCardSelection = (card) => {
    // let payload = {
    //   userId: getUserId(),
    //   paymentMethod: card.id,
    // };
    // patchDefaultCard(payload);
    setSelectedUserCard(card);
  };

  const handleBankClick = (event) => {
    console.log('event => ', event)
    setSelectedBank(event);
    getConvertedAmount(event);
  }

  const handleBankTransfer = async () => {
    getBankDetails(getCookie('C_id'))
      .then((data) => {
        console.log('Bank data =>', data.data.data)
        if (data) {
          setBankDetails(data.data.data.bankDetails);
          console.log('bankDetails', bankDetails)
        }
      })
      .catch(() => {
        // this.setState({ walletHistory: [], Loading: false });
      });
  }

  const handleCopy = () => {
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

  const handleStoreImg = (event) => {
    console.log('event', event)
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
        UserReceiptImage(url);
        UserReceiptImageStore(fileData[0])
      }
    }
  };

  const handleBank = (event) => {
    setShowBank(true);
  }

  const getConvertedAmount = (selectedBank) => {
    getCurrencyConvert(selectedBank.acceptedCurrencyCode, getLocalStorage('totalAmount'))
      .then((data) => {
        if (data) {
          setConvertedAmount(data.data.data);
        }
      })
      .catch(() => {
        // this.setState({ walletHistory: [], Loading: false });
      });
  }
  return (
    <div className="pt-3">
      <CustomSnackbar ref={contentRef} {...snackbarConfig} />

      <Model open={cardOpen} onClose={handleCardDrawer}>
        <div className="add-money-container FOrAddCard">
          <div className="position-relative p-3 pl-4 mt-0">
            <h5 className="add-card-caption1 text-center">{locale?.ADDNEWCARD}</h5>
            <span className="corner">
              <img src={CROSS} width={30} onClick={handleCardDrawer} className="corner" alt=""/>
            </span>
          </div>
          <div className="col-12 addedCard">
            <Elements stripe={getStripe()}>
              <CardForm onClose={handleCardDrawer} getUserCardsFunc={getUserCardsFunc} ConfigDataKeyData={ConfigDataKeyData} />
            </Elements>
          </div>
        </div>
      </Model>
      {/* Add Wallet Money Drawer Module */}
      <Drawer open={walletOpen} onClose={handleWalletDrawer}>
        <div style={{ width: "555px", height: "100vh" }}>
          <div className="d-flex align-items-center p-3 pl-4 border-bottom">
            <Image src={RIGHTARROW} alt={"RIGHTARROW"} width="20px" onClick={handleWalletDrawer} style={{ cursor: "pointer" }} priority/>
            <p className="add-card-caption1 pl-3 ">{locale?.AddMoney}</p>
          </div>
          <div className="col-12">
            <RechargeWallet onClose={handleWalletDrawer} getWalletDetail={props.getWalletDetail} handleConvertedAmount={props.handleConvertedAmount} locale={locale} />
          </div>
        </div>
      </Drawer>
      <div>
        {/* Wallet Module */}
        <label className="container pr-0" htmlFor="wallet">
          <div className="m-0 row">
            {/* <button className="continue_button"> {APP_NAME} {locale?.wallet}</button> */}
            <div className="col-10 wallet_checkbox pl-0">
              <p className="caridtitle">
                {APP_NAME} {locale?.wallet}
              </p>
              <FormControlLabel
                control={
                  <Checkbox
                    disabled={(!(balance > 0)) || amount == 0}
                    checked={props.Walletpay ? props.Walletpay : false}
                    onChange={(e) => props.handleWalletChange(e.target.checked, "Walletpay")}
                    value="Walletpay"
                    color="primary"
                    size={tabWidth && tabWidth < 1200 ? "small" : "medium"}
                    className="Wallet_point"
                  // disabled={props.ShowCOD} // if select COD Option Wallet Will be Disabled
                  />
                }
                label={
                  <div>
                    <div className="m-0 row align-items-center pt-2">
                      <div className="col-auto pr-1">
                        <p className="m-0 userAddress">{locale?.YourWalleteBalence}</p>
                      </div>
                      <div className="p-0 d-flex col-auto">
                        <p className="m-0 wallet_balance">
                          {getCookie("currencyCode") ? getCookie("currencyCode") : props.userProfileData && props.userProfileData.currencyCode ? props.userProfileData.currencyCode : "USD"}{" "}
                          {/* {walletEarningData && walletEarningData?.[0] ? convertToFloat(balance || 0.0, 2) : 0.0} */}
                           {walletEarningData && walletEarningData[0] && userProfileData && userProfileData.currencyCode
                                    ? Number.isFinite(Number(balance))
                                      ? new Intl.NumberFormat().format(Number(balance))
                                      : "0.00"
                                    : "0.00"}
                        </p>
                      </div>
                    </div>
                  </div>
                }
              />
              <div className="m-0 row align-items-center">
                <div className="col-auto pl-0">
                  <p className="m-0 bonus_point" style={{ fontFamily: FONT_FAMILY_NEWS }}>
                    {locale?.WalleteMsg}
                  </p>
                </div>
              </div>
            </div>
            {/* <div className="col-2 caridtitle pr-0 col-lg-2 text-right position-relative">
                  <Button onClick={() => walletDrawer(true)} className={"conformWalletBtn"}>
                    {locale?.AddMoney}
                  </Button>
                </div> */}
          </div>

          {/* {balance > FinalTotal ? (
                props.Walletpay ? (
                  <div className="col-12 p-0">
                    <Button
                      onClick={() => handleOrder("wallet")}
                      className="addCardBtnpay"
                    >
                      {locale.confirm}
                    </Button>
                  </div>
                ) : (
                  <div className="col-12 p-0">
                    <Button disabled className={"conformBtndisabled"}>
                      {locale.confirm}
                    </Button>
                  </div>
                )
              ) : (
                ""
              )} */}
        </label>
        <div className="payment_wrapper">
          {/* ATH MOVIL PAYMENTS */}
          {getCookie("flowtype") != 1 && (
            <Wrapper>
              <label className="container" htmlFor="PayFort">
                {SelectedMethod == 5 || methodType == "Onine" ? (
                  <div className="m-0 row">
                    <div className="col-5" />
                    <div className="col-5" />
                    <div className="col-2 text-right position-relative"></div>
                  </div>
                ) : (
                  ""
                )}
                <p className="caridtitle m-0 p-0">{locale?.PayWithATHMovil}</p>
                {/* <button className="continue_button">{locale?.PayWithATHMovil}</button> */}
                <input type="radio" name="payment-grp"
                  onClick={debounce((event) => {
                    handlePaymentChange(event, "ATH");
                    setShowBank(false);
                  })}
                  value="10"
                  id="PayFort"
                  className="online_payment"
                  disabled={isWalletValid || amount == 0}
                />
                <span className="checkmark online_payment_check"></span>
              </label>
            </Wrapper>
          )}

          {getCookie("flowtype") != 1 && (
            <Wrapper>
              <label className="container" htmlFor="demo">
                {/* <button className="continue_button">{locale?.PayWithPlaceToPay}</button> */}
                <p className="caridtitle payment-label m-0 mr-2 p-0">{locale?.PayWithPlaceToPay}</p>
                <input
                  type="radio"
                  name="payment-grp"
                  onClick={debounce((event) => { handlePaymentChange(event, "P2P"); setShowBank(false); })}
                  value="18"
                  id="demo"
                  className="online_payment"
                  disabled={isWalletValid  || amount == 0}
                />
                <div className="payment_inner">
                  <img className="mr-2" src="/icons/masterCard.png" alt=""></img>
                  <img className="mr-2" src="/icons/visa.png" alt=""></img>
                  <img className="mr-2" src="/icons/ATH.jpg" alt=""></img>
                  <img className="mr-2" src="/icons/amex.jpeg" alt=""></img>
                </div>
                <span className="checkmark online_payment_check"></span>
              </label>
            </Wrapper>
          )}


          {getCookie("flowtype") != 1 && (
            <Wrapper>
              <label className="container" htmlFor="bank">
                <p className="caridtitle">{locale?.ManualPaymentMethod}</p>
                <div className="row"></div>
                <input
                  type="radio"
                  name="payment-grp"
                  onClick={debounce((event) => { handleBank(event); handlePaymentChange(event, ""); })}
                  value="12"
                  id="bank"
                  className="online_payment"
                  disabled={isWalletValid  || amount == 0}
                />
                <span className="checkmark cash_delivery_check"></span>
              </label>
            </Wrapper>
          )}
        </div>
        {showBank &&
          <div>
            <div className="row">
              <div className="col-sm-12 col-md-12 col-lg-12 col-xl-6">
                <div className="bank-icon-wrapper">
                  {bankDetails && bankDetails.map((item, key) => (
                    <div className="bank-icon-inner">
                      <img src={item.paymentMethodLogo} height={40} width={60} onClick={(event) => handleBankClick(item)} alt=""/>
                      <div className="selected-bank">
                        {item._id == selectedBank._id && <svg width="16px" height="16px" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2.54 2.54" fillRule="evenodd"><g><circle cx="1.27" cy="1.27" r="1.27" fill="#f6cd46" /><path fill="#2f2f2f" d="M.873 1.89.41 1.391a.17.17 0 0 1 .008-.24.17.17 0 0 1 .24.009l.358.383.567-.53a.17.17 0 0 1 .016-.013l.266-.249a.17.17 0 0 1 .24.008.17.17 0 0 1-.008.24l-.815.76-.283.263-.125-.134z" /></g></svg>}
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
                        <CopyToClipboard text={selectedBank.bankPaymentNumber} onCopy={() => handleCopy()}>
                          <img src={COPY_ICON} className="link_btn" width="18" height="18" alt="menu image" />
                        </CopyToClipboard>
                      </div>
                      :
                      <a href={selectedBank.bankPaymentURL} target="_blank" className="bank-link mb-3">
                        <span>{selectedBank.bankPaymentURL}</span> <i className="fa fa-external-link link_btn" aria-hidden="true"></i>
                      </a>
                    }

                    <div className="mb-2">
                      <p className="m-0">{locale?.ID} : </p>
                      <div className="bank-code-wrapper">
                        <h6 className="mb-0">{selectedBank.accountHolderID}</h6>
                        <CopyToClipboard text='222-996-6974' onCopy={() => handleCopy()}>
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
                          {convertToFloat(convertedAmount.TotalconvertedValue, 2)}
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
                      onChange={(event) => handleStoreImg(event)}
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
              <div className="col-lg-2 ml-auto px-0 mt-4">
                <button disabled={(!userReceipt) || (clickConfirm)} className={`${(!clickConfirm &&  userReceipt) ? 'conformWalletBtn' : 'conformWalletBtn-disabled'}`} 
                value={6} onClick={(event) => {handlePaymentChange(event, "BankTransfer", userReceiptStore); setClickConfirm(true)}}>{locale?.confirm}</button>
              </div>
            }
          </div>
        }
        {/* Pay On Delivery Module */}
        {/* {props.contactLessDeliverytrue ? (
                ""
              ) : (
                <label className="container" htmlFor="cod">
                  <p className="caridtitle">{"Cash On Delivery"}</p>
                  <div className="row"></div>

                  <input
                    type="radio"
                    name="payment-grp"
                    onClick={debounce((event) => handlePaymentChange(event, "COD"))}
                    value="2"
                    id="cod"
                    className="cash_delivery"
                    // checked="checked"
                  />
                  <span className="checkmark cash_delivery_check"></span>
                </label>
              )}   */}
      </div>
      <style jsx>{`
        .add-money-container {
          width: 430px;
        }
        .container input:checked ~ .checkmark {
          border: 1px solid #f6cd46;
          background-color: white;
        }
        .checkmark {
          background-color: white !important;
          border: 1px solid #c9cbdd;
        }
        .container .checkmark:after {
          background-color: #f6cd46 !important;
          top: 3px !important;
          left: 3px !important;
        }
        .add-card-caption1 {
          color: ${BLACK_COLOR};
          font-size: 18px;
          font-family: ${FONT_FAMILY2};
        }
        .corner {
          cursor: pointer;
          position: absolute;
          top: 50%;
          width: 20px;
          right: 20px;
          transform: translate(0, -50%);
        }
        .addedCard {
          color: var(--font-color) !important;
        }
        .width-85 {
          width: 85%;
        }
        :global(.MuiCheckbox-colorPrimary.Mui-checked) {
          color: ${THEME_COLOR} !important;
        }

        .add-card-caption1 {
          margin: 0px;
          font-size: 19px;
        }

        .addCardHeader {
          position: sticky;
          top: 0;
          padding: 15px 16px;
          margin: 0px;
          font-size: 19px;
          //font-weight: 700;
          background: #fff;
          border: none;
          z-index: 999;
          -webkit-box-shadow: 0 -4px 17px rgb(0 0 0 / 38%);
          -moz-box-shadow: 0 -4px 17px rgb(0 0 0/38%);
          box-shadow: 0 -4px 17px rgb(0 0 0 / 38%);
        }

        @media only screen and (min-width: 1200px) {
          :global(.delete_card) {
            padding-left: 20px !important;
          }
        }
        .loading_card {
          width: 100%;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        :global(.addMoneyBtn) {
          height: 2.304vw;
          left: 20px;
          border: none;
          padding: 1px 9px;
          -webkit-border-radius: 24px;
          -moz-border-radius: 24px;
          border-radius: 24px;
          font-size: 0.79;
          color: red;
          background: #b68150;
          width: 100%;
          margin-top: 5px;
          top: 18px;
          font-size: 0.856vw;
        }
        .bank-icon-wrapper {
          // display: grid;
          // grid-template-columns: repeat(6 , 1fr);
          display: flex;
          // align-items: center;
          // justify-content: center;
          gap: 16px;
        }
        .bank-icon-wrapper img {
          width: 80px;
          height: 60px;
          // max-width: 100%;
          // height: auto;
          object-fit: contain;
      }
      .bank-icon-inner {
          position: relative;
          border: 1px solid #999999;
          border-style: dashed;
          padding: 6px;
          border-radius: 8px;
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          align-items: center;
          margin-bottom: 20px;
          cursor: pointer;
      }
      .selected-bank {
        position: absolute;
        top: -8px;
        right: -5px;
        background-color: #ffffff;
      }
      .bank-header {
        font-size: 16px;
        color: #8b8b8b;
        font-weight: 400;
        margin-bottom: 4px;
      }
      .bank-code {
        font-size: 18px;
        line-height:22px;
      }
      .bank-detail-wrapper{
        display: flex;
        flex-direction: column;
        // align-items: center;
      }
      .bank-link{
        color: #000000;
        text-decoration: underline;
        font-size: 14px;
        margin-bottom: 5px;
        transition: ease-in-out 0.25s;
        word-break: break-word;
      }
      .bank-link.bank-link:hover{
        color: #f6cd46;
      }
      .bank-code-wrapper {
        display: flex;
        align-items: center;
        gap: 10px;
        margin-bottom: 5px;
        cursor: pointer;
      }
      .link_btn{
        display: inline-flex;
        width: 28px;
        height: 24px;
        align-items: center;
        justify-content: center;
        padding: 4px;
        box-shadow: 0 0 18px #0000004a;
        border-radius: 8px;
        transition: ease-in-out 0.25s;
      }
      .link_btn:hover {
        background: #f5cc46;
      }
      .bank-link:hover .link_btn{
        color: #000;
        background: #f5cc46;
      }
      .upload-file-wrapper input {
        width: 100%;
          opacity: 0;
          cursor: pointer;
          padding: 12px;
      }
      .upload-file-wrapper {
        position: relative;
      }
      .upload-file-custom-input {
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
      .upload-icon{
        background: #212529;
        border-radius: 50%;
        padding: 4px;
      }
      .upload-icon svg path {
        fill: #fff !important;
      }
      .upload-icon-inner {
        position: absolute;
        top: 0;
        text-align: center;
        z-index: -1;
        display: flex;
        align-items: center;
        gap: 20px;
        height: 100%;
      }
      .continue_button{
        border: none;
        background: ${THEME_COLOR};
        color: #2F2F2F;
        height: 100%;
        width: 30%;
        border-radius: 4px;
        text-transform: uppercase;
        font-size: 20px;
        font-family:${FONT_FAMILY3_BOLD}
      }
      .upload-file-main {
          display: flex;
          gap: 0px;
      }

      .upload-file-main .upload-file-wrapper {
          flex: 1;
      }
      .upload-file-block {
        flex: 1;
        height: 210px;
        margin-top: 10px;
        overflow: auto;
        border-radius: 12px;
      }

      .upload-file-block img {
        width: 100% !important;
        height: auto !important;
      }

      .payment_wrapper .container {
            display: flex !important;
            padding: 10px 12px 8px;
            border: 1px solid #727272;
            border-style: dashed;
            align-items: center;
            height: 48px;
            background: #99999926;
        }

        .payment_wrapper {
            display: flex;
            gap: 10px;
        }

        .payment_wrapper span.checkmark.online_payment_check, .payment_wrapper span.cash_delivery_check {
            top: 14px !important;
            left: 14px !important;
        }

        .payment_wrapper p {
            margin-top: 0px !important;
            line-height: 1;
        }

        .payment_wrapper .caridtitle {
            padding-left: 24px !important;
        }
            
        .total_inner {
            padding: 4px 16px;
            background: #f6cd46;
            color: #2f2f2f;
            border-radius: 10px;
        }

        .payment-label{
          width: 7vw;
          min-width: 80px;
        }

        .payment_inner {
          display: flex;
        }

        .payment_inner img {
          width: 35px;
          height: 22px;
          object-fit: cover;
          border-radius: 4px;
        }
          
        .conformWalletBtn-disabled{
          cursor: default;
          height: 2.304vw;
          left: 20px;
          border: none;
          padding: 1px 9px;
          -webkit-border-radius: 4px;
          -moz-border-radius: 4px;
          border-radius: 4px;
          font-size: .79;
          color: #2f2f2f;
          background: #999;
          width: 100%;
          top: 18px;
          font-size: 16px;
          font-family: BebasKai;
        }
      `}</style>
    </div>
  );
};

const mapStateToProps = (state) => {
  return {
    myCart: state.myCart,
    cartData: state.cartData,
  };
};

export default connect(mapStateToProps)(PaymentSections);
