import React from "react";
import _JSXStyle from "styled-jsx/style";
import {
  Translate_Icon,
  Basket_Icon,
  newHeaderLocationIcon,
  newHeaderArrowIcon,
  PROFILE_PLACE_HOLDER,
  RESTAURANT_CAT_TEXT,
  CANNABIS_CAT_TEXT,
  RETAIL_CAT_TEXT,
  GROCERY_CAT_TEXT,
  NOTIFICATION,
  WHITE_COLOR,
  FLOW_TYPE,
  GREY_VARIANT_2,
  LIGHT_SHADOW,
  newHeadersearchIcon,
  THEME_COLOR,
  CDN_IMAGE,
  website_logo,
  FONT_FAMILY,
} from "../../lib/config";
import AccountVerification from "../../containers/dialogs/account-verification";
import Authmodals from "../../containers/authmodals/index";
import { connect } from "react-redux";
import CustomizedMenus from "../../components/menu/menu";
import LanguageSelector from "../../containers/language-selector/language-selector";
import { getFullName } from "../../lib/language/getLanguageFullName";
import { getCity } from "../../services/city";
import { setCookie } from "../../lib/session";
import CustomizedBadges from "../../components/badge/badge";
import Router from "next/router";
import { getCookie } from "../../lib/session";
import Drawer from "../../components/Drawer/leftDrawer";
import LocationDrawer from "../../components/locationdrawer/locationdrawer";
import { getService } from "../../services/servicecity";
import { getUserProfile } from "../../redux/actions/profile/profile";
import { getCartAction } from "../../redux/actions/cart/cart";
import UserProfileMenu from "../../containers/menus/user-profile";
import { isUserActive } from "../../lib/user-actions/checkUserStatus";
import Wrapper from "../../hoc/wrapper";
import { HOME_URL } from "../../fixtures/path/path";
import CartProducts from "../../containers/cart-products/cart-products";
import UserNotification from "../../containers/menus/user-notification";
import CartIndex from "../../containers/cart/Cart-Drawer";
import CartDrawer from "../../components/Drawer/Drawer";
import SimpleTooltips from "../../components/tooltip/tooltip";
import { SHOW_SNACKBAR } from "../../redux/actions/actionTypes";
class Header extends React.Component {
  state = {
    open: false,
    LocationAddress: false,
    isLoad: false,
    cities: [],
    location: "banglore",
    snackbar: false,
    cartOpen: false,
  };

  componentDidMount() {
    setTimeout(() => {
      const searchBarCssObject = document
        .querySelector(".searchBoxCls")
        ?.getBoundingClientRect();
      this.setState({
        searchBarCssObject: searchBarCssObject,
      });
    }, 200);

    if (getCookie('uid')) this.props.dispatch(getUserProfile()); //  Get Profile Action
    this.props.dispatch(getCartAction()); // Get Cart Action
    // this.handleCity(); // Get City API Call
  }

  // Function to open a Model
  handleClickOpen = () => {
    this.handleAuthOpen();
  };

  // function for drawerhandleAuthOpen
  handleDrawerClose = () => {
    this.setState({
      LocationAddress: false,
    });
  };

  handleDrawerOpen = () => {
    this.setState({ LocationAddress: true });
  };

  // Function to close a Model
  handleClose = () => {
    this.setState({ open: false });
  };

  // Function to open a Model
  handleAuthOpen = () => {
     this.AuthRef.openAuthmodal();
    // this.AuthRef.openSignUpModal();
  };
  handleSignOpen = () => {
    this.AuthRef.openSignUpModal();
  };

  handleSignClose = () => {
    this.AuthRef.closeSignUpModal();
  };
  // Function to close a Model
  handleAuthClose = () => {
    this.AuthRef.closeAuthmodal();
  };

  handleLangDrawer = () => {
    this.setState({
      isLoad: !this.state.isLoad,
    });
  };

  handleCity = () => {
    getCity()
      .then((response) => {
        this.setState({
          cities: response && response.data && response.data.data,
        });
      })
      .catch((err) => {
        this.setState({ cities: [] });
      });
  };

  // Open / Close Cart Drawer Module
  handleCart = () => {
    this.setState({ cartOpen: !this.state.cartOpen });
  };

