import React from "react";
import _JSXStyle from "styled-jsx/style";

// Wrapper Module
import Wrapper from "../../hoc/wrapper";

// Imported Components
import CustomDialog from "../../components/model/model";
import BottomDrawer from "../../components/Drawer/bottom-drawer";
import ShowVideo from "./show-video";
import AboutUs from "../../pages/about";

// Color and Assets
import {
  THEME_COLOR,
  WHITE_COLOR,
  Purple_Color,
  Dumm_About,
  Facebook_about,
  Linked_about,
  Close_icon,
  Twitter_about,
  website_logo,
  CROSS,
  FONT_FAMILY,
  FONT_FAMILY_IM,
  FONT_FAMILY2,
  FONT_FAMILY3_REGULAR,
  FONT_FAMILY_LIGHT,
} from "../../lib/config";
import { parseStringToHtml } from "../../lib/parsers/html-parser";
import Model from "../../components/model/model";

// React Slick Slider Module
import Slider from "react-slick";

// Gallery module
import Carousel, { Modal, ModalGateway } from "react-images";
import { getCookie } from "../../lib/session";
import { RESIZE } from "../../listeners/listener";
import { attachListener, removeListener } from "../../lib/eventManagement";
import Icon from "../../components/icon/Icon";
import { connect } from "react-redux";

const settings = {
  dots: true,
  slidesToShow: 5,
  slidesPerRow: 1,
  slidesToScroll: 1,
  dots: false,
  className: "center",
  infinite: true,
  centerPadding: "60px",
  speed: 500,
  rows: 2,
  responsive: [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 3,
        slidesPerRow: 1,
        slidesToScroll: 1,
        dots: false,
        className: "center",
        infinite: true,
        centerPadding: "60px",
        speed: 500,
        rows: 2,
      },
    },
    {
      breakpoint: 600,
      settings: {
        slidesToShow: 2,
        slidesPerRow: 1,
        slidesToScroll: 1,
        dots: false,
        className: "center",
        infinite: true,
        centerPadding: "60px",
        speed: 500,
        rows: 2,
      },
    },
    {
      breakpoint: 480,
      settings: {
        slidesToShow: 1,
        slidesPerRow: 2,
        slidesToScroll: 1,
        dots: false,
        className: "center",
        infinite: true,
        centerPadding: "60px",
        speed: 500,
        rows: 2,
      },
    },
  ],
};

class AboutUsData extends React.Component {
  state = {
    aboutModel: false,
    modalIsOpen: false,
    tabwidth: this.props.isMobileViewServer ? 570 : 1200,
  };

  // Toggle gallery
  toggleModal = (index) => {
    this.setState((state) => ({
      modalIsOpen: !state.modalIsOpen,
      SelectedIndex: index,
    }));
  };

  componentDidMount = () => {
    attachListener(window, RESIZE, this.handleResize);
  };

   // remove resources in this life cycle
   componentWillUnmount = () => {
    removeListener(window, RESIZE, this.handleResize);
  };

   // update the window size in state
   handleResize = () => {
    this.setState({ tabwidth: window.outerWidth });
  };

  // More Model
  handleData = (data) => {
    this.setState({
      UserAbout: data && data.aboutPerson,
      Username: data && data.personName,
      aboutModel: true,
    });
  };

  // Close Model
  handleCloseModel = () => {
    this.setState({
      aboutModel: false,
    });
  };

