import React from "react";
import _JSXStyle from "styled-jsx/style";
import Router from "next/router";
import dynamic from "next/dynamic";

// Wrapper Components
import Wrapper from "../../hoc/wrapper";

// Material-UI Components
const SwipeableDrawer = dynamic(() => import("@material-ui/core/SwipeableDrawer"),{ ssr: false });

// Img && Color
import {
  Ecom_Cart,
  Ecom_NewSearch,
  WHITE_COLOR,
  PROFILE_PLACE_HOLDER,
  Ecom_User,
  Ecom_Menu,
  THEME_COLOR,
  USER_DUMMY,
  CROSS,
  website_logo,
  LOCATION_SEARCH,
  CHEVRON_DOWN_ICON,
  FONT_FAMILY,
  DEFAULT_COUNTRY
} from "../../lib/config";

// Imported Components
import Authmodals from "../authmodals";
import CustomizedBadges from "../../components/badge/custom-badge";
const SearchPage = dynamic(() => import("../../pages/search"));
const BottomDrawer = dynamic(() => import("../../components/Drawer/bottom-drawer"),{ ssr: false });
const MainDrawer = dynamic(() => import("../../components/Drawer/Drawer"),{ ssr: false });
const MobileLogin = dynamic(() => import("../../pages/user"));
const MobileProfile = dynamic(() => import("../../pages/profile"));
const NewAddAddress = dynamic(() => import("../checkout/new-address"));
const SwipeableSideDrawer = dynamic(() => import("./swipeable-side-drawer"),{ ssr: false });
const Drawer = dynamic(() => import("../../components/Drawer/rightDrawer"),{ ssr: false });
const DonrifaMainScreen = dynamic(() => import("../../components/donrifaMain/index"),{ ssr: false });

// Services Components
import { getCookie, setLocalStorage } from "../../lib/session";
import Image from "../../components/image/image";
import { SET_BRANDS_MENU_DATA } from "../../redux/actions/actionTypes";
import { connect } from "react-redux";
import { addressDefaulyKey } from "../../redux/actions/deliveryFees/deliveryFees";
import { isEmpty } from "lodash";

class EcomNewHeader extends React.Component {
  constructor(props) {
    super(props);
    this.myRefee = React.createRef();
    this.state = {
      isLocation: false,
      open: false,
      ecomMenu: false,
      ecomSearch: false,
      authDrawer: false,
      userProfile: false,
      from: 0,
      to: 20,
      search: "",
      brandloading: false,
      brandname: [],
      IpDetectCountry: [],
    };
  }

