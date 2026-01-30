import React from "react";
import _JSXStyle from "styled-jsx/style";
import Context from "../../context/context";
import Wrapper from "../../hoc/wrapper";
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
  MOBILE_LEFTARROW,
  Ecom_NewSearch,
  Ecom_Cart,
  WHITE_BEG,
  WHITE_SEARCH,
  WHITE_BACK,
  NEW_SHARE,
  SHARE_ICON,
  CDN_IMAGE,
  Share_Store_Icon,
  FONT_FAMILY
} from "../../lib/config";
import { CART_URL } from "../../fixtures/path/path";
import { getCookie } from "../../lib/session";
import Icon from "../../components/icon/Icon";
import EditSvg from "../../lib/edit-svg/EditSvg";
class ProductListMobileHeader extends React.Component {
  state = {
    sortFilter: false,
    allFilter: false,
    loader: false,
    isSearch: false,
  };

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
  handleShareProduct = () => {
    if (navigator.share) {
      navigator
        .share({
          title: this.props.storeData?.storeName?.en || APP_NAME,
          text: `Hey !!! check out this Amazing store on Emporium: ${this.props.storeData?.storeName?.en}`,
          url: window.location.href,
        })
        .then(() => {
        });
    } else {
    }
  };
  // Go Back Module
  handleRoute = () => {
    !getCookie("catId") ? (window.location.href = "/") : GoBackURL();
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

    const StoreName = this.props.storeView ? "" : slugTitle
      ? slugTitle[slugTitle.length - 2].replace(/%26/g, "&")
      : "";

    return (
      // <Context.Consumer>
      //   {(context) => {
      //     const { locale, rendered } = context;
      //     return (
            <Wrapper>
              <div
                className="sticky-mobile-header"
                style={{ ...this.props.style } || ""}
              >
                <div className="row filterContainer align-items-center">
                  <div className="col-3 pl-3 text-left">
                    <a onClick={this.handleRoute}>
                      {!getCookie("catId") ? (
                        <Image src={WHITE_BACK} className="filterIcons" priority/>
                      ) : (
                        <Image src={WHITE_BACK} className="filterIcons" priority/>
                      )}
                    </a>
                  </div>
                  <div className="col-5 text-center px-0">

                    {this.props.storeView && this.props.ScrollValue > 474 ?
                      <div className="home_container">
                        <div className="image_continer d-flex align-items-center justify-content-center">
                          <img
                            src={
                              this.props.storeData?.logoImages?.logoImageweb
                            }
                            width="40px"
                            height="33px"
                            style={{ marginRight: "17px" }}
                            alt=""
                          />
                          <div className="storename_">
                            {this.props.storeData?.storeName?.en}
                          </div>
                        </div>
                      </div>
                      :
                      <h5 className="title text-truncate">
                        {StoreName == "justIn" ? "Just In" : title || ""}
                      </h5>
                    }
                  </div>
                  <div className="col-4 d-flex pl-2">
                    <div
                      className="justify-content-end px-2 py-3"
                      onClick={this.handleSearchDrawer}
                    >
                      <h6 className="m-0 search_icon">
                        <img src={WHITE_SEARCH} width="20px" height="20px" alt=""/>
                      </h6>
                    </div>
                    <div
                      className="justify-content-end px-2 py-3"
                    >
                      <h6 className="m-0 search_icon" onClick={() => this.handleShareProduct()}>
                        <EditSvg
                          icon={`${Share_Store_Icon}#shareIconSvg`}
                          //   viewBox="0 0 20 16"
                          class="cursor"
                          size="20px"
                          color="#fff"
                        />
                      </h6>
                    </div>
                    <div className="justify-content-end px-2 py-3">
                      <h6 className="m-0 heading" onClick={this.handlerLoader}>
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
                              <img src={WHITE_BEG} width="20px" height="20px" alt=""/>
                            </CustomizedBadges>
                          </a>
                        </CustomLink>
                      </h6>
                    </div>
                  </div>
                </div>
              </div>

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
                    position: absolute;
                    z-index: 99;
                    background: transparent;
                    width: 100%;
                }

                .title {
                  margin: 0;
                  font-size: 16px;
                  //font-weight: 700;
                }

                .filterContainer :global(.filterIcons) {
                  height: 14px;
                  margin: 0 8px;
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
                  max-width: 179px;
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
