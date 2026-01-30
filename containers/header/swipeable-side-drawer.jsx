import { Collapse } from "reactstrap";
import dynamic from 'next/dynamic';
import { connect } from "react-redux";
import Router from "next/router";
import React, { Component } from 'react';
import Link from "next/link";

const RightIcon = dynamic(() => import("@material-ui/icons/ChevronRight"));
const CircularProgress = dynamic(() => import("@material-ui/core/CircularProgress"));
const options = [
  { id: "merchandise", label: "Merchandise" },
  { id: "raffles", label: "Raffles" },
  { id: "both", label: "Both" },
  { id: "withProducts", label: "With Products" },
  { id: "withoutProducts", label: "Without Products" },
];
// Img && Color
import {
  Chevron_Down,
  Chevron_Up,
  SEARCH,
  USER_DUMMY,
  mobileSideBanner2,
  WHITE_COLOR,
  THEME_COLOR,
  CROSS,
  WHITE_CROSS,
  BLACK_COLOR,
  MobileMenuBanner2,
  FILTER_TO
} from "../../lib/config";
import CustomLink from '../../components/link/link';
import StoreFilterDrawer from "./storefilter";
import Wrapper from '../../hoc/wrapper';
import { isUserLoggedIn } from '../../lib/user-actions/isUserLoggedIn';
import Icon from "../../components/icon/Icon";
import { ProductListPath } from "../../lib/flow-manager/flow-direction";
import NormalTabs from "../../components/tabs/normal-tabs";
import Image from "../../components/image/image";
import { BRAND_URL, PROD_LIST_PAGE } from "../../fixtures/path/path";
import { setCookie, setLocalStorage } from "../../lib/session";
import { SET_BRANDS_MENU_DATA, STORESDATA } from "../../redux/actions/actionTypes";
import { getCurrentLocation } from "../../redux/actions/location/location";

class SwipeableSideDrawer extends Component {
  constructor(props) {
    super(props);
    this.myRefee = React.createRef();
    this.state = {
      open: false,
      isOpen: false,
      isCategoryOpen: false,
      selectCategory: "",
      from: 0,
      to: 20,
      search: "",
      brandloading: false,
      brandname: [],
      BrandnameStore: [],
      brandname2: [],
      BrandnameStore2: [],
      selectedAlpha: "",
      selectedStoreAlpha: "",
      openStoreFilterDrawer: false,
    }
  }

  componentDidMount = () => {
    this.setState({ highLighted: window.location.pathname });
  };

  // Brand API Call
  handlebrandTab = (type) => {
    if (type == 1) {
      this.handleStores(0, 20);
      this.setState({
        storeloading: true,
        storeFrom: 0,
        storeTo: 20,
      });
    }
    if (type == 2) {
      this.handleBrands(0, 20);
      this.setState({
        brandloading: true,
        from: 0,
        to: 20,
      });

    }
  };

  handleOpenStoreFilterDrawer = () => {
    this.setState({ openStoreFilterDrawer: true, selectedFiltteroption: this.state.selectedFiltteroption ? this.state.selectedFiltteroption : options[0].id });
  };

  handleUpdateSelectedFilterOption = (value) => {
    this.setState({ selectedFiltteroption: value });
    // console.log("value", value);
  };

  handleCloseStoreFilterDrawer = () => {
    this.setState({ openStoreFilterDrawer: false });
  };

