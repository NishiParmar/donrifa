import React, { Component } from "react";
import { connect } from "react-redux";
import fetch from "isomorphic-unfetch";
import _JSXStyle from "styled-jsx/style";

// Wrapper component
import Wrapper from "../hoc/wrapper";

import Header from "../containers/header/header";
import BlogDetailPage from "../containers/blog-detail-page/index";
import Context from "../context/context";
import EcomNewHeader from "../containers/header/Ecom-header";
import MainDrawer from "../components/Drawer/Drawer";
// Action
import { getCookiees, getLocalStorage } from "../lib/session";
import { setupBlogTokenOnLoad } from "../lib/data-handler/data-handler";
import MobileHeader from "../components/mobile-header/header";
import { RESIZE } from "../listeners/listener";
import { attachListener, removeListener } from "../lib/eventManagement";
import { BOOKMARK_FILL_CIRCLE, BOOKMARK_ICON, BOOKMARK_NOT_FILL_CIRCLE, LARGE_SIZE, MOBILE_LEFTARROW_LIGHT, MOBILE_SIZE, NewShare, RIGHTARROW, SHARE_ICON } from "../lib/config";
import { getMegaMenu } from "../services/menu";
import { getCartAction } from "../redux/actions/cart/cart";
import { getUserProfile } from "../redux/actions/profile/profile";
import NewMegaMenu  from "../containers/mega-menu/home-megaMenu";
import { detectDevice } from "../lib/platform/detect-device";
import { GoBackURL } from "../lib/redirection/redirection";
import { AddToBookMark, getBookmarkArticle, removeBookMark } from "../services/servicecity";
import Authmodals from "../containers/authmodals";
import { SET_MEGA_MENU_DATA } from "../redux/actions/actionTypes";
class BlogDetails extends Component {
  static async getInitialProps({ ctx }) {
    let { bid } = ctx.query;
    let isMobileViewServer = detectDevice(ctx); //returns boolean, true for mobile view.
    let Blogtoken = getCookiees("BlogToken", ctx.req);

    if (!Blogtoken) {
      const getBlogToken = await fetch(
        `https://ghost.emporium.ae/ghost/api/v3/admin/token`
      );

      const BlogToken = await getBlogToken.json();
      Blogtoken = BlogToken ? BlogToken.token : "";
    }

    const getBlogData = await fetch(
      `https://ghost.emporium.ae/ghost/api/v3/admin/posts/${bid}`,
      {
        method: "get",
        headers: {
          Authorization: `Ghost ${Blogtoken}`,
        },
      }
    );

    const BlogData = await getBlogData.json();

    return {
      isMobileViewServer: Boolean(isMobileViewServer),
      BlogData,
      Blogtoken,
    };
  }

  state = {
    loading: true,
    BlogData: this.props.BlogData.posts,
    isMobileView: this.props.isMobileViewServer,
    menu: [],
  };

  componentDidMount = () => {
    setupBlogTokenOnLoad(this.props.Blogtoken);
    this.props.dispatch(getCartAction()); // Get cart action
    this.props.dispatch(getUserProfile());
    this.setState({
      header: JSON.parse(getLocalStorage("header")) || {},

    });
    attachListener(window, RESIZE, this.handleResize);
    this.handleMegaMenu();
    this.handleResize()
    this.getArticle()
    this.setState({
      loading: false,
    });
  };
  componentDidUpdate(prevProps) {
    if (prevProps.userProfileData != this.props.userProfileData) {
      this.getArticle()
    }
  }
  // handleShareProduct = (data) => {
  //   if (navigator.share) {
  //     navigator
  //       .share({
  //         title: data.title || APP_NAME,
  //         text: `Tap on the link and checkout storie`,
  //         url: window.location.href,
  //       })
  //       .then(() => {
  //       });
  //   } else {
  //   }
  // }; //Added nativeShare function In the render sa of its alternative
  componentWillUnmount = () => {
    removeListener(window, RESIZE, this.handleResize);
  };

  handleResize = () => {
    this.setState({ windowSize: window.outerWidth });
  };

  setCurrentWindowSize = () => {
    this.setState({ windowSize: window.outerWidth });
  };

