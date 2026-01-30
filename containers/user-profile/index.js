import React, { Component } from "react";
import Wrapper from "../../hoc/wrapper";
import Router from "next/router";
import ProfileDetail from "./profile-detail/profile-detail";
import Orders from "./orders/orders";
import ManageAddress from "./manage-address/manage-address";
import Wallet from "./wallet/wallet";
import CreditDebit from "./credit-debit/credit-debit";
import Favourites from "./favourites/favourites";
import { getUrlSlugs } from "../../lib/url/getSlugs";
import {
  THEME_COLOR,
  AF_Profile,
  BF_Profile,
  AF_Order,
  BF_Order,
  AF_Address,
  BF_Address,
  AF_Favorites,
  BF_Favorites,
  AF_Card_Icon,
  BF_Card_Icon,
  BF_Wallet,
  AF_Wallet,
  DEFAULT_HEADER_PADDING,
  Help_Profile,
  AF_Logout_Icon,
  WHITE_COLOR,
} from "../../lib/config";
import { getProfile } from "../../services/profile";
import CustomSnackbar from "../../components/snackbar/snackbar";
import { getAddress } from "../../services/address";
import { getOrder } from "../../services/order";
import { logOut } from "../../lib/user-actions/logout-user";
import { getCookie } from "../../lib/session";
import HelpProfile from "./Help-Profile/index";
import { isRetailMall, isFoodFlow } from "../../lib/flow-manager/flow-detection";
import HelpCenter from "../Profile/mobile-view/help-drawer/help";
import RefereFriends from "./Refere-Friends/index"
import MyEntriesList from "./my-entries/my-entries-list";
import dynamic from "next/dynamic";
import { setEntriesDetails } from "../../redux/actions/entries";
import { connect } from "react-redux";
const PROFILE_LINK = "profile";

const MyEntriesDetails = dynamic(() => import("./my-entries/Entries-Details"),{ ssr: false })

class Profile extends Component {
  constructor(props) {
    super(props);
    this.state = {
      activeLink: null,
      openProfile: false,
      profileData: "",
      EntriesDetails: false,
    };
  }

  // handelTabClick = (slug) => {
  //   if (slug == "profile") {
  //     window.location.href = "/profile";
  //     return;
  //   }
  //   Router.push(`/profile/${slug}`);
  // };

  handelTabClick = (slug) => {
    const path = slug === "profile" ? "/profile" : `/profile/${slug}`;
    // Router.push(path);
    window.location.href = path;
    return;
  };


  componentDidMount = () => {
    let slugData = getUrlSlugs();


    this.setState({
      activeLink: slugData[1] || PROFILE_LINK,
      openProfile: true,
      slugData: slugData,
    });
  };

  handleEntrieDetailsClick = () => {
    this.setState({
      EntriesDetails: true,
    })
  }

  handleEntriesDetailsClose = () => {
    this.setState({
      EntriesDetails: false,
    })
  }

