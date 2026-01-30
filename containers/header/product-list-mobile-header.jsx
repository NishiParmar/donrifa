import React from "react";
import _JSXStyle from "styled-jsx/style";
// import Context from "../../context/context";
import Wrapper from "../../hoc/wrapper";
import Router from "next/router";
import SortFilterDrawer from "../filters/drawers/sort-filter";
import AllFilterDrawer from "../filters/drawers/all-filter";
import { GoToHome, GoBackURL } from "../../lib/redirection/redirection";
import { connect } from "react-redux";
import Image from "../../components/image/image";
import MainDrawer from "../../components/Drawer/Drawer";
import CustomizedBadges from "../../components/badge/badge";
import CustomLink from "../../components/link/link";
import BottomDrawer from "../../components/Drawer/bottom-drawer";
import MobileLoader from "../../containers/mobile-progress/mobile-loader";
import SearchPage from "../../pages/search";
import {
  SORT_ICON,
  FILTER_ICON,
  LEFT_ARROW,
  WHITE_COLOR,
  RIGHTARROW,
  Ecom_NewSearch,
  Ecom_Cart,
  SHARE_ICON,
  CDN_IMAGE,
  Share_Store_Icon,
  website_logo,
  HOMEICON,
  MOBILE_LEFTARROW_LIGHT,
  NewShare,
  FONT_FAMILY,
  BebasNeue_REGULAR,
  FONT_FAMILY3_BOLD
} from "../../lib/config";
import { CART_URL, KNOCKOUT_DEALS, TRENDINGNOW } from "../../fixtures/path/path";
import { getCookie } from "../../lib/session";
import EditSvg from "../../lib/edit-svg/EditSvg";
class ProductListMobileHeader extends React.Component {
  state = {
    sortFilter: false,
    allFilter: false,
    loader: false,
    isSearch: false,
    isCatAvaible: getCookie("catId") ? true : false,
    loaded: false,
  };

  componentDidMount() {
    this.setState({
      loaded: true,
    });
  }

  closeSortFilter = () => {
    this.setState({ sortFilter: false });
  };

  closeAllFilter = () => {
    this.setState({ allFilter: false });
  };

  // Search Drawer
  handleSearchDrawer = () => {
    this.setState({
      isSearch: !this.state.isSearch,
    });
  };

  // Show / Hide Loader
  handlerLoader = () => {
    this.setState({
      loader: !this.state.loader,
    });
  };

