import React, { Component } from "react";
import Wrapper from "../../hoc/wrapper";
import MobileHeader from "../../components/mobile-header/header";
import {
  Purple_Color,
  WHITE_COLOR,
  BG_LightGREY_COLOR_1,
  Artisans_1,
  BOX_SHADOW_GREY,
  FONTGREY_COLOR,
  PLACE_HOLDER2,
  Chevron_Right,
  Chevron_Left,
  BLACK_COLOR,
  THEME_COLOR,
  Purple_Theme,
  CARTBAG,
  BOOKMARK_ICON,
  SHARE_ICON,
  ladie1,
  BOOKMARK_FILL_CIRCLE,
  BOOKMARK_NOT_FILL_CIRCLE,
  APP_NAME,
  RIGHTARROW,
  MOBILE_SIZE,
  HOMEICON,
  FONT_FAMILY3_BOLD,
  FONT_FAMILY_NEWS,
  FONT_FAMILY_LIGHT
} from "../../lib/config";
import ReactPaginate from "react-paginate";
import _JSXStyle from "styled-jsx/style";
import MainDrawer from "../../components/Drawer/Drawer";
// Moment Js Components
import moment from "moment";
import CustomLink from "../../components/link/link";
import MobileLogin from "../../pages/user";
import { GoBackURL } from "../../lib/redirection/redirection";
import CircularUnderLoad from "../../components/loader/circular-loader";
import { AddToBookMark, getBookmarkArticle, removeBookMark } from "../../services/servicecity";
import Authmodals from '../authmodals';
import { getCookie } from '../../lib/session';
import { Router } from "next/router";
class index extends Component {
  state = {
    pageCount: 5,
    isloaded: false,
  };