  render() {
    const { openProfile, slugData, EntriesDetails } = this.state;
    const { locale } = this.props;

    let pageContent = <ProfileDetail Userdata={this.props.UserProfiledata} handleUpdatedData={this.props.handleUpdatedData} />;

    switch (this.state.activeLink) {
      case PROFILE_LINK:
        pageContent = <ProfileDetail Userdata={this.props.UserProfiledata} handleUpdatedData={this.props.handleUpdatedData} />;
        break;

      case "orders":
        pageContent = <Orders slugData={slugData} isMobile={this.props.isMobile} locale={locale} />;
        break;

      case "manage-address":
        pageContent = <ManageAddress locale={locale} />;
        break;

      case "wallet":
        pageContent = <Wallet locale={locale} />;
        break;

      case "help-center":
        pageContent = <HelpCenter isMobile={this.props.isMobile} locale={locale} />;

        break;
      case "credit-debit":
        pageContent = <CreditDebit locale={locale} />;
        break;

      case "refere-friends":
        pageContent = <RefereFriends locale={locale} />;
        break;

      case "favourites":
        pageContent = <Favourites locale={locale} />;
        break;

      case "myentries":
        pageContent = <MyEntriesList handleEntrieDetailsClick={this.handleEntrieDetailsClick} locale={locale} />;
        break;

      default:
        pageContent = <ProfileDetail Userdata={this.props.UserProfiledata} handleUpdatedData={this.props.handleUpdatedData} locale={locale} />;
    }

    return (
      <Wrapper>


        {EntriesDetails ?
          <Wrapper>
            <MyEntriesDetails handleEntriesDetailsClose={this.handleEntriesDetailsClose} />
          </Wrapper>
          : (
            <div className="container-fluid py-2 ProfileContainer">
              <div className="row m-0">
                <div className="col-2 Tabs left_sideuser">
                  <ul className="list-unstyled AccountTabs">
                    {/* Account */}
                    <li className={PROFILE_LINK === this.state.activeLink ? "activeLink" : "normalLink "} onClick={this.handelTabClick.bind(this, "profile")}>
                      {locale.ACCOUNTINFORMATION}
                    </li>
                    {/* Order */}
                    <li className={"orders" === this.state.activeLink ? "activeLink" : "normalLink"} onClick={this.handelTabClick.bind(this, "orders")}>
                      {locale.ORDERS}
                    </li>
                    {/* Address */}
                    <li className={"manage-address" === this.state.activeLink ? "activeLink" : "normalLink"} onClick={this.handelTabClick.bind(this, "manage-address")}>
                      {locale.SAVEDADDRESSES}
                    </li>
                    {/* MyEntries */}
                    <li className={"myentries" === this.state.activeLink ? "activeLink" : "normalLink"} onClick={this.handelTabClick.bind(this, "myentries")}>
                      {locale.MYENTRIES}
                    </li>
                    {/* Wallete */}
                    <li className={"wallet" === this.state.activeLink ? "activeLink" : "normalLink"} onClick={this.handelTabClick.bind(this, "wallet")}>
                      {locale.MYWALLET}
                    </li>
                    {/* Debit or CreditCard */}
                    {/* <li className={"credit-debit" === this.state.activeLink ? "activeLink" : "normalLink"} onClick={this.handelTabClick.bind(this, "credit-debit")}>
                 {locale.DBCARD}
                </li> */}
                    {/* Refere Friends */}
                    <li className={"refere-friends" === this.state.activeLink ? "activeLink" : "normalLink"} onClick={this.handelTabClick.bind(this, "refere-friends")}>
                      {locale.REFERFRIENDS}
                    </li>
                    {/* Help Center */}
                    <li className={"help-center" === this.state.activeLink ? "activeLink" : "normalLink"} onClick={this.handelTabClick.bind(this, "help-center")}>
                      {locale.HELPCENTER}
                    </li>

                    {/* WishList */}
                    {/* <li
                    className={
                      "favourites" === this.state.activeLink ? "activeLink" : "normalLink"
                    }
                    onClick={this.handelTabClick.bind(this, "favourites")}
                  >
                    My Wishlist
                  </li> */}
                    {/* Logout */}
                    <li className={"Logout" === this.state.activeLink ? "activeLink" : "normalLink"} onClick={logOut}>
                      {locale.SIGNOUT}
                    </li>
                  </ul>
                </div>
                <div className="col-10 p-0 TabPanel">{pageContent}</div>
              </div>
            </div>
          )}


        <style>
          {`
            .ProfileContainer{
              position: relative;    
              padding-top: 20px !important;     
            }
            .MuiSnackbarContent-root {
              flex-wrap: inherit !important;
            }
            .AccountTabs{
                position: sticky;
                top: 0.937vw;
                // top: 10.937vw;
            }
            .normalLink {
              background: #FDF8E2;
            }
            .logout_user {
              border: 1px solid ${THEME_COLOR};
              width: 70%;
              height: 35px;
              background: #fff;
              cursor: pointer;
            }
            .AccountTabs li{
                padding: 0.987vw 1.317vw;
                cursor: pointer;
                font-size: 0.79vw;
                // font-weight: 500;
            }
            .AccountTabs li img{
                width: 20px;
                margin: 0 10px;
            }
            .activeLink{
                background: #FECB02;
                color: #464646;
                //font-weight: 600 !important;
            }
            .activeLink #svgIcon{
                filter: brightness(4) sepia(2) hue-rotate(298deg) saturate(10);
            }
            .left_sideuser{
              background :${WHITE_COLOR};
              // height: 90vh;
            }
            .sticky-profile-header{
              // position: sticky;
              // top: 70px;
              // z-index: 99;
              padding: 10px 10px;
              height: 75px;
              background-color: #FCFCFC;
              display: flex;
              align-items: center;
              margin: 0 -5px;
            }
            `}
        </style>
      </Wrapper>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    locale: state.locale,
  };
};

export default connect(mapStateToProps)(Profile);