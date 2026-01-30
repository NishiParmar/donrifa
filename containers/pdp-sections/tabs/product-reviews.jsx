import React from "react";
import _JSXStyle from "styled-jsx/style";
import Model from "../../../components/model/model";

// Circle Review Module
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";

// Wrapper Module
import Wrapper from "../../../hoc/wrapper";

// Imported Componnets
import { convertToFloat } from "../../../lib/math/convertToFloat";
import {
  THEME_COLOR,
  BLACK_COLOR,
  WHITE_COLOR,
  THUMBUP,
  NOTHUMBUP,
  CROSS,
  THUMBUP_GREY,
  NOTHUMBUP_THEME,
  WHITESTAR,
  STAR,
} from "../../../lib/config";
import CustomSlider from "../../../components/slider/slider";
import CustomLink from "../../../components/link/link";
// import CircularProgressbar from "../../../components/loader/circular-loader";
import RatingBar from "../../rating/bar-rating";

// Reusable Module
import { likeDislikeReview, reportReview } from "../../../services/post-review";
import { getRatingType } from "../../../lib/ratings/getRatingType";
import { isUserLoggedIn } from "../../../lib/user-actions/isUserLoggedIn";
import { POST_REVIEW, PRODUCT_REVIEW } from "../../../fixtures/path/path";
import { getPercentageRatio } from "../../../lib/math/getPercentageRatio";

// Redux Compoents
import { connect } from "react-redux";
import { Translate } from "@material-ui/icons";


class ProductReviews extends React.Component {
  state = {
    reportedReviews: {},
    ImgView: false,
  };

  createReviewDataInState = (reviewDataFromAPI) => {
    let reviewData = {};

    let reviewDataArray = reviewDataFromAPI || this.props.reviewData;
    reviewDataArray &&
      reviewDataArray.userReviews &&
      reviewDataArray.userReviews.map((review, reviewIndex) => {
        reviewData[[review.reviewId]] = {
          likes: review.likes,
          disLikes: review.disLikes,
          userLikes: review.userLikes,
          userdisLikes: review.userdisLikes
        };
      });

    this.setState({ reviewDataInState: reviewData });
  };

  handleReportReview = (reviewId) => {
    if (isUserLoggedIn()) {
      let payload = {
        reviewId: reviewId,
      };

      reportReview(payload)
        .then(() => {
          let reportedReviews = this.state.reportedReviews;
          reportedReviews[[reviewId]] = true;
          this.setState({});
        })
        .catch(() => {
          let reportedReviews = this.state.reportedReviews;
          reportedReviews[[reviewId]] = true;
          this.setState({});
        });
    } else {
      this.props.handleAuthOpen();
    }
  };

  handleLikeDislike = (type, reviewId) => {
    if (isUserLoggedIn()) {
      let payload = {
        reviewId: reviewId,
      };

      let reviewDataInState = Object.assign({}, this.state.reviewDataInState);

      switch (type) {
        case 0:
          if (!reviewDataInState[[reviewId]]["disliked"]) {
            payload["dislike"] = true;
            reviewDataInState[[reviewId]]["disLikes"] =
              reviewDataInState[[reviewId]]["disLikes"] + 1;
            reviewDataInState[[reviewId]]["disliked"] = true;
            reviewDataInState[[reviewId]]["userdisLikes"] = true;
            reviewDataInState[[reviewId]]["userLikes"] = false;

            if (reviewDataInState[[reviewId]]["liked"]) {
              reviewDataInState[[reviewId]]["likes"] =
                reviewDataInState[[reviewId]]["likes"] - 1;
              reviewDataInState[[reviewId]]["liked"] = false;
            }
          }
          break;
        case 1:
          if (!reviewDataInState[[reviewId]]["liked"]) {
            payload["like"] = true;
            reviewDataInState[[reviewId]]["likes"] =
              reviewDataInState[[reviewId]]["likes"] + 1;
            reviewDataInState[[reviewId]]["liked"] = true;
            reviewDataInState[[reviewId]]["userLikes"] = true;
            reviewDataInState[[reviewId]]["userdisLikes"] = false;
            
            if (reviewDataInState[[reviewId]]["disliked"]) {
              reviewDataInState[[reviewId]]["disLikes"] =
                reviewDataInState[[reviewId]]["disLikes"] - 1;
              reviewDataInState[[reviewId]]["disliked"] = false;
            }
          }
          break;
      }

      this.setState({ reviewDataInState: reviewDataInState }, () => {
      });

      likeDislikeReview(payload)
        .then((data) => {
        })
        .catch((err) => {
        });
    } else {
      this.props.handleAuthOpen();
    }
  };

