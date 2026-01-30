import React from "react";
import _JSXStyle from "styled-jsx/style";
import dynamic from "next/dynamic";
import { connect } from "react-redux";
import Router from "next/router";
// Scss

// ReUse Components
import CustomizedBadges from "../../components/badge/custom-badge";
const CartDrawer = dynamic(() => import("../../components/Drawer/Drawer"),{ ssr: false });
const CartIndex = dynamic(() => import("../../containers/cart/Cart-Drawer"),{ ssr: false });
const NewAddAddress = dynamic(() => import("../checkout/new-address"),{ ssr: false });
const EcomNewHeader = dynamic(() => import("./Ecom-header"));
const UserNotification = dynamic(() => import("../menus/user-notification"),{ ssr: false });
const UserFavorites = dynamic(() => import("../menus/user-favourite"),{ ssr: false });
const UserRecentview = dynamic(() => import("../menus/user-recentview"),{ ssr: false });
const UserProfileMenu = dynamic(() => import("../menus/user-profile"),{ ssr: false });
const LanguageSelector = dynamic(() => import("../language-selector/language-selector"),{ ssr: false });
const Model = dynamic(() => import("../../components/model/model"),{ ssr: false });
// Containers
import Wrapper from "../../hoc/wrapper";
import SearchBox from "../search-box/search-box";
import Authmodals from "../authmodals/index";
import AccountVerification from "../dialogs/account-verification";

// Imported Components
import CustomMenus from "../../components/menu/custom-menu";
import { attachListener, removeListener } from "../../lib/eventManagement";
import { SCROLL } from "../../listeners/listener";
import { isUserLoggedIn } from "../../lib/user-actions/isUserLoggedIn";

// Services Components
import { getUserProfile } from "../../redux/actions/profile/profile";
import { isUserActive } from "../../lib/user-actions/checkUserStatus";
import { getCartAction } from "../../redux/actions/cart/cart";
import { getCookie, getLocalStorage } from "../../lib/session";
import { addressDefaulyKey } from "../../redux/actions/deliveryFees/deliveryFees";
import { NOTIFICATION_COUNT } from "../../redux/actions/actionTypes";
import Icon from "../../components/icon/Icon";
import { getFullName } from "../../lib/language/getLanguageFullName";

// Img Components
import {
  WHITE_COLOR,
  GREY_VARIANT_2,
  BLACK_COLOR,
  THEME_COLOR,
  LARGE_SIZE,
  Header_Bell,
  Header_Bag,
  Header_Eye,
  Header_Heart,
  Header_Profile,
  website_logo,
  Chevron_Left,
  newHeaderArrowIcon,
  CDN_IMAGE,
  FONT_FAMILY_LIGHT,
  FONT_FAMILY,
} from "../../lib/config";
class Header extends React.Component {
  constructor(props){
    super(props)
    this.state = {
    open: false,
    Notification: [],
    from: 0,
    to: 5,
    left: false,
    isLoad: false,
    isLoadCurrency: false,
    cartOpen: false,
    loading: false,
    isLoaded: false,
    page: 1,
    menuLoading: false,
    // signUpPayload: {},
    favLoading: false,
    selectedIcon: "",
    showbg: false,
    isAddressModel: false,
    currentLat: 59.95,
    currentLong: 30.33,
    modelScreen: 0,
    IpDetectCountry: [],
    notificationCount: 0,
  };
  }
  handleModelScreen = () => {
    this.setState({ modelScreen: 1 })
  }

  componentDidMount = () => {
    const { geolocation, permissions} = window?.navigator;

    if (geolocation && permissions) {
      permissions?.query({ name: "geolocation" })
        .then((result) => {
          result.onchange = () =>  {
            if (result.state === "granted") {
               this.handleIpLocation()
              //If granted then you can directly call your function here
            } else if (result.state === "denied") {
              //If denied then you have to show instructions to enable location
            }
          };
        });
    } 

    const countryObj = JSON.parse(getLocalStorage("countryHeaderObj"))
    this.setState({
      isLoaded: true,
      google: window.google,
      IpDetectCountry: countryObj ? countryObj.IpDetectCountry : [{
        long_name: "United Arab Emirates",
        short_name: getCookie("countryCode") || 'AE',
        types: ["country", "political"]
      }],
      latitude: countryObj && countryObj.latitude,
      longitude: countryObj && countryObj.longitude,
    });
    
    attachListener(window, SCROLL, this.handleHeaderScroll);
    if (getCookie('uid')) this.props.dispatch(getUserProfile()); // Get Profile API Call
    if (!this.props.myCart || !this.props.cartProducts) this.props.dispatch(getCartAction()); // Get Cart Action
    this.handleNotificationCount();
  };