  render() {
    const { AboutData, isMobile , locale } = this.props;
    const { modalIsOpen, SelectedIndex, tabwidth } = this.state;

    let imageGallery =
    AboutData && AboutData.gallery && AboutData.gallery.length > 0
    ? AboutData.gallery.map((data, index) => {
      return {
        source:
        data && data.imgUrls
        ? data.imgUrls.largeImg ||
        data.imgUrls.mediumImg ||
        data.imgUrls.smallImg
        : Dumm_About,
      };
    })
    : "";

    return (
      <Wrapper>
        <div className="main_container ">
          {/* Banner Module */}
          {/* <div className="Img_Container position-relative">
            {!isMobile && <h1 className="centered">About Us</h1>}
            {!isMobile ? (
              <div
                className="bannerSec pt-5"
                style={{
                  height: "350px",
                  backgroundImage: `url(${
                    AboutData &&
                    AboutData.bannerImages &&
                    AboutData.bannerImages.webUrl
                  })`,
                }}
              >
                <div className="row justify-content-center banner_text">
                  <div className="col-11 col-sm-11 col-md-11 col-lg-11 col-xl-9 text-center">
                    <div className="row">
                      <div className="col-12">
                        <div className="boutique_banner">
                         
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="">
                <AboutUs />
              </div>
            )}
          </div> */}

          {/* About website Module */}
          <div
            className={
              isMobile
                ? `row m-0 justify-content-center pt-3`
                : `row justify-content-center pt-5`
            }
          >
            <div
              className={
                isMobile
                  ? `col-11 col-sm-11 col-md-11 col-lg-11 col-xl-11 border-bottom pb-4`
                  : `col-11 col-sm-11 col-md-11 col-lg-11 col-xl-11 border-bottom pb-5`
              }
            >
              <div className="row">
                <div className={`col-12 px-0`}>
                  <p
                    className={
                      isMobile ? `m-0 about_text_mobile` : `m-0 about_text`
                    }
                  >
                    {AboutData && AboutData.aboutEditor
                      ? parseStringToHtml(AboutData.aboutEditor)
                      : ""}
                  </p>
                </div>
                {AboutData &&
                AboutData.timings &&
                AboutData.timings.length > 0 ? (
                  <div className="col-3">
                    <div className="border p-3 table_timing">
                      <h4 className="mb-3">Timings</h4>
                      {AboutData &&
                      AboutData.timings &&
                      AboutData.timings.length > 0
                        ? AboutData.timings.map((data, index) => (
                            <div className="row" key={index}>
                              <div className="col-4 pr-0">
                                <p className="m-0">{data.day} </p>
                              </div>
                              <div className="col-1">:</div>
                              <div className="col-6 pl-0">
                                <p className="m-0">
                                  {data.start} - {data.end}
                                </p>
                              </div>
                            </div>
                          ))
                        : ""}
                    </div>
                  </div>
                ) : (
                  ""
                )}
              </div>
            </div>
          </div>

          {/* gallery Full View Model */}
          <ModalGateway>
            {modalIsOpen ? (
              <Modal onClose={this.toggleModal}>
                <Carousel
                  views={imageGallery}
                  currentIndex={1}
                />
              </Modal>
            ) : null}
          </ModalGateway>

          {/* Gallery Module */}
          {AboutData && AboutData.gallery && AboutData.gallery.length > 0 ? (
              <div
                className={
                  isMobile
                    ? `row justify-content-center pt-3`
                    : `row justify-content-center pt-5`
                }
              >
                <div className="col-11 col-sm-11 col-md-11 col-lg-11 col-xl-11 border-bottom pb-3">
                  <div className={isMobile ? `heading_mobile` : `heading`}>
                    {locale?.Gallery}
                  </div>
                  <div className={isMobile ? `pt-3 pb-1` : `py-4`}>
                    <div className="col-12">
                      <div className="row">
                        {AboutData && AboutData.gallery
                          ? AboutData.gallery.map((data, index) => (
                            <div className="col-12 col-md-3 col-lg-3 p-0">
                                <img
                                  src={
                                    data && data.imgUrls
                                      ? data.imgUrls.largeImg ||
                                      data.imgUrls.mediumImg ||
                                      data.imgUrls.smallImg
                                      : Dumm_About
                                  }
                                  onClick={ () => this.toggleModal(index)}
                                  width="100%"
                                  className="gallery_img"
                                  alt=""
                                />
                              </div>
                           
                          ))
                          : ""}

                      </div>
                    </div>

                    {/* <Slider {...settings}>
                      {AboutData && AboutData.gallery
                        ? AboutData.gallery.map((data, index) => (
                          <div key={index}>
                            <img
                              src={
                                data && data.imgUrls
                                  ? data.imgUrls.largeImg ||
                                  data.imgUrls.mediumImg ||
                                  data.imgUrls.smallImg
                                  : Dumm_About
                              }
                              onClick={this.toggleModal.bind(this, index)}
                              width="100%"
                              className="gallery_img"
                            />
                          </div>
                        ))
                        : ""}
                    </Slider> */}
                  </div>
                </div>
              </div>
            ) : (
              ""
            )}

          {/* Team Module */}
          {AboutData &&
          AboutData.teamMembers &&
          AboutData.teamMembers.length > 0 ? (
            <div
              className={
                isMobile
                  ? `row m-0 justify-content-center pt-3`
                  : `row justify-content-center pt-5`
              }
            >
              <div
                className={
                  isMobile
                    ? `col-11 col-sm-11 col-md-11 col-lg-11 col-xl-11 pb-2`
                    : `col-11 col-sm-11 col-md-11 col-lg-11 col-xl-11 pb-5`
                }
              >
                <div className={isMobile ? `heading_mobile` : `heading`}>
                  {locale?.TeamMembers}
                </div>
                <div className={isMobile ? `pt-2 pb-3` : "py-4 col-12"}>
                  <div className="row aboutTeamMembers">
                    {AboutData &&
                    AboutData.teamMembers &&
                    AboutData.teamMembers.length > 0
                      ? AboutData.teamMembers.map((data, index) => (
                          <div
                            className={
                              isMobile
                                ? `col-sm-12 col-md-4 col-lg-4 col-xl-4 textAlignment mt-1`
                                : `px-4 text-left mt-1 webTeamMember text-center`
                            }
                            key={index}
                          >
                            <div
                              className={
                                isMobile ? `team_box_mobile` : `team_box`
                              }
                            >
                              <img className="personProfile" src={data.profilePicIcon || website_logo} alt=""/>
                              <h4 className={isMobile ? `mt-2 text-center` : `mt-3 text-left`}>
                                {data.personName}
                              </h4>

                              <h5>{data.aboutPerson}</h5>

                              <p className="ceoname">{data.aboutPersonDesignation}</p>

                              <div className={isMobile ? "row justify-content-center pl-1" : "row justify-content-center"}>
                                <a href={data.instagramLink} target="_blank">
                                  <img
                                    src={
                                      data.instagramIcon
                                        ? data.instagramIcon
                                        : Facebook_about
                                    }
                                    className={
                                      isMobile
                                        ? `social_icon_mobile`
                                        : `social_icon`
                                    }
                                    alt=""
                                  ></img>
                                </a>

                                <a href={data.facebookLink} target="_blank">
                                  <img
                                    src={
                                      data.facebookIcon
                                        ? data.facebookIcon
                                        : Facebook_about
                                    }
                                    className={
                                      isMobile
                                        ? `social_icon_mobile`
                                        : `social_icon`
                                    }
                                    alt=""
                                  ></img>
                                </a>

                                <a href={data.twitterLink} target="_blank">
                                  <img
                                    src={
                                      data.twitterIcon
                                        ? data.twitterIcon
                                        : Twitter_about
                                    }
                                    className={
                                      isMobile
                                        ? `social_icon_mobile`
                                        : `social_icon`
                                    }
                                    alt=""
                                  ></img>
                                </a>
                                <a href={data.linkedInLink} target="_blank">
                                  <img
                                    src={
                                      data.linkedInIcon
                                        ? data.linkedInIcon
                                        : Linked_about
                                    }
                                    className={
                                      isMobile
                                        ? `social_icon_mobile`
                                        : `social_icon`
                                    }
                                    alt=""
                                  ></img>
                                </a>
                              </div>

                              {data.aboutPerson.split("").length > 90 ? (
                                <button
                                  className={
                                    isMobile
                                      ? `view_gallery mt-3 mb-3`
                                      : `view_gallery mt-3`
                                  }
                                  onClick={this.handleData.bind(this, data)}
                                >
                                  View More
                                </button>
                              ) : (
                                ""
                              )}
                            </div>
                          </div>
                        ))
                      : ""}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            ""
          )}
        </div>

        {/* Auth Model */}
        {isMobile ? (
          <BottomDrawer
            open={this.state.aboutModel}
            onClose={this.handleCloseModel}
          >
            <div
              className={
                isMobile ? `about_container_mobile` : `about_container`
              }
            >
              <div className="row mb-2">
                <div className="col-9 text-left">
                  <p className="m-0 userName">About {this.state.Username}</p>
                </div>
                <div className="col-3 text-right">
                  {/* <img
                    src={Close_icon}
                    className="close_icon"
                    onClick={this.handleCloseModel}
                  /> */}
                   <Icon
                    icon={`${CROSS}#closeSvgIcon`}
                    onClick={this.handleCloseModel}
                    class="cursor close_icon"
                    size="15px"
                    color="var(--font-color)"
                  />
                </div>
              </div>
              <h5 className={isMobile ? `userAbout` : ``}>
                {this.state.UserAbout}
              </h5>
            </div>
          </BottomDrawer>
        ) : (
          <Model open={this.state.aboutModel} onClose={this.handleCloseModel}>
            <div
              className={
                isMobile ? `about_container_mobile` : `about_container`
              }
            >
              <div className="row mb-2">
                <div className="col-9 text-left">
                  <p className="m-0 userName">About {this.state.Username}</p>
                </div>
                <div className="col-3 text-right">
                <Icon
                    icon={`${CROSS}#closeSvgIcon`}
                    onClick={this.handleCloseModel}
                    class="cursor close_icon"
                    size="15px"
                    color="var(--font-color)"
                  />
                </div>
              </div>
              <h5 className={isMobile ? `userAbout` : ``}>
                {this.state.UserAbout}
              </h5>
            </div>
          </Model>
        )}

        <style jsx>
          {`
            .bannerSec {
              background-color: ${Purple_Color};
              color: ${WHITE_COLOR};
              background-position: bottom 0px center;
              background-size: cover;
              height: 35vh;
              align-items: center;
              display: flex;
              justify-content: center;
            }
            .ceoname{
              color:var(--font-color) !important;
            }

            .bannerSec_mobile {
              background-color: ${Purple_Color};
              height: 320px;
            }

            .bannerSec_mobile img {
              background-size: cover;
              background-repeat: no-repeat;
              height: 100%;
              width: 100%;
            }

            .userName {
              font-weight: 500;
            }

            .close_icon {
              cursor: pointer;
            }

            .userAbout {
              text-align: justify;
              line-height: 1.25;
              color: var(--font-color);
            }

            .person_Name {
              font-size: 16px !important;
            }

            .about_container {
              padding: 15px;
              width: 600px;
              height: auto;
              background: var(--background-color);

            }

            .about_container_mobile {
              padding: 15px;
              width: 100%;
              height: 55vh;
              background: var(--background-color);
            }

            .about_container p,
            .about_container_mobile p {
              font-size: 16px;
              color: var(--font-color);
            }

            .about_container h5 {
              font-size: 15px;
              color: #58595b;
              line-height: 19px;
              border-top: 1px solid;
              padding-top: 15px;
            }

            .personProfile{
                width: 140px!important;
                cursor: pointer!important;
                border-radius: 50%!important;
                height: 140px;
                object-fit: cover;
            }

            .about_container_mobile h5 {
              font-size: 13px;
              color: #58595b;
              line-height: 20px;
              border-top: 1px solid;
              padding-top: 15px;
            }

            .gallery_img {
              width: 100%;
              height: 200px;
              object-fit: unset;
              cursor: pointer;
              padding: 0 8px 8px 8px;
            }

            .banner_text {
              width: 100%;
              padding-top: 15px;
            }

            .about_text {
              font-size: 17px;
              font-family:${FONT_FAMILY_IM};
            }
            .about_text p {
              font-size: 17px;
              font-family:${FONT_FAMILY_IM};
            }


            .about_text_mobile {
              font-size: 13px;
              line-height: 19px;
              text-align: justify;
              color: var(--font-color);
            }

            :global(.about_text_mobile p) {
              margin-bottom: 0px !important;
            }

            .about_data h6 {
              font-size: 16px;
              font-weight: 600;
              color: #58595b;
            }

            .about_data p {
              font-size: 15px;
            }

            .table_timing h4 {
              font-size: 21px;
              font-weight: 600;
            }

            .table_timing p {
              font-size: 15px;
              color: #58595b;
              padding-bottom: 10px;
            }

            .heading {
              font-size: 24px;
              font-family:${FONT_FAMILY};
              color: var(--font-color);
            }

            .heading_mobile {
              font-size: 21px;
              text-align: center;
              color: var(--font-color);
            }

            .view_gallery {
              background: ${THEME_COLOR};
              color: var(--background-light);
              font-weight: bold;
              border: none;
              width: 105px;
              height: 35px;
              border-radius: 30px;
            }

            .social_icon {
              width: 30px !important;
              cursor: pointer !important;
              margin: 0 5px;
              border-radius: 24px;
              filter: ${this.props.isDark ? 'invert(0.9)' : 'invert(0)'};
            }

            .social_icon_mobile {
              width: 22px !important;
              cursor: pointer !important;
              margin: 0 4px;
              border-radius: 24px;
            }

            .team_box p {
              color: var(--font-color);
            }

            .team_box h4 {
              font-size: 22px;
              font-family:${FONT_FAMILY_LIGHT};
              color: var(--font-color);
            }

            .team_box h5 {
              font-family:${FONT_FAMILY_IM};
              font-size: 14px;              
              color: var(--font-color-2);
              display: -webkit-box;
              -webkit-line-clamp: 3;
              -webkit-box-orient: vertical;
              overflow: hidden;
            }

            .team_box_mobile img {
              // width: 45%;
              // border-radius: 50%;
              // cursor: pointer;
            }

            .team_box_mobile p {
              color: #888888;
              margin-bottom: 5px;
              font-weight: 500;
            }

            .team_box_mobile h4 {
              font-size: 18px;
              color: var(--font-color);
              margin-bottom: 0.25rem !important;
            }

            .team_box_mobile h5 {
              font-size: 13px;
              padding: 6px 20px 0 20px;
              color: #cbced2;
              display: -webkit-box;
              -webkit-line-clamp: 3;
              -webkit-box-orient: vertical;
              overflow: hidden;
              font-weight: 400;
              text-align: center;
              line-height: 20px;
            }

            // .aboutTeamMembers > div:nth-child(1) > .team_box_mobile h5 {
            //   text-align: justify;
            // }

            .webTeamMember:first-child{
              padding-left: 0px !important;
            }
            .team_box{
              width: fit-content;
            }

            // media query for mobile
            @media only screen and (max-width: 600px) {
              .team_box_mobile{
                width: 100%;
              }
              .textAlignment{
                text-align: center;
              }
            }

            // media query for iPad
            @media only screen and (min-width: 600px) {
              .team_box_mobile{
                width: fit-content;
              }
              .textAlignment{
                text-align: left;
              }
            }

            // media query for iPad
            @media only screen and (min-width: 768px) and (max-width: 1024px) {
              .about_container_mobile {
                padding: 15px;
                width: 100%;
                height: auto;
              }
              .about_text_mobile {
                font-size: 15px;
                line-height: 20px;
                text-align: justify;
              }
              .heading_mobile {
                text-align: left;
              }
              .team_box_mobile h5 {
                font-size: 14px;
                padding-top: 20px;
                text-align: center;
              }
              .team_box_mobile img {
                width: 50%;
              }
            }
            //media query for iPad-pro
            @media only screen and (min-width: 1024px) and (max-width: 1366px) {
              .about_container_mobile {
                padding: 15px;
                width: 100%;
                height: auto;
              }
              .about_text_mobile {
                font-size: 15px;
                line-height: 20px;
                text-align: justify;
              }
              .heading_mobile {
                text-align: left;
              }
              .team_box_mobile h5 {
                font-size: 14px;
                padding-top: 20px;
                text-align: center;
              }
              .team_box_mobile img {
                width: 50%;
              }
            }

            @media only screen and (max-width: 480px) {
              .gallery_img {
                height: 175px;
                padding: 0 3px 3px 3px;
              }
            }
          `}
        </style>
      </Wrapper>
    );
  }
}

// export default AboutUsData;

const mapStateToProps = (state) => {
  return {
    isDark: state.isDark,
    locale:state.locale
  };
};

// export default connect(mapStateToProps)(SubFooter);
export default connect(mapStateToProps, null)(AboutUsData);