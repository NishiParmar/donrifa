import React from "react";
import _JSXStyle from "styled-jsx/style";

// Content Components
import Context from "../../../../context/context";
import Wrapper from "../../../../hoc/wrapper";

// Material-UI Components
import { withStyles } from "@material-ui/core/styles";

// Imported Components
import MobileHeader from "../../../../components/mobile-header/header";
import CircularProgressButton from "../../../../components/loader/progress-loader";
import MainDrawer from "../../../../components/Drawer/Drawer";
import NormalTabs from "../../../../components/tabs/normal-tabs";
import AllTranWallet from "./all-wallet-trancation";
import CreditTranWallet from "./credit-wallet-trancation";
import DebitTranWallet from "./debit-wallet-trancation";
import Alltransaction from "./alltransaction";
import { formatDate } from "../../../../lib/date-operation/date-operation";
import { convertToFloat } from "../../../../lib/math/convertToFloat";

// Assect && Color
import {
  THEME_COLOR,
  WHITE_COLOR,
  FONT_FAMILY_IM,
  CREDIT,
  DEBIT,
  BONUS_POINT,
  WALLET_ICON,
  APP_NAME,
  RIGHTARROW,
  BLACK_COLOR,
  TICEKT_PROFILE,
  FONT_FAMILY2,
  FONT_FAMILY_NEWS,
  FONT_FAMILY_LIGHT,
  DEFAULT_LANGUAGE,
} from "../../../../lib/config";

// Redux Components
import { connect } from "react-redux";
import {
  getUserWallet,
  getWalletHistory,
  getAllWalletHistory,
} from "../../../../services/payment";
import { getUserId } from "../../../../lib/user-actions/getUserId";
import BottomDrawer from "../../../../components/Drawer/bottom-drawer";
import AlertDrawer from "./alertDrawer";
import { getFaqsWallet, getSupportData } from "../../../../services/app";
import CustomList from "../../../../components/nested-list/custom-list";
import { parseStringToHtml } from "../../../../lib/parsers/html-parser";
import { getCookie } from "../../../../lib/session";
import Router from "next/router";
import StaticMobileHeader from "../../../header/static-mobile-header";
import { listTicketWalleTransaction } from "../../../../services/ticketWallet";

const styles = (theme) => ({});

class WalletMobile extends React.Component {
  state = {
    walletHistory: [],
    earn: false,
    reward: false,
    open: [],
    Alltransaction: false,
    Loading: false,
    walletTicketHistory:[]
  };

