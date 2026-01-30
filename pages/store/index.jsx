import { Component } from "react";
import dynamic from "next/dynamic";
import { connect } from "react-redux";
import _JSXStyle from "styled-jsx/style";
import Context from "../../context/context";
import Wrapper from "../../hoc/wrapper";
import Head from "next/head";
import CloseIcon from "@material-ui/icons/Close";
import CircularProgress from "@material-ui/core/CircularProgress";
import { initGuestData } from "../../services/guest";
// Imported Components
import { RESIZE } from "../../listeners/listener";
import { attachListener, removeListener } from "../../lib/eventManagement";
import CustomHead from "../../components/html/head";
import Button from "../../components/button/button";
import { CurrencySymbol, CurrencyCode, THEME_COLOR } from "../../lib/config";
// Actions
import { getCookie, getCookiees, getLocalStorage, setCookie } from "../../lib/session";
import NewMegaMenu from "../../containers/mega-menu/home-megaMenu";
import { API_NY_URL, CALL_ICON, DETAIL_SVG, EMAIL_ICON, LARGE_SIZE, STAR_SVG, STORE_BANNER, STORE_PROFILE, WHITE_COLOR, LOCATION_ROUND, Ecom_Menu, Black_Box } from "../../lib/config";
import Authmodals from "../../containers/authmodals";
import Image from "../../components/image/image";
import Model from "../../components/model/model";
import { ParseToken } from "../../lib/parsers/token-parser";
import { detectDevice } from "../../lib/platform/detect-device";
import ProductReviews from "../../containers/store-profile/reviewProduct";
import { getStoreMeolaa } from "../../services/checkout";
import { getMyIP } from "../../lib/platform/user-platform-data";
import { foodFavourite, getReviews, removefoodFavourite } from "../../services/servicecity";
import { convertToFloat } from "../../lib/math/convertToFloat";
import MobileLogin from "../user";
import { getUserProfile } from "../../redux/actions/profile/profile";
import Productstickyheader from "../../containers/product-grid/product-sticky-header";
import { SET_MEGA_MENU_DATA } from "../../redux/actions/actionTypes";
import StarRatings from "react-star-ratings";
import { getCurrentLanguage } from "../../lib/language/getCurrentLanguage";

// Dynamic import
const Header = dynamic(() => import("../../containers/header/header"));
const ProductListItem = dynamic(() => import("../../containers/store-profile/filterProducts"));
const Subfooter = dynamic(() => import("../../components/subfooter/home-subFooter"));
const StoreProfileHeader = dynamic(() => import("../../containers/header/storeProfile-header"));
const MainDrawer = dynamic(() => import("../../components/Drawer/Drawer"),{ ssr: false });
const ProductListMobileHeader = dynamic(() => import("../../containers/header/product-list-mobile-header"),{ ssr: false });
const StoreHeader = dynamic(() => import("../../components/storeCustomHeader/StoreHeader"));
const HomeRafflesGrid = dynamic(() => import("../../containers/Home-Raffels/HomeRafflesGrid"));
const StoreRafflesGrid = dynamic(() => import("../../containers/Home-Raffels/StoreRafflesGrid"));
const GalleryGrid = dynamic(() => import("../../containers/gallery/gallerygrid"));
const NormalTabs = dynamic(() => import("../../components/tabs/iconTabs"), {
  ssr: false,
});
const NormalTabsMobile = dynamic(() => import("../../components/tabs/store-tab"), {
  ssr: false,
});
const Icon = dynamic(() => import("../../components/icon/Icon"), {
  ssr: false,
});

class storeProfile extends Component {
  static async getInitialProps(ctx) {
    let tokenFromAPI;
    if (!getCookiees("token", ctx.ctx.req)) {
      const guestSignInData = await initGuestData(ctx.ctx); // get the token data from guest/signIn api

      tokenFromAPI = guestSignInData && guestSignInData.data && guestSignInData.data.token ? guestSignInData.data.token.accessToken : "";
    }

    let token = getCookiees("token", ctx.ctx.req) || tokenFromAPI;
    let language = getCurrentLanguage();
    let isMobileViewServer = detectDevice(ctx.ctx); //returns booelan, true for mobile view.
    console.log("isMobileViewServer:", isMobileViewServer);
    let shareUrl = await ctx.ctx.req?.url;
    let shareId = await ctx.ctx.req?.url
      .split("/")
      .filter((slug) => slug && slug.length > 0)
      .map((slug) => slug.replace(/%20/g, " ").replace(/-percentage/g, "%"));
    let storeId = getCookiees("storeId", ctx.ctx.req);
    let storeNameUrl = getCookiees("storeName", ctx.ctx.req);
    let setNewSId = shareId && shareId[2] && shareId[2].slice(0, 24);
    const getStoreData = await fetch(API_NY_URL + `/store?storeId=${storeId ? storeId : setNewSId}`, {
      method: "get",
      headers: {
        "content-type": "application/json",
        authorization: ParseToken(token),
        language: language,
        platform: 3,
        currencysymbol: CurrencySymbol,
        currencycode: CurrencyCode,
      },
    });
    const storeData = await getStoreData.json();

    return {
      token,
      isMobileViewServer: Boolean(isMobileViewServer),
      storeData,
      setNewSId,
      storeNameUrl,
      shareUrl,
    };
  }

