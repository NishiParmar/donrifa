import React from "react";
import _JSXStyle from "styled-jsx/style";
import dynamic from "next/dynamic";
// Content Components
import Wrapper from "../../../hoc/wrapper";
// Material-UI Components
import { withStyles } from "@material-ui/core/styles";
// Assets && Color
import {
  CROSS,
  THEME_COLOR,
  MBL_FRIEND,
  MBL_LANGUAGE,
  MBL_ACCOUNT,
  MBL_NOTIFICATION,
  MBL_COUNTRY,
  clanpro_narrmedium,
  FONT_FAMILY3_BOLD,
  FONT_FAMILY_NEWS,
  profile_order,
  profile_address,
  profile_logout,
  DEFAULT_LANGUAGE,
  USER_DUMMY,
} from "../../../lib/config";
import { logOut } from "../../../lib/user-actions/logout-user";
import { getCurrentLocation } from "../../../redux/actions/location/location";
import { getUserId } from "../../../lib/user-actions/getUserId";
// Dynamic Import
const MainDrawer = dynamic(() => import("../../../components/Drawer/Drawer"),{ ssr: false });
const SelectCountry = dynamic(() => import("../../header/Country-select"));
const NotificationMobile = dynamic(() => import("./notification-drawer/notification"),{ ssr: false })
const UserProfile = dynamic(() => import("./drawer/userprofile-drawer"),{ ssr: false });
const WalletMobile = dynamic(() => import("./wallet-drawer/wallet"),{ ssr: false });
const AddMoney = dynamic(() => import("./wallet-drawer/add-money"),{ ssr: false });
const SelectCard = dynamic(() => import("./wallet-drawer/select-card"),{ ssr: false });
const NoCard = dynamic(() => import("./wallet-drawer/no-card"),{ ssr: false });
const AddCart = dynamic(() => import("./wallet-drawer/add-card"),{ ssr: false });
const SaveCard = dynamic(() => import("./wallet-drawer/card-from"),{ ssr: false });
const Wishlist = dynamic(() => import("./wishlist-drawer/wishlist"),{ ssr: false });
const ReferFriend = dynamic(() => import("./refer-drawer/refer-friend"),{ ssr: false });
const HelpCenter = dynamic(() => import("./help-drawer/help"),{ ssr: false });
const Ticket = dynamic(() => import("./help-drawer/ticket"),{ ssr: false });
const Language = dynamic(() => import("./Language/Language"),{ ssr: false });
const Faq = dynamic(() => import("./faq-drawer/faq"),{ ssr: false });
const Login = dynamic(() => import("../../../pages/user"));
const ManageUserAddress = dynamic(() => import("../../../pages/manage-address"));
const MobileLogin = dynamic(() => import("../../../pages/user"));
const ConfirmationDialog = dynamic(() => import("../../../containers/dialogs/confirmation-dialogs"),{ ssr: false });
const Currency = dynamic(() => import("./currency-drawer/currency"),{ ssr: false });
const CommonSignup = dynamic(() => import("../../authmodals/auth-forms/common-signup"),{ ssr: false });
import {  getUserWallet, getAllWalletHistory } from "../../../services/payment";

// Redux Components
import { connect } from "react-redux";
import { isUserLoggedIn } from "../../../lib/user-actions/isUserLoggedIn";
import { getSupportData } from "../../../services/app";
import { LanguageData } from "../../../services/language";
import { getCookie } from "../../../lib/session";
import { ticketWalletBalance } from "../../../services/ticketWallet";


const styles = () => ({});
class ProfileIndex extends React.Component {
  state = {
    supportData: "",
    Profile: false,
    Wallet: false,
    AddMoney: false,
    UserCard: false,
    noCard: false,
    AddCard: false,
    SaveCard: false,
    ManageAddress: false,
    notification:false,
    country:false,
    Wishlist: false,
    ReferFriend: false,
    HelpCenter: false,
    Ticket: false,
    Language: false,
    Faq: false,
    Login: false,
    showLogin: false,
    signUpPayload: {},
    privacyData: {},
    userType: 1,
    authDrawer: false,
    walletDetail:{}
  };

  componentDidMount = () => {
    getSupportData()
      .then((data) => {
        if (data && data.data && data.data.data) {
          this.setState({ supportData: data.data.data });
        }
      })
      .catch(() => {
        this.setState({ supportData: [] });
      });

    // this.handleLanguage();
    this.getWalletDetail();
    this.handleTicketWallet();
    this.getUserCardsFunc();
    this.getcashbonusHistory(3);
    this.props.handleUpdatedData();
  };

