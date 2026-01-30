import React from "react";
import _JSXStyle from "styled-jsx/style";
import { connect } from "react-redux";
import Context from "../context/context";
import Head from "next/head";

// Wrapper Components
import Wrapper from "../hoc/wrapper";

// Imported  Components
import { detectDevice } from "../lib/platform/detect-device";
import CustomHead from "../components/html/head";
import Header from "../containers/header/header";
import NewMegaMenu  from "../containers/mega-menu/home-megaMenu";
import ProductGrid from "../containers/product-grid/product-grid";
import Drawer from "@material-ui/core/Drawer";
import SubFooter from "../components/subfooter/home-subFooter";
import Footerbottom from "../components/Footer/footer";

// Img && Color
import { CROSS_ICON, THEME_COLOR, WHITE_COLOR } from "../lib/config";

// Service components
import { getMegaMenu } from "../services/menu";
import { getLocalStorage } from "../lib/session";
import { RESIZE } from "../listeners/listener";
import { attachListener, removeListener } from "../lib/eventManagement";
import { getRecentViews } from "../services/products";
import NoProductsFound from "../containers/empty-screens/no-products";
import CircularUnderLoad from "../components/loader/circular-loader";
import { getSimilarProduct } from "../services/similar-product";
import { SET_MEGA_MENU_DATA } from "../redux/actions/actionTypes";

class RecentView extends React.Component {
  static async getInitialProps(ctx) {
    let isMobileViewServer = detectDevice(ctx.ctx); //returns boolean, true for mobile view.
    return {
      isMobileViewServer: Boolean(isMobileViewServer),
    };
  }

  state = {
    isMobileView: this.props.isMobileViewServer,
    windowSize: 1200,
    menu: [],
    loading: true,
    productDrawer: false,
  };

  componentDidMount = async () => {
    attachListener(window, RESIZE, this.handleResize);
    this.handleGetMegaMenu(); // Mega Menu API Call
    this.handleRecentView();

    this.setState({
      header: JSON.parse(getLocalStorage("header")) || {},
    });
  };

  // Recent View API
  handleRecentView = () => {
    getRecentViews()
      .then((data) => {
        this.setState({
          userView: data && data.data && data.data.data,
          loading: false,
        });
      })
      .catch(() => {
        this.setState({ userView: [], loading: false });
      });
  };

  setCurrentWindowSize = () => {
    this.setState({ windowSize: window.outerWidth });
  };

  // remove resources in this life cycle
  componentWillUnmount = () => {
    removeListener(window, RESIZE, this.handleResize);
  };
  handleSimilarProduct = (parentProductId) => {
    this.setState({
      loading: true,
      SelectedparentProductId: parentProductId,
    });

    getSimilarProduct(parentProductId)
      .then((data) => {
        this.setState({
          productDrawer: !this.state.productDrawer,
          similarProduct:
            data && data.data && data.data.products ? data.data.products : [],
          loading: false,
        });
      })
      .catch((err) => {
        this.setState({
          productDrawer: !this.state.productDrawer,
          similarProduct: [],
          loading: false,
        });
      });
  };

  // update the window size in state
  handleResize = () => {
    this.setState({ windowSize: window.outerWidth });
  };

  // Mega Menu API Call
  handleGetMegaMenu = () => {
    if(this.props.megaMenu && this.props.megaMenu.length > 0){
      this.setState({
        menu: this.props.megaMenu,
      });
    } else {
      getMegaMenu()
        .then((data) => {
          let response = data && data.data && data.data.data;
          this.props.dispatch({type: SET_MEGA_MENU_DATA, data: response});
          this.setState({
            menu: response,
          });
        })
        .catch((err) => {
          this.setState({
            menu: [],
          });
        });
    }
  };

  closeDrawer = () => {
    this.setState({
      productDrawer: false,
    });
  };