  state = {
    windowSize: 1200,
    loading: true,
    inRafflePage: false,
    catagories: false,
    isModalContact: false,
    isStoreDetail: false,
    authDrawer: false,
    ProductAddCart: false,
    StoreRafllesData: "",
    flag: false,
    text: "Follow",
  };

  componentDidMount() {
    getCookie("storeId") ? " " : setCookie("storeId", this.props.setNewSId);
    this.setState(
      {
        loading: false,
        header: JSON.parse(getLocalStorage("header")) || {},
        footer: JSON.parse(getLocalStorage("footer")) || {},
        storeData: this.props.storeData.data && this.props.storeData.data[0],
        canonicalUrl: window.location.href,
      },
      () => {
        this.defaultFavrite(this.state.storeData);
        this.setState({ RffeleStoreId: this.state.storeData?._id })
      }
    );

    // attach event listeners
    attachListener(window, RESIZE, this.handleResize);
    // attachListener(window, "scroll", this.handleScroll);
    this.setCurrentWindowSize(); // setup current window size on load
    this.handleMegaMenu();
    this.getReview(); // Get Review API Call

    this.props.dispatch(getUserProfile());
  }

  componentDidUpdate(prevProps) {
    if (prevProps.storeData !== this.props.storeData) {
      getCookie("storeId") ? " " : setCookie("storeId", this.props.setNewSId);
      this.setState(
        {
          loading: false,
          header: JSON.parse(getLocalStorage("header")) || {},
          footer: JSON.parse(getLocalStorage("footer")) || {},
          storeData: this.props.storeData.data && this.props.storeData.data[0],

        },
        () => {
          this.defaultFavrite(this.state.storeData);
          this.setState({ RffeleStoreId: this.state.storeData?._id })
        }
      );
      this.getReview(); // Get Review API Call
    }
  }

  // API calling for pertiqlar store Raffles

  handleMobileLogin = () => {
    this.setState({
      authDrawer: !this.state.authDrawer,
    });
  };

  // function to open shopping list
  handleShoppingList = () => {
    if (this.props.userProfileData) {
      isSuperMarket()
        ? this.setState({ shoppingList: true, catagories: true })
        : this.setState({
          shoppingList: !this.state.shoppingList,
          catagories: !this.state.catagories,
        });
    } else {
      this.handleAuthOpen();
    }
  };

  // Function to open a login Model
  handleAuthOpen = () => {
    if (this.props.isMobileViewServer) {
      this.handleMobileLogin();
    } else {
      this.AuthRef.openAuthmodal();
    }
  };

  trackScrollingforSc = async () => {
    let mainPage = document.querySelector(".basePadding");
    this.setState({ ScrollValue: window.scrollY });

    // this.handleScroll()
  };

  trackScrollRafflse = async () => {
    this.setState({ ScrollValueR: window.scrollY, ScrollValue: window.scrollY }, () => {
      this.state.ScrollValueR > 175 && this.setState({ inRafflePage: true });
    });
  };

  getReview = () => {
    let payload = {
      sellerId: getCookie("storeId"),
      from: 0,
      to: 10,
    };
    getReviews(payload)
      .then((res) => {
        this.setState({ raviewData: res?.data?.data });
      })
      .catch((err) => {
        this.setState({ raviewData: [] });
      });
  };

  // Get Store API Call
  getStore = () => {
    getStoreMeolaa()
      .then((res) => {
        this.setState({ storeData: res?.data?.data && res?.data?.data[0] }, () => this.defaultFavrite(this.state.storeData));
      })
      .catch((err) => {
        this.setState({ storeData: [] });
      });
  };

  defaultFavrite = (dataa) => {
    if (dataa && dataa.favouriteUsers) {
      let favriteUser = false;
      dataa.favouriteUsers.map((favourite) => {
        let currentUserId = this.props.userProfileData?._id || getCookie("uid");
        if (favourite === currentUserId) {
          favriteUser = true;
        }
      });
      this.setState(
        {
          favriteUser: favriteUser,
          text: favriteUser ? "Following" : "Follow",
        },
        () => { }
      );
    } else {
      this.setState({ favriteUser: false, text: "Follow" }, () => { });
    }
  };

  // remove resources in this life cycle
  componentWillUnmount = () => {
    removeListener(window, RESIZE, this.handleResize);
  };

  setCurrentWindowSize = () => {
    this.setState({ windowSize: window.outerWidth });
  };

  // update the window size in state
  handleResize = () => {
    this.setState({ windowSize: window.outerWidth });
  };

