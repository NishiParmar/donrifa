import React from "react";
import _JSXStyle from "styled-jsx/style";

// Content Components
import Context from "../context/context";
import Wrapper from "../hoc/wrapper";

// Material-UI Components
import { withStyles } from "@material-ui/core/styles";

// Imported Components
import MobileHeader from "../components/mobile-header/header";
import CircularProgressButton from "../components/loader/progress-loader";
import MainDrawer from "../components/Drawer/Drawer";
// import NormalTabs from "../../../../components/tabs/normal-tabs";
import AllTranWallet from "../containers/Profile/mobile-view/wallet-drawer/all-wallet-trancation";

import Alltransaction from "../containers/Profile/mobile-view/wallet-drawer/alltransaction";
import { formatDate } from "../lib/date-operation/date-operation";
import { convertToFloat } from "../lib/math/convertToFloat";

// Assect && Color
import {
    THEME_COLOR,
    WHITE_COLOR,
    DEFAULT_CURRENCY,
    FONT_FAMILY_IM,
    Wallet_Badge,
    CREDIT,
    DEBIT,
    THEME_COLOR_OPACITY,
    BONUS_POINT,
    WALLET_ICON,
    APP_NAME,
} from "../lib/config";

// Redux Components
import { connect } from "react-redux";
import {
    getUserWallet,
    getWalletHistory,
    getAllWalletHistory,
} from "../services/payment";
import { getUserId } from "../lib/user-actions/getUserId";
import BottomDrawer from "../components/Drawer/bottom-drawer";
import AlertDrawer from "../containers/Profile/mobile-view/wallet-drawer/alertDrawer";
import { getFaqsWallet, getSupportData } from "../services/app";
import CustomList from "../components/nested-list/custom-list";
import { Divider } from "@material-ui/core";
import { parseStringToHtml } from "../lib/parsers/html-parser";
import { getCookie } from "../lib/session";
import Router from "next/router";
import { getUserProfile } from "../redux/actions/profile/profile";

const styles = (theme) => ({});