  handleApplyStoreFilter = async (selected) => {
    // Map filter selection to API parameters
    let filter_allStore_value = "";
    let filter_allStore = -1;

    switch (selected) {
      case "merchandise":
        filter_allStore_value = "merchandise";
        filter_allStore = -1;
        break;
      case "raffles":
        filter_allStore_value = "raffles";
        filter_allStore = -1;
        break;
      case "both":
        filter_allStore_value = "merchandise,raffles";
        filter_allStore = -1;
        break;
      case "withProducts":
        filter_allStore_value = "withProducts";
        filter_allStore = 0;
        break;
      case "withoutProducts":
        filter_allStore_value = "withoutProducts";
        filter_allStore = 1;
        break;
      default:
        filter_allStore_value = "";
        filter_allStore = -1;
    }

    this.setState({ openStoreFilterDrawer: false, storeloading: true, filter_allStore_value: filter_allStore_value, filter_allStore: filter_allStore });

    try {
      const MenuServcies = await import("../../services/menu");
      const data = await MenuServcies.getStoreMenu(
        this.state.storeFrom || 0,
        this.state.storeTo || 20,
        this.state.searchStore || "",
        filter_allStore_value,
        filter_allStore
      );
      let responce = data && data.data && data.data.data;
      let brandresponce = data && data.data && data.data.brandData.data;
      let charcterData = data && data.data && data.data.brandData.charcterData;
      this.props.dispatch({ type: STORESDATA, data: data });
      this.setState({
        brandStore: responce,
        BrandnameStore: brandresponce,
        charcterDataStore: charcterData,
        storeloading: false,
      });
    } catch (err) {
      this.setState({
        brandStore: [],
        storeloading: false,
      });
    }
  };

  // Brand Path
  BrandPath = (data) => {
    return `${PROD_LIST_PAGE}/${BRAND_URL}/${data.name
      .replace("-", "_")
      .replace(/ /g, "-")
      .replace(/%26/g, "&")}/id/${data.id
        .replace("-", "_")
        .replace(/ /g, "-")
        .replace(/%26/g, "&")}`;
  };

  StorePath = (data) => {
    return `/store/${data.name.replace(/ /g, "-")}/${data.id}`;
    // return `store/${data.name.replace(/&/g, "%26").replace(/ /g, "-")}/${data.id}`;
  };

  handleSetStoreId = (data) => {
    setLocalStorage("query", JSON.stringify([]));
    // return `${PROD_LIST_PAGE}/${STORE_URL}/${data.name.replace(/&/g, "%26").replace(/ /g, "-")}/${data.id}`;
    setCookie("storeId", data.id);
    setCookie("storeName", data.name)
  }

  executeScroll = () => this.myRefee.current.scrollIntoView();

  // Toggle ReactStrap Menu
  toggle = async (category) => {
    const MenuServcies = await import("../../services/menu");
    MenuServcies.getMegaMenuCategory(category.id)
      .then((data) => {
        this.setState({
          menuSubCategory: data && data.data && data.data.data,
          isOpen: !this.state.isOpen,
          selectCategory: category.title,
        });
      })
      .catch((err) => {
        Router.push(`/product-list/categories/${category.title}`);
        this.setState({
          menuSubCategory: [],
          isOpen: !this.state.isOpen,
          selectCategory: "",
        });
      });
  };

  // Get Brands API Call
  handleBrands = async (from, to) => {
    if (this.props.brandsMenu && this.props.brandsMenu.length > 0) {
      this.setState({
        brands: this.props.brandsMenu?.data?.data,
        brandname: this.props.brandsMenu.data?.brandData?.data,
        charcterData: this.props.brandsMenu.data?.brandData?.charcterData,
        brandloading: false,
      })
    } else {
      const MenuServcies = await import("../../services/menu");
      MenuServcies.getBrandsMenu(from, to, this.state.search)
        .then((data) => {
          let responce = data && data.data && data.data.data;
          let brandresponce = data && data.data && data.data.brandData.data;
          let charcterData =
            data && data.data && data.data.brandData.charcterData;
          this.props.dispatch({ type: SET_BRANDS_MENU_DATA, data: data })
          this.setState({
            brands: responce,
            brandname: brandresponce,
            charcterData: charcterData,
            brandloading: false,
          });
        })
        .catch((err) => {
          this.setState({
            brands: [],
            brandloading: false,
          });
        });
    }
  };