  //Open location Drawer
  handlelocation = () => {
    this.setState({ isLocation: !this.state.isLocation })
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
        const seletedCpuntry = {
          IpDetectCountry: countryObj,
          latitude: latitude,
          longitude: longitude
        }
        setLocalStorage("countryHeaderObj", JSON.stringify(seletedCpuntry && seletedCpuntry));
        this.setState({
          IpDetectCountry: countryObj,
          latitude: latitude,
          longitude: longitude
        });
      })
      .catch((err) => { });
  };


  // Function to get Address
  handleUserAddress = async () => {
    const addressService = await import("../../services/address");
    addressService.getAddress()
      .then((data) => {
        this.setState({
          UserAddress:
            data?.data?.data ? data?.data?.data : [],
          addressLength:
            data?.data?.data ? data?.data?.data.length : [],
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


  handleScroll = (e) => {
    let element = e.target;
    if (
      element.scrollHeight - (parseInt(element.scrollTop) + 1) <=
      element.clientHeight
    ) {
      this.setState({ from: this.state.from + 20, to: this.state.to + 20 })

      if (!this.state.brandloading) {
        this.getMoreBrands(this.state.from + 20, this.state.to + 20); // Get Brands API Call
      }
    }
  }

  getMoreBrands = async (from, to) => {
    // setBrandScroll(true);
    this.setState({
      brandloading: true,
    })
    return new Promise(async (res, rej) => {
      try {
        if (this.props.brandsMenu && this.props.brandsMenu.length > 0) {
          this.setState({
            brandname: [...this.state.brandname, ...this.props.brandsMenu.data?.brandData?.data],
            brandloading: false,
          })
        } else {
          const MenuServcies = await import("../../services/menu");
          MenuServcies.getBrandsMenu(from, to, this.state.search)
            .then((data) => {
              let res =
                data &&
                data.data &&
                data.data.brandData &&
                data.data.brandData.data;
              let mergebrands = [...this.state.brandname, ...res];
              this.props.dispatch({ type: SET_BRANDS_MENU_DATA, data: data })
              this.setState({

                brandname: mergebrands,
                brandloading: false,
              })

            })
            .catch((err) => {
              this.setState({
                brands: [],
                brandloading: false,
              })
            });
        }
      } catch (e) {
        rej();
      }
    });
  };

  // Toogle Drawer
  handleEcomMenu = () => {
    this.setState({
      ecomMenu: !this.state.ecomMenu,
    });
  };

  // Tablet View Search Module
  handleEcomSearch = () => {
    this.setState({
      ecomSearch: !this.state.ecomSearch,
    });
  };

  componentDidMount = () => {
    this.setState({ highLighted: window.location.pathname });
    isEmpty(getCookie("C_code")) ? this.openFalgModel() : ""
    //  attachListener(window, "scroll", this.handleScroll);
    // document.addEventListener(SCROLL, this.handleScroll);
  };

  // OpenFlag Drawer for Mobile
  openFalgModel = () => {
    this.setState({
      CountryDrawer: true
    })
  }

  // close country Drawer for Mobile
  closeFalgModel = () => {
    this.setState({
      CountryDrawer: false
    })
  }

  // Mobile Redirect to Cart
  handleMobileCart = () => {
    window.location.href = "/cart";
  };

  // Function to open a Model
  handleAuthOpen = () => {
    this.AuthRef.openAuthmodal();
  };

  // Function to close a Model
  handleAuthClose = () => {
    this.AuthRef.closeAuthmodal();
  };

  // Redirect to Profile Page
  handleProfile = () => {
    // this.setState({
    //   userProfile: !this.state.userProfile,
    // });
    Router.push("/profile");
  };

  // Open / Close Mobile View Login Drawer
  handleMobileLogin = () => {
    this.setState({
      authDrawer: !this.state.authDrawer,
    });
  };

  // Go to Home Page Router
  handleRoute = () => {
    Router.push("/");
  };

  render() {
    const {
      cartProducts,
      handleCart,
      menu,
      userProfileData,
      isMobile,
      loading,
      orderMobile,
      BuyAgain,
      locale
    } = this.props;

    return (
      <Wrapper>
        <div className="col-12 bg-white" >
          {isMobile ? (
            <div className="sticky_header">
              <div className="row align-items-center mainNavHeader" style={{ borderBottom: "1px solid #ddd" }}>
                <div className="col-3 d-flex align-items-center text-left ecom_profile">
                  <Image
                    src={Ecom_Menu}
                    alt="Ecom_Menu"
                    onClick={this.handleEcomMenu}
                    width="20px"
                    height="20px"
                    className="user_hamburger"
                    priority
                  />
                  {userProfileData ? (
                    <Image
                      alt="USER_DUMMY"
                      src={USER_DUMMY}
                      onClick={this.handleProfile}
                      className="ml-3 user_profile_image"
                      width="20px"
                      height="20px"
                      style={{ borderRadius: "50%" }}
                      priority
                    />
                  ) : (
                    <span onClick={this.handleMobileLogin} className="ml-3">
                      <Image alt="Ecom_User" src={Ecom_User} width="20px" height="20px" priority/>
                    </span>
                  )}
                </div>
                {BuyAgain ? (
                  <div className="col-6 text-center">
                    <h5 className="m-0">{locale?.BuyItAgain}</h5>
                  </div>
                ) : orderMobile ? (
                  <div className="col-6 text-center">
                    <h5 className="m-0">{locale?.myOrders}</h5>
                  </div>
                ) : (
                  <div
                    className="col-6 text-center "
                    onClick={this.handleRoute}
                  >
                    <Image
                      alt="website_logo"
                      src={website_logo}
                      className="ecom_icon mobile-site-logo"
                      width="125px"
                      height="80px"
                      priority
                    // height="auto"
                    />
                  </div>
                )}
                {!orderMobile && (
                  <div className="col-3 text-right d-flex justify-content-end">
                    <div onClick={this.handleEcomSearch} className="mr-3">
                      <Image
                        src={Ecom_NewSearch}
                        width="23px"
                        alt="Ecom_NewSearch"
                        height="23px"
                        className="user_search"
                        priority
                      />
                    </div>

                    {loading ? (
                      <div
                        className="ecom_mobilespacing"
                        onClick={this.handleMobileCart}
                      >
                        <>
                          <CustomizedBadges
                            badgeContent={
                              cartProducts?.length > 0
                                ? cartProducts.length
                                : 0
                            }
                          >
                            <Image
                              src={Ecom_Cart}
                              alt={'Ecom_Cart'}
                              width="20px"
                              height="20px"
                              className="headerLinkIcons"
                              priority
                            />
                          </CustomizedBadges>
                        </>
                      </div>
                    ) : (
                      ""
                    )}
                  </div>
                )}
              </div>
              {!this.props.fromOrder && (
                <Wrapper>
                  <div className="py-2 deliveryOption">
                    <div className="col-12 bg-black mobile-location  d-flex pl-0 pt-0" onClick={this.handlelocation}>
                      <div className="col-auto">
                        <Image
                          src={LOCATION_SEARCH}
                          // onClick={this.handlesearchlocation}
                          width="20px"
                          alt="LOCATION_SEARCH"
                          height="20px"
                          priority
                        />
                      </div>
                      <div className="col-auto pl-0 delivery-location d-flex align-items-center">
                        <p>{this.props.locale?.DeliverTo} - </p>
                        <p className="pl-1">{getCookie("C_name") || DEFAULT_COUNTRY}</p>
                        <p className="pl-1">
                          <Image alt="CHEVRON_DOWN_ICON" src={CHEVRON_DOWN_ICON} className="greyChevronIcon" priority/>
                        </p>
                      </div>
                    </div>
                  </div>
                </Wrapper>
              )}

              {this.state.isLocation && <Drawer open={this.state.isLocation} onClose={this.handlelocation}>
                <NewAddAddress
                  handlelocation={this.handlelocation}
                  handleUserAddress={this.handleUserAddress}
                  header={true}
                  handleAddressModel={this.handlelocation}
                  isMobile={isMobile}
                  handleGetIpLocation={this.handleGetIpLocation}
                  longitude={this.state.longitude}
                  latitude={this.state.latitude}
                />
              </Drawer>}
            </div>
          ) : (
            <div className="row align-items-center">
              <div className="col-4 text-left ecom_profile d-flex align-items-center">
                <Image
                  alt="Ecom_Menu"
                  src={Ecom_Menu}
                  onClick={this.handleEcomMenu}
                  width="20px"
                  height="20px"
                  priority
                />
                {userProfileData ? (
                  <Image
                    alt="userProfileData"
                    src={
                      (userProfileData && userProfileData.profilePic) ||
                      PROFILE_PLACE_HOLDER
                    }
                    onClick={this.handleProfile}
                    className="ml-4"
                    width="20px"
                    height="20px"
                    style={{ borderRadius: "50%" }}
                    priority
                  />
                ) : (
                  <span onClick={this.handleAuthOpen} className="ml-4">
                    <Image alt="Ecom_User" src={Ecom_User} width="20px" height="20px" priority />
                  </span>
                )}
              </div>
              <div className="col-4 text-center">
                <Image
                  alt="website_logo"
                  src={website_logo}
                  className="ecom_icon"
                  width="100%"
                  height="100%"
                  priority
                />
              </div>
              <div className="col-4 pr-0 text-right ecom_cart">
                <div className="row align-items-center">
                  <div className="col-8 pr-0">
                    <div onClick={this.handleEcomSearch}>
                      <Image
                        src={Ecom_NewSearch}
                        width="20px"
                        alt="Ecom_NewSearch"
                        height="20px"
                        priority
                      />
                    </div>
                  </div>
                  <div className="col-4 ecom_cart">
                    <div
                      className="nav-item cartData header_spacingCart"
                      onClick={handleCart}
                    >
                      <CustomizedBadges
                        badgeContent={
                          cartProducts && cartProducts.length > 0
                            ? cartProducts.length
                            : 0
                        }
                      >
                        <Image
                          src={Ecom_Cart}
                          className="headerLinkIcons"
                          alt="Ecom_Cart"
                          width="20px"
                          height="20px"
                          priority
                        />
                      </CustomizedBadges>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>


        {this.state.ecomMenu && <SwipeableDrawer
          open={this.state.ecomMenu}
          onClose={this.handleEcomMenu}
        >
          <SwipeableSideDrawer
            menu={menu}
            userProfileData={userProfileData}
            handleProfile={this.handleProfile}
            handleEcomMenu={this.handleEcomMenu}
            handleMobileLogin={this.handleMobileLogin}
            locale={locale}
          />
        </SwipeableDrawer>}


        {/* Search Drawer Module */}
        {this.state.ecomSearch && <BottomDrawer
          open={this.state.ecomSearch}
          onClose={this.handleEcomSearch}
        >
          <SearchPage
            isCalledAsComponent={true}
            onClose={this.handleEcomSearch}
          />
        </BottomDrawer>}

        {/* Profile Drawer Moudule */}
        {this.state.userProfile && <BottomDrawer
          open={this.state.userProfile}
          onClose={this.handleProfile}
        >
          <MobileProfile
            handleProfileClose={this.handleProfile}
            isMobileViewServer={true}
          />
        </BottomDrawer>}

        {/* Main Donrifa Drawer */}
        {this.state.CountryDrawer &&
          <MainDrawer
            onClose={this.openFalgModel}
            open={this.state.CountryDrawer}
            anchor="bottom"
          >
            <DonrifaMainScreen isMobile={true} onClose={this.closeFalgModel} open={this.openFalgModel} />
          </MainDrawer>}



        {/* Login Auth Model */}
        <Authmodals onRef={(ref) => (this.AuthRef = ref)} />

        {/* Login Mobile Module Drawer */}
        {this.state.authDrawer && <MainDrawer
          onClose={this.handleMobileLogin}
          open={this.state.authDrawer}
          anchor="bottom"
        >
          <MobileLogin
            isCalledAsComponent={true}
            onClose={this.handleMobileLogin}
            MobileClose={this.handleMobileLogin}
          />
        </MainDrawer>}

        <style jsx>{`

        @media (max-width: 1024px){
          .mobile-site-logo {
            height: 60px !important;
            object-fit: cover;
          }
        }
                .ecom_profile > i {
                  font-size: 19px;
                }
                .delivery-location p{
                  font-family: 'clanpro-medium';
                  font-family: ${FONT_FAMILY};
                  color: #000000;
                  margin: 0;
                }
                .signUpOption {
                  color: #fed414;
                }

                .main__section {
                  background: ${THEME_COLOR};
                }

                .userName {
                  color: #fff;
                }
               

                .deliveryOption{
                  background: #FFFFFF;
                }

                .closeBtn {
                  position: absolute;
                  right: 6px;
                  top: 6px;
                }

                .signUpTitle {
                  color: #fff;
                  text-align: center;
                  width: 80%;
                  margin: auto;
                }

                .brand_container {
                  height: 60vh;
                  display: flex;
                  justify-content: center;
                  align-items: center;
                }

                .brand_search input {
                  background: ${"#F7F8FF"};
                  border: 1px solid #f7f8ff;
                  height: 38px;
                  width: 100%;
                  padding: 0 10px;
                  padding-left: 35px;
                  border-radius: 20px;
                  font-size: 12px;
                }
                :global(.top_brands) {
                  background-image: linear-gradient(to right, ${THEME_COLOR}, white);
                }
                :global(.product_sale) {
                  font-size: 13px;
                  //font-weight: 600;

                  position: relative;
                  top: 5px;
                  animation: blinkingBackground 2s infinite;
                }
                @keyframes blinkingBackground {
                  0% {
                    color: #5cd9f7;
                  }
                  25% {
                    color: #ff5c7f;
                  }
                  50% {
                    color: #ffd36f;
                  }
                  75% {
                    color: #ff52e4;
                  }
                  85% {
                    color: #2ae2d4;
                  }
                  100% {
                    color: #60fa53;
                  }
                }
                .brand_search:focus {
                  outline: none;
                }

                .brand_scroll {
                  width: 80%;
                }

                .brandalpha_scroll {
                  width: 20%;
                  text-align: right;
                }

                .brand_list {
                  font-size: 14px;
                  text-transform: capitalize;
                  margin-bottom: 15px;
                }

                .active_brand_list {
                  color: ${THEME_COLOR} !important;
                  text-transform: uppercase;
                  // font-weight: 500;
                  font-size: 15px;
                }

                .brand_list a {
                  color: ${"#626262"};
                }

                .no_brand {
                  height: 60vh;
                  align-items: center;
                  display: flex;
                  justify-content: center;
                  font-size: 15px;
                }

                :global(.search_brandicon) {
                  position: absolute;
                  left: 28px;
                  top: 28px;
                  width: 15px;
                }

                :global([type="search"]::-webkit-search-cancel-button) {
                  -webkit-appearance: none;
                  appearance: none;
                  height: 10px;
                  width: 10px;
                  background-image: url(${CROSS});
                  background-size: 10px 10px;
                }

                .ecom_innerMenu {
                  margin-bottom: 10px;
                  margin-left: 15px;
                  font-size: 13px;
                  //font-weight: 600;
                  padding-bottom: 10px;
                  font-family: clanpro-medium !important;
                }
                .ecom_innerMenuSub {
                  margin-bottom: 10px;
                  margin-left: 15px;
                  font-size: 13px;
                  // font-weight: 500;
                  padding-bottom: 10px;
                  color: #626262;
                  font-family: clanpro-medium !important;
                }
                :global(.ecom_category) {
                  position: absolute;
                  right: 15px;
                  top: 0;
                }

                :global(.user_profile_image) {
                  width: 25px;
                  height: 25px;
                  border-radius: 15px;
                }

                .ecom_menu {
                  display: flex;
                  justify-content: space-between;
                  align-items: center;
                  margin: 25px 0;
                }

                .ecom_menu p {
                  margin: 0;
                  font-size: 14px;
                  //font-weight: 700;
                  font-family: clanpro-medium !important;
                }

                .ecom_extraMenu p {
                  margin: 0px;
                  font-size: 13px;
                  font-weight: 400;
                  text-decoration: none;
                  color: #3e4152;
                }
                .hightlightcss {
                  //font-weight: 700 !important;
                  color: ${THEME_COLOR} !important;
                }
                :global(.MuiExpansionPanelDetails-root) {
                  padding: 8px 16px 0 16px !important;
                }

                .user_name {
                  font-size: 19px;
                  //font-weight: 600;
                  text-transform: capitalize;
                  margin: 0;
                }

                .sticky_header {
                  position: fixed;
                  top: 0;
                  left: 0;
                  z-index: 99;
                  background: ${WHITE_COLOR};
                  border-bottom: 1px solid #ddd;
                  width: 100%;
                }
                .mainNavHeader{
                  // height: 55px;
                  height: 60px;
                  width: 100%;
                  margin: 0;
                }

                .ecom_subcategory {
                  border-bottom: 1px solid #ddd;
                  padding-bottom: 10px;
                  font-size: 14px;
                }

                :global(.ecom_mobilespacing > div:nth-child(2) > div) {
                  margin: 0;
                }

                :global(.ecom_mobilespacing > div:nth-child(2) > div > button) {
                  padding: 0;
                  border: 0;
                  background: transparent;
                }
                :global(.ecom_cart > div) {
                  justify-content: flex-end;
                }

                :global(.MuiPaper-root) {
                  box-shadow: none !important;
                }

                .MuiPaper-root {
                  box-shadow: none !important;
                }

                :global(.MuiExpansionPanelSummary-root.Mui-expanded) {
                  border-top: 1px solid #ddd;
                }
                
              `}</style>
      </Wrapper>
    );
  }
}

export default connect()(EcomNewHeader);