class WalletMobile extends React.Component {
    state = {
        walletHistory: {},
        earn: false,
        reward: false,
        open: [],
        Alltransaction: false,
        Loading: false,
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
        this.handleUpdatedData()

    };
    handleUpdatedData = () => {
        this.props.dispatch(getUserProfile());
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
            this.setState({ walletApiData: data?.data?.data },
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
        Router.back()
    };

    handleWalletTab = (type) => {
        this.setState({ Loading: true });
        const { walletData, walletEarningData } = this.state.walletApiData;
        if (walletData && walletData[0] && walletData[0].walletid) {
            this.getWalletHistoryFunc(walletData[0].walletid, type);
        }
    };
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
        const { classes,  userProfileData , locale } = this.props;
        const { walletHistory, open, faqsData, AllHistory,walletApiData } = this.state;
        const { walletData, walletEarningData } = walletApiData || {};
        const { balance, currency } = (walletData && walletData[0]) || {};
        const All = <AllTranWallet type={0} walletHistory={walletHistory} />;
        const data =
            `Unrestricted amount credited in wallet via refunds for cancellations or settlement, or by ${APP_NAME} admin`;
        const data2 =
            `Restricted amount earned in wallet via ${APP_NAME}'s loyalty or referral programs.`;

        return (
            <Context.Consumer>
                {(context) => {
                    return (
                        <Wrapper>
                            <div className="wallet_content">
                                {/* Header Module */}
                                <MobileHeader
                                    Headername="Wallet"
                                    icon="fa fa-arrow-left"
                                    onClose={this.handleClose}
                                />

                                {/* Money Module */}
                                <div className="col-12 border-bottom wallet_head">
                                    <div className="row py-3 align-items-center">
                                        <div className="col-7 text-left">
                                            <p className="m-0 money_text">{locale?.myWallet}</p>
                                            <p className="m-0 money_value">
                                                <span>
                                                    {currency || 
                                                    getCookie("currencyCode") ? getCookie("currencyCode") :
                                                    userProfileData?.currencyCode
                                                        ? userProfileData?.currencyCode + " "
                                                        : "$"}
                                                </span>{" "}
                                                <span className="price_count">
                                                    {walletEarningData && walletEarningData[0]
                                                        ? convertToFloat(balance || 0.0, 2)
                                                        : 0.0}
                                                </span>
                                            </p>
                                        </div>
                                        <div className="col-5 text-right">
                                            <div className="add_money">
                                                <CircularProgressButton
                                                    buttonText={"Add Money"}
                                                    onClick={() => Router.push('/add-money')}
                                                />
                                            </div>
                                        </div>
                                        <div className="row m-0 w-100 pl-3 pr-3 pt-2 Sub_header">
                                            <div className="col row text-left">
                                                <div className="col-auto unrestricted">
                                                    Use Unrestricted
                                                </div>
                                            </div>
                                            <div className="col-auto text-right">
                                                <span
                                                    className="p-1"
                                                    onClick={this.OpenDrawer.bind(this, "earn")}
                                                    style={{
                                                        color: "black",
                                                        fontWeight: "600"
                                                    }}
                                                >
                                                    How to earn?
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/*Reward Bonus*/}
                                <div className="Reward_Bonus">
                                    <div className="row m-0 w-100 pl-2 pr-3">
                                        <div className="pl-1 col-auto">
                                            {/* <div className="reward_bage">
                        <img src={Wallet_Badge} />
                      </div> */}
                                        </div>
                                        <div className="col row text-left pl-1 align-items-center">
                                            <div className="col-auto Reward pl-0">My credits</div>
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
                                                Use With Restrictions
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
                                                How to earn?
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                {/* Recent Trasition Module */}
                                {walletHistory && (
                                    <div className="wallthistory">
                                        <div className="row col-12 m-0">
                                            <div className="m-0 col-auto px-0 pt-4 pb-0 align-items-left">
                                                <p className="m-0 rec_tra text-left">
                                                    Recent Transactions
                                                </p>
                                            </div>
                                            <div className="m-0 col pt-4 pb-0 pr-0">
                                                <p
                                                    className="m-0 rec_tra text-right viewall"
                                                    onClick={this.OpenDrawer.bind(this, "Alltransaction")}
                                                >
                                                    View All
                                                </p>
                                            </div>
                                        </div>

                                        {/* Tabs Module */}
                                        <div className="pb-3 pt-0 col-12">
                                            {AllHistory &&
                                                AllHistory.data &&
                                                AllHistory.data.length > 0
                                                ? AllHistory.data.map((wallet) => (
                                                    <div>
                                                        <div className="pt-4 row">
                                                            <div className="col-auto pr-0 text-left">
                                                                <div className="d-flex justify-content-center backShadow mb-1">
                                                                    {wallet.currency == "EARN_COIN" ? (
                                                                        <img src={BONUS_POINT} width="14" alt="Bonus Point"/>
                                                                    ) : (
                                                                        <img src={WALLET_ICON} width="12" alt="Wallet Icon"/>
                                                                    )}
                                                                </div>
                                                            </div>
                                                            <div className="col pl-2 text-left d-flex align-items-center">
                                                                <p className="m-0 tran_id">
                                                                    Txn ID: ******{wallet.txnid.slice(-6)}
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
                                                                    DATE:{" "}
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
                                    </div>
                                )}

                                {/* FAQs */}
                                <div className="row m-0 pt-3">
                                    <p className="col m-0 faqs">FAQs</p>
                                </div>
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
                                                    margin: "0 0px",
                                                    width: "calc(100% - 30px)",
                                                    paddingBottom: "5px",
                                                    backgroundColor: "white",
                                                }}
                                                xyz={true}
                                            >
                                                <div className="row m-0 w-100 px-3 py-1" style={{ fontSize: '12px !important' }}>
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
                            <BottomDrawer open={this.state.earn}>
                                <AlertDrawer
                                    onClose={this.closeSectionDrawers.bind(this, "earn")}
                                    Data={data}
                                />
                            </BottomDrawer>
                            <BottomDrawer open={this.state.reward}>
                                <AlertDrawer
                                    onClose={this.closeSectionDrawers.bind(this, "reward")}
                                    Data={data2}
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
                                        onClose={this.closeSectionDrawers.bind(
                                            this,
                                            "Alltransaction"
                                        )}
                                        Isopen={this.OpenDrawer}
                                        handleWalletTab={this.handleWalletTab}
                                        handlewalletEarningTab={this.handlewalletEarningTab}
                                        AllHistory={this.state.AllHistory}
                                        getcashbonusHistory={this.getcashbonusHistory}
                                        userProfileData={this.props.userProfileData}
                                    />
                                </div>
                            </MainDrawer>
                            <style jsx>{`
                .viewall {
                  font-size: 14px !important;
                  text-transform: capitalize;
                  color: ${THEME_COLOR};
                  font-weight: 400 !important;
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
                .wallthistory {
                  border-bottom: 6px solid rgb(240, 242, 250);
                }
                .faqs {
                  font-size: 16px;
                  // font-weight: 500;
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
                }
                .unrestricted {
                  background-color: white;
                  padding: 3px 16px;
                  color: black;
                  border-radius: 10px;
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
                  background: ${"#F7F8FF"};
                }

                .money_text {
                  font-size: 14px;
                  // font-weight: 500;
                  color: black;
                }

                .money_value {
                  font-size: 24px;
                  //font-weight: 700;
                  color: black;
                }

                :global(.add_money > div > div > button) {
                  background: ${THEME_COLOR} !important;
                  color: ${WHITE_COLOR}!important;
                  text-transform: capitalize;
                  box-shadow:none !important;
                }
                :global(.add_money > div > div > button span) {
                  font-family: ${FONT_FAMILY_IM};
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

export default connect(mapStateToProps)(withStyles(styles)(WalletMobile));