  // Get Store API Call
  handleStores = async (from, to) => {
    if (this.props.storesData && this.props.storesData.length > 0) {
      this.setState({
        brandStore: this.props.storesData.data?.data,
        BrandnameStore: this.props.storesData.data?.brandData?.data,
        charcterDataStore: this.props.storesData.data?.brandData?.data,
        storeloading: false,
      });
    } else {
      const MenuServcies = await import("../../services/menu");
      MenuServcies.getStoreMenu(from, to, this.state.searchStore)
        .then((data) => {
          let responce = data && data.data && data.data.data;
          let brandresponce = data && data.data && data.data.brandData.data;
          let charcterData =
            data && data.data && data.data.brandData.charcterData;
          this.props.dispatch({ type: STORESDATA, data: data })
          this.setState({
            brandStore: responce,
            BrandnameStore: brandresponce,
            charcterDataStore: charcterData,
            storeloading: false,
          });
        })
        .catch((err) => {
          this.setState({
            brandStore: [],
            storeloading: false,
          });
        });
    }
  };

  // Filter Module
  handleBrandFilter = async (e) => {
    this.setState({
      search: e.target.value,
    });
    if (this.props.brandsMenu && this.props.brandsMenu.length > 0) {
      this.setState({
        brandname2: this.props.brandsMenu.data?.brandData?.data
      })
    } else {
      const MenuServcies = await import("../../services/menu");
      MenuServcies.getBrandsMenu(this.state.from, this.state.to, e.target.value)
        .then((data) => {
          let brandresponce = data && data.data && data.data.brandData.data;
          this.props.dispatch({ type: SET_BRANDS_MENU_DATA, data: data });
          this.setState({
            brandname2: brandresponce,
          });
        })
        .catch((err) => {
          this.setState({
            brandname2: [],
          });
        });
    }
  };

  // SubCategory Module
  handleSubCategory = async (category) => {
    const MenuServcies = await import("../../services/menu");
    MenuServcies.getMegaMenuCategory(category.columnId)
      .then((data) => {
        this.setState({
          subCategory: data && data.data && data.data.data,
          isCategoryOpen: !this.state.isCategoryOpen,
          selectInnerCategory: category.text,
        });
      })
      .catch((err) => {
        this.setState({
          subCategory: [],
          isCategoryOpen: !this.state.isCategoryOpen,
          selectInnerCategory: "",
        });
      });
  };

  // Click Brand go to Brands
  handlePrevent = (e, index) => {
    e.stopPropagation();

    const filter = this.state.charcterData[index]?.name;
    const filteredArray = this.state.brandname?.filter(
      (s) => s.name.toLowerCase().charAt(0) === filter
    );

    this.setState({
      brandname2: filteredArray,
      selectedAlpha: filter,
    });
    this.executeScroll();
  };

  // Click Brand go to Brands
  handlePreventStore = (e, index) => {
    e.stopPropagation();
    var filter = this.state.charcterDataStore[index]?.name;
    var filteredArray = this.state.BrandnameStore?.filter(
      (s) => s.name.toLowerCase().charAt(0) === filter
    );

    this.setState({
      searchStore: "",
      BrandnameStore2: filteredArray,
      selectedStoreAlpha: filter,
    });
    this.executeScroll();
  };


  handleStoreFilter = async (e) => {
    this.setState({
      searchStore: e.target.value
    });
    if (this.props.storesData && this.props.storesData.length > 0) {
      this.setState({
        BrandnameStore2: this.props.storesData.data?.brandData?.data,
        storeFrom: 0,
        storeTo: 20,
      });
    } else {
      const MenuServcies = await import("../../services/menu");
      MenuServcies.getStoreMenu(this.state.storeFrom, this.state.storeTo, e.target.value)
        .then((data) => {
          let brandresponce = data && data.data && data.data.brandData.data;
          this.props.dispatch({ type: STORESDATA, data: data });
          this.setState({
            BrandnameStore2: brandresponce,
            storeFrom: 0,
            storeTo: 20,
          });
        })
        .catch((err) => {
          this.setState({
            BrandnameStore2: [],
            storeFrom: 0,
            storeTo: 20,
          });
        });
    }
  };

