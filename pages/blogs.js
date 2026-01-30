// Mai React Components
import React from "react";
import fetch from "isomorphic-unfetch";
import _JSXStyle from "styled-jsx/style";
import { connect } from "react-redux";

// Wrapper Components
import Wrapper from "../hoc/wrapper";

// Images && Color
import {
  DEFAULT_HEADER_PADDING,
  BLOG_URL,
  MOBILE_SIZE,
  LARGE_SIZE,
  BLOG_STORIES_URL,
  THEME_COLOR,
} from "../lib/config";

// Imported Components
import CustomHead from "../components/html/head";
import SubFooter from "../components/subfooter/home-subFooter";
import Footerbottom from "../components/Footer/footer";
import Context from "../context/context";
import { getCookiees, getLocalStorage } from "../lib/session";
import StoriesPage from "../containers/stories-page/index";
const Header = dynamic(
  () => import("../containers/header/home-header"),
  {
    ssr: false,
  }
);

// Actions
import { getCartAction } from "../redux/actions/cart/cart";
import { getBlog, getAllBlogs } from "../services/blogs";
import { setupBlogTokenOnLoad } from "../lib/data-handler/data-handler";
import { detectDevice } from "../lib/platform/detect-device";
import { RESIZE } from "../listeners/listener";
import { attachListener, removeListener } from "../lib/eventManagement";
import { getMegaMenu } from "../services/menu";
import { getUserProfile } from "../redux/actions/profile/profile";
import NewMegaMenu  from "../containers/mega-menu/home-megaMenu";
import CircularUnderLoad from "../components/loader/circular-loader";
import { CountGettingApi } from "../services/servicecity";
import { SET_MEGA_MENU_DATA } from "../redux/actions/actionTypes";
import dynamic from "next/dynamic";

class Blogs extends React.Component {
  static async getInitialProps(ctx) {
    let Blogtoken = getCookiees("BlogToken", ctx.ctx.req);
    let isMobileViewServer = detectDevice(ctx.ctx); //returns boolean, true for mobile view.
    const getBlogToken = await fetch(BLOG_URL);

    const BlogToken = await getBlogToken.json();
    Blogtoken = BlogToken ? BlogToken.token : "";

    const getAllBlogsData = await fetch(
      `${BLOG_STORIES_URL}/?filter=store_category_id:620cbd0bd3f999273e4839b3&limit=${12}&page=${1}`,
      {
        method: "get",
        headers: {
          Authorization: `Ghost ${Blogtoken}`,
        },
      }
    );

    const allBlogsData = await getAllBlogsData.json();

    return {
      Blogtoken,
      isMobileViewServer: Boolean(isMobileViewServer),
      allBlogsData,
    };
  }

  state = {
    loading: true,
    windowSize:  this.props.isMobileViewServer ? 570 : 1200,
    menu: [],
    blogLoading: true,
    isMobileView: this.props.isMobileViewServer,
    StoriesData: [],
  };

  componentDidMount() {
    setupBlogTokenOnLoad(this.props.Blogtoken);

    this.setState({
      header: JSON.parse(getLocalStorage("header")) || {},
      StoriesData: this.props.allBlogsData,
      blogLoading: false,
    }, () => this.handleBlogCount());

    attachListener(window, RESIZE, this.handleResize);

    this.props.dispatch(getCartAction());
    this.props.dispatch(getUserProfile()); //  Get Profile Action

    // this.handleBlogs(); // Get Blogs API Call
    this.setCurrentWindowSize();
    this.handleMegaMenu();

  }

  // remove resources in this life cycle
  componentWillUnmount = () => {
    removeListener(window, RESIZE, this.handleResize);
  };