  componentDidMount() {
    this.setState({ isloaded: true });
    this.getArticle()
  }
  componentDidUpdate(prevProps) {
    if (prevProps.userProfileData != this.props.userProfileData) {
      this.getArticle()
    }
  }
  handlePageClick = (page) => {
    this.props.handleBlogPage && this.props.handleBlogPage(page.selected + 1);
  };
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
        .catch((err) => { })
    )
  }
  handleFormatDate = (date) => {
    let tempDate = date;
    let formatDate = moment(tempDate).format("LL");
    return formatDate;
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
  handleRoute = () => {
    !getCookie("catId") ? Router.push("/") : GoBackURL();
  };
  handleAuthOpen = () => {
    this.setState({
      authLogin: !this.state.authLogin
    });
  };
  handleShareProduct = (data) => {
    if (navigator.share) {
      navigator
        .share({
          title: data.title || APP_NAME,
          text: `Tap on the link and checkout storie`,
          url: window.location.href,
        })
        .then(() => {
        });
    } else {
    }
  };
  render() {
    const { StoriesData, Pagination, windowSize, blogLoading } = this.props;
    return (
      <Wrapper>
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
        ) : windowSize < MOBILE_SIZE ? (
          <Wrapper>
            {/* Header Module */}
            {/* <MobileHeader
              Headername="Stories"
              icon="fa fa-arrow-left"
              onClose={() => GoBackURL()}
            /> */}
            <div className="headerSection py-3">
              <div className="col-auto">
                <img src={RIGHTARROW} onClick={() => GoBackURL()} width="15px" alt="go-back-icon" />
                <span className='mar-left-5' onClick={() => this.handleRoute('home')}>
                  <img
                    src={HOMEICON}
                    width={"18px"}
                    alt="HOMEICON"
                  // onClick={GoBackURL}
                  />
                </span>
              </div>
              <div className="col heading text-center p-0">
                Discover
              </div>
              <div className="col-1"></div>
            </div>
            <div style={{ paddingTop: '56px' }}>
              {/* Stories Section */}
              {StoriesData && StoriesData.length > 0 ? (
                StoriesData.map((data, index) => (

                  <div className="separator_border pt-2 pb-4" key={index}>
                    <CustomLink
                      href={`/blog-details/${data.title.replace(/ /g, "-")}?bid=${data.id
                        }`}
                      as={`/blog-details/${data.title.replace(/ /g, "-")}?bid=${data.id
                        }`}
                    >
                      <div className="image__section">
                        <img
                          src={data.feature_image || PLACE_HOLDER2}
                          className="img-fluid"
                          width="100%"
                          height="auto"
                          alt=""
                        />
                      </div>
                    </CustomLink>

                    <div className="pt-2 px-3">
                      <div className="d-flex chips__section">

                        {data.tags && data.tags.length > 0 ?
                          data.tags.map((items) => {
                            return (
                              <div className="chips__Contaion">{items.name}</div>
                            )
                          }) : ""}
                      </div>
                      <div className="storie_title py-2">{data.title}</div>
                      <div className="storie_description text_lite_color">
                        {data.excerpt}
                      </div>
                      <div className="d-flex justify-content-between pt-2 align-items-center">
                        <div className="text_lite_color py-2" style={{ fontSize: '3vw' }}>
                          {this.handleFormatDate(data.published_at)}
                        </div>
                        {/* <div className="d-flex align-items-center product_box_section py-1 px-3">
                          <div>
                            <img
                              src={CARTBAG}
                              className="img-fluid pr-1"
                              width="20px"
                              height={"auto"}
                            />
                          </div>
                          <div className="productBtn">4 Products</div>
                        </div> */}
                        <div className="d-flex">
                          <div className="p-2 product_box_section mr-2 d-flex justify-content-center align-items-center" style={{ width: "11vw" }}>
                            <img
                              src={SHARE_ICON}
                              className="img-fluid"
                              onClick={() => this.handleShareProduct(data)}
                              alt=""
                            />
                          </div>
                          <div className="p-2 product_box_section d-flex justify-content-center align-items-center" onClick={() => this.handlePostAPIBookmark(data)} style={{ width: "11vw" }}>
                            {this.isArticleBookmarked(data) ? (
                              <img
                                src={BOOKMARK_FILL_CIRCLE}
                                className="bookmarkIcon"
                                alt=""
                              />
                            ) : (
                              <img
                                src={BOOKMARK_NOT_FILL_CIRCLE}
                                className="bookmarkIcon"
                                alt=""
                              />

                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                ))
              ) : (
                <div className="no_stories">
                  <p>No Stories Found !</p>
                </div>
              )}
            </div>

            <div className="row">
              {StoriesData && StoriesData.length > 0 ? (
                <div className="py-3 pagination-section col-12 text-center">
                  <Wrapper>
                    <span className="itemData">
                      {Pagination &&
                        Pagination.meta &&
                        Pagination.meta.pagination
                        ? Pagination.meta.pagination.total
                        : ""}{" "}
                      Items{" "}
                    </span>

                    <span className="ml-2"> | </span>

                    <ReactPaginate
                      previousLabel={
                        <img
                          className="chevron_btn"
                          src={Chevron_Right}
                          alt=""
                        ></img>
                      }
                      nextLabel={
                        <img
                          className="chevron_btn"
                          src={Chevron_Left}
                          alt=""
                        ></img>
                      }
                      breakLabel={"..."}
                      breakClassName={"break-me"}
                      pageCount={
                        Pagination &&
                          Pagination.meta &&
                          Pagination.meta.pagination
                          ? Pagination.meta.pagination.pages
                          : ""
                      }
                      marginPagesDisplayed={2}
                      pageRangeDisplayed={5}
                      onPageChange={this.handlePageClick}
                      containerClassName={"pagination"}
                      subContainerClassName={"pages pagination"}
                      activeClassName={"active"}
                      pageClassName={"pageNumber"}
                    />
                  </Wrapper>
                </div>
              ) : (
                ""
              )}
            </div>
          </Wrapper>
        ) : (
          <Wrapper>
            <div className="container-fluid paddingDiv">
              <div className="p-0 col-12">
                <div className="row">
                  <div className="bannerSec py-5">
                    <h1 className="bannerHeader">Blogs</h1>
                  </div>
                </div>
                <div className="row Stories_Sec">
                  <div className="col-12 col-sm-12 col-md-12 col-lg-9 col-xl-9 mx-auto">
                    <div className="row mt-4 mb-5 grid-container">
                      {StoriesData && StoriesData.length > 0 ? (
                        StoriesData?.map((data, index) => (
                          <CustomLink
                            href={`/blog-details/${data.title.replace(
                              / /g,
                              "-"
                            )}?bid=${data.id}`}
                            as={`/blog-details/${data.title.replace(
                              / /g,
                              "-"
                            )}?bid=${data.id}`}
                            className="col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 px-0"
                          >

                            <div className="Stories_Card" key={index}>
                              <div>
                                <img
                                  src={data.feature_image || PLACE_HOLDER}
                                  className="blogImg"
                                  alt=""
                                ></img>
                                <h6 className="mt-3">{data.title}</h6>
                                <p className="m-0 blog_data">{data.excerpt}</p>
                              </div>
                              <div>
                                <div className="col-12 px-0 d-flex justify-content-between pt-3">
                                  <span>By {data.primary_author.name}</span>
                                  <span>
                                    {this.handleFormatDate(data.published_at)}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </CustomLink>
                        ))
                      ) : (
                        <div className="row no_blogs">
                          {/* <p>{locale?.NoDiscoverFound || "NoDiscoverFound"}</p> */}
                          <p>No Discover Found !</p>
                        </div>
                      )}
                    </div>

                    {/* Pagination Module */}
                    <div className="row">
                      {StoriesData && StoriesData.length > 0 ? (
                        <div className="py-3 pagination-section col-12 text-center">
                          <Wrapper>
                            <span className="itemData">
                              {Pagination &&
                                Pagination.meta &&
                                Pagination.meta.pagination
                                ? Pagination.meta.pagination.total
                                : ""}{" "}
                              Items{" "}
                            </span>

                            <span className="ml-2"> | </span>

                            <ReactPaginate
                              previousLabel={
                                <img
                                  className="chevron_btn"
                                  src={Chevron_Right}
                                  alt=""
                                ></img>
                              }
                              nextLabel={
                                <img
                                  className="chevron_btn"
                                  src={Chevron_Left}
                                  alt=""
                                ></img>
                              }
                              breakLabel={"..."}
                              breakClassName={"break-me"}
                              pageCount={
                                Pagination &&
                                  Pagination.meta &&
                                  Pagination.meta.pagination
                                  ? Pagination.meta.pagination.pages
                                  : ""
                              }
                              marginPagesDisplayed={2}
                              pageRangeDisplayed={5}
                              onPageChange={this.handlePageClick}
                              containerClassName={"pagination"}
                              subContainerClassName={"pages pagination"}
                              activeClassName={"active"}
                              pageClassName={"pageNumber"}
                            />
                          </Wrapper>
                        </div>
                      ) : (
                        ""
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Wrapper>
        )
        }
        <div className="loginAuth">
          <MainDrawer
            open={this.state.authLogin}
            onClose={this.handleAuthOpen}
            anchor="bottom"
          >
            <MobileLogin
              isCalledAsComponent={true}
              onClose={this.handleAuthOpen}
            />
          </MainDrawer>
        </div>
        <style jsx>
          {`
          .mar-left-5{
            margin-left: 5px;
          }
            .productBtn {
              // font-weight: 900;
            }
            .grid-container {
              display: grid;
              grid-template-columns: auto auto auto;
              grid-gap: 25px;
              // background-color: #2196F3;
              padding: 10px;
            }
            
            .product_box_section {
              align-items: center;
              box-shadow: 1px 1px 6px rgb(0 0 0 / 20%);
              border-radius: 30px;
              background: #fff;
            }
            .separator_border {
              border-bottom: 5px solid #e7e9fa;
              background:#EEE6DD;
            }
            :global(.MuiDrawer-paper){
              overflow: initial!important;
            }
            .chips__Contaion {
              background: #fff;
              color: #4d4d4d;
              padding: 5px 8px;
              margin-right: 6px;
              border-radius: 24px;
            }
            .headerSection{
              position: fixed;
              top: 0px;
              background: rgb(255, 255, 255);
              z-index: 999;
              display: flex;
              width: 100%;
            }
            .heading {
              font-size: 16px;
              // font-weight: 600;
            }
            .storie_title {
              font-size: 4.2vw;
              // font-weight: 900;
            }
            .storie_description {
              display: -webkit-box;
              -webkit-line-clamp: 2;
              -webkit-box-orient: vertical;
              overflow: hidden;
              font-size: 3.7vw;
              text-overflow: ellipsis;
            }
            .text_lite_color {
              color: #5a5a5a;
            }

            .paddingDiv {
              // padding-top: 105px;
            }
            .bannerSec {
              width: 100%;
              height: auto;
              display: flex;
              flex-direction: column;
              justify-content: center;
              align-items: center;
              background: ${THEME_COLOR};
            }
            .no_blogs {
              width: 100%;
              justify-content: center;
              height: 200px;
              align-items: center;
            }
            .no_blogs p {
              font-size: 18px;
              margin: 0;
            }
            .blog_data {
              font-size: 13px;
              display: -webkit-box;
              -webkit-line-clamp: 2;
              -webkit-box-orient: vertical;
              overflow: hidden !important;
            }
            .bannerHeader {
              color: ${WHITE_COLOR};
              font-size: 3rem;
              text-transform: uppercase;
            }
            .no_stories {
              width: 100vw;
              height: 90vh;
              display: flex;
              justify-content: center;
              align-items: center;
              font-size: 17px;
            }
            .bannerSec p {
              margin: 0 auto;
              color: ${WHITE_COLOR};
              font-size: 18px;
              max-width: 60%;
              text-align: center;
            }
            .Stories_Sec {
              background: ${BG_LightGREY_COLOR_1};
              padding-bottom: 25px;
            }
            .blog_content {
              text-decoration: none;
              color: #000;
            }
            .Stories_Card {
              display: flex;
              flex-direction: column;
              justify-content: space-between;
              width: 100%;
              background: ${WHITE_COLOR} !important;
              padding: 10px;
              box-shadow: 0px 0px 6px -1px ${BOX_SHADOW_GREY} !important;
              border-radius: 2px;
              // margin-top: 30px;
              height: 100%; 
              cursor: pointer;
            }
            .Stories_Card img {
              width: 100%;
              height: 200px;
              object-fit: contain;
              background-size: contain;
              border-radius: 5px;
            }
            .Stories_Card h6 {
              font-size: 15px;
              text-transform: uppercase;
              font-family: ${FONT_FAMILY3_BOLD};
            }
            .Stories_Card p {
              font-size: 13px;
              font-family: ${FONT_FAMILY_NEWS};
              display: -webkit-box;
              -webkit-line-clamp: 2;
              -webkit-box-orient: vertical;
              overflow: hidden !important;
              color: ${FONTGREY_COLOR};
            }
            .Stories_Card .footer {
              position: absolute;
              bottom: 10px;
              width: 90%;
            }
            .Stories_Card span {
              font-size: 12px;
              color: ${FONTGREY_COLOR};
              font-family: ${FONT_FAMILY_LIGHT};
              text-transform: capitalize;
            }
            .pagination-section {
              display: flex;
              align-items: center;
              justify-content: center;
            }
            .pagination-section :global(.pagination) {
              margin: 0;
              align-items: center;
            }
            .pagination-section :global(.pageNumber) {
              width: 25px;
              height: 25px;
              text-align: center;
              position: relative;
            }
            .pagination-section :global(.pageNumber a) {
              color: ${BLACK_COLOR};
              font-size: 14px;
              // font-weight: 500;
              position: absolute;
              top: 50%;
              left: 50%;
              transform: translate(-50%, -50%);
            }
            .pagination-section :global(a:hover) {
              cursor: pointer;
              text-decoration: none;
              color: ${THEME_COLOR};
            }
            .pagination-section :global(.pageNumber a:focus) {
              outline: none;
            }
            .pagination-section :global(.pageNumber.active) {
              background: ${THEME_COLOR};
              border-radius: 14px;
              color: ${WHITE_COLOR};
              opacity: 0.8;
            }
            .pagination-section :global(.pageNumber.active a) {
              color: ${WHITE_COLOR} !important;
            }
            .pagination-section :global(.previous, .next) {
              margin: 0px 10px;
            }
            .pagination-section :global(.next) {
              margin: 0px 10px;
            }
            .pagination-section :global(.previous a:focus) {
              outline: none;
            }
            .pagination-section :global(.next a:focus) {
              outline: none;
            }
          `}
        </style>
      </Wrapper >
    );
  }
}

export default index;
