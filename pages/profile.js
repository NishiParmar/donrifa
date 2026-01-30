import { Component } from "react";
import { connect } from "react-redux";
import Router from "next/router";
import Context from "../context/context";
import Wrapper from "../hoc/wrapper";
import Head from "next/head";
import { withRouter } from "next/router";
// Imported Components
import UserProfile from "../containers/user-profile/index";
import { RESIZE } from "../listeners/listener";
import { redirectIfNotAuthenticated } from "../lib/auth/auth";
import { attachListener, removeListener } from "../lib/eventManagement";
import { detectDevice } from "../lib/platform/detect-device";
import ProfileIndex from "../containers/Profile/mobile-view";
import CustomHead from "../components/html/head";
// import Header from "../containers/header/header";

// Actions
import { getUserProfile } from "../redux/actions/profile/profile";
import { getLocalStorage } from "../lib/session";
import { getMegaMenu } from "../services/menu";
// import NewMegaMenu  from "../containers/mega-menu/home-megaMenu";
import { LARGE_SIZE } from "../lib/config";
import { SET_MEGA_MENU_DATA } from "../redux/actions/actionTypes";
import dynamic from "next/dynamic";


const NewMegaMenu = dynamic(() => import("../containers/mega-menu/home-megaMenu"));
const Header = dynamic(() => import("../containers/header/home-header"));
class Profile extends Component {
  state = {
    windowSize: 1200,
    loading: true,
  };

  static async getInitialProps(ctx) {
    let isMobileViewServer = detectDevice(ctx.ctx); //returns booelan, true for mobile view.

    if (!isMobileViewServer && redirectIfNotAuthenticated(ctx.ctx)) {
      return {};
    }

    return {
      isMobileViewServer,
    };
  }

  componentDidUpdate(prevProps) {
    // Compare current and previous slug
    const currentSlug = this.props.router.query.slug;
    const prevSlug = prevProps.router?.query?.slug;

    if (currentSlug !== prevSlug) {
      // Slug changed → fetch new profile data
      this.handleUpdatedData();
      this.handleMegaMenu();
    }
  }


  componentDidMount() {
    this.setState({
      loading: false,
      header: JSON.parse(getLocalStorage("header")) || {},
      footer: JSON.parse(getLocalStorage("footer")) || {},
    });
    if (window.location.hash) {
      window.location.href = window.location.pathname
    }
    // attach event listeners
    attachListener(window, RESIZE, this.handleResize);

    this.setCurrentWindowSize(); // setup current window size on load
    this.handleMegaMenu();
  }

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

  // Get User Profile Action Dispatch
  handleUpdatedData = () => {
    this.props.dispatch(getUserProfile());
  };

  // Get Mega Menu Details New API Call
  handleMegaMenu = () => {
    if (this.props.megaMenu && this.props.megaMenu.length > 0) {
      this.setState({
        menu: this.props.megaMenu,
      });
    } else {
      getMegaMenu()
        .then((data) => {
          this.props.dispatch({ type: SET_MEGA_MENU_DATA, data: data?.data?.data })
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

  render() {
    const { locale, UserProfiledata, cartProducts, isMobileViewServer } =
      this.props;
    const { header, windowSize, menu } = this.state;

    return (
      <Wrapper>
        <CustomHead />

        {!isMobileViewServer ? (
          <Wrapper>
            <Context.Provider value={{ locale: locale }}>
              <Wrapper>
                {/* Header Module */}
                <Header
                  ecomProduct={true}
                  newEcom={true}
                  ecomheader={header}
                  menu={menu}
                  tabwidth={windowSize}
                // profileMenu={true}
                />
                {/* Header Module */}
                {windowSize < LARGE_SIZE ? (
                  ""
                ) : (
                  <NewMegaMenu menu={menu} newEcom={true} />
                )}

                {/* Body Module */}
                <UserProfile
                  isMobile={this.props.isMobileViewServer}
                  UserProfiledata={UserProfiledata}
                  handleUpdatedData={this.handleUpdatedData}
                  handleNotification={this.handleNotification}
                />
              </Wrapper>
            </Context.Provider>
          </Wrapper>
        ) : (
          <Wrapper>
            <Head>
              <link rel="stylesheet" href="/css/other/phone-input.css" />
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
              {/* Body Module */}
              <ProfileIndex
                UserProfiledata={UserProfiledata}
                handleUpdatedData={this.handleUpdatedData}
                handleUserAddress={this.handleUserAddress}
                handleProfileClose={() => Router.back()}
              />
            </Context.Provider>
          </Wrapper>
        )}
      </Wrapper>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    megaMenu: state.megaMenu,
    selectedLang: state.selectedLang,
    locale: state.locale,
    UserProfiledata: state.userProfileData,
    cartProducts: state.cartProducts,
  };
};

// export default connect(mapStateToProps)(Profile);
export default connect(mapStateToProps)(withRouter(Profile));

