import React from "react";
import { connect } from "react-redux";
import _JSXStyle from "styled-jsx/style";
import Wrapper from "../hoc/wrapper";
import {
  DEFAULT_PAGE_SIZE,
  MOBILE_SIZE,
  LARGE_TAB_SIZE,
  WHITE_COLOR,
  DEFAULT_FILTER_SHOW,
  COLOR_FILTER,
  BRAND_FILTER,
  SIZE_FILTER,
  CUSTOMER_RATINGS_FILTER,
  PRICE_FILTER,
  DISCOUNT_FILTER,
  API_PY_URL,
  DEFAULT_LANGUAGE,
  STORE_CATEGORY_ID,
  CAT_ID,
} from "../lib/config";
import Context from "../context/context";
import { initGuestData } from "../services/guest";
import { setCookie, getCookiees, getCookie } from "../lib/session";
import { ParseToken } from "../lib/parsers/token-parser";
import ProductLists from "../containers/product-card/product-list";
import ProductListMobileHeader from "../containers/header/product-list-mobile-header";
import { isFoodFlow, isSuperMarket } from "../lib/flow-manager/flow-detection";
import { detectDevice } from "../lib/platform/detect-device";
import NoProductsFound from "../containers/empty-screens/no-products";
import { getUserProfile } from "../redux/actions/profile/profile";

// export const config = { amp: "hybrid" };

class RecentList extends React.Component {
  static async getInitialProps(ctx) {
    let token = getCookiees("token", ctx.ctx.req);
    let storeid = getCookiees("storeid", ctx.ctx.req);
    let lang = getCookiees("lang", ctx.ctx.req) || DEFAULT_LANGUAGE;
    let Zoneid = getCookiees("Zoneid", ctx.ctx.req);
    let isMobileViewServer = detectDevice(ctx.ctx); //returns booelan, true for mobile view.
    const categoryId =
      getCookiees(CAT_ID, ctx.ctx.req) || STORE_CATEGORY_ID;

    const guestSignInData = await initGuestData(ctx.ctx); // get the token data from guest/signIn api
    token =
      guestSignInData && guestSignInData.data && guestSignInData.data.token
        ? guestSignInData.data.token.accessToken
        : ""; // getting the token from guest signIn API.

    let guestSignInAPIData = guestSignInData ? guestSignInData.data : [];

    const getrecentData = await fetch(
      API_PY_URL + `/recent/view?storeId=${storeid}`,
      {
        method: "get",
        headers: {
          language: lang,
          "content-type": "application/json",
          authorization: ParseToken(token),
          storeCategoryId: STORE_CATEGORY_ID,
        },
      }
    );

    const recentPage = await getrecentData.json();

    const recentPageData = recentPage.data.list[0];

    return {
      token,
      guestSignInAPIData,
      recentPageData,
      isMobileViewServer: Boolean(isMobileViewServer),
    };
  }

  state = {
    slugData: null,
    productLoading: true,
    filterLoading: true,
    rendered: false,
    windowSize: 1200,
    Brands: [],
    filterSelectionData: {},
    bannerData: [],
    isMobileView: this.props.isMobileViewServer,
    loading: false,
  };

  componentDidMount() {
    this.props.dispatch(getUserProfile());

    this.setState({
      isRestaurant: isFoodFlow(),
      isSuperMarket: isSuperMarket(),
      sortvalue: "",
      loading: true,
    });
  }

  render() {
    const { recentPageData, recentPage } = this.props;
    const { loading } = this.state;

    return (
      <Wrapper>
        <Wrapper>
          {/* Creating and Providing Context to All the child components in the tree */}
          <Context.Provider value={{ locale: this.props.locale }}>
            <ProductListMobileHeader
              title={"Recently viewed"}
              style={{
                position: "sticky",
                width: "100%",
                top: " 0",
                margin: "0",
                background: "white",
                zIndex: "999",
                boxShadow: "1px 1px 5px 1px rgb(0 0 0 / 30%)",
              }}
            />

            {loading ? (
              <div className="mobileView form-row m-0">
                {recentPageData.categoryData &&
                recentPageData.categoryData.length > 0 ? (
                  recentPageData.categoryData.map((item, key) => (
                    <div className="col-6 py-2">
                      <ProductLists
                        key={"prod-lists-1" + key}
                        product={item}
                        catName={item.catName}
                        variantCount={item.variantCount}
                        isMobile={this.state.isMobileView}
                        isSuperMarket={this.state.isSuperMarket}
                      />
                    </div>
                  ))
                ) : (
                  <NoProductsFound
                    message={
                      "Oops! Could not find the products you are looking for, please try again later or go back to the home page by "
                    }
                  />
                )}
              </div>
            ) : (
              ""
            )}
          </Context.Provider>
        </Wrapper>
        <style jsx>
          {`
            .basePadding {
              min-height: 100vh;
              background: #f7f7f7;
              // padding: 25px 20px !important;
            }
            .blur {
              filter: blur($blur_size);
            }

            .navbar {
              padding: 15px;
              background: $white;
            }

            .sticky-navbar {
              position: sticky;
              top: 0;
              z-index: 9999;
              height: 70px;
            }

            .navbar.sticky-navbar.active {
              background: $primary !important;
            }

            .appLogo-mobile {
              width: 45px;
            }

            .slick-arrow {
              display: block;
              background: $white;
              height: 70px;
              width: 35px;
              z-index: 9;
              border-radius: $border_radius;
            }

            .slick-prev {
              left: 5px;
            }

            .slick-next {
              right: 5px;
            }

            span.highlight {
              color: $dark_black;
              //font-weight: 600;
            }

            .mobileView .slick-arrow {
              display: none !important;
            }

            .menuLinks :global(.menu) {
              background: ${WHITE_COLOR};
              padding-bottom: 3px;
            }
          `}
        </style>
      </Wrapper>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    selectedLang: state.selectedLang,
    locale: state.locale,
    menuCategories: state.menuCategories,
    userProfileData: state.userProfileData,
  };
};

export default connect(mapStateToProps)(RecentList);