  // Redirect to Profile Page
  handleProfile = () => {
    // this.setState({
    //   userProfile: !this.state.userProfile,
    // });
    Router.push("/profile");
  };

  render() {
    const { menu, userProfileData, handleEcomMenu, handleMobileLogin, handleStoreFiltter, locale } = this.props;
    const {
      menuSubCategory,
      selectCategory,
      subCategory,
      selectInnerCategory,
      brandloading,
      brandname,
      charcterData,
      brandname2,
      BrandnameStore2,
      BrandnameStore,
      charcterDataStore
    } = this.state;
    const NewBrandData = brandname2?.length > 0 ? brandname2 : brandname;
    const NewStoreData = BrandnameStore2?.length > 0 ? BrandnameStore2 : BrandnameStore;
    return (
      <>
        <div tabIndex={0} role="button" >
          <div style={{ width: "320px" }}>
            {!isUserLoggedIn() ? (
              <div className="">
                <div className="text-right closeBtn">
                  <span onClick={handleEcomMenu}>
                    <Image
                      src={WHITE_CROSS}
                      className="crossIconCss"
                      alt={'whhite_cross_icon'}
                      priority
                    />
                  </span>
                </div>
                <Image
                  src={MobileMenuBanner2}
                  width="100%"
                  height="auto"
                  alt="mobileSideBanner2"
                  className="img-fluid"
                  onClick={handleMobileLogin}
                  priority
                />
                {/* <div>
                        <p className="signUpTitle">Sign up to our newsletter and get 20% OFF your first order</p>
                      </div>
                      <div className="signUpOption text-center pt-1" onClick={handleMobileLogin}>SIGN UP</div> */}
              </div>
            ) : (
              <div className="m-0 main__section align-items-center border-bottom">
                <div className="pt-2 text-right pr-2">
                  <span onClick={handleEcomMenu}>
                    <Image
                      src={WHITE_CROSS}
                      className="crossIconCss"
                      alt={'whhite_cross_icon'}
                      priority
                    />
                  </span>
                </div>
                <div className="px-4">
                  <Icon
                    icon={`${USER_DUMMY}#personIconsvg`}
                    size={40}
                    color="#fff"
                  />
                </div>
                <div
                  className="d-flex pl-4 pr-2 pt-2 pb-3 ml-1 justify-content-between"
                  onClick={this.handleProfile}
                >
                  <div className="col-7 p-0 userName">
                    <p
                      className="user_name"
                      onClick={
                        userProfileData ? "" : handleMobileLogin
                      }
                    >
                      {userProfileData && userProfileData.firstName
                        ? userProfileData.firstName
                        : "Login"}
                    </p>
                    {userProfileData ? "" : <a>{locale?.ViewProfile}</a>}
                  </div>
                  <div>
                    <RightIcon
                      style={{
                        color: "#fff",
                        fontSize: "26px",
                      }}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* StoreFilterDrawer */}
            {this.state.openStoreFilterDrawer && (
              <StoreFilterDrawer
                options={options}
                open={this.state.openStoreFilterDrawer}
                onClose={this.handleCloseStoreFilterDrawer}
                onApply={this.handleApplyStoreFilter}
                selectedFiltteroption={this.state.selectedFiltteroption}
                setSelectedFiltteroption={this.handleUpdateSelectedFilterOption}
              />
            )}

            {/* Tabs Module */}
            <NormalTabs
              filterTab={true}
              fromCategory={true}
              tabs={[
                { label: <span>{locale?.Categories}</span> },
                { label: <span>SELLER</span> },
                // { label: <span>ALL BRANDS</span> },
              ]}
              onTabChange={this.handlebrandTab}
              tabContent={[
                {
                  // CATEGORY TAB
                  content: (
                    <Wrapper>
                      {menu && menu.length > 0
                        ? menu.map((data, index) => (
                          <Wrapper key={index}>
                            <div
                              className="col-12 ecom_menu"
                              onClick={() => this.toggle(data)}
                            >
                              <p>{data.title}</p>
                              <Image
                                alt="ecom_menu-icons"
                                src={
                                  selectCategory == data.title &&
                                    this.state.isOpen
                                    ? Chevron_Up
                                    : Chevron_Down
                                }
                                priority
                              />
                            </div>

                            <Collapse
                              isOpen={
                                selectCategory == data.title
                                  ? this.state.isOpen
                                  : false
                              }
                            >
                              {menuSubCategory &&
                                menuSubCategory.length > 0
                                ? menuSubCategory.map(
                                  (innermenu, menuindex) => (
                                    <div
                                      className="col-12 position-relative"
                                      key={menuindex}
                                      onClick={
                                        innermenu.count > 0
                                          ? () =>
                                            this.handleSubCategory(
                                              innermenu
                                            )
                                          : ""
                                      }
                                    >
                                      {innermenu.count > 0 ? (
                                        <p className="ecom_innerMenu">
                                          {innermenu.text}
                                        </p>
                                      ) : (
                                        // <CustomLink
                                        //   href={ProductListPath(
                                        //     innermenu
                                        //   )}
                                        // >
                                        <CustomLink href={ProductListPath(innermenu)}>
                                          <p className="ecom_innerMenu" onClick={() => setLocalStorage("query", JSON.stringify([]))}>
                                            {innermenu.text}
                                          </p>
                                        </CustomLink>
                                      )}

                                      {innermenu.count > 0 ? (

                                        <Image
                                          alt="ecom_category"
                                          src={
                                            selectInnerCategory ==
                                              innermenu.text &&
                                              this.state
                                                .isCategoryOpen
                                              ? Chevron_Up
                                              : Chevron_Down
                                          }
                                          className="ecom_category"
                                          priority
                                        />
                                      ) : (
                                        ""
                                      )}

                                      <Collapse
                                        isOpen={
                                          selectInnerCategory ==
                                            innermenu.text
                                            ? this.state.isCategoryOpen
                                            : false
                                        }
                                      >
                                        {subCategory &&
                                          subCategory.length > 0
                                          ? subCategory.map(
                                            (
                                              menuCategory,
                                              menuCategoryIndex
                                            ) => (
                                              <CustomLink
                                                href={ProductListPath(menuCategory)}
                                              >
                                                <div
                                                  className="col-12"
                                                  key={
                                                    menuCategoryIndex
                                                  }
                                                  onClick={() => setLocalStorage("query", JSON.stringify([]))}
                                                >
                                                  <p className="ecom_innerMenuSub">
                                                    {
                                                      menuCategory.text
                                                    }
                                                  </p>
                                                </div>
                                              </CustomLink>
                                            )
                                          )
                                          : ""}
                                      </Collapse>
                                    </div>
                                  )
                                )
                                : ""}
                            </Collapse>
                          </Wrapper>
                        ))
                        : ""}

                      {/* Mobile orders */}
                      <div className="col-12 py-3 border-top ecom_extraMenu">
                        <CustomLink href={`/order-mobile`}>
                          <p
                            className={
                              this.state.highLighted == "/order-mobile"
                                ? "hightlightcss"
                                : ""
                            }
                          >
                            {locale?.myOrders}
                          </p>
                        </CustomLink>
                      </div>

                        <Wrapper>
                          {/* Mobile my Winners */}
                          <div className="col-12 py-3 ecom_extraMenu">
                            <CustomLink href={`/winners`}>
                              <p
                                className={
                                  this.state.highLighted == "/winners"
                                    ? "hightlightcss"
                                    : ""
                                }
                              >
                                {locale?.Winners}
                              </p>
                            </CustomLink>
                          </div>
                          </Wrapper>


                      {isUserLoggedIn() && (
                         <Wrapper>
                          {/* Mobile My Entreis */}
                          <div className="col-12 py-3 ecom_extraMenu">
                            <CustomLink href={`/my-entries`} >
                              <p
                                className={
                                  this.state.highLighted == "/my-entries"
                                    ? "hightlightcss"
                                    : ""
                                }
                              >
                                {locale?.MyEntries}
                              </p>
                            </CustomLink>

                          </div>
                        </Wrapper>
                      )}

                      <div className="col-12 py-3 ecom_extraMenu">
                        <CustomLink href={`/Raffles-Rules`}>
                          <p
                            className={
                              this.state.highLighted == "/Raffles-Rules"
                                ? "hightlightcss"
                                : ""
                            }
                          >
                            {locale?.Rules}
                          </p>
                        </CustomLink>
                      </div>

                      <div className="col-12 py-3 ecom_extraMenu">
                        <CustomLink href={`/about`}>
                          <p>{locale?.aboutUs}</p>
                        </CustomLink>
                      </div>

                      <div className="col-12 py-3 ecom_extraMenu">
                        <CustomLink href={`/contact`}>
                          <p>{locale?.contactUs}</p>
                        </CustomLink>
                      </div>

                      <div className="col-12 py-3 ecom_extraMenu">
                        <a className="text-decoration-none" href={`/blogs`}>
                          <p>{locale?.Discover}</p>
                        </a>
                      </div>

                      <div className="col-12 py-3 ecom_extraMenu">
                        <CustomLink
                          href={`/customer-service/static/pages/orders`}
                        >
                          <p>{locale?.OrderShipping}</p>
                        </CustomLink>
                      </div>


                      <div className="col-12 py-3 ecom_extraMenu">
                        <CustomLink
                          href={`/customer-service/static/pages/payment-and-site-security`}
                        >
                          <p>{locale?.PaymentPricing}</p>
                        </CustomLink>
                      </div>

                      <div className="col-12 py-3 ecom_extraMenu">
                        <CustomLink
                          href={`/customer-service/static/pages/returns-and-refund`}
                        >
                          <p>{locale?.ReturnsRefunds}</p>
                        </CustomLink>
                      </div>

                      <div className="col-12 py-3 ecom_extraMenu">
                        <CustomLink
                          href={`/customer-service/static/pages/Privacy-Policy`}
                        >
                          <p>{locale?.PrivacyPolicy}</p>
                        </CustomLink>
                      </div>

                      <div className="col-12 py-3 ecom_extraMenu">
                        <CustomLink
                          href={`/customer-service/static/pages/Terms-Conditions`}
                        >
                          <p>{locale?.TermsCondition}</p>
                        </CustomLink>
                      </div>

                      <div className="col-12 py-3 ecom_extraMenu">
                        <CustomLink
                          href={`/customer-service/static/pages/FAQ`}
                        >
                          <p>{locale?.FAQs}</p>
                        </CustomLink>
                      </div>


                    </Wrapper>
                  ),
                },
                {
                  // SELLER TAB
                  content: (
                    <Wrapper>
                      <div className="col-12 py-3 brand_search position-relative d-flex align-items-center gap-2">
                        <Image
                          alt="SEARCH-icon"
                          src={SEARCH}
                          className="search_brandicon"
                          width={20}
                          height={20}
                          priority
                        />
                        <input
                          type="search"
                          value={this.state.searchStore}
                          placeholder="Search Seller"
                          onChange={this.handleStoreFilter}
                          className="flex-grow-1 form-control"
                        />
                        <Image
                          alt="FILTER-icon"
                          src={FILTER_TO}
                          width={20}
                          height={20}
                          onClick={this.handleOpenStoreFilterDrawer}
                          className="cursor-pointer"
                          priority
                        />
                      </div>

                      {!(NewStoreData.length > 0) ? (
                        <div className="col-12 brand_container">
                          <CircularProgress size={24} />
                        </div>
                      ) : (
                        <div className="col-12 p-0" style={{ height: "auto", overflowY: "scroll" }}>
                          <div ref={this.myRefee} style={{ visibility: 'hidden', height: '0px' }}>
                            this is hide div for scroll in brand char options
                          </div>
                          <div className="d-flex">
                            <div className="brand_scroll">
                              <div className="">
                                <p className="top_brands pl-3 py-2">
                                  All Seller
                                </p>
                              </div>
                              {NewStoreData && NewStoreData.length > 0 ? (
                                NewStoreData.map((brands, brandIndex) => (
                                  <div key={brandIndex}>
                                    <Link href={this.StorePath(brands)}>
                                      <p
                                        className="brand_list pl-3"
                                        onClick={() => this.handleSetStoreId(brands)}
                                      >
                                        {brands.name}
                                      </p>
                                    </Link>
                                  </div>
                                ))
                              ) : (
                                <div className="no_brand">
                                  <p>{locale?.NoShopFound}</p>
                                </div>
                              )}
                            </div>
                            <div className="brandalpha_scroll pr-3 pt-2">
                              {charcterDataStore && charcterDataStore.length > 0
                                ? charcterDataStore.map(
                                  (brands, brandIndex) => (
                                    <div
                                      onClick={(e) =>
                                        this.handlePreventStore(
                                          e,
                                          brandIndex
                                        )
                                      }
                                    >
                                      <p
                                        className={
                                          this.state.selectedStoreAlpha ==
                                            brands.name
                                            ? "active_brand_list"
                                            : "brand_list"
                                        }
                                      >
                                        {brands.name}
                                      </p>
                                    </div>
                                  )
                                )
                                : ""}
                            </div>
                          </div>
                        </div>
                      )}
                    </Wrapper>
                  ),
                },
                // {
                //   content: (
                //     <Wrapper>
                //       <div className="col-12 py-3 brand_search position-relative" >
                //         <Image
                //           alt="SEARCH"
                //           src={SEARCH}
                //           className="search_brandicon"
                //         />
                //         <input
                //           type="search"
                //           placeholder="Search Brands"
                //           value={this.state.search}
                //           onChange={this.handleBrandFilter}
                //         />
                //       </div>

                //       {brandloading ? (
                //               <div className="col-12 brand_container">
                //                 <CircularProgress size={24} />
                //               </div>
                //             ) : (
                //       <div className="col-12 p-0" style={{ height: "auto", overflowY: "scroll" }}>
                //         {/* <h6 className="pb-2 mb-3 border-bottom">
                //                 Top Brands
                //               </h6> */}

                //         <div ref={this.myRefee} style={{ visibility: 'hidden', height: '0px' }}>
                //           this is hide div for scroll in brand char options
                //         </div>
                //         <div className="d-flex">
                //           <div className="brand_scroll">
                //             <div className="">
                //               <p className="top_brands pl-3 py-2">
                //                 All Brands
                //               </p>
                //             </div>
                //             {NewBrandData && NewBrandData.length > 0 ? (
                //               NewBrandData.map((brands, brandIndex) => (
                //                 <div key={brandIndex}>
                //                   <Link href={this.BrandPath(brands)}>
                //                     <p className="brand_list pl-3">
                //                       {brands.name}
                //                     </p>
                //                   </Link>
                //                 </div>
                //               ))
                //             ) : (
                //               <div className="no_brand">
                //                 <p>No Brand Found!</p>
                //               </div>
                //             )}
                //           </div>

                //           <div className="brandalpha_scroll pr-3 pt-2">
                //             {charcterData && charcterData.length > 0
                //               ? charcterData.map(
                //                 (brands, brandIndex) => (
                //                   brands.name == "TOP" ? "" :
                //                     <div
                //                       onClick={(e) =>
                //                         this.handlePrevent(
                //                           e,
                //                           brandIndex
                //                         )
                //                       }
                //                     >
                //                       <p
                //                         className={
                //                           this.state.selectedAlpha ==
                //                             brands.name
                //                             ? "active_brand_list"
                //                             : "brand_list"
                //                         }
                //                       >
                //                         {brands.name}
                //                       </p>
                //                     </div>
                //                 )
                //               )
                //               : ""}
                //           </div>
                //         </div>
                //       </div>
                //             )}

                //     </Wrapper>
                //   ),
                // },
                {
                  content: (
                    <Wrapper>
                      <div className="col-12 py-3 brand_search position-relative" >
                        <Image
                          alt="SEARCH-icon"
                          src={SEARCH}
                          className="search_brandicon"
                          priority
                        />
                        <input
                          type="search"
                          value={this.state.searchStore}
                          placeholder={locale?.SearchShops}
                          onChange={this.handleStoreFilter}
                        />
                      </div>

                      {!(NewStoreData.length > 0) ? (
                        <div className="col-12 brand_container">
                          <CircularProgress size={24} />
                        </div>
                      ) : (
                        <div className="col-12 p-0" style={{ height: "auto", overflowY: "scroll" }}>
                          <div ref={this.myRefee} style={{ visibility: 'hidden', height: '0px' }}>
                            this is hide div for scroll in brand char options
                          </div>
                          <div className="d-flex">
                            <div className="brand_scroll">
                              <div className="">
                                <p className="top_brands pl-3 py-2">
                                  {locale?.AllShops}
                                </p>
                              </div>
                              {NewStoreData && NewStoreData.length > 0 ? (
                                NewStoreData.map((brands, brandIndex) => (
                                  <div key={brandIndex}>
                                    <Link href={this.StorePath(brands)}>
                                      <p
                                        className="brand_list pl-3"
                                        onClick={() => this.handleSetStoreId(brands)}
                                      >
                                        {brands.name}
                                      </p>
                                    </Link>
                                  </div>
                                ))
                              ) : (
                                <div className="no_brand">
                                  <p>{locale?.NoShopFound}</p>
                                </div>
                              )}
                            </div>
                            <div className="brandalpha_scroll pr-3 pt-2">
                              {charcterDataStore && charcterDataStore.length > 0
                                ? charcterDataStore.map(
                                  (brands, brandIndex) => (
                                    <div
                                      onClick={(e) =>
                                        this.handlePreventStore(
                                          e,
                                          brandIndex
                                        )
                                      }
                                    >
                                      <p
                                        className={
                                          this.state.selectedStoreAlpha ==
                                            brands.name
                                            ? "active_brand_list"
                                            : "brand_list"
                                        }
                                      >
                                        {brands.name}
                                      </p>
                                    </div>
                                  )
                                )
                                : ""}
                            </div>
                          </div>
                        </div>
                      )}

                    </Wrapper>
                  ),
                },
              ]}
            />
          </div>
        </div>

        <style jsx>{`
          .ecom_profile > i {
            font-size: 19px;
          }
          .signUpOption {
            color: #fed414;
          }

          .main__section {
            background: ${BLACK_COLOR};
          }

          .userName {
            color: #fff;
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
            border-radius: 4px;
            font-size: 12px;
          }
          :global(.top_brands) {
            background-image: linear-gradient(to right, ${THEME_COLOR}, white);
            color: #000;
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

          .brand_list :global(a){
            margin: 0px;
            font-size: 13px;
            font-weight: 400;
            text-decoration: none;
            color: #3e4152;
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

          :global(.user_profile) {
            width: 28px;
            height: 28px;
            border-radius: 15px;
          }

          .ecom_menu {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin: 25px 0;
          }

          :global(.MuiTab-textColorInherit.Mui-selected){
            font-weight: 600;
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
            z-index: 99;
            height: 70px;
            width: 100%;
            background: ${WHITE_COLOR};
            border-bottom: 1px solid #ddd;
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
      </>
    )
  }
}

const mapStateToProp = (state) => {
  return {
    storesData: state.storesData,
    brandsMenu: state.brandsMenu,
    locale: state.locale,
  };
};

export default connect(mapStateToProp, null)(SwipeableSideDrawer);