  // Get Mega Menu Details New API Call
  handleMegaMenu = async () => {
    if (this.props.megaMenu && this.props.megaMenu.length > 0) {
      this.setState({
        menu: this.props.megaMenu,
      });
    } else {
      const menuActions = await import("../../services/menu");
      menuActions
        .getMegaMenu()
        .then((data) => {
          this.props.dispatch({ type: SET_MEGA_MENU_DATA, data: data?.data?.data });
          this.setState({
            menu: data && data.data && data.data.data ? data.data.data : [],
          });
        })
        .catch((err) => {
          this.setState({
            menu: [],
          });
        });
    }
  };

  dialogOpenHanler = (stateName) => {
    this.setState({
      [stateName]: true,
    });
  };

  handleFavStore = async (data, isFavouritefromApi) => {
    let myIp = await getMyIP();
    let { userProfileData, isMobileViewServer } = this.props;
    this.setState({
      flag: true,
    });
    if (userProfileData) {
      if (isFavouritefromApi) {
        let payload = {
          storeid: data._id,
        };
        removefoodFavourite(payload)
          .then((response) => {
            this.setState(
              {
                flag: false,
                text: this.state.text === "Follow" ? "Following" : "Follow",
              },
              () => {
                this.getStore();
              }
            );
          })
          .catch((err) => {
            this.setState({
              flag: false,
              text: this.state.text === "Follow" ? "Following" : "Follow",
            });
          });
      } else {
        let userData = {
          cityid: userProfileData && userProfileData.cityId,
          countryid: (userProfileData && userProfileData.countryid) || "",
          latitude: userProfileData && userProfileData.location && userProfileData.location.lat,
          longitude: userProfileData && userProfileData.location && userProfileData.location.lon,
          platform: userProfileData && userProfileData.deviceInfo && userProfileData.deviceInfo.deviceOs,
          ipaddress: myIp,
          storeid: data._id,
        };

        foodFavourite(userData)
          .then((response) => {
            this.setState({ favrited: true, flag: false, text: this.state.text === "Follow" ? "Following" : "Follow" }, () => {
              this.getStore();
            });
          })
          .catch((err) => {
            this.setState({
              flag: false,
              text: this.state.text === "Follow" ? "Following" : "Follow",
            });
          });
      }
    } else {
      this.setState({
        flag: false,
      });
      this.handleAuthOpen();
    }
  };

  dialogCloseHanler = (stateName) => {
    this.setState({
      [stateName]: false,
    });
  };

  handleScroll = () => {
    if (window.scrollY > 575) {
      this.setState({ ProductAddCart: true });
    } else {
      this.setState({ ProductAddCart: false });
    }
  };