  // Getting Wallet Value from Child to Parent
  WalletValue = (data) => {
    this.setState({ UserWalletAmount: data });
  };

  // Wallet API Call
  getWalletDetail = () => {
    getUserWallet(getUserId()).then((data) => {
      this.setState({ walletApiData: data && data.data && data.data.data });
    });
  };

  // Ticket Wallet
  handleTicketWallet = () => {
    let lang = getCookie("lang") || DEFAULT_LANGUAGE;
      ticketWalletBalance(lang).then((res) => {
            const {data } = res
            this.setState({
              walletDetail:data?.data ? data?.data  : 0,
            })
          })
          .catch((err) => {
            console.log('error here>? =>',err);
          });
            
  }

  // Wallet TRANSACTION API Call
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

  // Go to Order Page
  handleOrder = () => {
    window.location.href = "/order-mobile";
  };
  handleBuyAgain = () => {
    window.location.href = "/buy-again";
  };
  // Get language API Call
  handleLanguage = () => {
    LanguageData()
      .then((data) => {
        this.setState({
          CurrentLanguage: data.data && data.data.data ? data.data.data : "",
        });
      })
      .catch(() => {
        this.setState({
          CurrentLanguage: "",
        });
      });
  };

  closeConfirmationDialog = () => {
    this.wishListRef.closemodal();
  };

  // Get Card API Call
  getUserCardsFunc = () => {
    // getUserCards(getUserId())
    //   .then((data) => {
    //     this.setState({ userCards: data.data.data, Cardloading: true });
    //   })
    //   .catch((err) => {
    //     this.setState({ userCards: [] });
    //   });
  };

  // Function for creating signup payload
  handleSignUpData = (name) => {
    let tempsignUpPayload = this.state.signUpPayload;
    tempsignUpPayload[[name]] = event.target.value;
    this.setState({ signUpPayload: tempsignUpPayload });
  };

  // Common Open Drawer
  OpenDrawer = (name) => {
    this.setState({ [name]: true }, () => {
      if (name == "ManageAddress") {
        this.props.dispatch(getCurrentLocation());
      }
    });
  };

  // Common Close Drawer
  closeSectionDrawers = (name) => {
    this.setState({ [name]: false }, () => {
      switch (name) {
        case "AddCard":
          this.getUserCardsFunc();
          break;

        case "AddMoney":
          this.getcashbonusHistory(3);
          this.getWalletDetail();
          this.handleTicketWallet();
          break;
      }
    });
  };

  // Open / Close Mobile View Login Drawer
  handleMobileLogin = () => {
    this.setState({
      authDrawer: !this.state.authDrawer,
    });
  };

  // Getting Current Address From Selected Data
  handleCurrentAddress = (data) => {
    this.setState({ address: data });
  };

  handlelogoout = () => {
    this.wishListRef.openmodal();
  };