  // thor Error Module
  throwError = (errData) => {
    switch (errData ? errData.status : "DEFAULT") {
      case 404:
        this.props.dispatch({
          type:SHOW_SNACKBAR,
          data:{
            message: "Sorry! We don't serve at your location currently.",
            variant: "error",
            timeout: 3000,
            horizontal: "left",
            vertical: "bottom",
            open:true,
          }
        });
        break;
      case 400:
        this.props.dispatch({
          type:SHOW_SNACKBAR,
          data:{
            message: errData.data.message,
            variant: "error",
            timeout: 3000,
            horizontal: "left",
            vertical: "bottom",
            open:true,
          }
        });
        break;
      case 500:
        this.props.dispatch({
          type:SHOW_SNACKBAR,
          data:{
            message: errData.data.message,
            variant: "error",
            timeout: 3000,
            horizontal: "left",
            vertical: "bottom",
            open:true,
          }
        });
        break;
      default:
    }
  };

  // Go back Home Scrren
  handleIcon = () => {
    setCookie("storeid", "");
    window.location.href = "/";
  };

  // Go back Scrren
  handleBack = () => {
    window.location.href = "/";
  };

  render() {
    const {
      userProfileData,
      selectedLang,
      cartProducts,
      locale,
      search,
      Homepage,
      storeHeader,
      address,
      grocery,
      profile,
      ProfilePage,
      homeBtn,
      Notification,
      grocer,
      plp,
    } = this.props;
    const { searchBarCssObject } = this.state;

    return (
      <Wrapper>
        <div
          className={`row m-0 ${
            grocery ? "py-2" : ""
          } align-items-center justify-content-center mainNav`}
        >
          <div className={grocer ? "col-12" : "col-12 pl-0"}>
            <div className="row align-items-center">
              {/* Logo Module */}
              <div className="col-auto mb-sm-4 mb-lg-0 ml-3">
                <img
                  src={website_logo}
                  className="headericon"
                  alt="appLogo"
                  onClick={this.handleIcon}
                />
              </div>

              {/* Back Home button */}
              {grocery || profile || homeBtn ? (
                ""
              ) : (
                <div
                  className="col-auto mr-3 colWidth d-flex align-items-center"
                  onClick={this.handleBack}
                >
                  <div className="row align-items-center">
                    <div className="col-auto pr-0">
                      <i className="fas fa-home" />
                    </div>
                    <div className="col pl-1 fontSize location">{`${
                      plp ? "View All Restaurants" : "Home"
                    }`}</div>
                  </div>
                </div>
              )}

              {/* Show Location Module */}
              {Homepage ? (
                ""
              ) : address ? (
                <div className="col-auto d-flex align-items-center">
                  <p
                    className="m-0"
                    style={{ fontWeight: 500, fontSize: "16px" }}
                  >
                    Customer Dashboard
                  </p>
                </div>
              ) : (
                <div
                  className="col-auto colWidth d-flex align-items-center"
                  onClick={this.handleDrawerOpen}
                >
                  <div className="row align-items-center">
                    <div className="col-auto pr-0">
                      <img
                        src={newHeaderLocationIcon}
                        width="10"
                        height="14"
                        alt="btn-img"
                      />
                    </div>

                    <div
                      className="col pl-1 fontSize text-truncate"
                      style={{ maxWidth: "181px" }}
                    >
                      {getCookie("address")
                        ? getCookie("address")
                        : getCookie("ucity")
                        ? getCookie("ucity")
                        : "Change Location"}

                      <img
                        style={{ marginLeft: "5px" }}
                        src={newHeaderArrowIcon}
                        width="8"
                        alt=""
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Search Module */}
              <div className="col d-flex justify-content-end">
                {search ? (
                  <div
                    onClick={this.props.handleExternalSearch}
                    style={{ cursor: "pointer" }}
                    className="d-flex justify-content-end searchBtn"
                  >
                    <img
                      className="pr-2"
                      src="/images/pedija-dine-in/searchIcon.svg"
                      width="20"
                      alt=""
                    />
                    <p
                      className="m-0 searchBtn"
                      style={{ fontSize: "0.875rem", fontWeight: 600 }}
                    >
                      Search
                    </p>
                  </div>
                ) : (
                  ""
                )}
              </div>

              {/* Language Module */}
              <div className="col-auto lan_spacing">
                {profile ? (
                  ""
                ) : (
                  <div className="lngBtnSec">
                    <div className="dropdown">
                      <button
                        type="button"
                        onClick={this.handleLangDrawer}
                        className="btn btn-default langBtn dropdown-toggle"
                      >
                        <span>
                          <img
                            src={Translate_Icon}
                            className="langIcon"
                            alt="language"
                          />
                          <span className="font-weight-bold">
                            {getFullName(selectedLang || DEFAULT_LANGUAGE)}
                          </span>
                        </span>
                      </button>
                      {this.state.isLoad ? (
                        <div className="langaugeModel">
                          <LanguageSelector />
                        </div>
                      ) : null}
                    </div>
                  </div>
                )}
              </div>

              {/* Cart Module */}
              <div
                className="col-auto mx-3 d-flex align-items-center p-0 bg_color"
                onClick={this.handleCart}
              >
                <SimpleTooltips>
                  <CustomizedBadges
                    badgeContent={
                      cartProducts && cartProducts.length > 0
                        ? cartProducts.length
                        : 0
                    }
                  >
                    <img
                      src={Basket_Icon}
                      width="20px"
                      height="20px"
                      className="headerLinkIcons"
                      alt=""
                    />
                  </CustomizedBadges>
                </SimpleTooltips>
              </div>

              {/* Notification Module */}
              {Homepage ? (
                ""
              ) : (
                <div className="col-auto d-flex align-items-center">
                  <Wrapper>
                    <CustomizedMenus
                      handleHover={this.handleHover}
                      onClose={this.handleHoverClose}
                      menuLabel={
                        <img
                          src={NOTIFICATION}
                          className="headerLinkIcons"
                          height="20"
                          width="20"
                          alt=""
                        />
                      }
                    >
                      <UserNotification
                        locale={locale}
                        Notification={Notification}
                        handleNotification={this.props.handleNotification}
                      />
                    </CustomizedMenus>
                  </Wrapper>
                </div>
              )}

              {/* User Profile Module */}
              <div className="col-auto mr-2">
                {userProfileData ? (
                  !isUserActive(userProfileData.status) ? (
                    <a>
                      <CustomizedBadges badgeContent={0}>
                        <img
                          src={
                            (userProfileData && userProfileData.profilePic) ||
                            PROFILE_PLACE_HOLDER
                          }
                          height="24"
                          alt=""
                        />
                      </CustomizedBadges>
                    </a>
                  ) : (
                    <a className="">
                      <Wrapper>
                        <CustomizedMenus
                          handleHover={this.handleHover}
                          onClose={this.handleHoverClose}
                          menuLabel={
                            <img
                              src={
                                (userProfileData &&
                                  userProfileData.profilePic) ||
                                PROFILE_PLACE_HOLDER
                              }
                              className="user_profile"
                              alt=""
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
              </div>
            </div>
          </div>
        </div>

        <Authmodals onRef={(ref) => (this.AuthRef = ref)} />

        <AccountVerification onRef={(ref) => (this.AccountVerfiy = ref)} />

        {/* location Module Drawer */}
        <Drawer
          open={this.state.LocationAddress}
          onClose={this.handleDrawerClose}
        >
          <LocationDrawer
            onClose={this.handleDrawerClose}
            userAddress={this.props.userAddress}
            // data={this.props.data}
            updateUsernewAddress={this.props.updateUsernewAddress}
            handleUserAddress={this.props.handleUserAddress}
          />
        </Drawer>

        {/* Cart Drawer Module */}
        <CartDrawer open={this.state.cartOpen} onClose={this.handleCart}>
          <CartIndex
            myCart={this.props.myCart}
            onClose={this.handleCart}
            cartProducts={cartProducts}
          />
        </CartDrawer>

        <style jsx>
          {`
            :globle(.searchBarDiv .searchSuggestionBoxPharma) {
              left: ${searchBarCssObject
                ? searchBarCssObject.left + "px"
                : "27%"};
              width: ${searchBarCssObject
                ? searchBarCssObject.width + "px"
                : "36vw"};
            }
            .searchBox {
              width: 95%;
              position: relative;
            }

            .searchBox :global(input) {
              width: 95% !important;
              background: ${GREY_VARIANT_2};
              border: none;
              box-shadow: none;
              font-size: 12px;
              height: 35px;
              border-radius: 0;
              font-weight: 100;
            }

            .searchBox :global(.search_icon) {
              position: absolute;
              right: 25px;
              background: rgb(255, 205, 0) !important;
            }

            .mainNav {
              position: fixed;
              width: 100%;
              background: #fff;
              z-index: 999;
              top: 0;
              left: 0;
              box-shadow: 0 1px 7px 0 rgba(0, 0, 0, 0.16);
            }

            :global(.bg_color > div > button) {
              background-color: #fff !important;
            }

            .storeImage {
              border-radius: 50%;
              width: 50px;
              height: 50px;
            }

            .lan_spacing {
              border-left: 1px solid #dee2e6 !important;
              padding: 0px 25px;
            }

            .user_profile {
              border-radius: 50%;
              height: 40px;
              width: 40px;
            }

            .headericon {
              width: 115px;
              cursor: pointer;
            }

            .headericon:hover {
              transform: scale(1.05);
              transition: 0.3s;
              cursor: pointer;
            }

            .colWidth {
              cursor: pointer;
              box-shadow: rgba(0, 0, 0, 0.16) 1px 3px 6px 1px;
              height: 33px;
              // font-weight: 500;
              color: black;
              border-radius: 12px !important;
              // max-width:180px !important;
            }
            .langaugeModel {
              position: absolute;
              transform: translate3d(-102px, 35px, 0px);
              top: 0px;
              left: 0px;
              will-change: transform;
              z-index: 1000;
              float: left;
              min-width: 280px;
              padding: 0.5rem 0;
              margin: 0.125rem 0 0;
              font-size: 1rem;
              color: #212529;
              text-align: left;
              list-style: none;
              background-color: #fff;
              background-clip: padding-box;
              border: 1px solid rgba(0, 0, 0, 0.15);
              border-radius: 0.25rem;
            }

            .locationBtn {
              background-color: #ffff;
              box-shadow: 1px 3px 6px 1px #00000029;
              border-radius: 13px !important;
              padding: 6px 12px !important;
              font-size: 14px !important;
              color: #333333;
              overflow: hidden;
              text-overflow: ellipsis;
              white-space: nowrap;
              width: 250px;
            }
            .langBtn {
              background-color: #ffff;
              box-shadow: 1px 3px 6px 1px #00000029;
              border-radius: 12px !important;
              width: fit-content;
              padding: 6px 12px !important;
              font-size: 14px !important;

              color: #333333;
            }

            .loginBtn {
              background-color: ${THEME_COLOR};
              color: ${WHITE_COLOR};
              font-size: 13px !important;
              border-radius: 12px !important;
              padding: 5px 25px !important;
            }

            .menuLogo {
              cursor: pointer;
            }
            .dropdownText {
              white-space: nowrap;
              width: 50px;
              overflow: hidden;
              text-overflow: ellipsis;
            }
            .locationIcon {
              padding-right: 6px;
            }
            .cursor {
              cursor: pointer !important;
            }
            .cityDropdown {
              top: 47px !important;
            }
            ::placeholder {
              color: #9faab7 !important;
              opacity: 0.8 !important;
              font-size: 14px !important;
            }
            :-ms-input-placeholder {
              color: #9faab7 !important;
              font-size: 14px !important;
              opacity: 0.8 !important;
            }
            ::-ms-input-placeholder {
              color: #9faab7 !important;
              font-size: 14px !important;
              opacity: 0.8 !important;
            }
            .langIcon {
              padding-right: 4px;
            }
            .cartdes {
              padding-left: 5px;
              font-size: 14px;
              font-family: ${FONT_FAMILY};
            }
            .location {
              overflow: hidden;
              display: -webkit-box;
              -webkit-line-clamp: 1;
              -webkit-box-orient: vertical;
            }
          `}
        </style>
      </Wrapper>
    );
  }
}

const mapStateToProp = (state) => {
  return {
    userProfileData: state.userProfileData,
    locale: state.locale,
    selectedLang: state.selectedLang,
    myCart: state.myCart,
  };
};

export default connect(mapStateToProp)(Header);