  render() {
    const { locale, userProfileData, cartProducts, isMobileViewServer } = this.props;
    const { header, windowSize, menu, storeData, footer, canonicalUrl } = this.state;
    // console.log("store Data:",storeData);

    const Rafflesplp =
      <>
        {this.props.isMobileViewServer ? (
          <HomeRafflesGrid
            Storeid={this.state.RffeleStoreId}
            trackScrollingforSc={this.trackScrollRafflse}
            locale={locale}
          />
        ) : (
          <StoreRafflesGrid
            Storeid={this.state.RffeleStoreId}
            trackScrollingforSc={this.trackScrollRafflse}
            locale={locale}
          />
        )}
      </>
      ;

    const ProductDetail =
      <ProductListItem
        onRef={(ref) => (this.ProductList = ref)}
        isMobileViewServer={this.props.isMobileViewServer}
        storeName={storeData} isStore={true}
        trackScrollingforSc={this.trackScrollingforSc}
      />;

    const ReviewDetail = (
      <div>
        <ProductReviews raviewData={this.state.raviewData} isMobile={isMobileViewServer} />
      </div>
    );

    // About Us Section
    const AboutusDetail = (
      <Wrapper>
        {storeData?.about && storeData.about.trim() !== ""
          ? (
            <div style={{ minHeight: "335px" }} className="w-100 flex-column product_info pt-4 px-3 py-3">
              {storeData.about}
            </div>)
          : (
            <div
              style={{ minHeight: "335px" }}
              className="w-100 row flex-column justify-content-center align-items-center"
            >
              {locale?.NoDataAvailableForAboutUs}
            </div>

          )
        }
      </Wrapper>
    );

    // Gallery Section
    const GalleryDetails = (
      <GalleryGrid
        galleryImages={storeData?.galleryImages || []}
        storeName={storeData?.storeName || ""}
        isMobileViewServer={this.props.isMobileViewServer}
        locale={locale}
      />
    );

    // Terms & Conditions Section
    const termsAndConditionDetails = (
      <Wrapper>
        {storeData?.termsAndCondition && storeData.termsAndCondition.trim() !== ""
          ? (
            <div style={{ minHeight: "335px" }} className="w-100 flex-column product_info pt-4 px-3 py-3">
              {storeData.termsAndCondition}
            </div>
          )
          : (
            <div
              style={{ minHeight: "335px" }}
              className="w-100 row flex-column justify-content-center align-items-center"
            >
              {locale?.NoDataAvailableForTermsNCondition}
            </div>)
        }
      </Wrapper>
    );

    return (
      <Wrapper>
        <Head>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: `{
                "@context": "https://schema.org/", 
                "@type": "BreadcrumbList", 
                "itemListElement": [{
                  "@type": "ListItem", 
                  "position": 1, 
                  "name": "Home",
                  "item": "https://www.meolaa.com/"  
                },{
                  "@type": "ListItem", 
                  "position": 2, 
                  "name": "Store",
                  "item": ${JSON.stringify(`https://www.meolaa.com${this.props.shareId}`)}   
                }]
              }`,
            }}
          ></script>
        </Head>

        <CustomHead
          ogTitle={this.props.storeData && this.props.storeData.data && this.props.storeData.data[0] && this.props.storeData.data[0].storeSeo && this.props.storeData.data[0].storeSeo.title}
          ogImage={this.props.storeData && this.props.storeData.data && this.props.storeData.data[0] && this.props.storeData.data[0].logoImages && this.props.storeData.data[0].logoImages.logoImageweb}
          title={this.props.storeData && this.props.storeData.data && this.props.storeData.data[0] && this.props.storeData.data[0].storeSeo && this.props.storeData.data[0].storeSeo.title}
          description={this.props.storeData && this.props.storeData.data && this.props.storeData.data[0] && this.props.storeData.data[0].storeSeo && this.props.storeData.data[0].storeSeo?.description?.substring(0, 150)}
          url={canonicalUrl}
        />

        {this.props.isMobileViewServer ? (
          <Context.Provider value={{ locale: locale }}>
            <Wrapper>
              <div className="header-wrapper">
                {this.state.ScrollValue > 170 ? (
                  <ProductListMobileHeader title={null} slugTitle={null} storeView={true} storeData={storeData} ScrollValue={this.state.ScrollValue} />
                ) : (
                  <StoreProfileHeader title={null} slugTitle={null} storeView={true} storeData={storeData} ScrollValue={this.state.ScrollValue} />
                )}
              </div>


              {storeData ? (
                <div className="mobile_main">
                  <div className="banner_module"
                    style={{
                      backgroundImage: `url(${storeData?.bannerImages?.bannerImageMobile || storeData?.bannerImages?.bannerImageweb || STORE_BANNER})`,
                      backgroundRepeat: "no-repeat",
                      backgroundOrigin: "content-box",
                      backgroundSize: "100% 100%",
                      height: "156px"
                    }}>
                  </div>
                  {/* <img src={storeData?.bannerImages?.bannerImageMobile || storeData?.bannerImages?.bannerImageweb || STORE_BANNER} className="banner_module" alt="banner image"
                  > */}
                  {/* <img
                      src={
                        storeData?.bannerImages?.bannerImageMobile || storeData?.bannerImages?.bannerImageweb || STORE_BANNER
                      }
                      width="100%"
                      height={"200px"}
                    /> */}
                  {/* </img> */}
                  <div className="row m-0">
                    <div className="store_profile col-12">
                      <img
                        src={
                          storeData?.logoImages?.logoImageweb || STORE_PROFILE
                        }
                        width="77px"
                        height={"77px"}
                        className="storeProfile"
                        alt=""
                      />
                    </div>
                    <div className="col-12 mt-5">
                      <div className="extracss">
                        <div className="storeTitle">
                          {storeData?.storeName?.en}
                        </div>
                        <div className="d-flex">
                          <div>
                            <Image
                              src={LOCATION_ROUND}
                              className="locationIcon" priority
                            />
                          </div>
                          <div className="text-capitalize px-2 cityName">
                            {storeData?.businessLocationAddress?.addressLine1},{" "}
                            {storeData?.businessLocationAddress?.city}
                          </div>
                        </div>
                        <div className="d-flex justify-content-between align-items-center pt-2 pb-1">
                          <div className="d-flex align-items-center">
                            <StarRatings
                              rating={storeData?.avgRating || 0}
                              starDimension="15px"
                              starSpacing="3"
                              starRatedColor={THEME_COLOR}
                              starEmptyColor="#C9CBDD"
                            />
                            <span
                              style={{
                                fontWeight: "bold",
                                color: "var(--font-color)",
                                paddingLeft: "3px",
                              }}
                            >
                              {convertToFloat(storeData?.avgRating, 1) || "0.0"}
                            </span>
                            <span style={{ fontWeight: "bold", paddingLeft: "6px" }}>
                              | {storeData?.favouriteUsers?.length || 0} followers
                            </span>
                          </div>

                          <Button
                            variant="contained"
                            className="Follow_Btn cursor custom__btn"
                            type="button"
                            onClick={() =>
                              this.handleFavStore(storeData, this.state.favriteUser)
                            }
                          >
                            {this.state.flag ? (
                              <CircularProgress size={20} className="buttonProgress" />
                            ) : (
                              this.state.text
                            )}
                          </Button>
                        </div>


                        {/* <div className="d-flex justify-content-between align-items-center pt-3">
                          <div className="d-flex">
                            {storeData &&
                              storeData.socialLinks &&
                              storeData.socialLinks.facebook &&
                              storeData.socialLinks.facebook.length > 0 ? (
                              <div className="pr-1">
                                <a
                                  href={
                                    storeData &&
                                      storeData.socialLinks &&
                                      storeData.socialLinks.facebook &&
                                      storeData.socialLinks.facebook.length > 0
                                      ? storeData.socialLinks.facebook
                                      : "#"
                                  }
                                  target="_blank"
                                >
                                  <Image
                                    src={FACEBOOK_ROUND}
                                    className="socialMediaIcon"
                                  />
                                </a>
                              </div>
                            ) : (
                              ""
                            )}
                            {storeData &&
                              storeData.socialLinks &&
                              storeData.socialLinks.instagram &&
                              storeData.socialLinks.instagram.length > 0 ? (
                              <div className="px-1">
                                <a
                                  href={
                                    storeData &&
                                      storeData.socialLinks &&
                                      storeData.socialLinks.instagram &&
                                      storeData.socialLinks.instagram.length > 0
                                      ? storeData.socialLinks.instagram
                                      : "#"
                                  }
                                  target="_blank"
                                >
                                  <Image
                                    src={INSTA_ROUND}
                                    className="socialMediaIcon"
                                  />
                                </a>
                              </div>
                            ) : (
                              " "
                            )}
                            {storeData &&
                              storeData.socialLinks &&
                              storeData.socialLinks.twitter &&
                              storeData.socialLinks.twitter.length > 0 ? (
                              <div className="px-1">
                                <a
                                  href={
                                    storeData &&
                                      storeData.socialLinks &&
                                      storeData.socialLinks.twitter &&
                                      storeData.socialLinks.twitter.length > 0
                                      ? storeData.socialLinks.twitter
                                      : "#"
                                  }
                                  target="_blank"
                                >
                                  <Image
                                    src={TWITTER_ROUND}
                                    className="socialMediaIcon"
                                  />
                                </a>
                              </div>
                            ) : (
                              ""
                            )}
                          </div>
                          <div className=" d-flex p-0 align-items-center">
                            <div className="">
                              <Button
                                variant="contained"
                                className="Follow_Btn cursor custom__btn w-100"
                                // onClick={props.onClick}
                                type="button"
                                onClick={() =>
                                  this.handleFavStore(
                                    storeData,
                                    this.state.favriteUser
                                  )
                                }
                              >
                                {this.state.flag ? <CircularProgress size={20} className="buttonProgress" />
                                  : this.state.text
                                }
                              </Button>
                            </div>
                            {/* <div className=" pl-2 pr-0">
                          <Button
                            variant="contained"
                            className="Contact_Btn cursor custom__btn w-100"
                            onClick={() =>
                              this.dialogOpenHanler("isModalContact")
                            }
                            type="button"
                          >
                            CONTACT
                          </Button>
                        </div> */}
                        {/* </div>
                        </div> */}
                      </div>
                      {storeData.about ? (
                        <div className="d-flex pt-2">
                          <div className="storeDetails pt-2">{storeData?.about}</div>
                          {storeData.about.length && storeData.about.length >= 96 ?
                            <span
                              className="moreInfoBtn px-2 cursor"
                              onClick={() => this.dialogOpenHanler("isStoreDetail")}
                            >
                              {locale?.MoreInfo}
                            </span>
                            :
                            ("")
                          }

                        </div>
                      ) : (
                        ""
                      )}

                    </div>
                  </div>
                </div>
              ) : (
                ""
              )}

              <div className="pt-3">
                <NormalTabsMobile
                  isSticky={this.state.ScrollValueR > 175 && this.state.inRafflePage ? "rafflesstore" : "nostore"}
                  tabs={[{ label: locale?.Raffles }, { label: locale?.Merchandise }, { label: locale?.ReviewsRating }, { label: locale?.aboutUs }, { label: locale?.Gallery }, { label: locale?.termsNCondition }]}
                  // tabContent={[{ content: Rafflesplp }, { content: ProductDetail }, { content: ReviewDetail }, { content: AboutusDetail }, { content: GalleryDetails }, { content: termsAndConditionDetails }]}
                  tabContent={[{ content: Rafflesplp }, { content: ProductDetail }, { content: ReviewDetail }, { content: AboutusDetail }, { content: GalleryDetails }, { content: termsAndConditionDetails }]}
                />
              </div>

              <MainDrawer onClose={this.handleMobileLogin} open={this.state.authDrawer} anchor="bottom">
                <MobileLogin isCalledAsComponent={true} onClose={this.handleMobileLogin} />
              </MainDrawer>
              <MainDrawer onClose={() => this.dialogCloseHanler("isModalContact")} open={this.state.isModalContact} anchor="bottom">
                <div className="p-4 ">
                  <div className="d-flex justify-content-between">
                    <div className="text-uppercase dialogTitle">Contact</div>
                    <div className="pl-3 cursor" onClick={() => this.dialogCloseHanler("isModalContact")}>
                      <CloseIcon />
                    </div>
                  </div>
                  <div className="pt-2">
                    <div className="d-flex pt-2 pb-1">
                      <div className="col-auto pl-0">
                        <Image src={CALL_ICON} className="" width="16px" priority/>
                      </div>

                      <div className="col p-0">
                        <a href={`tel:${storeData ? storeData.contactPhone.countryCode : ""}${storeData ? storeData.contactPhone.number : ""}`}>
                          {" "}
                          {storeData ? storeData.contactPhone.countryCode : ""} {storeData ? storeData.contactPhone.number : ""}
                        </a>
                      </div>
                    </div>
                    <div className="d-flex py-2">
                      <div className="col-auto pl-0">
                        <Image src={EMAIL_ICON} className="" width="16px" priority/>
                      </div>
                      <div className="col p-0">
                        <a href={`mailto: ${storeData && storeData.contactEmail}`}>{storeData && storeData.contactEmail}</a>{" "}
                      </div>
                    </div>
                  </div>
                </div>
              </MainDrawer>

              <MainDrawer onClose={() => this.dialogCloseHanler("isStoreDetail")} open={this.state.isStoreDetail} anchor="bottom">
                <div className="p-4">
                  <div className=" pb-3 cursor" onClick={() => this.dialogCloseHanler("isStoreDetail")} style={{ textAlign: "end" }}>
                    <CloseIcon />
                  </div>
                  <div className="d-flex justify-content-between  align-items-center">
                    <div className="text-uppercase dialogTitle col-6 p-0">{storeData && storeData.storeName.en}</div>
                    <div className="pl-3 col-5 pr-0">
                      <Button
                        variant="contained"
                        className="Follow_Btn cursor custom__btn w-100"
                        // onClick={props.onClick}
                        type="button"
                        onClick={() => this.handleFavStore(storeData, this.state.favriteUser)}
                      >
                        {this.state.flag ? <CircularProgress size={20} className="buttonProgress" /> : this.state.text}
                      </Button>
                    </div>
                  </div>
                  <div className="pt-4">
                    <div>{storeData && storeData.about}</div>
                  </div>
                </div>
              </MainDrawer>
            </Wrapper>
          </Context.Provider>
        ) : (
          <Wrapper>
            <Context.Provider value={{ locale: locale }}>
              <Wrapper>
                {/* Header Module */}
                <Header handleShoppingList={this.handleShoppingList} ecomProduct={true} newEcom={true} ecomheader={header} tabwidth={this.state.windowSize} menu={menu} />

                {/* Mega Menu Module */}
                <div className="w-100">{this.state.windowSize < LARGE_SIZE ? "" : <NewMegaMenu menu={menu} newEcom={true} />}</div>

                {/* <Reveal effect="fadeInUp"> */}
                <Productstickyheader handleFavStore={this.handleFavStore} storeData={storeData} flag={this.state.flag} text={this.state.text} isMobileViewServer={this.props.isMobileViewServer} favriteUser={this.state.favriteUser} />
                {/* </Reveal> */}
                <div className="mainPadding">
                  {storeData ? (
                    <div className="">
                      {storeData.bannerImages.bannerImageweb || STORE_BANNER ? (
                        <div>
                          <Image src={storeData.bannerImages.bannerImageweb || STORE_BANNER} className="storeBanner" priority/>
                        </div>
                      ) : (
                        ""
                      )}
                      <div className="container">
                        <StoreHeader
                          storeData={storeData}
                          state={this.state}
                          userProfileData={this.props.userProfileData}
                          // handleFavStore={this.handleFavStore}
                          isMobileViewServer={this.props.isMobileViewServer}
                          getStore={this.getStore}
                          handleAuthOpen={this.handleAuthOpen}
                        />
                      </div>
                    </div>
                  ) : (
                    ""
                  )}
                  <div className="container">
                    <NormalTabs
                      // onTabChange={(event) => this.handletabss(event)}
                      tabs={[
                        {
                          label: locale?.Raffles,
                          icon: (
                            <Icon
                              icon={`${DETAIL_SVG}#detailIcon`}
                              //   viewBox="0 0 20 16"
                              class="cursor"
                              size="16px"
                              color="currentColor"
                            />
                          ),
                        },
                        {
                          label: locale?.Merchandise,
                          icon: (
                            <Icon
                              icon={`${DETAIL_SVG}#detailIcon`}
                              //   viewBox="0 0 20 16"
                              class="cursor"
                              size="16px"
                              color="currentColor"
                            />
                          ),
                        },
                        {
                          label: locale?.ReviewsRating,
                          icon: (
                            <Icon
                              icon={`${STAR_SVG}#starsvgIcon`}
                              //   viewBox="0 0 20 16"
                              class="cursor"
                              size="16px"
                              color="currentColor"
                            />
                          ),
                        },
                        {
                          label: locale?.aboutUs,
                          icon: (
                            <Image
                              src={Ecom_Menu}
                              alt="Ecom_Menu"
                              className="cursor"
                              width="25px"
                              height="25px"
                              style={{ color: "currentColor" }} priority
                            />
                          ),
                        },
                        {
                          label: locale?.Gallery,
                          icon: (
                            <Image
                              src={Black_Box}
                              alt="Black_Box"
                              className="cursor"
                              width="25px"
                              height="25px"
                              style={{ color: "currentColor" }} priority
                            />
                          ),
                        },
                        {
                          label: locale?.termsNCondition,
                          icon: (
                            <Image
                              src={Ecom_Menu}
                              alt="Ecom_Menu"
                              className="cursor"
                              width="25px"
                              height="25px"
                              style={{ color: "currentColor" }} priority
                            />
                          ),
                        },
                      ]}
                      tabContent={[{ content: Rafflesplp }, { content: ProductDetail }, { content: ReviewDetail }, { content: AboutusDetail }, { content: GalleryDetails }, { content: termsAndConditionDetails }]}
                    />
                  </div>
                </div>

                <div className="pt-5">
                  <Subfooter footer={footer} show={true} />
                </div>

                <Authmodals onRef={(ref) => (this.AuthRef = ref)} />
              </Wrapper>
            </Context.Provider>

            {/* Contact details Model */}
            <Model open={this.state.isModalContact} onClose={() => this.dialogCloseHanler("isModalContact")}>
              <div className="p-4 contactMainSection">
                <div className="d-flex justify-content-between">
                  <div className="text-uppercase dialogTitle">Contact</div>
                  <div className="pl-3 cursor" onClick={() => this.dialogCloseHanler("isModalContact")}>
                    <CloseIcon />
                  </div>
                </div>
                <div className="pt-2">
                  <div className="d-flex pt-2 pb-1">
                    <div className="col-auto pl-0">
                      <Image src={CALL_ICON} className="" width="16px" priority/>
                    </div>
                    <div className="col p-0">
                      <a href={`tel:${storeData ? storeData.contactPhone.countryCode : ""}${storeData ? storeData.contactPhone.number : ""}`}>
                        {" "}
                        {storeData ? storeData.contactPhone.countryCode : ""} {storeData ? storeData.contactPhone.number : ""}
                      </a>
                    </div>
                  </div>
                  <div className="d-flex py-2">
                    <div className="col-auto pl-0">
                      <Image src={EMAIL_ICON} className="" width="16px" priority/>
                    </div>
                    <div className="col p-0">
                      <a href={`mailto: ${storeData && storeData.contactEmail}`}>{storeData && storeData.contactEmail}</a>{" "}
                    </div>
                  </div>
                </div>
              </div>
            </Model>

            {/* store details Model */}
            {/* now this model is coming from StoreHeader Component; */}
            {/* <Model
              open={this.state.isStoreDetail}
              onClose={() => this.dialogCloseHanler("isStoreDetail")}
            >
              <div className="p-4 storeProfileMainSection">
                <div className="d-flex justify-content-between  align-items-center">
                  <div className="text-uppercase dialogTitle col p-0">
                    {storeData && storeData.storeName.en}
                  </div>
                  <div className="pl-3 col-4 pr-0">
                    <Button
                      variant="contained"
                      className="Follow_Btn cursor custom__btn w-100"
                      // onClick={props.onClick}
                      type="button"
                      onClick={() =>
                        this.handleFavStore(storeData, this.state.favriteUser)
                      }
                    >
                      {this.state.flag ? <CircularProgress size={20} className="buttonProgress" />
                                  :this.state.text 
                                }
                    </Button>
                  </div>
                  <div
                    className="p-0 col-auto cursor"
                    onClick={() => this.dialogCloseHanler("isStoreDetail")}
                  >
                    <CloseIcon />
                  </div>
                </div>
                <div className="pt-4">
                  <div>{storeData && storeData.about}</div>
                </div>
              </div>
            </Model> */}
          </Wrapper>
        )}

        <style jsx>{`
          .buttonProgress {
            color: ${THEME_COLOR};
            position: absolute;
            top: 50%;
            left: 50%;
            marginTop: -12;
            marginLeft: -12;
          }
          
          .mainPadding {
            padding-top: ${header ? "7.9vw" : "6.4vw"};
          }
          :global(.rafflesstore) {
            position: sticky;
            top: 43px;
            background:${THEME_COLOR};
            z-index: 99;
        
          }
          :global(.nostore) {
            background:#F6CB021F;
            z-index: 99;
        
          }

          .storeTitle {
            font-size: 18px;
            //font-weight: 700;
          }

          .cursor {
            cursor: pointer;
          }

          .dialogTitle {
            font-size: 20px;
            //font-weight: 700;
          }

          .cityName {
            color: #484848;
          }

          .storeProfileMainSection {
            width: 600px;
          }
          a {
            color: black;
          }
          a:hover {
            text-decoration: none !important;
          }
          .storeDetails {
            display: -webkit-box;
            -webkit-line-clamp: 1;
            -webkit-box-orient: vertical;
            overflow: hidden;
            text-overflow: ellipsis;
            
          }
          .banner_module{
            width: 100%;
          }
          .banner_module::after {
            content: "";
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            height: 200px;
            background: linear-gradient(
              to top,
              rgba(0, 0, 0, 0),
              rgba(0, 0, 0, 0.1),
              rgba(0, 0, 0, 0.8)
            );
            z-index: 1;
          }
          .moreInfoBtn {
            color: ${THEME_COLOR};
            //font-weight: 700;
            white-space: nowrap;
          }
          .header-wrapper {
            position: fixed;
            top: 0;
            z-index: 9;
            width: 100%;
            background: ${WHITE_COLOR};
          }
          .contactMainSection {
            width: 400px;
          }
          .extracss {
            display: flex;
            flex-direction: column;
            justify-content: center;
          }

          :global(.Follow_Btn) {
            background: #ffffff;
            color: ${THEME_COLOR};
            border: 2px solid ${THEME_COLOR};
            width: ${this.props.isMobileViewServer ? "100px" : "150px"}  !important;
          }

          :global(.MuiTabs-root) {
            padding-left: 0.5rem !important;
            padding-right: 0.5rem !important;
          }

          :global(.Contact_Btn) {
            background: #f77a5c;
            border: 2px solid #f77a5c;
            color: #fff;
          }

          :global(.locationIcon) {
            width: 20px;
            height: 20px;
          }

          :global(.custom__btn) {
            padding: 5px 15px;
            border-radius: 30px;
          }

          :global(.socialMediaIcon) {
            width: 30px;
          }

          :global(.storeBanner) {
            width: 100% ;
            height: 240px ;
            object-fit: cover ;
          }

          :global(.storeProfile) {
            width: 140px;
            height: 140px;
            border-radius: 14px;
            box-shadow: 0 3px 10px rgb(0 0 0 / 0.2);
          }
          :global(.storeProfileReveal){
            width: 70px;
            height: 70px;
            border-radius: 14px;
           
          }
          :global(.storeOfferBanner){
            border-radius: 18px;
            width: 100%;
          }

          .offerContainer{
            position: absolute;
            bottom: 15px;
            left: 15px;
            background: #fff;
            border-radius: 8px;
            padding: 10px;
          }
          .offerSection{
            padding: 9px;
          }
          .offerButton{
            border: 1px solid #000;
            width: fit-content;
            padding: 5px 20px;
            border-radius: 21px;
          }
          .offertitle{
            font-size: 13px;
          }
          .offerDisc{
            color: #8b8b8b;    
            font-size: 10px;
          }

          .ProductAddCart {
            position: fixed;
            // top: 141px;
            // top:  ${getCookie("catId") ? `141px` : `100px`};
            top:  ${getCookie("catId") ? `100px` : `100px`};
            padding: 0px 10px;
            width: 100%;
            z-index: 9;
            background: ${WHITE_COLOR};
            // box-shadow: 1px 1px 12px 1px rgba(0, 0, 0, 0.2);
            box-shadow: 0px 3px 0px -1px rgba(0, 0, 0, 0.1);
            transition: all 0.6s ease 0s;
          }
          @media screen and (max-width: 576px) {
            :global(.storeDetails) {
              display: -webkit-box;
              -webkit-line-clamp: 2 !important;
              -webkit-box-orient: vertical;
              overflow: hidden;
              text-overflow: ellipsis;
              width: 75% !important;
            }
            :global(.moreInfoBtn) {
              color: #f77a5c;
              //font-weight: 700;
              display: flex;
              align-items: end;
            }
            :global(.storeProfile) {
              width: 100px !important;
              height: 100px !important;
              border-radius: 14px;
              box-shadow: 0 1px 5px rgb(0 0 0 / 20%) !important;
              object-fit: contain;
            }
            .mobile_main .store_profile{
              position: absolute;
              top: 14%;
            }
            .mobile_main .store_profile .storeProfile{
              width: 77px !important;
              height: 77px !important;
              border-radius: 50%;
              box-shadow: 0 1px 5px rgb(0 0 0 / 20%) !important;
              object-fit: cover;
            }
          }
        `}</style>
      </Wrapper>
    );
  }
}
const mapStateToProps = (state) => {
  return {
    megaMenu: state.megaMenu,
    selectedLang: state.selectedLang,
    locale: state.locale,
    userProfileData: state.userProfileData,
    cartProducts: state.cartProducts,
  };
};

export default connect(mapStateToProps)(storeProfile);