  render() {
    const { UserProfiledata, locale } = this.props;
    const { supportData, CurrentLanguage, value, userCards, selectedCard, openCard, rechargeAmount, walletApiData, rechargeLoading , walletDetail } = this.state;
    const { walletData, walletEarningData } = walletApiData || {};
    const { balance, currency , currency_symbol} = (walletData && walletData[0]) || {};
    return (
      <Wrapper>
        <div className="Profile_drawer">
          {/* Close Button */}
          <div className="col-12 border-bottom">
            <div className="py-2 m-0 row align-items-center ">
              <div className="col-auto pl-0">{UserProfiledata?.profilePic ? <img src={USER_DUMMY} className="profileImage" alt=""/> : <img src={USER_DUMMY} width="38px" alt=""/>}</div>
              <div className="p-0 col align-items-center">
                {UserProfiledata?.firstName && UserProfiledata?.lastName ? (
                  <div>
                    <p className="m-0 pt-2 user_account">{locale?.Hello}</p>
                    <p className="m-0 pb-2 userNameSection section__title">{`${UserProfiledata?.firstName} ${UserProfiledata?.lastName}`}</p>
                  </div>
                ) : (
                  <div>
                    <p className="m-0 pt-2 user_account">{locale?.HelloUser}</p>
                    <p className="m-0 pb-2 userNameSection section__title">{locale?.SignInForMsg}</p>
                  </div>
                )}
              </div>
              <div className="p-0 col-auto text-right" onClick={this.props.handleProfileClose}>
                <img src={CROSS} width="15px" alt=""/>
              </div>
            </div>
            {!isUserLoggedIn() && (
              <div className="d-flex pb-3">
                <div className="col pl-0 pr-2">
                  <button type="button" className="form-control signINOption text-uppercase" onClick={this.OpenDrawer.bind(this, "Login")}>
                    {locale?.SIGNIN}
                  </button>
                </div>
                <div className="col pr-0 pl-2">
                  <button type="button" className="form-control signUPOption text-uppercase" onClick={this.OpenDrawer.bind(this, "showLogin")}>
                    {locale?.CreateAccount}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Wallet amount */}
          {isUserLoggedIn() ? (
            <div>
              <div className="col-12 p-0 py-3 border-bottom" onClick={this.OpenDrawer.bind(this, "Wallet")}>
                <div className="col">
                  <div className="section__title user_account BebasNeue-bold">{locale?.Wallets}</div>
                  <div className="menu_items text-capitalize">{locale?.WalletUnrestrict}</div>
                </div>
                <div className="col-auto rupeesText d-flex align-items-center user_account section__title">
                  <span className="pr-1">
                    
                    {currency || getCookie("currencyCode") ? getCookie("currencyCode") :
                    (UserProfiledata && UserProfiledata.currencyCode) ? UserProfiledata?.currencyCode : ""}{" "} 
                    
                    {currency_symbol}{" "}
                  </span>


                   <span> {walletEarningData && walletEarningData[0] && UserProfiledata && UserProfiledata.currencyCode
                    ? Number.isFinite(Number(balance)) ? new Intl.NumberFormat().format(Number(balance))  : "0.00" : "0.00"} </span>
                  {/* <span className="pr-1">{currency || (UserProfiledata && UserProfiledata?.currencyCode) ? UserProfiledata?.currencyCode + " " : "$"}</span>
                  <span>{walletEarningData && walletEarningData[0] ? convertToFloat(balance || 0.0, 2) : 0.0}</span> */}
                </div>
                <br />
                <div className="col">
                  <div className="section__title user_account BebasNeue-bold">{locale?.Tickets}</div>
                  <div className="menu_items text-capitalize">{locale?.UsewithRestrictions}</div>
                </div>
                <div className="col-auto rupeesText d-flex align-items-center user_account section__title">
                  <span>{walletDetail.ticketbalance} {" "}{locale?.Tickets}</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="col-12 p-0 py-3 border-bottom d-flex" onClick={this.OpenDrawer.bind(this, "Login")}>
              <div className="col">
                <div className="section__title user_account BebasNeue-bold">{locale?.Wallets}</div>
                <div className="menu_items text-capitalize">{locale?.WalletUnrestrict}</div>
              </div>
            </div>
          )}

          {/* Loyalty Points */}
          {/* {isUserLoggedIn() ? (
            <div className="col-12 p-0 py-3 border-bottom d-flex" onClick={this.OpenDrawer.bind(this, "Wallet")}>
              <div className="col">
                <div className="section__title user_account">Loyalty Points</div>
                <div className="menu_items">View activity, savings, benefits</div>
              </div>
              <div className="col-auto rupeesText d-flex align-items-center user_account section__title">
                {currency || UserProfiledata && UserProfiledata?.currencyCode
                  ? UserProfiledata?.currencyCode + " "
                  : "$"} {' '}
                {
                  convertToFloat(
                    (walletEarningData && walletEarningData[0].balance) ||
                    0.0,
                    2
                  )}
              </div>
            </div>
          ) : (
            <div className="col-12 p-0 py-3 border-bottom d-flex" onClick={this.OpenDrawer.bind(this, "Login")}>
              <div className="col">
                <div className="section__title user_account">Loyalty Points</div>
                <div className="menu_items">View activity, savings, benefits</div>
              </div>
            </div>
          )} */}

          {/*  All Menu Module For Mobile */}
          <div className="col-12">
            {/* ==== Account Setting Module For Mobile ==== */}
            {isUserLoggedIn() ? (
              <div className="py-3 m-0 row align-items-center border-bottom" onClick={this.OpenDrawer.bind(this, "Profile")}>
                <div className="p-0 col-auto widthClass">
                  <img src={MBL_ACCOUNT} alt="MBL_ACCOUNT" name="MBL_ACCOUNT" id="MBL_ACCOUNT" />
                </div>
                <div className="col-auto">
                  <p className="m-0 section__title BebasNeue-bold ">{locale?.AccSetting}</p>
                  <p className="m-0 menu_items">{locale?.AccDesc}</p>
                </div>
              </div>
            ) : (
              ""
            )}

            {/* ==== My Order Module For Mobile ==== */}
            {isUserLoggedIn() ? (
              <div className="py-3 m-0 row align-items-center border-bottom" onClick={this.handleOrder}>
                <div className="p-0 col-auto widthClass">
                  <img src={profile_order} alt="profile_order" name="profile_order" />
                </div>
                <div className="col-auto">
                  <p className="m-0 section__title BebasNeue-bold ">{locale?.myOrders}</p>
                  <p className="m-0 menu_items">{locale?.ViewTrackOrder}</p>
                </div>
              </div>
            ) : (
              <div className="py-3 m-0 row align-items-center border-bottom" onClick={this.OpenDrawer.bind(this, "Login")}>
                <div className="p-0 col-auto widthClass">
                  <img src={profile_order} alt="profile_order" name="profile_order" />
                </div>
                <div className="col-auto">
                  <p className="m-0 section__title BebasNeue-bold ">{locale?.myOrders}</p>
                  <p className="m-0 menu_items">{locale?.ViewTrackOrder}</p>
                </div>
              </div>
            )}

            {/* ==== Manage Address Module For Mobile ==== */}
            {isUserLoggedIn() ? (
              <div className="py-3 m-0 row align-items-center border-bottom" onClick={this.OpenDrawer.bind(this, "ManageAddress")}>
                <div className="p-0 col-auto widthClass">
                  <img src={profile_address} alt="profile_address" name="profile_address" />
                </div>
                <div className="col-auto">
                  <p className="m-0 section__title BebasNeue-bold ">{locale?.MyAddresses}</p>
                  <p className="m-0 menu_items">{locale?.savedAddresses}</p>
                </div>
              </div>
            ) : (
              <div className="py-3 m-0 row align-items-center border-bottom" onClick={this.OpenDrawer.bind(this, "Login")}>
                <div className="p-0 col-auto widthClass">
                  <img src={profile_address} alt="profile_address" name="profile_address" />
                </div>
                <div className="col-auto">
                  <p className="m-0 section__title BebasNeue-bold ">{locale?.MyAddresses}</p>
                  <p className="m-0 menu_items">{locale?.savedAddresses}</p>
                </div>
              </div>
            )}

            {/* ==== Notification Module For Mobile ==== */}
            {isUserLoggedIn() ? (
              <div className="py-3 m-0 row align-items-center border-bottom" onClick={this.OpenDrawer.bind(this, "notification")}>
                <div className="p-0 col-auto widthClass">
                  <img src={MBL_NOTIFICATION} alt="MBL_NOTIFICATION" name="MBL_NOTIFICATION"/>
                </div>
                <div className="col-auto">
                  <p className="m-0 section__title BebasNeue-bold ">{locale?.Notifications}</p>
                  <p className="m-0 menu_items">{locale?.SeeNotifications}</p>
                </div>
              </div>
            ) : (
              <div className="py-3 m-0 row align-items-center border-bottom" onClick={this.OpenDrawer.bind(this, "Login")}>
                <div className="p-0 col-auto widthClass">
                  <img src={MBL_NOTIFICATION} alt="MBL_NOTIFICATION" name="MBL_NOTIFICATION" />
                </div>
                <div className="col-auto">
                  <p className="m-0 section__title BebasNeue-bold ">{locale?.Notifications}</p>
                  <p className="m-0 menu_items">{locale?.SeeNotifications}</p>
                </div>
              </div>
            )}

            {/* ==== Credit/Debit card Friend Module For Mobile ==== */}
            {/* {isUserLoggedIn() ? (
              <div className="py-3 m-0 row align-items-center border-bottom" onClick={this.OpenDrawer.bind(this, "noCard")}>
                <div className="p-0 col-auto widthClass">
                  <img src={MBL_CARD} alt="MBL_CARD" name="MBL_CARD" />
                </div>
                <div className="col-auto">
                  <p className="m-0 section__title BebasNeue-bold ">{locale?.Cards}</p>
                  <p className="m-0 menu_items">{locale?.SavedCard}</p>
                </div>
              </div>
            ) : (
              <div className="py-3 m-0 row align-items-center border-bottom" onClick={this.OpenDrawer.bind(this, "Login")}>
                <div className="p-0 col-auto widthClass">
                  <img src={MBL_CARD} alt="MBL_CARD" name="MBL_CARD" />
                </div>
                <div className="col-auto">
                  <p className="m-0 section__title BebasNeue-bold ">{locale?.Cards}</p>
                  <p className="m-0 menu_items">{locale?.SavedCard}</p>
                </div>
              </div>
            )} */}

            {/* ==== Refere Friend Module For Mobile ==== */}
            {isUserLoggedIn() ? (
              <div className="py-3 m-0 row align-items-center border-bottom" onClick={this.OpenDrawer.bind(this, "ReferFriend")}>
                <div className="p-0 col-auto widthClass">
                  <img src={MBL_FRIEND} alt="MBL_FRIEND" name="MBL_FRIEND"  />
                </div>
                <div className="col-auto">
                  <p className="m-0 section__title BebasNeue-bold ">{locale?.REFERFRIENDS}</p>
                  <p className="m-0 menu_items">{locale?.ReferRewardMsg}</p>
                </div>
              </div>
            ) : (
              <div className="py-3 m-0 row align-items-center border-bottom" onClick={this.OpenDrawer.bind(this, "Login")}>
                <div className="p-0 col-auto widthClass">
                  <img src={MBL_FRIEND} alt="MBL_FRIEND" name="MBL_FRIEND"  />
                </div>
                <div className="col-auto">
                  <p className="m-0 section__title BebasNeue-bold ">{locale?.REFERFRIENDS}</p>
                  <p className="m-0 menu_items">{locale?.ReferRewardMsg}</p>
                </div>
              </div>
            )}

            {/* ==== Change Country Module For Mobile ==== */}
              <div className="py-3 m-0 row align-items-center border-bottom" onClick={this.OpenDrawer.bind(this, "country")}>
                <div className="p-0 col-auto widthClass">
                  <img src={MBL_COUNTRY} alt="MBL_COUNTRY" name="MBL_COUNTRY" id="MBL_COUNTRY" />
                </div>
                <div className="col-auto">
                  <p className="m-0 section__title BebasNeue-bold ">{locale?.ChangeCountry}</p>
                  <p className="m-0 menu_items">{locale?.Select_Country}</p>
                </div>
              </div>
           

            {/* ==== Language Module For Mobile ==== */}
            <div className="py-3 m-0 row align-items-center border-bottom" onClick={this.OpenDrawer.bind(this, "Language")}>
              <div className="p-0 col-auto widthClass">
                <img src={MBL_LANGUAGE} alt="MBL_LANGUAGE" name="MBL_LANGUAGE"  />
              </div>
              <div className="col-auto">
                <p className="m-0 section__title BebasNeue-bold">{locale?.Language}</p>
                <p className="m-0 menu_items">{locale?.ChangeLanguage}</p>
              </div>
            </div>

            {/* ==== Help Center Module For Mobile ==== */}
            {/* {isUserLoggedIn() ? (
              <div className="py-3 m-0 row align-items-center border-bottom" onClick={this.OpenDrawer.bind(this, "HelpCenter")}>
                <div className="p-0 col-auto">
                  <img src={helpCenterIcon} width={26} height={22} />
                </div>
                <div className="col-auto">
                  <p className="m-0 section__title BebasNeue-bold ">Help Center</p>
                  <p className="m-0 menu_items">Ticket Management</p>
                </div>
              </div>
            ) : (
              <div className="py-3 m-0 row align-items-center border-bottom" onClick={this.OpenDrawer.bind(this, "Login")}>
                <div className="p-0 col-auto ">
                  <img src={helpCenterIcon} width={26} height={22} />
                </div>
                <div className="col-auto">
                  <p className="m-0 section__title BebasNeue-bold ">Help Center</p>
                  <p className="m-0 menu_items">Ticket Management</p>
                </div>
              </div>
            )} */}

            {/* ==== Change Currency Module for Mobile ==== */}
            {/* <div
              className="py-3 m-0 row align-items-center border-bottom"
              onClick={this.OpenDrawer.bind(this, "currency")}
            >
              <div className="p-0 col-auto widthClass">
                <img src={MBL_CURRENCY} />
              </div>
              <div className="col-auto">
                <p className="m-0 section__title BebasNeue-bold">Chnage Currency</p>
                <p className="m-0 menu_items">Select Currency</p>
              </div>
            </div> */}

            {/*==== Faqs Module For Mobile ==== */}
            {/* <div
              className="py-3 m-0 row align-items-center border-bottom"
              onClick={this.OpenDrawer.bind(this, "Faq")}
            >
              <div className="p-0 col-auto widthClass">
                <img src={MBL_FAQS} />
              </div>
              <div className="col-auto">
                <p className="m-0 section__title BebasNeue-bold">FAQs</p>
              </div>
            </div> */}

            {/*==== Buy It Again Module For Mobile ==== */}
            {/* {isUserLoggedIn() ? (
              <div
                className="py-3 m-0 row align-items-center border-bottom"
                onClick={this.handleBuyAgain}
              >
                <div className="p-0 col-auto widthClass ">
                  <img src={BUY_AGAIN_ICON} alt="BUYAGAIN-ICON"/>
                </div>
                <div className="col-auto">
                  <p className="m-0 section__title BebasNeue-bold ">Buy It Again</p>
                  <p className="m-0 menu_items">Reorder from in-store and online purchases</p>
                </div>
              </div>
            ) : (
              <div
                className="py-3 m-0 row align-items-center border-bottom"
                onClick={this.OpenDrawer.bind(this, "Login")}
              >
                <div className="p-0 col-auto widthClass">
                  <img src={BUY_AGAIN_ICON} alt="BUYAGAIN-ICON"/>
                </div>
                <div className="col-auto">
                  <p className="m-0 section__title BebasNeue-bold ">Buy It Again</p>
                  <p className="m-0 menu_items">Reorder from in-store and online purchases</p>
                </div>
              </div>
            )} */}

            {/*==== Wallete Module For Mobile ==== */}
            {/* {isUserLoggedIn() ? (
              <div
                className="py-3 m-0 row align-items-center border-bottom"
                onClick={this.OpenDrawer.bind(this, "Wallet")}
              >
                <div className="p-0 col-auto widthClass">
                  <img src={WALLET_ICON} />
                </div>
                <div className="col-auto">
                  <p className="m-0 menu_items">Wallet</p>
                </div>
                <div className="p-0 text-right col">
                  <p className="m-0 menu_items">
                    {currency || DEFAULT_CURRENCY}{" "}
                    {walletEarningData && walletEarningData[0]
                      ? convertToFloat(balance || 0.0, 2)
                      : 0.0}
                  </p>
                </div>
              </div>
            ) : (
              <div
                className="py-3 m-0 row align-items-center border-bottom"
                onClick={this.OpenDrawer.bind(this, "Login")}
              >
                <div className="p-0 col-auto widthClass">
                  <img src={WALLET_ICON} />
                </div>
                <div className="col-6">
                  <p className="m-0 menu_items">Wallet</p>
                </div>
              </div>
            )} */}

            {/*===== Wishlist Module For Mobile ===== */}
            {/* {isUserLoggedIn() ? (
              <div
                className="py-3 m-0 row align-items-center border-bottom"
                onClick={this.OpenDrawer.bind(this, "Wishlist")}
              >
                <div className="p-0 col-auto widthClass">
                  <img src={WISHLIST} />
                </div>
                <div className="col-auto">
                  <p className="m-0 menu_items">Wishlist</p>
                </div>
              </div>
            ) : (
              <div
                className="py-3 m-0 row align-items-center border-bottom"
                onClick={this.OpenDrawer.bind(this, "Login")}
              >
                <div className="p-0 col-auto widthClass">
                  <img src={WISHLIST} />
                </div>
                <div className="col-auto">
                  <p className="m-0 menu_items">Wishlist</p>
                </div>
              </div>
            )} */}

            {/* ==== Signout Module For Mobile ==== */}
            {isUserLoggedIn() && (
              <div className="py-3 m-0 row align-items-center" onClick={this.handlelogoout}>
                <div className="p-0 col-auto">
                  <img src={profile_logout} width={27} height={27} alt=""/>
                </div>
                <div className="col-auto">
                  <p className="m-0 section__title BebasNeue-bold">{locale?.SIGNOUT}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Login Mobile Module Drawer */}
        <MainDrawer onClose={this.handleMobileLogin} open={this.state.authDrawer} anchor="bottom">
          <MobileLogin isCalledAsComponent={true} onClose={this.handleMobileLogin} />
        </MainDrawer>

        {/* CommonSignUp Drawer */}
        <MainDrawer open={this.state.showLogin} onClick={this.closeSectionDrawers.bind(this, "showLogin")} anchor="right">
          <CommonSignup
            updateScreen={this.closeSectionDrawers}
            locale={locale}
            handleSignUpData={this.handleSignUpData}
            signUpPayload={this.state.signUpPayload}
            selectedType={this.state.userType}
            IsMobile="true"
            privacyData={this.state.privacyData}
          />
        </MainDrawer>

        {/* Profile Drawer */}
        <MainDrawer open={this.state.Profile} onClick={this.OpenDrawer.bind(this, "Profile")}>
          <UserProfile UserProfiledata={UserProfiledata} handleUpdatedData={this.props.handleUpdatedData} onClose={this.closeSectionDrawers} Isopen={this.OpenDrawer} isProfileInfo={true} locale={locale}/>
        </MainDrawer>

        {/* Wallet Drawer */}
        <MainDrawer open={this.state.Wallet} onClose={this.closeSectionDrawers.bind(this, "Wallet")}>
          <WalletMobile
            onClose={this.closeSectionDrawers}
            Isopen={this.OpenDrawer}
            ticketWalletDetail={this.state.walletDetail}
            walletApiData={this.state.walletApiData}
            getWalletDetail={this.getWalletDetail}
            recentHistory={this.state.AllHistory}
            getcashbonusHistory={this.getcashbonusHistory}
            locale={locale}
          />
        </MainDrawer>

        {/* Add Money Drawer */}
        <MainDrawer open={this.state.AddMoney} onClose={this.closeSectionDrawers.bind(this, "UserMoney")}>
          <AddMoney PaymentWallet={true} onClose={this.closeSectionDrawers} Isopen={this.OpenDrawer} WalletValue={this.WalletValue} locale={locale} />
        </MainDrawer>

        {/* UserCard Drawer */}
        <MainDrawer open={this.state.UserCard} onClose={this.closeSectionDrawers.bind(this, "UserCard")}>
          <SelectCard
            onClose={this.closeSectionDrawers}
            Isopen={this.OpenDrawer}
            UserWalletAmount={this.state.UserWalletAmount}
            userCards={this.state.userCards}
            getUserCardsFunc={this.getUserCardsFunc}
            Cardloading={this.state.Cardloading}
            getWalletDetail={this.getWalletDetail}
            locale={locale}
          />
        </MainDrawer>

        {/* No Card Drawer */}
        <MainDrawer open={this.state.noCard} onClose={this.closeSectionDrawers.bind(this, "noCard")}>
          <NoCard onClose={this.closeSectionDrawers} Isopen={this.OpenDrawer} userCards={this.state.userCards} getUserCardsFunc={this.getUserCardsFunc} Cardloading={this.state.Cardloading} locale={locale}/>
        </MainDrawer>

        {/* Add Card Drawer */}
        <MainDrawer open={this.state.AddCard} onClose={this.closeSectionDrawers.bind(this, "AddCard")}>
          <AddCart onClose={this.closeSectionDrawers} Isopen={this.OpenDrawer} getUserCardsFunc={this.getUserCardsFunc} locale={locale}/>
        </MainDrawer>

        {/* Saved Card Drawer */}
        <MainDrawer open={this.state.SaveCard} onClose={this.closeSectionDrawers.bind(this, "SaveCard")}>
          <SaveCard onClose={this.closeSectionDrawers} Isopen={this.OpenDrawer} locale={locale}/>
        </MainDrawer>

        {/* Manage Address Drawer */}
        <MainDrawer open={this.state.ManageAddress} onClose={this.closeSectionDrawers.bind(this, "ManageAddress")}>
          <ManageUserAddress closeSectionDrawers={this.closeSectionDrawers} profileAddress={true} locale={locale}/>
        </MainDrawer>

        {/* Wishlist Drawer */}
        <MainDrawer open={this.state.Wishlist} onClose={this.closeSectionDrawers.bind(this, "Wishlist")}>
          <Wishlist onClose={this.closeSectionDrawers} Isopen={this.OpenDrawer} locale={locale}/>
        </MainDrawer>

        {/* ReferFriend Drawer */}
        <MainDrawer open={this.state.ReferFriend} onClose={this.closeSectionDrawers.bind(this, "ReferFriend")}>
          <ReferFriend onClose={this.closeSectionDrawers} Isopen={this.OpenDrawer} locale={this.props.locale} />
        </MainDrawer>

        {/* Notification Drawer */}
        <MainDrawer open={this.state.notification} onClose={this.closeSectionDrawers.bind(this, "notification")}>
          <NotificationMobile onClose={this.closeSectionDrawers} Isopen={this.OpenDrawer} locale={this.props.locale} />
        </MainDrawer>

        {/* Country Drawer */}
        <MainDrawer open={this.state.country} onClose={this.closeSectionDrawers.bind(this, "country")}>
          <SelectCountry isMobile={true} closeMobile={this.closeSectionDrawers} Isopen={this.OpenDrawer} locale={this.props.locale} />
        </MainDrawer>

        {/* HelpCenter Drawer */}
        <MainDrawer open={this.state.HelpCenter} onClose={this.closeSectionDrawers.bind(this, "HelpCenter")}>
          <HelpCenter onClose={this.closeSectionDrawers} Isopen={this.OpenDrawer} isMobile={true} locale={locale}/>
        </MainDrawer>

        {/* HelpCenter Drawer */}
        <MainDrawer open={this.state.Ticket} onClose={this.closeSectionDrawers.bind(this, "Ticket")}>
          <Ticket onClose={this.closeSectionDrawers} Isopen={this.OpenDrawer} locale={locale}/>
        </MainDrawer>

        {/* Language Drawer */}
        <MainDrawer open={this.state.Language} onClose={this.closeSectionDrawers.bind(this, "Language")}>
          <Language onClose={this.closeSectionDrawers} Isopen={this.OpenDrawer} locale={locale}/>
        </MainDrawer>

        {/* Currency Drawer */}
        <MainDrawer open={this.state.currency} onClose={this.closeSectionDrawers.bind(this, "currency")}>
          <Currency onClose={this.closeSectionDrawers} Isopen={this.OpenDrawer} locale={locale}/>
        </MainDrawer>

        {/* Faq Drawer */}
        <MainDrawer open={this.state.Faq} onClose={this.closeSectionDrawers.bind(this, "Faq")}>
          <Faq onClose={this.closeSectionDrawers} Isopen={this.OpenDrawer} supportData={supportData} locale={locale}/>
        </MainDrawer>

        {/* Language Drawer */}
        <MainDrawer open={this.state.Login} onClose={this.closeSectionDrawers.bind(this, "Login")} anchor="bottom">
          <Login MobileClose={this.closeSectionDrawers} Isopen={this.OpenDrawer} MobileView={"true"} locale={locale} />
        </MainDrawer>

        {/* Remove from wishlist confirmation dialog */}
        <ConfirmationDialog onRef={(ref) => (this.wishListRef = ref)} message={locale?.LogoutMsg} onConfirmation={logOut} onCancellation={this.closeConfirmationDialog} confirmButtonText={locale?.Logout} />
        <style jsx>{`
          .user_name {
            font-size: 19px;
            padding-left: 15px;
            //font-weight: 600;
            text-transform: capitalize;
          }
          

          .signUPOption{
            border: 1px solid ${THEME_COLOR};
            color: ${THEME_COLOR};
            border-radius: 33px;
            font-size: 12px;ss
          }

          .signINOption{
              background: ${THEME_COLOR};
              color: #fff;
              border-radius: 33px;
              font-size: 12px;
          }
          
          .widthClass {
            width: 24px;
          }

          .widthClass img {
            width: 27px;
            height: 27px;
          }

          .user_number {
            font-size: 13px;
            padding-left: 15px;
            // font-weight: 500;
          }

          .Profile_drawer {
            width: 100%;
            height: 100vh;
            padding-top: 10px;
          }

          .user_account {
            font-size: 15px;
            // font-weight: 500;
          }

          .section__title{
            font-weight: 900!important;
            font-size: 16px;
            text-transform: uppercase;
          }
          .rupeesText{
            color: ${THEME_COLOR};
            font-family: ${FONT_FAMILY3_BOLD};
            font-size: 20px;
          }

          .menu_items {
            font-weight: normal;
            font-size: 12px;
            color: #808080;
            // font-family: ${FONT_FAMILY_NEWS};
          }
          .userNameSection {
            font-weight: normal;
            font-size: 15px;
            color: #000000;
            font-family: ${clanpro_narrmedium};
          }
          .closeImg {
            width: 20px;
            height: 20px;
          }
          .profileImage{
            object-fit: cover;
            border-radius: 50%;
            width: 50px;
            height: 50px;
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

export default connect(mapStateToProps)(withStyles(styles)(ProfileIndex));