  // Get Mega Menu Details New API Call
  handleMegaMenu = () => {
    if(this.props.megaMenu && this.props.megaMenu.length > 0){
      this.setState({
        menu: this.props.megaMenu,
      });
    } else {
      getMegaMenu()
        .then((data) => {
          this.props.dispatch({type: SET_MEGA_MENU_DATA, data: data?.data?.data});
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
  isArticleBookmarked = (data) => {
    let isBookmarked = false
    this.state.bookmarkedArticle && this.state.bookmarkedArticle.map((articleID) => {
      if (articleID == data.id) {
        isBookmarked = true
      }
    })
    return isBookmarked
  }
  getArticle = () => {
    const userId = this.props.userProfileData && this.props.userProfileData.userId
    userId && (
      getBookmarkArticle(userId)
        .then((responce) => {
          let bookmarkArticle = responce.data && responce.data.data && responce.data.data.bookmarks;
          this.setState({
            bookmarkedArticle: bookmarkArticle,
          })
        })
        .catch((err) => {})
    )
  }
  handlePostAPIBookmark = (data) => {
    const { userProfileData } = this.props
    const isBookmarked = this.isArticleBookmarked(data)

    if (userProfileData) {
      const bodyObj = {
        userId: userProfileData.userId,
        bookmarkId: data.id
      }
      if (isBookmarked) {
        removeBookMark(bodyObj)
          .then((response) =>
            this.getArticle()
          )
          .catch((err) => {
          });
      } else {
        AddToBookMark(bodyObj)
          .then((response) => {
            this.getArticle()
          })
          .catch((err) => {
          });
      }
    } else {
      this.handleAuthOpen()
    }
  }

  handleAuthOpen = () => {
    this.setState({
      authLogin: !this.state.authLogin
    });
  };
  render() {
    const { locale } = this.props;
    const { BlogData, loading, windowSize, menu, header } = this.state;
    const  nativeShare = async(props) => {
      if (typeof window !== "undefined") {
          if ("navigator" in window){
              const { navigator } = window;
              if (navigator.share === undefined) {
                  console.log('Error: Unsupported feature: navigator.share');
                  return true;
                }
                const title = props?.title;
                const text = `Tap on the link and checkout storie`;
                const url = window.location.href;
                try {
                  await navigator.share({url});
                } catch (error) {
                  console.log('Error sharing: ' + error);
                  return false;
              }
              return false;
          }
      }
    }
    return (
      <Context.Provider value={{ locale: locale }}>
        {windowSize > MOBILE_SIZE ? (
          <Wrapper>
            <Header
              BlogPage={true}
              profile={true}
              HomeBtn={true}
              newEcom={true}
              ecomheader={header}
              tabwidth={windowSize}
              menu={menu}
              userProfileData={this.props.userProfileData}
            />

            {/* Header Module */}
            {windowSize < LARGE_SIZE ? (
              ""
            ) : (
              <NewMegaMenu menu={menu} newEcom={true} />
            )}

            <BlogDetailPage BlogData={BlogData} loading={loading} isMobileView={this.state.isMobileView} />
          </Wrapper>
        ) : (
          <Wrapper>
            {/* Header Module */}
            <div className="row py-3 m-0 header_section border-bottom">
              <div className="col-auto arrow-dimension" onClick={() => GoBackURL()}>
                <img src={MOBILE_LEFTARROW_LIGHT} width="15px" alt=""/>
              </div>
              <div className="col text-center">
                <p className="header__title text-truncate">{BlogData[0].title}</p>
              </div>
              <div className="col-auto d-flex pl-0 pr-2">
                <div className="pr-2"><img src={NewShare} className="img-fluid px-1" width="22px" height="16px" onClick={() => nativeShare(BlogData[0])} alt=""/></div>
                {/* <div onClick={() => this.handlePostAPIBookmark(BlogData[0])}>
                  {this.isArticleBookmarked(BlogData[0]) ? (
                    <img
                      src={BOOKMARK_FILL_CIRCLE}
                      className="bookmarkIcon"
                    />
                  ) : (
                    <img
                      src={BOOKMARK_ICON}
                      className="bookmarkIcon"
                    />

                  )}</div> */}
              </div>
            </div>
            <BlogDetailPage BlogData={BlogData} loading={loading} isMobileView={this.state.isMobileView} />
          </Wrapper>
        )}
        <MainDrawer
          open={this.state.authLogin}
          onClose={this.handleAuthOpen}
        >
          <Authmodals
            IsMobile={true}
            MobileView={true}
            MobileClose={this.handleAuthOpen}
          />
        </MainDrawer>
        <style jsx>
          {`
            .header_section{
              position: sticky;
              top: 0;
              background: #fff;
              box-shadow: 0 -6px 24px rgb(0 0 0 / 20%);
            }
            .header__title{
              font-size: 14px;
              width: 173px;
              margin: auto;
            }
            .bookmarkIcon{
              width:22px;
              height :16px;
            }
            .arrow-dimension{
              display: flex!important;
              align-items: center!important;
              justify-content: center!important;
              width: 15%;
              padding-left: 0;
            }
          `}
        </style>
      </Context.Provider>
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

export default connect(mapStateToProps)(BlogDetails);
