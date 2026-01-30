import React from "react";
import dynamic from "next/dynamic";
import _JSXStyle from "styled-jsx/style";

// Material-UI Components
import { withStyles } from "@material-ui/core/styles";
import {
  Divider,
} from "@material-ui/core";

// Redux Components
import { connect } from "react-redux";

// Content Components
import Context from "../../../context/context";
import Wrapper from "../../../hoc/wrapper";

// Imported Components
import AllTranWallet from "../../Profile/mobile-view/wallet-drawer/all-wallet-trancation";

// Images
import {
  LIGHTER_GREY,
  WHITE_COLOR,
  THEME_COLOR,
  Delete,
  GREY_VARIANT_4,
  Card,
  AmericanCard,
  VisaCard,
  APP_NAME,
  CROSS,
  FONT_FAMILY_IM,
  FONT_FAMILY2,
  FONT_FAMILY_NEWS,
  FONT_FAMILY_LIGHT,
  FONT_FAMILY3_REGULAR,
  BLACK_COLOR,
  font_clanpro_book,
  DEFAULT_LANGUAGE,
} from "../../../lib/config";
import { getUserId } from "../../../lib/user-actions/getUserId";
import {
  rechargeWallet,
  getUserWallet,
  getWalletHistory,
  getAllWalletHistory,
} from "../../../services/payment";
import { getFaqsWallet } from "../../../services/app";
import Alltransaction from "../../Profile/mobile-view/wallet-drawer/alltransaction";
import { getCookie, setCookie } from "../../../lib/session";
import { parseStringToHtml } from "../../../lib/parsers/html-parser";


const RechargeWallet = dynamic(() => import("./Recharge-Wallet"),{ ssr: false });
const Model = dynamic(() => import("../../../components/model/model"));
const CustomList = dynamic(() => import("../../../components/nested-list/custom-list"),{ ssr: false });
import Head from "next/head";
import { SHOW_SNACKBAR } from "../../../redux/actions/actionTypes";
import { TICEKT_PROFILE } from "../../../lib/config";
import isEmpty from "lodash/isEmpty";
import { listTicketWalleTransaction, ticketWalletBalance } from "../../../services/ticketWallet";


// material-ui styles
const styles = (theme) => ({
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
});