  handleNotificationCount = async () => {
    if(!this.props.notificationCount){
      const notificationService = await import("../../services/homeApis");
      isUserLoggedIn() && notificationService.getCount().then((res) => {
        this.props.dispatch({type: NOTIFICATION_COUNT, data: res.data.unreadNotificationCount})
        this.setState({
          notificationCount: res.data.unreadNotificationCount
        });
      }).catch((err) => {});
    } else {
      this.setState({
        notificationCount: this.props.unreadNotificationCount
      });
    }
  }  

  // Location Address API Call from IP
  handleGetIpLocation = async (latitude, longitude) => {
    // navigator.geolocation.getCurrentPosition((position) => {
      const Geocode = (await import("react-geocode")).default;
        Geocode.fromLatLng(latitude, longitude)
          .then((response) => {
            const responseObj = response.results[0]
            const addressComponentsObj = responseObj.address_components;

            const countryObj = addressComponentsObj.filter((data) => (
              data.types.find((objName) => objName == "country")
            ));
            this.setState(
              {
                IpDetectCountry: countryObj,
                latitude: latitude,
                longitude: longitude
              }
            );
          })
          .catch((err) => {

          });
    //   },
    // );
  };

  handleIpLocation = () => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        this.setState(
          {
            currentLat: position.coords.latitude,
            currentLong: position.coords.longitude
          }, () => this.handleGetIpLocation(this.state.currentLat, this.state.currentLong)
        );
      },
    );
  };

  // Function to open a Model
  handleClickOpen = () => {
    this.handleAuthOpen();
  };
  handleSignOpen = () => {
    this.AuthRef.openSignUpModal();
  };

  handleSignClose = () => {
    this.AuthRef.closeSignUpModal();
  };
  // Function to close a Model
  handleClose = () => {
    this.setState({ open: false });
  };

  // Function to open a Model
  handleAuthOpen = () => {
    this.AuthRef.openAuthmodal();
  };

  // Function to close a Model
  handleAuthClose = () => {
    this.AuthRef.closeAuthmodal();
  };

  accountVerfiyHandler = () => {
    this.AccountVerfiy.openmodal();
  };

  // On Scroll add Shadow
  handleHeaderScroll = () => {
    let header = document.getElementById("header-nav");

    if (header) {
      if (window.scrollY > 100) {
        header.classList ? header.classList.add("ecomheader-shadow") : "";
      } else {
        header.classList ? header.classList.remove("ecomheader-shadow") : "";
      }
    }
  };

  componentWillUnmount = () => {
    removeListener(window, SCROLL, this.handleHeaderScroll);
  };

  // Function to get Address
  handleUserAddress = async () => {
    const addressService = await import("../../services/address");
    addressService.getAddress()
      .then((data) => {
        this.setState({
          UserAddress:
            data && data.data && data.data.data ? data.data.data : [],
          addressLength:
            data && data.data && data.data.data ? data.data.data.length : [],
          addressLoad: false,
        }, () => {
          let DefaultAddress =
            this.state.UserAddress && this.state.UserAddress.length > 0
              ? this.state.UserAddress.find((address, index) => {
                return address.default ? address : null;
              })
              : "";
  
          this.setState(
            {
              addressid: DefaultAddress._id,
              selectedAddress: DefaultAddress,
            },
            () => {
              this.props.dispatch(addressDefaulyKey(this.state.addressid)); // Address Default Key
              // this.handleOrder();
            }
          );
        });

      })
      .catch((err) => {
        this.setState({
          UserAddress: [],
          addressLoad: false,
        });
      });
  };

  handleOpenDrawer = () => {
    this.setState({
      left: true,
    });
  };

  handleAddress = () => {
    this.setState({
      modelScreen: 0
    })
  }
  handleAddressModel = () => {
    this.setState({ isAddressModel: !this.state.isAddressModel })
  }

  handleCloseDrawer = () => {
    this.setState({
      left: false,
    });
  };

  // Toggle Module
  handleLangDrawer = (name) => {
    if (name == "Currency") {
      this.setState({
        isLoadCurrency: !this.state.isLoadCurrency,
        isLoad: false,
        showbg: this.state.isLoadCurrency ? false : true,
      });
    } else {
      this.setState({
        isLoad: !this.state.isLoad,
        isLoadCurrency: false,
        showbg: this.state.isLoad ? false : true,
      });
    }
  };

  // Go back Home Scrren
  handleIcon = () => {
    Router.push('/');
    // window.location.href = "/";
  };

  // function for saved address
  updateUsernewAddress = (otherData) => {
    this.setState({
      AddressInfoPayload: { ...otherData },
    });
  };

  // Open / Close Cart Drawer Module
  handleCart = () => {
    // Router.push("/cart");
    this.setState({ cartOpen: !this.state.cartOpen });
  };
  handleGetAddressFromMap = (address) => {
    this.setState({ MapData: address })
  }
  render() {
    const {
      userProfileData,
      cartProducts,
      slugData,
      locale,
      selectedLang,
      newEcom,
      tabwidth,
      menu,
      BlogPage,
    } = this.props;
    const { isLoaded } = this.state;

          return (
            <Wrapper>
              <div className={newEcom ? "ecomsticky-navbar" : ""}>
                {/* New Ecom Offer Banner Module */}
                {/* {!staticPage && newEcom && (
                  <EcomOfferHeader
                    ecomheader={ecomheader}
                    handleClickOpen={this.handleClickOpen}
                    userProfileData={userProfileData}
                    handleSignOpen={this.handleSignOpen}
                  />
                )} */}

                {/* Navbar Module */}
                {/* Portrait Mode Tablet New E-Com Flow Check */}
                {tabwidth < LARGE_SIZE ? (
                  <EcomNewHeader
                    handleCart={this.handleCart}
                    isLoaded={isLoaded}
                    cartProducts={cartProducts}
                    locale={locale}
                    newEcom={newEcom}
                    menu={menu}
                    userProfileData={userProfileData}
                  />
                ) : (
                  <div className={newEcom ? "col-12  px-0 bg-white headerMainSection" : "headerMainSection"}>
                    <div className="container">
                      <nav
                        className={`navbar navbar-expand-lg navbar-light ${BlogPage ? "d-flex justify-content-center" : ""
                          }`}
                        id="header-nav"
                      >
                        <a
                          className={`navbar-brand ${newEcom ? "ecomLogoText" : "onlyLogoText"
                            }`}
                        >
                          <img
                            src={website_logo}
                            className={"ecom_icon mobile-site-logo"}
                            width="100%"
                            height="100%"
                            onClick={this.handleIcon}
                            alt=""
                          />
                        </a>

                        <div className="row m-0 collapse navbar-collapse">
                          {/* <div className="d-flex col-auto pr-2 pl-2 mainLocationSection" onClick={this.handleAddressModel}>
                            {this.state.IpDetectCountry &&  this.state.IpDetectCountry[0] && 
                              <div className="position-relative" style={{width:"2em"}}>
                                <ReactCountryFlag
                                  className="emojiFlag"
                                  countryCode={this.state.IpDetectCountry && this.state.IpDetectCountry[0].short_name}
                                  svg
                                  cdnUrl="https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.4.3/flags/1x1/"
                                  cdnSuffix="svg"
                                  title="US"
                                  style={{
                                    width: '2em',
                                    height: '2em',
                                    position: "absolute",
                                    top:"50%",
                                    left:"50%",
                                    transform: "translate(-50%, -50%)"
                                }}
                                />
                              </div>
                              }
                            <div className="deliver-cont">
                              <div className="DeliverTo">
                                <p className="DeliverToText">Deliver To</p>
                                <p>
                                  <img
                                      src={newHeaderArrowIcon}
                                      className="ml-2"
                                      width="10px"
                                      style={{
                                      }}
                                  />  
                                </p>
                              </div>
                              <div className="countryName">{getCookie("cityName") ? getCookie("cityName") : getCookie("countryName") ? getCookie("countryName")  : 'dubai'} 
                              </div>
                            </div>
                          </div> */}
                          {/* Search-bar Module */}
                          {this.props.profileMenu ? (
                            <p
                              className="m-0 px-3"
                              style={{
                                fontSize: "15px",
                                fontWeight: "500",
                                color: "white"
                              }}
                            >
                              Customer Dashboard
                            </p>
                          ) : (
                            <div className="col homeSearchBox">
                              <SearchBox
                                slugData={slugData}
                                newEcom={newEcom}
                              />
                            </div>
                          )}

                          {/* Right Side Menu Module */}
                          <div className="headerLinksContainer">
                            <ul className="navbar-nav col-auto pr-0 ml-auto mt-2 mt-lg-0 headerLinks">
                                <li className="mr-2 lang_supportmain as">
                                    <div className="lngBtnSec">
                                      <div className="dropdown">

                                        <CustomMenus
                                          menuLabel={
                                            <button
                                              type="button"
                                              className="btn btn-default langBtn dropdown-toggle"
                                            >
                                              <span className="d-flex align-items-center">
                                                <img
                                                  src={CDN_IMAGE + "flag.svg"}
                                                  width ={19}
                                                  className="mr-1 external_width"
                                                  alt=""
                                                />
                                                <span className="lang_font">
                                                  {getFullName(
                                                    selectedLang || DEFAULT_LANGUAGE
                                                  )}
                                                </span>
                                              </span>
                                            </button>
                                          }
                                        >
                                          <LanguageSelector />
                                        </CustomMenus>
                                      </div>
                                    </div>
                                </li>

                                {/* Language Change Module */}

                                  {/* Profile Menu Module */}
                                  <li className="nav-item profileName">
                                    {userProfileData ? (
                                      !isUserActive(userProfileData.status) ? (
                                        <div
                                          onClick={this.accountVerfiyHandler}
                                        >
                                          <CustomizedBadges badgeContent={0}>
                                            <Icon 
                                              icon={`${Header_Profile}#headerprofile`}
                                              size="20px"
                                              alt="UserProfile"
                                              hoverColor="var(--theme-color)"
                                              viewBox="0 0 28.81 28.81"
                                            />
                                          </CustomizedBadges>
                                        </div>
                                      ) : (
                                          <Wrapper>
                                            <CustomMenus
                                              menuLabel={
                                                <Wrapper>
                                                  <Icon 
                                                    icon={`${Header_Profile}#headerprofile`}
                                                    size="20px"
                                                    alt="UserProfile"
                                                    hoverColor="var(--theme-color)"
                                                    viewBox="0 0 28.81 28.81"
                                                  />
                                                  <img
                                                    src={Chevron_Left}
                                                    className="ml-2"
                                                    width="4px"
                                                    style={{
                                                      transform: "rotate(90deg)",
                                                    }}
                                                    alt=""
                                                  />
                                                </Wrapper>
                                              }
                                            >
                                              <UserProfileMenu
                                                locale={locale}
                                                userProfileData={userProfileData}
                                              />
                                            </CustomMenus>
                                          </Wrapper>
                                      )
                                    ) : (
                                      <CustomizedBadges>
                                        <div className="d-flex align-items-center pr-2 mr-1 pl-2">
                                          <Icon 
                                              icon={`${Header_Profile}#headerprofile`}
                                              onClick={this.handleClickOpen}
                                              size="20px"
                                              alt="UserProfile"
                                              hoverColor="var(--theme-color)"
                                              viewBox="0 0 28.81 28.81"
                                          />
                                        </div>
                                      </CustomizedBadges>
                                    )}
                                  </li>

                                  {/* Eye Module */}
                                  <li className="nav-item bg_color eyeModule">
                                      <CustomMenus
                                        menuLabel={
                                        <Icon
                                            icon={`${Header_Eye}#headereye`}
                                            size={20}
                                            alt="RecentView"
                                            hoverColor={"var(--theme-color)"}
                                            viewBox="0 0 28.81 28.81"
                                          />}
                                        >
                                          <UserRecentview />
                                      </CustomMenus>
                                  </li>

                                  {/* Heart Module */}
                                  {isUserLoggedIn() ? (
                                    <li className="nav-item bg_color cursorPointer"> 
                                      <CustomMenus
                                        menuLabel={
                                          <Icon 
                                            icon={`${Header_Heart}#headerheart`}
                                            size="20px"
                                            alt="Favourite"
                                            class="cursor-pointer"
                                            hoverColor="var(--theme-color)"
                                            viewBox="0 0 31.188 28.44"
                                          />
                                        }
                                      >
                                        <UserFavorites />
                                      </CustomMenus>
                                    </li> ) : (
                                    <li className="nav-item bg_color px-2 cursorPointer">
                                      <div className="button_padding">
                                            <Icon 
                                              icon={`${Header_Heart}#headerheart`}
                                              size="20px"
                                              alt="Favourite"
                                              onClick={this.handleAuthOpen}
                                              class="cursor-pointer"
                                              hoverColor="var(--theme-color)"
                                              
                                        style={{ margin: "0px 14px 0px 14px" }}s
                                            />
                                          </div>
                                    </li>
                                    )}

                                    
                                  {/* Notification Module */}                          
                                  {isUserLoggedIn() ? (
                                    <li className="nav-item bg_color cursorPointer bellIcon">
                                      <CustomMenus         
                                        menuLabel={
                                          <CustomizedBadges
                                            badgeContent={
                                              this.state.notificationCount &&
                                                this.state.notificationCount > 0
                                                ? this.state.notificationCount
                                                : 0
                                            }
                                          >
                                            <Icon icon={`${Header_Bell}#headeralrem`} size="20px" alt="Notification" hoverColor="var(--theme-color)" />
                                          </CustomizedBadges>
                                        }
                                        left="47%"
                                      >
                                        <UserNotification />
                                      </CustomMenus>
                                    </li>
                                  ) : (
                                    <li className="nav-item bg_color cursorPointer pr-2">      
                                      <div className="button_padding">
                                        <Icon icon={`${Header_Bell}#headeralrem`} size="20px" alt="Notification" hoverColor="var(--theme-color)" onClick={this.handleAuthOpen} 
                                        
                                        style={{ margin: "0px 18px" }}/>
                                      </div>   
                                    </li>
                                  )}
                                  
                                    
                                  {/* Cart Module */}
                                  <li
                                    className="nav-item pr-3"
                                    onClick={this.handleCart}
                                  >
                                    <CustomizedBadges
                                      badgeContent={
                                        cartProducts &&
                                          cartProducts.length > 0
                                          ? cartProducts.length
                                          : 0
                                      }
                                    >
                                      <Icon
                                        icon={`${Header_Bag}#headerbag`}
                                        hoverColor="var(--theme-color)"
                                        size={20}
                                        alt="CartIcon"
                                        class=" cursor-pointer"
                                        viewBox="0 0 28.844 28.633"
                                      />
                                    </CustomizedBadges>  
                                </li>
                              </ul>
                          </div>
                        </div>
                      </nav>
                    </div>
                  </div>
                )}
              </div>

              {/* Show Bg Color */}
              {this.state.showbg ? (
                <div
                  style={{
                    background: "rgba(0,0,0,0.4)",
                    position: "fixed",
                    height: "100%",
                    width: "100%",
                    top: "0",
                    zIndex: 1,
                  }}
                ></div>
              ) : (
                ""
              )}

              {/* Login Auth Model */}
              <Authmodals onRef={(ref) => (this.AuthRef = ref)} />

              {/* Account Verification Module */}
              <AccountVerification
                onRef={(ref) => (this.AccountVerfiy = ref)}
              />

              {/* Cart Drawer Module */}
              {this.state.cartOpen && <CartDrawer open={this.state.cartOpen} onClose={this.handleCart}>
                <CartIndex
                  myCart={this.props.myCart}
                  onClose={this.handleCart}
                  cartProducts={cartProducts}
                />
              </CartDrawer>}

              {/* add address Dialog */}
              {this.state.isAddressModel && <Model open={this.state.isAddressModel} onClose={this.handleAddressModel}>
                <NewAddAddress
                  handleGetIpLocation={this.handleGetIpLocation}
                  longitude={this.state.longitude}
                  latitude={this.state.latitude}
                  handleAddressModel={this.handleAddressModel}
                  handleUserAddress={this.handleUserAddress}
                  header={true}
                />
              </Model>}

              <style jsx>{`
              :global(.eyeModule .MuiButton-root){
                padding: 0;
                margin: 6px 0px 6px 0px!important;
              }
              :global(.emojiFlag){
                bottom: 14%;
              }
              @media screen and (max-width:  1200px) and (orientation: landscape) { 
                :global(.emojiFlag){
                  bottom: 0%;
                }
              }
              :global(.MuiBox-root){
                margin: 0 8px !important;
              }
              .titleSection{
                font-size: 18px;
                // font-weight: 800;
                font-family: ${FONT_FAMILY};
              }
              .closeIcon{

              }
              .subTitle{
                color: #B6B8CE;
                font-family: ${FONT_FAMILY};
              }
              .activeCircle{
                border: 1px solid ${THEME_COLOR};
                height: 20px;
                width: 20px;
                display: flex;
                align-items: center;
                justify-content: center;
                border-radius: 33px;
                background: ${THEME_COLOR};
                color: #2F2F2F;
                padding-top: 2px;
              }
              .headerSectoin{
                width: 600px;
              }
              .circleType{
                border: 1px solid ${THEME_COLOR};
                height: 20px;
                width: 20px;
                display: flex;
                align-items: center;
                justify-content: center;
                border-radius: 33px;
                background: white;
                color: ${THEME_COLOR};
              }

                .header_spacingCart {
                  padding: 5px 15px;
                  margin: 0;
                }

                .deliver-cont{
                  padding-left: 0.5rem!important;
                }

                .DeliverTo{
                  display: flex;
                  height: 15px;
                  font-size: 12px;
                  color: #000;
                }

                .countryName{
                  font-size: 15px;
                  color: #000;
                  white-space: nowrap;
                  //font-weight: 900;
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
                .Meola_care {
                  width: 150px;
                  background: rgb(247, 248, 255);
                  display: flex;
                  height: 35px;
                  align-items: center;
                  border-radius: 24px;
                  justify-content: center;
                  font-size: 13px;
                  //font-weight: 700;
                  cursor: pointer;
                }
                .close_drawer > div input {
                  padding: 5px 12px !important;
                  margin-top: 15px !important;
                  height: 50px !important;
                }

                :global(.user_profile) {
                  border-radius: 50%;
                  height: 40px;
                  width: 40px;
                }

                .colWidth {
                  cursor: pointer;
                  box-shadow: rgba(0, 0, 0, 0.16) 1px 3px 6px 1px;
                  height: 33px;
                  // font-weight: 500;
                  color: black;
                  border-radius: 12px !important;
                }

                .langBtn {
                  background-color: white;
                  width: fit-content;
                  color: rgb(51, 51, 51);
                  font-size: 14px !important;
                  border-radius: 12px !important;
                  padding: 5px 12px !important;
                  display: flex;
                  align-items: center;
                }

                .btn.focus,
                .btn:focus {
                  outline: 0;
                  box-shadow: none;
                }

                .langIcon {
                  padding-right: 4px;
                }

                .addressList {
                  z-index: 9;
                  padding-top: 8px;
                  cursor: pointer;
                }

                .cursorPointer{
                  cursor: pointer;
                }
                .drawerHeader {
                  position: sticky;
                  background: #fff;
                  padding-bottom: 10px;
                  z-index: 999;
                  top: 0;
                  box-shadow: 0 2px 4px 0 #e9e9eb;
                }

                :global(.headericon) {
                  cursor: pointer;
                  width: 115px;
                }

                .ecom_icon {
                  cursor: pointer;
                  width: 120px;
                  margin-right: 30px;
                  margin-left: 30px;
                }

                :global(.flag_icon){
                  width: 27px;
                  height: 17px;
                }

                .mainLocationSection{
                  cursor: pointer;
                }

                :global(.meatyicon) {
                  cursor: pointer;
                  width: 60px;
                }

                :global(.cannabisicon) {
                  padding: 5px 15px;
                  width: 100px;
                  cursor: pointer;
                }

                .headericon:hover, .ecom_icon:hover, .cannabisicon:hover, .meatyicon:hover {
                  transform: scale(1.05);
                  transition: 0.3s;
                  cursor: pointer;
                }

                .block_req {
                  background: ${THEME_COLOR};
                  color: #fff;
                  text-align: left;
                  padding: 10px;
                  font-size: 12px;
                }

                :global(.bg_color > a > div > button) {
                  background: white !important;
                }
                // :global(.bg_color > a > div > button:hover) {
                //   background: ${THEME_COLOR} !important;
                // }
                // :global(.bg_color > a > div > button:focus) {
                //   background: ${THEME_COLOR} !important;
                // }
                // :global(.bg_color > a > div > button:active) {
                //   background: ${THEME_COLOR} !important;
                // }
                :global(.close_drawer > div input) {
                  padding: 5px 12px !important;
                  margin-top: 15px !important;
                  height: 50px !important;
                }

                .loginBtn {
                  background-color: ${THEME_COLOR};
                  color: ${WHITE_COLOR};
                  font-size: 13px !important;
                  border-radius: 12px !important;
                  padding: 6px 25px !important;
                }

                .newuser_location {
                  border: 1px solid #bbb;
                  padding: 7px;
                  cursor: pointer;
                }

                .close_icon {
                  cursor: pointer;
                }

                .Search {
                  margin: 0;
                  color: #000;
                  font-size: 15px;
                }

                .Search_gps {
                  font-size: 12px;
                }

                .user_location i {
                  font-size: 13px;
                  padding-top: 4px;
                }

                .close_drawer {
                  padding-top: 30px;
                }

                .close_drawer img {
                  width: 15px;
                  margin-bottom: 20px;
                  cursor: pointer;
                }

                .location_drawer {
                  width: 500px;
                }

                .user_location p {
                  margin: 0;
                  font-size: 14px;
                  padding-left: 10px;
                }

                .lang_font {
                  // font-weight: 500;
                  font-size: 13px;
                  color: black;
                }

                .dropdown-toggle:after{
                  color: black;
                }

                :global(.locationSearchBox input) {
                  width: 100% !important;
                  font-size: 14px !important;
                }

                .main_location {
                  margin: 0;
                  height: 33px;
                  // font-weight: 500;
                  align-items: center;
                  justify-content: center;
                  width: auto;
                  box-shadow: rgba(0, 0, 0, 0.16) 1px 3px 6px 1px;
                  border-radius: 12px;
                  cursor: pointer;
                }

                .location_model {
                  width: 500px;
                  height: 360px;
                }

                .no_location {
                  position: absolute;
                  left: 0;
                  bottom: -30px;
                }

                .nofound {
                  color: red;
                  font-size: 14px;
                  padding-top: 10px;
                  margin: 0;
                }

                .no_location h6 {
                  //font-weight: 600;
                  margin-bottom: 10px;
                  color: ${THEME_COLOR};
                }

                :global(.MuiDialog-paperWidthSm) {
                  max-width: inherit;
                }

                :global(.MuiDialog-paperScrollPaper) {
                  max-height: inherit;
                }

                .profile_menu {
                  color: #000;
                }

                .ecomheader-shadow {
                  // box-shadow: rgb(0 0 0 / 10%) 0px 10px 15px -4px,
                  //   rgb(0 0 0 / 5%) 0px 6px 6px -2px;
                }

                .onlyLogoText {
                  font-size: 16px;
                  min-width: 100px;
                  text-align: center;
                  margin-right: 20px;
                  margin-left: 15px;
                }

                .ecomLogoText {
                  font-size: 16px;
                  min-width: 100px;
                  text-align: center;
                }

                .profile_menu:hover {
                  text-decoration: none;
                }

                .navbar {
                  padding: 0;
                  height: 60px;
                }
                
                .headerMainSection{
                  background: white;
                  border-bottom: 1px solid #f4f4f4;
                }

                .navbar-brand {
                  margin-bottom: 0;
                }

                .ecomsticky-navbar {
                  position: fixed;
                  top: 0;
                  z-index: 99;
                  width: 100%;
                  // box-shadow: ${this.props.profileMenu
                  ? "rgb(0 0 0 / 16%) 0px 1px 7px 0px"
                  : ""};
                }

                .lang_supportmain {
                  width: auto;
                  justify-content: center;
                  visibility: hidden;
                }

                :global(.lang_supportmain > div > button) {
                  background: ${WHITE_COLOR} !important;
                  color: ${BLACK_COLOR} !important;
                }

                // .profileName {
                //   padding-right:${!userProfileData && `0rem`};
                //   overflow: hidden;
                //   white-space: nowrap;
                //   max-width: 90px;
                //   text-overflow: ellipsis;
                //   cursor: pointer;
                //   color: black;
                // }
                :global(.bellIcon > a > div > button) { 
                  padding-left: 7px;
                }
                :global(.profileName > a > div > button) {
                  background: transparent !important;
                  padding: 0;
                  color: ${BLACK_COLOR} !important;
                }
                :global(.profileName > a > div > button:hover) {
                  background: ${"transparent"} !important;
                }
                :global(.profileName > a > div > button:active) {
                  background: ${"transparent"} !important;
                }
                :global(.profileName > a > div > button:focus) {
                  background: ${"transparent"} !important;
                }
                :global(.profileName > a > div > button > span) {
                  width: 30px;
                }
                .lang_support {
                  border: 1px solid #9b9b9b33;
                  padding: 4px 8px;
                  font-size: 13px;
                  // font-weight: 500;
                  text-transform: uppercase;
                  display: flex;
                  align-items: center;
                  background: ${GREY_VARIANT_2};
                }

                .main_profile {
                  display: inline-block;
                  text-align: left;
                  top: 65px;
                  max-width: 100%;
                  background-color: white;
                  border: 0px none;
                  border-radius: 0px;
                  margin: 0px;
                  overflow-x: auto;
                  padding: 0px;
                  position: fixed;
                  right: 40px;
                  width: 12rem;
                }

                .headerLinksContainer{
                  min-width: ${isUserLoggedIn() ? '464px' : '451px'};
                }

                .headerLinks li {
                  display: flex;
                  align-items: center;
                  position: relative;
                  margin: 0px 1px;
                }

                .headerLinks li:last-child {
                  padding-left: 15px!important;
                  padding-right: 38px!important;
                }

                .headerLinks li :global(.MuiIconButton-root){
                  padding: 0;
                }

                .headerLinks li :global(.MuiBox-root){
                  margin: 0!important;
                }

                .headerLinks :global(.headerLinkIcons) {
                  cursor: pointer;
                }

                .profileMenuItems {
                  min-width: 80px;
                  display: flex;
                  align-items: center;
                }

                .User_menu {
                  text-align: left;
                  font-size: 14px;
                  padding: 8px 0;
                  // font-weight: 500;
                  padding-left: 15px;
                  text-transform: capitalize;
                }

                .border_main {
                  border-bottom: 1px solid #d5d5d5;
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

                // .Menu_bg {
                //   position: fixed;
                //   width: 100%;
                //   height: 100%;
                //   top: 58px;
                //   left: 0;
                //   right: 0;
                //   z-index: 999;
                //   background: 0px 2px 5px 0px rgba(61, 60, 61, 1);
                //   display: flex;
                //   justify-content: center;
                // }

                :global(.ant-dropdown) {
                  top: 60px !important;
                  position: fixed !important;
                }

                .DeliverToText{
                  white-space: nowrap;
                  font-family: ${FONT_FAMILY_LIGHT};
                }

               
              `}</style>
            </Wrapper>
          );
  }
}

const mapStateToProp = (state) => {
  return {
    notificationCount: state.notificationCount,
    userProfileData: state.userProfileData,
    myCart: state.myCart,
    cartProducts: state.cartProducts,
    locale: state.locale,
    selectedLang: state.selectedLang,
  };
};

export default connect(mapStateToProp)(Header);