  componentDidMount = () => {
    getFaqsWallet()
      .then((data) => {
        if (data && data.data && data.data.data) {
          this.setState({ faqsData: data && data.data && data.data.data });
        }
      })
      .catch(() => {

      });

    this.getWalletDetail();
    this.getcashbonusHistory(3);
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

  // Common Open Drawer
  OpenDrawer = (name) => {
    this.setState({ [name]: true });
  };

  getIcon = (type) => {
    return type === "CREDIT" ? CREDIT : DEBIT;
  };

  // Common Close Drawer
  closeSectionDrawers = (name) => {
    this.setState({ [name]: false }, () => {
      if (name == "Alltransaction") {
        // this.props.getcashbonusHistory(3);
      }
    });
  };

  getWalletDetail = () => {
    getUserWallet(getUserId()).then((data) => {
      this.setState(
        { walletApiData: data && data.data && data.data.data },
        () => {
          const { walletData } = this.state.walletApiData;
          if (walletData && walletData[0] && walletData[0].walletid) {
            this.getWalletHistoryFunc(walletData[0].walletid);
          }
        }
      );
    });
  };

  getWalletHistoryFunc = (id, type) => {
    getWalletHistory(id, type)
      .then((data) => {
        this.setState({ walletHistory: data.data.data, Loading: false });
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

  // Main Wallet Close Drawer
  handleClose = () => {
    this.props.onClose("Wallet");
    this.props.getWalletDetail();
  };

  handleWalletTab = (type) => {
    this.setState({ Loading: true });
    const { walletData, walletEarningData } = this.state.walletApiData;
    if (walletData && walletData[0] && walletData[0].walletid) {
      this.getWalletHistoryFunc(walletData[0].walletid, type);
    }
  };

  // Tabs Change and call Wallet List API
    handleTicketWalletTab = (type) =>{
       let lang = getCookie("lang") || DEFAULT_LANGUAGE;
      let walletListPayload = {
          userId: getUserId() || 1,
            "fromDate": "",
            "toDate": "",
            "transactionType": type ? type : '',
            "selectTrigger": null,
            "searchString": ""
      }
  
      listTicketWalleTransaction(walletListPayload ,lang)
        .then((res) => {
            const {data } = res;
           this.setState({
            walletTicketHistory: data && data.data && data.data.transactionStatement,
            Loading: false,
          });
        })
        .catch((err) => {
          console.log('error here>? =>',err);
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

  render() {
    const { classes, walletApiData, userProfileData, recentHistory, locale ,ticketWalletDetail} = this.props;
    const { walletHistory, open, faqsData , walletTicketHistory} = this.state;
    const { walletData, walletEarningData } = walletApiData || {};
    const { balance, currency , currency_symbol } = (walletData && walletData[0]) || {};

    const All = <AllTranWallet type={0} walletHistory={walletHistory} />;
    const data =
      `${locale?.unrestricMsg} ${APP_NAME} ${locale?.admin}`;
    const data2 =
      `${locale?.restrciMsg} ${APP_NAME}'s ${locale?.restrciMsgLine1}`;
   
    return (
      <Wrapper>
        {/* Header Module */}
        {/* <MobileHeader
            Headername={locale?.wallet}
            icon="fa fa-arrow-left"
            onClose={this.handleClose}
          /> */}
        <StaticMobileHeader
          HeaderName={''}
          img={RIGHTARROW}
          onClose={() => Router.back()}
          color={true}
        />
        <div className="wallet_content">
          {/* Money Module */}
          <div className="wallet_head">
            <div className="row m-0">
              <div className="col-12">
                <div className="d-flex justify-content-between align-items-center">
                  <div className="left-content">
                      <div className="d-flex align-items-center">
                        <h6 className="TicektHeading">{locale?.myWallet}</h6>
                        <h6 className="unrestricted ml-2">
                          {locale?.UseUnrestricted}
                        </h6>
                      </div>
                    <p className="mb-1 money_value">
                      <span>
                        {currency || getCookie("currencyCode") ? getCookie("currencyCode") :
                            (userProfileData && userProfileData.currencyCode)
                              ? userProfileData?.currencyCode : ""}{" "}
                        {currency_symbol}{" "}   
                      </span>{" "}
                      <span className="price_count">
                          {walletEarningData && walletEarningData[0] && userProfileData && userProfileData.currencyCode
                            ? Number.isFinite(Number(balance)) ? new Intl.NumberFormat().format(Number(balance)) : "0.00" : "0.00"}
                      </span>
                    </p>
                  
                  </div>
                  <div className="right_content">
                    {/* <div className="add_money">
                      <CircularProgressButton
                        buttonText={`${"+"} ${locale?.AddMoney}`}
                        onClick={() => this.props.Isopen("AddMoney")}
                      />
                    </div> */}
                    <span
                      className="d-flex justify-content-end"
                      onClick={this.OpenDrawer.bind(this, "earn")}
                      style={{
                        color: "black",
                        // fontWeight: "600",
                        fontSize:"12px"
                      }}
                    >
                      {locale?.HowToEarn}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ticket wallet */}

          <div className="user_coin mt-2">
            <div className="row m-0" style={{ padding: "15px" }}>
              <div className="d-flex align-items-center">
                <h6 className="TicektHeading">{locale?.Tickets}</h6>
                <h6 className="restrictionTextRE btn">
                  {locale?.UsewithRestrictions}
                </h6>
              </div>
                  
              <div className="row m-0 w-100 align-items-center justify-content-between">
                <div className="col-6 p-0 d-flex align-items-center w-100">
                  <div className="">
                    <img src={TICEKT_PROFILE}  className="ticket-img" width="50px" alt=""/>
                  </div>
                  <div className="px-3">
                      <h2 
                        className="m-0 text-left text-nowrap"
                        style={{color: THEME_COLOR,fontFamily:FONT_FAMILY2,}}>
                        {ticketWalletDetail.ticketbalance} {" "}{locale?.Tickets}
                      </h2>
                    
                  </div>
                </div>
              </div>

              <div className="row w-100 m-0 align-items-center justify-content-between">
                {/* onClick={this.handleEarn} */}
                <div className="col-6 text-left p-0 mt-2">
                  <h6
                    style={{
                      color: WHITE_COLOR,
                      fontFamily:FONT_FAMILY_IM,
                      cursor: "pointer",
                    }}>
                    {locale?.HowtoEarn}
                  </h6>
                </div>
              </div>
            </div>
          </div>


          {/*Reward Bonus*/}
          {/* <div className="Reward_Bonus">
            <div className="row m-0 w-100 pl-2 pr-3">
              <div className="pl-1 col-auto">
                <div className="reward_bage">
                  <img src={Wallet_Badge} />
                </div>
              </div>
              <div className="col row text-left pl-1 align-items-center">
                <div className="col-auto Reward pl-0">{locale?.Mycredits}</div>
              </div>
              <div className="col-auto text-right Reward">
                {currency || userProfileData?.currencyCode
                  ? userProfileData?.currencyCode + " "
                  : "$"} {' '}
                {
                  convertToFloat(
                    (walletEarningData && walletEarningData[0].balance) ||
                    0.0,
                    2
                  )}
              </div>
            </div>
            <div className="row m-0 w-100 pl-3 pr-3 pt-1">
              <div className="col row text-left pr-2">
                <div className="col-auto  Reward_Bonus_unrestricted Font_style">
                  {locale?.UsewithRestrictions}
                </div>
              </div>
              <div className="col-auto pr-2 text-right Font_style">
                <span
                  className="p-1"
                  onClick={this.OpenDrawer.bind(this, "reward")}
                  style={{
                    color: THEME_COLOR,
                    fontWeight: "600"
                  }}
                >
                  {locale?.HowtoEarn}
                </span>
              </div>
            </div>
          </div> */}
          {/* Recent Trasition Module */}
          <div className="wallthistory mt-3 mb-3">
            <div className="row m-0">
              <div className="col-12">
                <div className="d-flex align-items-center justify-content-between pb-2 pt-2">
                  <p className="m-0 rec_tra text-left">
                    {locale?.RecentTransactions}
                  </p>
                  <p
                    className="m-0 rec_tra text-right viewall"
                    onClick={this.OpenDrawer.bind(this, "Alltransaction")}
                  >
                    {locale?.viewAll}
                  </p>
                </div>

              </div>
            </div>
            {walletHistory && walletHistory.length > 0 && (
              <>
                {/* Tabs Module */}
                <div className="pb-3 pt-0 col-12">
                  {recentHistory &&
                    recentHistory.data &&
                    recentHistory.data.length > 0
                    ? recentHistory.data.map((wallet) => (
                      <div>
                        <div className="pt-4 row">
                          <div className="col-auto pr-0 text-left">
                            <div className="d-flex justify-content-center backShadow mb-1">
                              {wallet.currency == "EARN_COIN" ? (
                                <img src={BONUS_POINT} width="14" alt=""/>
                              ) : (
                                <img src={WALLET_ICON} width="12" alt=""/>
                              )}
                            </div>
                          </div>
                          <div className="col pl-2 text-left d-flex align-items-center">
                            <p className="m-0 tran_id">
                              {locale?.TxnID}: ******{wallet.txnid.slice(-6)}
                            </p>
                          </div>
                          <div className="col-auto text-right">
                            <img src={this.getIcon(wallet.txntypetext)} alt=""/>
                          </div>
                        </div>

                        <div className="pb-3 row border-bottom">
                          <div className="col-8">
                            {/* <p className="m-0 user_name">{wallet.currency} {convertToFloat(wallet.amount, 2)}</p> */}
                            <p className="m-0 user_name">
                              {wallet.description}
                            </p>
                            <p className="m-0 user_date">
                              {locale?.DATE}:{" "}
                              {formatDate(
                                wallet.txntimestamp,
                                "DD/MM/YYYY HH:mm a"
                              )}
                            </p>
                          </div>
                          <div className="col text-right d-flex justify-content-end align-items-end">
                            <p className="m-0 total_money">
                               {wallet.currencySymbol}{" "}
                              {convertToFloat(wallet.amount, 2)}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))
                    : ""}
                </div>
              </>
            )}

          </div>
          <div className="mobile_line" />
          {/* FAQs */}
          <div className="mobile_faq">
            <div className="row m-0 pt-3">
              <div className="col-12">
                <p className="faqs">{locale?.FAQs}</p>
              </div>
              <div className="col-12 faq_details">
                {faqsData &&
                  faqsData.length > 0 &&
                  faqsData.map((faq, index) => (
                    <Wrapper>
                      <CustomList
                        name={faq.name}
                        open={open && open.includes(faq.name)}
                        onClick={this.handleLinkToggle.bind(this, faq.name)}
                        style={{
                          border: "none",
                          backgroundColor: "white",
                        }}
                        xyz={true}
                      >
                        <div className="m-0 w-100">
                          {parseStringToHtml(faq.desc)}
                        </div>
                      </CustomList>
                      {/* <Divider
                        variant="middle"
                        style={{
                          width: "calc(100% - 30px)",
                        }}
                      /> */}
                      <div className="divider" />
                    </Wrapper>
                  ))}
              </div>
            </div>

          </div>
        </div>
        <BottomDrawer open={this.state.earn}>
          <AlertDrawer
            onClose={this.closeSectionDrawers.bind(this, "earn")}
            Data={data}
            locale={locale}
          />
        </BottomDrawer>
        <BottomDrawer open={this.state.reward}>
          <AlertDrawer
            onClose={this.closeSectionDrawers.bind(this, "reward")}
            Data={data2}
            locale={locale}
          />
        </BottomDrawer>

        {/* View all transaction */}
        <MainDrawer
          open={this.state.Alltransaction}
          onClose={this.closeSectionDrawers.bind(this, "Alltransaction")}
        >
          <div className="drawerTransaction">
            <Alltransaction
              // Loading={this.state.Loading}
              walletHistory={walletHistory}
              ticketWalletHistory={walletTicketHistory}
              onClose={this.closeSectionDrawers.bind(this,"Alltransaction")}
              Isopen={this.OpenDrawer}
              handleWalletTab={this.handleWalletTab}
              handleTicketWalletTab={this.handleTicketWalletTab}
              handlewalletEarningTab={this.handlewalletEarningTab}
              AllHistory={this.state.AllHistory}
              getcashbonusHistory={this.getcashbonusHistory}
              userProfileData={this.props.userProfileData}
              locale={locale}
            />
          </div>
        </MainDrawer>
        <style jsx>{`
          .viewall {
            font-size: 14px !important;
            text-transform: capitalize;
            color: ${THEME_COLOR};
            // font-weight: 400 !important;
          }
          .drawerTransaction {
            width: 100vw;
          }
          .backShadow {
            border-radius: 50%;
            width: 21px;
            height: 21px;
            box-shadow: rgb(5 5 5 / 6%) 0px 1px 2px 3px;
          }
          .tran_id {
            font-size: 13px;
            font-weight: normal;
          }
          .price_count {
            font-size: 24px;
          }
          .mobile_line {
            height: 7px;
            background:var(--border-light);
          }
          .faqs {
            font-size: 16px;
            //font-weight: 700;
          }
          .reward_bage {
            padding: 10px;
            box-shadow: 0 4px 4px rgb(0 0 0 / 10%);
            background-color: #f3f3f3;
            border-radius: 27px;
          }
          .Font_style {
            // font-weight: 500;
            color: #6b6c86;
          }
          .Reward {
            align-items: center;
            display: flex;
            justify-content: flex-end;
            font-size: 14px;
            //font-weight: 700;
          }
          .wallet_content {
            width: 100vw;
            height: 100vh;
            padding-top:50px;
          }
          .unrestricted {
            background-color:transparent;
            border:1px solid ${BLACK_COLOR};
            padding: 7px;
            color: ${BLACK_COLOR};
            border-radius: 4px;
            font-size: 11px;
          }
          .Reward_Bonus_unrestricted {
            background-color: #F7E6DE;
            padding: 3px 16px;
            color: black;
            border-radius: 10px;
            font-size: 11px;
          }
          .Sub_header {
            color: #fafafa;
          }
          .Reward_Bonus {
            padding: 12px 0px;
            border-bottom: 6px solid #f0f2fa;
          }
          .wallet_head {
            background: ${THEME_COLOR};
            padding:20px 0;
          }

          .money_text {
            font-size: 14px;
            // font-weight: 500;
            color:${WHITE_COLOR};
          }

          .money_value {
            font-size: 24px;
            //font-weight: 700;
            color: black;
          }

          :global(.add_money .progressLoader .MuiButton-contained) {
            background: ${BLACK_COLOR} !important;
            color: ${WHITE_COLOR}!important;
            text-transform: uppercase;
            box-shadow:none !important;
          }
          :global(.add_money .progressLoader .MuiButton-contained span) {
            font-family: ${FONT_FAMILY_IM};
          }
          :global(.faq_details > nav > div){
            padding:0;
          }
          .divider{
            border:2px solid #F7F8FF;
            margin:0 -15px;
          }
          .rec_tra {
            font-size: 16px;
            //font-weight: 600;
          }
          .user_name {
            font-size: 11px;
            // font-weight: 500;
          }

          .user_date {
            font-size: 11px;
            color: #707070;
            font-weight: normal;
          }

          .total_money {
            font-size: 13px;
            //font-weight: 600;
          }

          .noTransaction {
            height: 55vh;
            display: flex;
            align-items: center;
            justify-content: center;
            flex-direction: column;
          }

          .noTransaction p {
            margin: 20px 0;
          }

          .noTransaction img {
            width: 130px;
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
  };
};

export default connect(mapStateToProps)(withStyles(styles)(WalletMobile));