  // Go Back Module
  handleRoute = (params) => {
    if(this.props.handleBackPlp){
      this.props.handleBackPlp();
      if(params == 'home'){
        Router.push('/');
      } else {
        !getCookie("catId") ? (window.location.href = "/") : GoBackURL();
      }
    } else {
      if(params == 'home'){
        Router.push('/');
      } else {
        !getCookie("catId") ? (window.location.href = "/") : GoBackURL();
      }
    }
  };
  handleShareProduct = () => {
    if (navigator.share) {
      navigator
        .share({
          title: this.props.storeData?.storeName?.en || APP_NAME,
          text: `Hey !!! check out this Amazing store on Donrifa: ${this.props.storeData?.storeName?.en}`,
          url: window.location.href,
        })
        .then(() => {
        });
    } else {
    }
  };
  render() {
    const { sortFilter, allFilter, loader } = this.state;
    const { handleSortFilter, filterList, title, slugTitle, cartProducts } =
      this.props;
    const SortFilterContent = (
      <SortFilterDrawer
        onClose={this.closeSortFilter}
        handleSortFilter={handleSortFilter}
      />
    );

    const AllFilterContent = (
      <AllFilterDrawer
        onClose={this.closeSortFilter}
        handleSortFilter={handleSortFilter}
        filterList={filterList}
      />
    );

    const StoreName = slugTitle
      ? slugTitle[slugTitle.length - 2].replace(/%26/g, "&")
      : "";

    return (
      // <Context.Consumer>
      //   {(context) => {
      //     const { locale, rendered } = context;
      //     return (
            <Wrapper>
              {this.state.loaded ? (
                <div
                  className="sticky-mobile-header"
                  style={{ ...this.props.style } || ""}
                >
                  <div className="row filterContainer align-items-center mobilePlpHeader">
                    {this.state.isCatAvaible ? (
                      <div className="col-3 pl-4 text-left">
                        <span onClick={this.handleRoute} className="pl-2 pr-3">
                            <Image src={MOBILE_LEFTARROW_LIGHT} className="filterIcons" priority/>
                        </span>
                        <span onClick={() => this.handleRoute('home')}>
                          <img
                            src={HOMEICON}
                            width={"18px"}
                            alt="HOMEICON"
                          />
                        </span>
                      </div>
                    ) : (
                      <div className="col-auto text-left">
                        <span onClick={this.handleRoute} className="px-2">
                          <Image
                            src={website_logo}
                            className="shop_icon"
                            priority
                          />
                        </span>
                      </div>
                    )}
                    {this.props.storeView && this.props.ScrollValue > 474 ? (
                      <div className="col-7 text-left px-0">
                        <div className="home_container">
                          <div className="image_continer d-flex align-items-center ">
                            {this.props.storeData?.logoImages?.logoImageweb && <img
                              src={
                                this.props.storeData?.logoImages?.logoImageweb
                              }
                              width="40px"
                              height="33px"
                              style={{ marginRight: "17px" }}
                              alt=""
                            />}
                            {this.props.storeData?.storeName?.en && <div className="storename_">
                              {this.props.storeData?.storeName?.en}
                            </div>}
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className={`${this.state.isCatAvaible ? `col-6` : `col`} text-center px-0`}>
                        <h5 className="title text-truncate">
                          {StoreName == TRENDINGNOW ? "New Arrivals"
                            : StoreName == KNOCKOUT_DEALS ? "Knockout Deals" : title?.replace("%26","&") || ""}
                        </h5>
                      </div>
                    )}

                    <div className={`${this.props.storeView && this.props.ScrollValue > 474 ? `col-2 pr-4` : this.state.isCatAvaible ? `col-3 pr-4` : `col-auto`} d-flex justify-content-end`}>
                      <div
                        className="justify-content-end px-2 py-3"
                        onClick={this.handleSearchDrawer}
                      >
                        <h6 className="m-0 search_icon">
                          <img
                            src={Ecom_NewSearch}
                            width="20px"
                            height="20px"
                            alt="Search"
                          />
                        </h6>
                      </div>
                      {this.props.storeView ? (
                        <div className="justify-content-end px-2 py-3">
                          <h6
                            className="m-0 search_icon"
                            onClick={() => this.handleShareProduct()}
                          >
                            <img
                              src={NewShare}
                              //   viewBox="0 0 20 16"
                              className="cursor"
                              height="20px"
                              alt=""
                            />
                          </h6>
                        </div>
                      ) : (
                        ""
                      )}
                      <div className="justify-content-end px-2 py-3">
                        <h6
                          className="m-0 heading"
                          onClick={this.handlerLoader}
                        >
                          <CustomLink href={`/${CART_URL}`}>
                            <a>
                              <CustomizedBadges
                                boxMargin={"0"}
                                classNames="p-0 m-0"
                                buttonStyle={{ padding: "0" }}
                                badgeContent={
                                  cartProducts && cartProducts.length > 0
                                    ? cartProducts.length
                                    : 0
                                }
                              >
                                <img
                                  src={Ecom_Cart}
                                  width="20px"
                                  height="20px"
                                  alt=""
                                />
                              </CustomizedBadges>
                            </a>
                          </CustomLink>
                        </h6>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                ""
              )}

              {loader ? (
                <div className="mobile-loader-container">
                  <MobileLoader />
                </div>
              ) : (
                ""
              )}

              {/* Search Module Drawer */}
              <BottomDrawer
                open={this.state.isSearch}
                onClose={this.handleSearchDrawer}
              >
                <SearchPage
                  isCalledAsComponent={true}
                  onClose={this.handleSearchDrawer}
                />
              </BottomDrawer>

              <style jsx>{`
                .sticky-mobile-header {
                  // position: sticky;
                  top: 0;
                  z-index: 99;
                  background: ${WHITE_COLOR};
                  overflow-x: hidden;
                  margin-bottom: 1px;
                  border-bottom: 1px solid #0000000F;
                }

                .title {
                  margin: 0;
                  font-size: 18px;
                  //font-weight: 700;
                  font-family: ${FONT_FAMILY3_BOLD};
                  text-transform: uppercase;
                }

                .filterContainer {
                  box-shadow: 1px 1px 5px 1px rgba(0, 0, 0, 0.3);
                }

                .filterContainer :global(.filterIcons) {
                  height: 14px;
                }

                :global(.shop_icon) {
                  width: 90px;
                  height: auto;
                  padding-left: 10px;
                }

                .filterName {
                  margin: 0;
                  //font-weight: 600;
                  font-size: 18px;
                  display: flex;
                  align-items: center;
                }

                .sortFilter {
                  position: relative;
                }
                .storename_ {
                  font-family: ${FONT_FAMILY};
                  font-size: 14px;
                  display: block;
                  overflow: hidden;
                  text-overflow: ellipsis;
                  white-space: nowrap;

                  color: rgb(36, 37, 38);
                  line-height: 120%;
                  max-width: 150px;
                }
                .sortFilter:after {
                  content: "";
                  position: absolute;
                  right: 15px;
                  height: 10px;
                  width: 10px;
                  background: #e4e4e4;
                  border-radius: 50%;
                }
              `}</style>

              {/* Sort Filter Drawer */}
              <MainDrawer open={sortFilter} onClose={this.closeSortFilter}>
                {SortFilterContent}
              </MainDrawer>

              {/* All Filter Drawer */}
              <MainDrawer open={allFilter} onClose={this.closeSortFilter}>
                {AllFilterContent}
              </MainDrawer>
            </Wrapper>
      //     );
      //   }}
      // </Context.Consumer>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    selectedLang: state.selectedLang,
    locale: state.locale,
    userProfileData: state.userProfileData,
    cartProducts: state.cartProducts,
    myCart: state.myCart,
  };
};

export default connect(mapStateToProps)(ProductListMobileHeader);
