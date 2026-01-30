import React from "react";
import _JSXStyle from "styled-jsx/style";

// Menu
import NotificationsIcon from "@material-ui/icons/Notifications";

// Scss
// import "../../public/scss/signupmodel.scss";

// ReUse Components
import Image from "../../components/image/image";
import SimpleTooltips from "../../components/tooltip/tooltip";
import Context from "../../context/context";
import CustomLink from "../../components/link/link";
import CustomizedBadges from "../../components/badge/badge";

// Containers
import Wrapper from "../../hoc/wrapper";
import SearchBox from "../search-box/search-box";
import Authmodals from "../authmodals/index";
import LanguageSelector from "../language-selector/language-selector";
import AccountVerification from "../dialogs/account-verification";
import { getCookie, setCookie } from "../../lib/session";
import { isUserActive } from "../../lib/user-actions/checkUserStatus";
import {
  CART_BAG,
  USER_PROFILE,
  ORDER_HISTORY,
  SEARCH,
  WHITE_COLOR,
  PROFILE_PLACE_HOLDER,
  INDIA,
  THEME_COLOR,
  CDN_IMAGE,
  website_logo,
  
} from "../../lib/config";
// import "../../public/scss/header.scss";
// import "../../public/scss/search.scss";
import CustomizedMenus from "../../components/menu/menu";
import UserProfileMenu from "../menus/user-profile";

class HeaderCheckout extends React.Component {
  state = {
    open: false,
  };

  // Function to open a Model
  handleClickOpen = () => {
    // this.setState({ open: true });
    this.handleAuthOpen();
  };

  // Function to close a Model
  handleClose = () => {
    this.setState({ open: false });
  };

  // Function to open a Model
  handleAuthOpen = () => {
    this.AuthRef.openAuthmodal();
  };

  handleHover = () => {
    this.setState({ ShowMenu: true });
  };

  handleHoverClose = () => {
    this.setState({ ShowMenu: false });
  };

  // Function to close a Model
  handleAuthClose = () => {
    this.AuthRef.closeAuthmodal();
  };

  accountVerfiyHandler = () => {
    this.AccountVerfiy.openmodal();
  };

  // Go back Home Scrren
  handleIcon = () => {
    window.location.href = "/";
  };

  render() {
    const { userProfileData } = this.props;

    return (
      <Context.Consumer>
        {(context) => {
          const { locale } = context;

          return (
            <Wrapper>
              {this.state.ShowMenu ? <div className="Menu_bg" /> : ""}

              <nav className="navbar sticky-navbar navbar-expand-lg navbar-light">
                <a className="navbar-brand onlyLogoText mx-3">
                  <Image
                    src={website_logo}
                    className="headericon"
                    onClick={this.handleIcon}
                    priority
                  />
                </a>

                <p className="m-0 checkout_header">Secure Checkout</p>

                <ul className="navbar-nav ml-auto mt-2 mt-lg-0 headerLinks">
                  <li className="nav-item profileName">
                    {userProfileData ? (
                      !isUserActive(userProfileData.status) ? (
                        <a onClick={this.accountVerfiyHandler}>
                          <CustomizedBadges badgeContent={1}>
                            <NotificationsIcon />
                          </CustomizedBadges>
                        </a>
                      ) : (
                        <a className="">
                          <Wrapper>
                            <CustomizedMenus
                              handleHover={this.handleHover}
                              onClose={this.handleHoverClose}
                              // handleHoverClose={this.handleHoverClose}
                              menuLabel={
                                <Image
                                  src={
                                    (userProfileData &&
                                      userProfileData.profilePic) ||
                                    PROFILE_PLACE_HOLDER
                                  }
                                  className="user_profile"
                                  priority
                                />
                              }
                            >
                              <UserProfileMenu
                                locale={locale}
                                userProfileData={userProfileData}
                              />
                            </CustomizedMenus>
                          </Wrapper>
                        </a>
                      )
                    ) : (
                      <button
                        onClick={this.handleClickOpen}
                        className="btn loginBtn font-weight-bold"
                      >
                        Login
                      </button>
                    )}
                  </li>
                </ul>
              </nav>

              {/* Auth Model  */}
              <Authmodals onRef={(ref) => (this.AuthRef = ref)} />

              {/* Verification Model */}
              <AccountVerification
                onRef={(ref) => (this.AccountVerfiy = ref)}
              />

              <style jsx>{`
                .profile_menu {
                  color: #000;
                }

                :global(.headericon) {
                  cursor: pointer;
                  width: 115px;
                  margin-right: 20px;
                }

                .navbar {
                  padding: 0 !important;
                }

                .onlyLogoText {
                  color: navy;
                  font-size: 16px;
                  min-width: 100px;
                  text-align: center;
                  margin-right: 0;
                }

                .lang_supportmain {
                  width: 125px;
                  justify-content: center;
                }

                :global(.user_profile) {
                  border-radius: 50%;
                  height: 40px;
                  width: 40px;
                }

                .checkout_header {
                  // font-weight: 500;
                  font-size: 16px;
                }

                .loginBtn {
                  background-color: ${THEME_COLOR};
                  color: ${WHITE_COLOR};
                  font-size: 13px !important;
                  border-radius: 12px !important;
                  padding: 6px 25px !important;
                }

                .lang_support {
                  border: 1px solid #9b9b9b33;
                  padding: 4px 8px;
                  font-size: 13px;
                  // font-weight: 500;
                  text-transform: uppercase;
                }

                .profile_menu:hover {
                  text-decoration: none;
                }

                .navbar {
                  padding: 16px;
                  // background: ${THEME_COLOR};
                }

                .sticky-navbar {
                  position: fixed;
                  top: 0;
                  z-index: 999;
                  height: 70px;
                  box-shadow: 0px 0px 5px 0px rgba(0, 0, 0, 0.3);
                  width: 100%;
                  // background: ${THEME_COLOR};
                }

                .User_menu {
                  text-align: left;
                  font-size: 14px;
                  padding: 8px 0;
                  // font-weight: 500;
                  padding-left: 15px;
                  text-transform: capitalize;
                }

                .headerLinks li {
                  display: flex;
                  align-items: center;
                }

                .headerLinks :global(.headerLinkIcons) {
                  height: 20px;
                }

                .profileMenuItems {
                  min-width: 80px;
                  display: flex;
                  align-items: center;
                }

                .profileName {
                  overflow: hidden;
                  white-space: nowrap;
                  max-width: 90px;
                  text-overflow: ellipsis;
                }

                a:hover {
                  cursor: pointer;
                }

                .selectlang option {
                  font-size: 12px;
                }

                .selectlang {
                  font-size: 13px;
                }

                .userProfileName:hover {
                  text-decoration: none;
                }

                .Menu_bg {
                  position: fixed;
                  width: 100%;
                  height: 100%;
                  top: 58px;
                  left: 0;
                  right: 0;
                  z-index: 999;
                  background: rgba(0, 0, 0, 0.4);
                  display: flex;
                  justify-content: center;
                }
              `}</style>
            </Wrapper>
          );
        }}
      </Context.Consumer>
    );
  }
}

export default HeaderCheckout;