  componentDidMount = () => {
    this.props.onRef ? this.props.onRef(this) : "";
    this.createReviewDataInState();
  };

  // Open Img Model
  handleReviewImg = (reviewimg) => {
    this.setState({ ImgView: true, Selectedimg: reviewimg });
  };

  // Close Img Model
  handleCloseReviewImg = () => {
    this.setState({ ImgView: false });
  };

  render() {
    const {
      reviewData,
      handleLikeDislike,
      handleAuthOpen,
      preventPostReview,
      preventReviewPagination,
      locale,
    } = this.props;
    const {
      TotalStarRating,
      TotalNoOfReviews,
      attributeRating,
      penCount,
    } = reviewData;
    const { reviewDataInState, reportedReviews, Selectedimg } = this.state;

    const isReviewAvailable =
      reviewData && reviewData.userReviews ? reviewData.userReviews.length : 0;

    let mobilePdpSettings = {
      arrows: true,
      dots: false,
    };
    return (
      <Wrapper>
        <div className="col-12 userRatingSec">
          <div className="px-0 py-4 ProductMoreDetail border-bottom"> 
          <div className="">
            <div className="row align-items-center">
                <div className="text-center col-4">
                  <div className="product_rating">
                    {/* User Ratings */}
                    <div className="row align-items-center justify-content-center">
                      <span  className="pl-1" style={{ fontSize: "30px" }}>
                        {convertToFloat(reviewData.TotalStarRating, 1)}
                      </span>
                      <span className="ml-1">
                        <img
                          src={STAR}
                          width="20px"
                          height="20px"
                          className="ml-1 pb-1"
                          alt=""
                        />
                      </span>
                    </div>
                    <p className="m-0" style={{ fontSize: "12px" }}>
                      {reviewData.TotalNoOfRatings} {locale?.Ratings} &{" "}
                      {reviewData.TotalNoOfReviews} {locale?.Reviewss}
                    </p>
                  </div>
                </div>
                <div className="col-8">
                  <RatingBar reviewData={reviewData} />
                </div>
              </div>
          </div>
          </div>

          {/* User Comments */}
          {reviewData &&
            reviewData.userReviews &&
            reviewData.userReviews.length > 0
            ? reviewData.userReviews.map((review, index) => (
              <div
                key={index}
                className="px-0 py-4"
                style={{ borderBottom: "0.3px solid rgb(224, 224, 224)" }}
              >
                <div className="pb-3">
                  <span
                    className={`m-0 user_review ${getRatingType(
                      review.rating
                    )}`}
                  >
                    {convertToFloat(review.rating, 1)}
                    <img
                      src={WHITESTAR}
                      alt="Star"
                      className="ml-2 mb-1"
                      style={{ fontSize: "11px",height: "11px",width: "11px" }}
                    />
                  </span>
                  <span className="user_cmt ml-3">{review.reviewTitle} </span>
                </div>
                <p className="m-0 userReviewDesc">{review.reviewDesc} </p>

                {review && review.images && review.images.length > 0 ? (
                  <div className="d-flex py-2">
                    {review.images.map((data, index) => (
                      <div key={index}>
                        <img
                          className="mr-2 review_img"
                          src={data}
                          width="45px"
                          height="45px"
                          onClick={this.handleReviewImg.bind(this, review)}
                          alt=""
                        />
                      </div>
                    ))}
                  </div>
                ) : (
                  " "
                )}

                <div className="col-12 mt-1">
                  <div
                    className="row"
                    style={{ color: "#969696", fontSize: "14px" }}
                  >
                    <div className="pl-0 col-6 review_uname">
                      <span>{review.name} ,</span>
                      <span className="mx-1">{review.timestamp}</span>
                    </div>

                    <div
                      className="pr-0 col-6 text-right reviewActions"
                      style={{ cursor: "pointer" }}
                    >
                      <a
                        onClick={this.handleLikeDislike.bind(
                          this,
                          1,
                          review.reviewId
                        )}
                      >
                        <span>
                          {reviewDataInState && reviewDataInState[review.reviewId]["userLikes"] ? <img src={THUMBUP} alt=""/> : <img src={THUMBUP_GREY} alt=""/>}
                          <span className="ml-2 review_number">
                            {reviewDataInState
                              ? reviewDataInState[review.reviewId]["likes"]
                              : ""}
                          </span>
                        </span>
                      </a>

                      <a
                        onClick={this.handleLikeDislike.bind(
                          this,
                          0,
                          review.reviewId
                        )}
                      >
                        <span className="ml-3">
                        {reviewDataInState && reviewDataInState[review.reviewId]["userdisLikes"] ? <img src={NOTHUMBUP_THEME} alt=""/> : <img src={NOTHUMBUP} alt=""/>}

                          <span className="ml-2 review_number">
                            {reviewDataInState
                              ? reviewDataInState[review.reviewId]["disLikes"]
                              : ""}
                          </span>
                        </span>
                      </a>

                      {reportedReviews[review.reviewId] ? (
                        <a
                          onClick={this.handleReportReview.bind(
                            this,
                            review.reviewId
                          )}
                          className="report-abuse"
                          style={{ color: THEME_COLOR }}
                        >
                          {locale.ReportAbuse}
                        </a>
                      ) : (
                        <a
                          onClick={this.handleReportReview.bind(
                            this,
                            review.reviewId
                          )}
                          className="report-abuse"
                        >
                          {locale?.ReportAbuses}
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))
            : " "}

          {preventReviewPagination || penCount <= isReviewAvailable ? (
            ""
          ) : (
            <CustomLink
              href={`/${PRODUCT_REVIEW}?pid=${this.props.productid}&cpid=${this.props.cpid}`}
            >
              <p className="full_review">
                {locale.Seeall} {reviewData && reviewData.penCount}{" "}
                {locale.Reviewss} {" "}
              </p>
            </CustomLink>
          )}
        </div>

        {/* Model For Review Imges */}
        <Model open={this.state.ImgView} onClose={this.handleCloseReviewImg}>
          <div className="col-12 pt-3 pb-2 Review_container position-relative">
            <img
              src={CROSS}
              className="close_model"
              onClick={this.handleCloseReviewImg}
              alt=""
            />
            <div className="m-0 row">
              <div className="col-6 reviewimg_slider">
                <CustomSlider settings={mobilePdpSettings}>
                  {Selectedimg &&
                    Selectedimg.images &&
                    Selectedimg.images.length > 0
                    ? Selectedimg.images.map((img, index) => (
                      <div key={index}>
                        <img src={img} className="selected_img" alt=""/>
                      </div>
                    ))
                    : " "}
                </CustomSlider>
              </div>
              <div className="col-6">
                {Selectedimg && Selectedimg ? (
                  <Wrapper>
                    <div
                      className="px-0 pb-2"
                      style={{ borderBottom: "0.3px solid rgb(224, 224, 224)" }}
                    >
                      <div className="pb-3">
                        <span
                          className={`m-0 user_review ${getRatingType(
                            Selectedimg.rating
                          )}`}
                        >
                          {convertToFloat(Selectedimg.rating, 1)}
                          <i
                            className="ml-2 fas fa-star"
                            style={{ fontSize: "11px" }}
                          />
                        </span>
                        <span className="user_cmt ml-3">
                          {Selectedimg.reviewTitle}{" "}
                        </span>
                      </div>
                      <p className="m-0 userReviewDesc">
                        {Selectedimg.reviewDesc}{" "}
                      </p>

                      <div className="col-12 mt-1">
                        <div
                          className="row"
                          style={{ color: "#969696", fontSize: "14px" }}
                        >
                          <div className="pl-0 col-12 review_uname">
                            <span>{Selectedimg.name} ,</span>
                            <span className="mx-1">
                              {Selectedimg.timestamp}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="px-0 col-12 text-left reviewActions model_action">
                      <a
                        onClick={this.handleLikeDislike.bind(
                          this,
                          1,
                          Selectedimg.reviewId
                        )}
                        style={{ fontSize: "13px" }}
                      >
                        <span style={{ fontSize: "13px" }}>
                          <img src={THUMBUP} alt=""/>
                          <span className="ml-2">
                            {reviewDataInState
                              ? reviewDataInState[Selectedimg.reviewId]["likes"]
                              : ""}
                          </span>
                        </span>
                      </a>

                      <a
                        onClick={this.handleLikeDislike.bind(
                          this,
                          0,
                          Selectedimg.reviewId
                        )}
                        style={{ fontSize: "13px" }}
                      >
                        <span className="ml-3">
                          <img src={NOTHUMBUP} alt=""/>
                          <span className="ml-2">
                            {reviewDataInState
                              ? reviewDataInState[Selectedimg.reviewId][
                              "disLikes"
                              ]
                              : ""}
                          </span>
                        </span>
                      </a>

                      {reportedReviews[Selectedimg.reviewId] ? (
                        <a
                          onClick={this.handleReportReview.bind(
                            this,
                            Selectedimg.reviewId
                          )}
                          className="pl-4 report-abuse"
                          style={{ color: THEME_COLOR, fontSize: "13px" }}
                        >
                          {locale.ReportAbuse}
                        </a>
                      ) : (
                        <a
                          onClick={this.handleReportReview.bind(
                            this,
                            Selectedimg.reviewId
                          )}
                          className="pl-4 report-abuse"
                          style={{ fontSize: "13px" }}
                        >
                          {locale.ReportAbuse}
                        </a>
                      )}
                    </div>
                  </Wrapper>
                ) : (
                  ""
                )}
              </div>
            </div>
          </div>
        </Model>

        <style jsx>
          {`
            .user_cmt {
              // font-weight: 500;
              font-size: 16px;
            }

            .full_review {
              color: ${THEME_COLOR};
              cursor: pointer;
              // font-weight: 500;
              margin: 0;
              margin-top: 28px;
              font-size: 14px;
              text-transform: capitalize;
            }

            .ProductMoreDetail h6 {
              color: #7d7d7d;
              //font-weight: 600;
              letter-spacing: 0.3px;
              font-size: 16px;
              line-height: 1.6;
            }

            .close_model {
              position: absolute;
              right: 15px;
              top: 12px;
              z-index: 9999;
              cursor: pointer;
            }

            .ProductMoreDetail > ul > li {
              color: #7d7d7d;
              //font-weight: 600;
              letter-spacing: 0.3px;
              font-size: 16px;
              line-height: 1.6;
            }

            .userRatingSec :global(.reviewActions) {
              cursor: pointer;
            }

            .userRatingSec :global(.reviewActions a) {
              font-size: 13px;
            }

            .userRatingSec :global(.reviewActions img) {
              height: 13px;
            }

            :gloabl(.reviewimg_slider > div > button) {
              right: 4px;
            }

            .model_action {
              justify-content: space-between;
              display: flex;
              padding-top: 10px;
              cursor: pointer;
            }

            .userRatingSec :global(.reviewActions .report-abuse) {
              margin-left: 15px;
              color: ${THEME_COLOR};
            }

            .review_number {
              color: ${THEME_COLOR};
            }

            :global(.attrRatingName) {
              font-size: 12px;
              margin: 4px 0 !important;
            }

            .selected_img {
              width: 275px;
              height: 325px;
              object-fit: cover;
            }

            .user_review {
              background: green;
              color: #fff;
              border-radius: 28px;
              font-size: 14px;
              padding: 6px 8px;
            }

            :global(.write_review a) {
              color: ${BLACK_COLOR};
              font-size: 12px;
              cursor: pointer;
              padding: 7px 17px;
              border: solid;
              border-radius: 1px;
            }

            :global(.CircularProgressbar) {
              vertical-align: middle;
              width: 65px !important;
            }

            :global(.CircularProgressbar:hover) {
              cursor: pointer;
            }

            .review_img {
              object-fit: contain;
              cursor: pointer;
            }

            .Review_container {
              width: 50vw;
              height: 60vh;
            }

            :global(.MuiDialog-paperWidthSm) {
              max-width: inherit !important;
            }

            :global(.MuiDialog-paperScrollPaper) {
              max-height: inherit !important;
              flex-direction: inherit !important;
            }
          `}
        </style>
      </Wrapper>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    locale: state.locale,
  };
};

export default connect(mapStateToProps, null)(ProductReviews);