class Wallet extends React.Component {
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
    authOpen: false,
    open: [],
    earnData: false,
    cardAdded: false,
    bonusData: false,
    walletDetail: {}
  };

  componentDidMount = () => {
    getFaqsWallet()
      .then((data) => {
        if (data && data.data && data.data.data) {
          this.setState({ faqsData: data.data.data }, () => { });
        }
      })
      .catch(() => { });

    this.getUserCardsFunc();
    this.getWalletDetail();
    this.getcashbonusHistory(3);
    this.handleTicketWallet();
  };

  handleEarn = () => {
    this.setState({
      earnData: !this.state.earnData,
    });
  };

  handlebonusData = () => {
    this.setState({
      bonusData: !this.state.bonusData,
    });
  };

  // Get Wallet Details Module API Call
  getWalletDetail = () => {
    getUserWallet(getUserId()).then((data) => {
      this.setState({ walletApiData: data?.data?.data }, () => {
        const { walletData } = this.state.walletApiData;
        if (walletData && walletData[0] && walletData[0].walletid) {
          this.getWalletHistoryFunc(walletData[0].walletid);
        }
      });
      this.stopRechargeLoader();
    });
  };

  // Get Wallet History Module API Call
  getWalletHistoryFunc = (id, type) => {
    getWalletHistory(id, type)
      .then((data) => {
        this.setState({
          walletHistory: data && data.data && data.data.data,
          Loading: false,
        });
      })
      .catch(() => {
        this.setState({ walletHistory: [], Loading: false });
      });
  };

  getcashbonusHistory = (size) => {
    const userId = getCookie("uid");
    const type = "customer";
    getAllWalletHistory(userId, type, size)
      .then((data) => {
        this.setState({ AllHistory: data.data.data, Loading: false });
      })
      .catch(() => {
        this.setState({ AllHistory: [], Loading: false });
      });
  };

  getUserCardsFunc = () => {
    // getUserCards(getUserId())
    //   .then((data) => {
    //     this.setState({ userCards: data.data.data }, () => {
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
        this.closemodel();

        this.props.dispatch({
          type: SHOW_SNACKBAR,
          data: {
            message: `Wallet Recharged Successfully`,
            variant: "success",
            timeout: 3000,
            horizontal: "left",
            vertical: "bottom",
            open: true,
          }
        });
        this.getWalletDetail();
        this.setState(() => {
          this.handleAddMoney();
        });
      })
      .catch(() => {
        this.closemodel();
        this.props.dispatch({
          type: SHOW_SNACKBAR,
          data: {
            message: `Wallet Recharge Failed, Please try after some time.`,
            variant: "error",
            timeout: 3000,
            horizontal: "left",
            vertical: "bottom",
            open: true,
          }
        });
        this.stopRechargeLoader();
      });
  };

  // Function for store selectedAddress data
  handleSelectAddress = () => {
    this.setState({
      value: event.target.value,
    });
  };

  // Rendering Card UI
  getCardUI = (data) => {
    const { last4, exp_month, exp_year, brand } = data;

    return (
      <div className="select_Card">
        <div className="col-12">
          <div className="row text-left align-items-center cardNameSec">
            <div className="d-flex col-7 pr-0">
              {brand == "visa" ? (
                <img src={VisaCard} id="cardImg" alt=""></img>
              ) : brand == "mastercard" ? (
                <img src={Card} id="cardImg" alt=""></img>
              ) : brand == "amex" ? (
                <img src={AmericanCard} id="cardImg" alt=""></img>
              ) : (
                ""
              )}
              <p className="m-0 ml-1">Card ending with {last4}</p>
            </div>
            <div className="col-3 text-center">
              <p className="m-0">
                {exp_month}/{exp_year}
              </p>
            </div>
            <div className="col-2 text-right delete_card">
              <img
                src={Delete}
                className="deleteIcon"
                onClick={this.openDeleteCard.bind(this, data)}
                alt=""
              />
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

  deleteCardFunc = () => {
    // const { id } = this.state.cardToDelete;
    // deleteCard(id)
    //   .then(() => {
    //     this.getUserCardsFunc();
    //     this.closeDeleteCard();
    //     this.props.dispatch({
    //       type:SHOW_SNACKBAR,
    //       data:{
    //         message: `Card Deleted Successfully`,
    //       variant: "success",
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
    //         message: `Failed to Delete Card, Please try again later.`,
    //       variant: "error",
    //         timeout: 3000,
    //         horizontal: "left",
    //         vertical: "bottom",
    //         open:true,
    //       }
    //     });
    //   });
  };

  openmodel = (data) => {
    this.setState({ authOpen: true, SelectedData: data });
  };

  closemodel = () => {
    this.setState({ authOpen: false });
  };

  handleHistoryOpen = () => {
    this.setState({ walletHistoryDrawer: true });
  };

  handleHistoryClose = () => {
    this.setState({ walletHistoryDrawer: false });
  };

  // Tabs Change and API Call Histroy
  handleWalletTab = (type) => {
    const { walletData } = this.state.walletApiData;
    if (walletData && walletData[0] && walletData[0].walletid) {
      this.setState({
        Loading: true,
      });
      this.getWalletHistoryFunc(walletData[0].walletid, type);
    }
  };

  // Tabs Change and call Wallet List API
  handleTicketWalletTab = (type) => {
    let lang = getCookie("lang") || DEFAULT_LANGUAGE;
    let walletListPayload = {
      userId: getUserId() || 1,
      "fromDate": "",
      "toDate": "",
      "transactionType": type ? type : '',
      "selectTrigger": null,
      "searchString": ""
    }

    listTicketWalleTransaction(walletListPayload, lang)
      .then((res) => {
        const { data } = res;
        this.setState({
          walletTicketHistory: data && data.data && data.data.transactionStatement,
          Loading: false,
        });
      })
      .catch((err) => {
        console.log('error here>? =>', err);
      });

  }

  handlewalletEarningTab = (type) => {
    this.setState({ Loading: true });
    const { walletData, walletEarningData } = this.state.walletApiData;
    if (
      walletEarningData &&
      walletEarningData[0] &&
      walletEarningData[0].walletearningid
    ) {
      this.getWalletHistoryFunc(walletEarningData[0].walletearningid, type);
    }
  };

  // FUnction for Toggle
  handleLinkToggle = (data) => {
    let tempState = [...this.state.open];
    let existsIndex = tempState.findIndex((item) => item == data);

    existsIndex < 0 ? tempState.push(data) : tempState.splice(existsIndex, 1);

    this.setState({
      open: tempState,
    });
  };

  handleAddMoney = () => {
    this.setState({
      cardAdded: !this.state.cardAdded,
    }, () => {
      this.AthMovilTokeApiforPayment();
    });
  };

  AthMovilTokeApiforPayment = async () => {
    if (isEmpty(getCookie("ATHPtoken")) || getCookie("ATHPtoken") == "undefined") {
      const atHPaymentService = await import('../../../services/athMovilToken');
      atHPaymentService.ATHMovileToken()
        .then((data) => {
          let PublickToken = data?.data?.data?.publicToken
          setCookie("ATHPtoken", PublickToken);

        })
        .catch((error) => {
          console.log("errro", error)
        })
    }

  }


  handleTicketWallet = () => {
    let lang = getCookie("lang") || DEFAULT_LANGUAGE;
    ticketWalletBalance(lang)
      .then((res) => {
        const { data } = res
        console.log("datadata", data)
        this.setState({
          walletDetail: data?.data ? data?.data : 0,
        })
      })
      .catch((err) => {
        console.log('error here>? =>', err);
      });

  }

  formatCurrency(amount, currencyCode, locale = "en-US") {
    return new Intl.NumberFormat(locale, {
      style: "currency",
      currency: currencyCode,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount);
  }

  render() {
    const { classes, userProfileData, locale } = this.props;
    const {
      value,
      userCards,
      selectedCard,
      openCard,
      rechargeAmount,
      walletApiData,
      rechargeLoading,
      SelectedData,
      walletHistory,
      walletTicketHistory,
      Loading,
      open,
      faqsData,
      cardAdded,
      walletDetail
    } = this.state;

    const { walletData, walletEarningData } = walletApiData || {};
    const { balance, currency, currency_symbol } = (walletData && walletData[0]) || {};
    const All = (
      <AllTranWallet
        type={0}
        walletHistory={walletHistory}
        ticketWalletHistory={walletTicketHistory}
        Loading={Loading}
        userProfileData={userProfileData}
      />
    );
    const Credit = (
      <AllTranWallet
        type={1}
        walletHistory={walletHistory}
        ticketWalletHistory={walletTicketHistory}
        Loading={Loading}
        userProfileData={userProfileData}
      />
    );
    const Debit = (
      <AllTranWallet
        type={2}
        walletHistory={walletHistory}
        ticketWalletHistory={walletTicketHistory}
        Loading={Loading}
        userProfileData={userProfileData}
      />
    );
    //console.log("walletDetailwalletDetail", walletData);
    return (
      <Context.Consumer>
        {(context) => {
          return (
            <Wrapper>
              <Head>
                <script src="https://checkout.razorpay.com/v1/checkout.js"></script>
              </Head>
              <div className="paymentDetails">

                {/* Current Coin Module  */}
                <div className="coincotainer ">
                  <div className="col-12 pb-2 px-0">
                    <h5 style={{ fontFamily: FONT_FAMILY2, fontSize: "20px" }}>{locale?.MYWALLET}</h5>
                  </div>
                  <div className="col-12 px-0">
                    <div className="row">
                      <div className="col-6">
                        <div className="user_coin_one">
                          <div className="row m-0" style={{ padding: "15px" }}>
                            <div className="d-flex align-items-center">
                              <h6 className="walletHeading">{locale?.myWallet}</h6>
                              <h6 className="restrictionText btn">
                                {locale?.UseUnrestricted}
                              </h6>
                            </div>

                            <div className="row m-0 w-100 align-items-center justify-content-between">
                              <div className="col-12 p-0">
                                <h1
                                  className="m-0 text-left"
                                  style={{
                                    color: BLACK_COLOR,
                                    fontFamily: FONT_FAMILY2,
                                  }}
                                >
                                  {currency ||
                                    getCookie("currencyCode") ? getCookie("currencyCode") :
                                    (userProfileData &&
                                      userProfileData.currencyCode)
                                      ? userProfileData?.currencyCode
                                      : ""}{" "}
                                  {currency_symbol}{" "}

                                  {walletEarningData && walletEarningData[0] && userProfileData && userProfileData.currencyCode
                                    ? Number.isFinite(Number(balance))
                                      ? new Intl.NumberFormat().format(Number(balance))
                                      : "0.00"
                                    : "0.00"}
                                </h1>
                              </div>
                            </div>
                            <div className="row w-100 m-0 align-items-center justify-content-between">
                              <div
                                className="col-auto text-left p-0 mt-2"
                                onClick={this.handlebonusData}
                              >
                                <h6
                                  style={{
                                    color: "#2F2F2F",
                                    cursor: "pointer",
                                    fontFamily: FONT_FAMILY_IM,
                                  }}
                                >
                                  {locale?.HowtoEarn}
                                </h6>
                              </div>
                              {/* <div className="col d-flex justify-content-end pr-0">
                                <div className="col-7 pr-0">
                                  <button
                                    className="btn w-100"
                                    onClick={this.handleAddMoney}
                                  >
                                    {" "}
                                    + {locale?.AddMoney}{" "}
                                  </button>
                                </div>
                              </div> */}
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="col-6">
                        {/* <div className="row py-4 m-0 align-items-center jsutify-content-between">
                            <div className="col-6">
                              <div className="row m-0 align-items-center">
                                <div className="col-auto">
                                  <img src={Wallet_Badge} width="80px" />
                                </div>
                                <div className="col">
                                  <h4>My credits</h4>
                                  <h6 className="restrictionText btn">
                                    Use with Restrictions
                                  </h6>
                                </div>
                              </div>
                            </div>
                            <div className="col-6 text-right">
                              <h4>
                                {" "}
                                {currency +
                                  " " +
                                  convertToFloat(
                                    (walletEarningData &&
                                      walletEarningData[0].balance) ||
                                    0.0,
                                    2
                                  )}
                              </h4>
                              <h6
                                className="text-right"
                                style={{
                                  color: THEME_COLOR,
                                  cursor: "pointer",
                                }}
                                onClick={this.handleEarn}
                              >
                                How to Earn ?
                              </h6>
                            </div>
                          </div> */}

                        <div className="user_coin">
                          <div className="row m-0" style={{ padding: "15px" }}>
                            <div className="d-flex align-items-center">
                              <h6 className="TicektHeading">{locale.Tickets}</h6>
                              <h6 className="restrictionTextRE btn">
                                {locale.UsewithRestrictions}
                              </h6>
                            </div>

                            <div className="row m-0 w-100 align-items-center justify-content-between">
                              <div className="col-6 p-0 d-flex">
                                <div className="">
                                  <img src={TICEKT_PROFILE} className="ticket-img" width="50px" alt=""/>
                                </div>
                                <div className="px-3">
                                  <h1
                                    className="m-0 text-left"
                                    style={{
                                      color: THEME_COLOR,
                                      fontFamily: FONT_FAMILY2,
                                    }}
                                  >
                                    {walletDetail.ticketbalance} {" "}{locale?.Tickets}
                                  </h1>

                                </div>
                              </div>
                            </div>
                            <div className="row w-100 m-0 align-items-center justify-content-between">
                              <div
                                className="col-6 text-left p-0 mt-2"
                                onClick={this.handleEarn}
                              >
                                <h6
                                  style={{
                                    color: WHITE_COLOR,
                                    fontFamily: FONT_FAMILY_IM,
                                    cursor: "pointer",
                                  }}
                                >
                                  {locale.HowtoEarn}
                                </h6>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Transaction Module - Tab Module*/}
                <div className="col-12 px-0">
                  <div className="drawerTransaction">
                    <Alltransaction
                      walletHistory={walletHistory}
                      ticketWalletHistory={walletTicketHistory}
                      handleWalletTab={this.handleWalletTab}
                      handleTicketWalletTab={this.handleTicketWalletTab}
                      handlewalletEarningTab={this.handlewalletEarningTab}
                      AllHistory={this.state.AllHistory}
                      getcashbonusHistory={this.getcashbonusHistory}
                      webView={true}
                      userProfileData={userProfileData}
                      locale={locale}
                    />
                  </div>
                </div>

                {/* Wallet faqs Module */}
                <div className="col-12 px-0">
                  <div className="drawerTransaction">
                    <div className="row m-0 ">
                      <h4
                        className="col m-0 faqs"
                        style={{ fontSize: "19px", fontFamily: FONT_FAMILY2 }}

                      >
                        {locale.FAQs}
                      </h4>
                    </div>

                    {faqsData &&
                      faqsData.length > 0 &&
                      faqsData.map((faq, index) => (
                        <Wrapper>
                          <CustomList
                            name={faq.name}
                            open={open && open.includes(faq.name)}
                            onClick={this.handleLinkToggle.bind(this, faq.name)}
                            key={index}
                            style={{
                              border: "none",
                              padding: '5px 0px',
                              margin: "0 15px",
                              width: "calc(100% - 30px)",
                              paddingBottom: "5px",
                              backgroundColor: "white",
                              fontSize: "15px",
                              fontFamily: FONT_FAMILY2,
                            }}
                          >
                            <div
                              className="row m-0 w-100 px-3 py-1"
                              style={{ fontSize: "12px", fontFamily: font_clanpro_book, opacity: '0.8' }}
                            >
                              {parseStringToHtml(faq.desc)}
                            </div>
                          </CustomList>
                          <Divider
                            variant="middle"
                            style={{
                              width: "calc(100% - 30px)",
                            }}
                          />
                        </Wrapper>
                      ))}
                  </div>
                </div>
              </div>

              {/* <Model open={this.state.cardAdded} onClose={this.handleAddMoney}>
                <div style={{ width: "430px" }}>
                  <div className="d-flex align-items-center justify-content-between p-3 pl-4 m-0 border-bottom">
                    <h5 className="add-card-caption1 ">{locale.AddMoney}</h5>
                    <img
                      src={CROSS}
                      width="20px"
                      onClick={this.handleAddMoney}
                      style={{ cursor: "pointer" }}
                    />
                  </div>
                  <div className="col-12">
                    <RechargeWallet
                      onClose={this.handleAddMoney}
                      fromWallte={true}
                      getWalletDetail={this.getWalletDetail}
                    />
                  </div>
                </div>
              </Model> */}

              {/* Reward bonus Module */}
              <Model open={this.state.bonusData} onClose={this.handlebonusData}>
                <div className="model_Content py-3">
                  <div className="row m-0 align-items-center">
                    <div className="col">
                      <h4>{locale.CashWallete}</h4>
                    </div>
                    <div
                      className="col-auto mb-2"
                      onClick={this.handlebonusData}
                    >
                      <img src={CROSS} alt=""/>
                    </div>
                  </div>
                  <div className="col-12">
                    {locale.unrestricMsg} {APP_NAME} {locale.admin}
                  </div>
                </div>
              </Model>

              <Model open={this.state.cardAdded} onClose={this.handleAddMoney}>
                <div className="add-money-containermoney AddMoney-Profile">
                  <div className="position-relative p-3 pl-4 mt-1">
                    <h5 className="add-card-caption1 text-center">{locale?.AddMoney}</h5>
                    <span className="corner">
                      <img
                        src={CROSS}
                        width="20px"
                        onClick={this.handleAddMoney}
                        style={{ cursor: "pointer" }}
                        alt=""
                      />
                    </span>
                  </div>
                  <div className="col-12">
                    <RechargeWallet
                      onClose={this.handleAddMoney}
                      displayMsg={this.displayMsg}
                      fromWallte={true}
                      getWalletDetail={this.getWalletDetail}
                    />
                  </div>
                </div>
              </Model>

              {/* What is My credits Module */}
              <Model open={this.state.earnData} onClose={this.handleEarn}>
                <div className="model_Content py-3">
                  <div className="row m-0 align-items-center">
                    <div className="col">
                      <h4>My credits ?</h4>
                    </div>
                    <div className="col-auto mb-2" onClick={this.handleEarn}>
                      <img src={CROSS} alt=""/>
                    </div>
                  </div>
                  <div className="col-12">
                    {locale.restrciMsg}{APP_NAME}{locale.restrciMsgLine1}
                  </div>
                </div>
              </Model>
              <style jsx>{`
              .add-money-container{
                width: 430px;
                
              }
                .paymentDetails {
                  padding: 0px 10px 0px !important;
                }
                .add-card-caption1 {
                  font-family:${FONT_FAMILY3_REGULAR};
                  color:${BLACK_COLOR};
                  font-size:20px;
                }
                .corner{
                  cursor: pointer;
                  position:absolute;
                  top: 42%;
                  right: 20px;
                  transform: translate(0, -50%);
                }

                .coincotainer {
                  display: table;
                  width: 100%;
                }

                .AddressCard {
                  position: relative;
                }
                .model_Content {
                  width: 400px;
                }

                :global(.Inr_module) {
                  -webkit-box-align: center;
                  align-items: center;
                  position: absolute;
                  right: 2% !important;
                  background-color: rgb(243, 243, 243);
                  border-radius: 24px;
                  border-style: solid;
                  border-width: 1px;
                  box-shadow: none;
                  cursor: default;
                  display: flex;
                  font-size: 13px;
                  width: 70px;
                  height: 38px;
                  -webkit-box-pack: center;
                  justify-content: center;
                  border-color: rgb(195, 195, 195) !important;
                }

                .back_arrow {
                  cursor: pointer;
                }

                .rec_tra {
                  font-size: 17px;
                }
                .drawerTransaction {
                  padding: 20px;
                  // border: 1px solid #dee2e6;
                  border-radius: 10px;
                  // margin-top: 30px;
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
                .user_coin_one {
                  text-align: center;
                  vertical-align: middle;
                  background: #FECB02;
                  height: 156px;
                  border-radius: 4px;
                }

                .user_coin_one p {
                  color: ${BLACK_COLOR};
                  //font-weight: 600;
                  font-size: 14px;
                  text-transform: capitalize;
                  padding: 5px 0px;
                }

                .user_coin_one h5 {
                  width: 35%;
                  margin: 0 auto !important;
                  font-size: 32px;
                }

                .user_coin_one button {
                  background: #2F2F2F;
                  color: ${THEME_COLOR};
                  cursor: pointer;
                  text-transform: uppercase;
                  border-radius: 4px;
                }

                .user_coin {
                  text-align: center;
                  vertical-align: middle;
                  background: #2F2F2F;
                  height: 156px;
                  border-radius: 4px;
                }

                :global(.add_MoneyBtn button) {
                  background: ${THEME_COLOR};
                  color: ${WHITE_COLOR};
                  opacity: 0.9;
                  font-size: 11px;
                  border-radius: 5px;
                  padding: 10px 15px;
                  border: 1px solid ${THEME_COLOR};
                  width: 100% !important;
                  margin-left: 20px;
                }

                .user_coin p {
                  color: ${BLACK_COLOR};
                  font-size: 14px;
                  text-transform: capitalize;
                  padding: 5px 0px;
                }

                .user_coin h5 {
                  width: 35%;
                  margin: 0 auto !important;
                  font-size: 32px;
                }

                .user_coin button {
                  background: ${THEME_COLOR};
                  color: ${WHITE_COLOR};
                  cursor: pointer;
                  text-transform: uppercase;
                  letter-spacing: 0.5px;
                  border-radius: 24px;
                }
                .walletHeading {
                  text-align: left;
                  font-size:19px;
                  color: ${BLACK_COLOR};
                  font-family: ${FONT_FAMILY2};
                }
                .TicektHeading {
                  text-align: left;
                  font-size:19px;
                  color: ${WHITE_COLOR};
                  font-family: ${FONT_FAMILY2};
                }
                .restrictionText {
                  background: #FECB02;
                  color: #2F2F2F;
                  font-size: 12px;
                  margin-left: 10px;
                  border-radius: 4px;
                  border:1px solid #2F2F2F;
                  padding: 6px 20px;
                  font-family: ${FONT_FAMILY_NEWS};
                  
                }
                .restrictionTextRE {
                  background: #2F2F2F;
                  color: ${WHITE_COLOR};
                  font-size: 12px;
                  margin-left: 10px;
                  border-radius: 4px;
                  font-family:${FONT_FAMILY_LIGHT};
                  border:1px solid ${WHITE_COLOR};
                  padding: 6px 20px;
                }
                .paymentInputSec,
                .cardselectionSec {
                  padding: 15px 0;
                }

                .paymentInputSec h6,
                .cardselectionSec h6 {
                  font-size: 15px;
                  text-transform: capitalize;
                }

                :global(.paymentInputSec .FormInput .inputBox) {
                  display: block;
                  width: 93% !important;
                  height: 38px;
                  padding: 2px 8px;
                  font-size: 12px;
                  line-height: 1.5;
                  color: rgb(73, 80, 87);
                  background-color: rgb(255, 255, 255);
                  background-clip: padding-box;
                  border: 1px solid rgb(195, 195, 195);
                  border-radius: 4px;
                  transition: border-color 0.15s ease-in-out 0s,
                    box-shadow 0.15s ease-in-out 0s;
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

                .cardDetailSec p {
                  font-size: 12px;
                  color: ${BLACK_COLOR};
                  //font-weight: 600;
                }

                .editIcon {
                  width: 16px;
                  cursor: pointer;
                }

                .delete_card {
                  position: relative;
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

                :global(.cardNameSec div #cardImg) {
                  width: 25px;
                  height: 20px;
                  margin: 0 5px;
                  object-fit: cover;
                }

                :global(.cardNameSec) {
                  border: 1px solid rgb(195, 195, 195);
                  padding: 10px 0;
                  background: #f7f8ff;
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

                :global(.addCardBtn) {
                  background: ${WHITE_COLOR};
                  color: ${THEME_COLOR};
                  font-size: 11px;
                  //font-weight: 600;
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
        }}
      </Context.Consumer>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    selectedLang: state.selectedLang,
    locale: state.locale,
    userProfileData: state.userProfileData,
  };
};

export default connect(mapStateToProps)(withStyles(styles)(Wallet));