  // Get Blog's API Call
  handleBlogs = () => {
    getAllBlogs()
      .then((data) => {
        this.setState({ StoriesData: data && data.data });
        setTimeout(() => {
          this.setState({ blogLoading: false });
        }, 500);
      })
      .catch((err) => {
        this.setState({ StoriesData: [], blogLoading: false });
      });
  };
  handleBlogCount = () => {

    const savedata = this.state.StoriesData?.posts.map((item) => {
      return item.id
    })
    let payoad = {
      blog: savedata
    }
    CountGettingApi(payoad).then((data) => {
    }).catch((err) => { })
  }
  // Blog Pagination
  handleBlogPage = (data) => {
    getBlog(data)
      .then((data) => {
        this.setState(
          {
            StoriesData: data && data.data ? data.data : [],
          },
          () => {
            window.scrollTo(0, 0);
          }
        );

        setTimeout(() => {
          this.setState({ blogLoading: false });
        }, 500);
      })
      .catch((err) => {
        this.setState({
          StoriesData: [],
          blogLoading: false,
        });
      });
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
          this.props.dispatch({type: SET_MEGA_MENU_DATA, data: data?.data?.data})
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

  handleResize = () => {
    this.setState({ windowSize: window.outerWidth });
  };

  setCurrentWindowSize = () => {
    this.setState({ windowSize: window.outerWidth });
  };

  render() {
    const { locale } = this.props;
    const { StoriesData, windowSize, menu, blogLoading, header } = this.state;
    return (
      <Wrapper>
        <CustomHead 
         description={"Be the first to know about the latest fashion and beauty trends and find your personal guide for the best lifestyle and wellness tips. Join our community now!"}
         title={"Blog on Fashion Trends & Apparels"}
         ogTitle={"Collection of Blogs  On Everything Sustainable  - Meolaa"}
        />

        {windowSize < MOBILE_SIZE ? (
           <Context.Provider value={{ locale: locale }}>
           {blogLoading ? (
             <div
               className="row justify-content-center align-items-center"
               style={{ height: "100vh" }}
             >
               <CircularUnderLoad
                 loaderStyle={{ color: THEME_COLOR }}
                 thickness={3}
               />
             </div>
           ) : (
             <StoriesPage
               StoriesData={StoriesData && StoriesData.posts}
               handleBlogPage={this.handleBlogPage}
               Pagination={StoriesData}
               blogLoading={blogLoading}
               windowSize={windowSize}
               userProfileData={this.props.userProfileData}
             />
           )}
         </Context.Provider>
        ) : (
          <Context.Provider value={{ locale: locale }}>
            <Header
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

            <StoriesPage
              StoriesData={StoriesData && StoriesData.posts}
              handleBlogPage={this.handleBlogPage}
              Pagination={StoriesData}
              blogLoading={blogLoading}
              windowSize={windowSize}
            />

            <div className="pt-5">
              <SubFooter />
            </div>

            {/* Footer Module */}
            <Footerbottom />
          </Context.Provider>
         
        )}

        <style jsx>
          {`
            .Cart_Continer {
              background: #f2f2f2;
              padding-top: ${DEFAULT_HEADER_PADDING};
            }

            .blog_container {
              margin-top: ${DEFAULT_HEADER_PADDING};
              height: 90vh;
              display: flex;
              justify-content: center;
              align-items: center;
            }

            .cart_header h5 {
              //font-weight: 600;
              font-size: 18px;
            }

            .cart_box {
              background: #fff;
              box-shadow: 0px 1px 6px rgba(0, 0, 0, 0.1);
            }

            .cartpro_header h4 {
              font-size: 20px;
              font-weight: normal;
            }

            .cartpro_header p {
              font-size: 12px;
              color: #7b7b7b;
            }

            .cartpro_seller span:nth-child(1) {
              font-size: 14px;
              color: #7b7b7b;
              text-transform: uppercase;
            }

            .cartpro_seller span:nth-child(2) {
              font-size: 14px;
              color: #20296e;
            }

            .cart_empty {
              clear: both;
              font-size: 14px;
              cursor: pointer;
            }

            .cartPrice p {
              border-bottom: 1px solid #bababa;
              font-size: 18px;
              //font-weight: 600;
            }

            .cart_pricing p {
              color: #000000;
              font-size: 14px;
              // font-weight: 500;
              margin-bottom: 5px !important;
            }

            .cart_terms p {
              color: #979797;
              font-size: 12px;
            }
          `}
        </style>
      </Wrapper>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    megaMenu: state.megaMenu,
    selectedLang: state.selectedLang,
    locale: state.locale,
    cartProducts: state.cartProducts,
    menuCategories: state.menuCategories,
    userProfileData: state.userProfileData,
  };
};

export default connect(mapStateToProps)(Blogs);