  render() {
    const {
      isMobileView,
      header,
      menu,
      windowSize,
      userView,
      loading,
      productDrawer,
    } = this.state;
    const { userProfileData, locale } = this.props;


    if (isMobileView) {
      return <h1>Mobile View</h1>;
    } else {
      return (
        <Wrapper>
          <Head>
            <link
              rel="stylesheet"
              type="text/css"
              charSet="UTF-8"
              href="https://cdnjs.cloudflare.com/ajax/libs/slick-carousel/1.6.0/slick.min.css"
            />

            <link
              rel="stylesheet"
              type="text/css"
              href="https://cdnjs.cloudflare.com/ajax/libs/slick-carousel/1.6.0/slick-theme.min.css"
            />
          </Head>

          <Context.Provider value={{ locale: locale }}>
            {/* Seo header Module */}
            <CustomHead />

            {/* Header Section */}
            <Header
              profile={true}
              HomeBtn={true}
              newEcom={true}
              ecomheader={header}
              tabwidth={windowSize}
              menu={menu}
              userProfileData={userProfileData}
            />

            {/* MegaMenu Module */}
            <NewMegaMenu menu={menu} newEcom={true} />

            {/* Body Module */}
            <div className="col-12 text-center recenet_header border-bottom">
              <div className="row">
                <div className="col-3">
                  <h1>Recently Viewed</h1>
                  <p>{userView && userView.categoryData.length} Items</p>
                </div>
              </div>
            </div>

            {loading ? (
              <div className="loading_cotainer">
                <CircularUnderLoad
                  loaderStyle={{ color: THEME_COLOR }}
                  thickness={3}
                />
              </div>
            ) : (
              <div className="col-12" style={{padding:"0px 60px"}}>
                <div className="row m-0" style={{flexWrap:"wrap"}}>
                  {userView &&
                    userView.categoryData &&
                    userView.categoryData.length > 0 ? (
                    userView.categoryData.map((product, plIndex) => (
                      <ProductGrid
                        key={plIndex}
                        {...product}
                        product={product}
                        arrowView={false}
                        handleSimilarProduct={this.handleSimilarProduct}
                
                        loading={this.state.loading}
                        SelectedparentProductId={this.state.SelectedparentProductId}
                        // recentCss={true}
                        
                      />
                    ))
                  ) : (
                    <NoProductsFound />
                  )}
                </div>
              </div>
            )}

            {/* Footer Module */}
            <div className="pt-5">
              <SubFooter />
            </div>

            {/* Footer Module */}
            <Footerbottom />

            <Drawer
              anchor="right"
              open={this.state.productDrawer}
              onClose={this.closeDrawer}
            >
              <div className="col-12">
                <div className="row d-flex mx-0 mb-3 pb-3 align-items-center drawer_header border-bottom mt-3">
                  <img
                    src={CROSS_ICON}
                    width="15px"
                    onClick={this.closeDrawer}
                    alt=""
                  />
                  <h5 className="m-0 ml-3">Similar Items</h5>
                </div>

                <div className="similar_container row">
                  {this.state.similarProduct &&
                    this.state.similarProduct.length > 0 ? (
                    this.state.similarProduct.map((product, plIndex) => (
                      <ProductGrid
                        key={plIndex}
                        {...product}
                        product={product}
                        similarItem={true}
                       
                      />
                    ))
                  ) : (
                    <NoProductsFound similarItem={true} />
                  )}
                </div>
              </div>
            </Drawer>
          </Context.Provider>

          <style jsx>{`
            .recenet_header h1 {
              font-size: 21px;
            }

            .drawer_width {
              width: 600px;
            }

            .loading_cotainer {
              height: 70vh;
              display: flex;
              justify-content: center;
              align-items: center;
              flex-direction: column;
            }

            .drawer_header {
              position: sticky;
              top: 0;
              background: ${WHITE_COLOR};
              z-index: 99;
              padding-top: 10px;
            }

            .drawer_header img {
              width: 13px;
              cursor: pointer;
            }

            .drawer_header h5 {
              font-size: 19px;
              //font-weight: 700;
            }

            .recenet_header p {
              font-size: 14px;
              color: #807979;
            }

            .recenet_header {
              padding-top: 10em;
            }
            .similar_container {
              width: 500px;
            }
          `}</style>
        </Wrapper>
      );
    }
  }
}

const mapStateToProps = (state) => {
  return {
    megaMenu: state.megaMenu,
    userProfileData: state.userProfileData,
    locale: state.locale,
  };
};

export default connect(mapStateToProps)(RecentView);
