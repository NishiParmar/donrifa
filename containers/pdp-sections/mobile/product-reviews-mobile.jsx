import React from "react";
import _JSXStyle from "styled-jsx/style";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import Wrapper from "../../../hoc/wrapper";
import { convertToFloat } from "../../../lib/math/convertToFloat";
import {
  THEME_COLOR,
  BLACK_COLOR,
  WHITE_COLOR,
  THUMBUP,
  NOTHUMBUP,
  THUMBUP_GREY,
  NOTHUMBUP_THEME,
  FLOW_TYPE,
  Ecom_Star,
  STAR,
} from "../../../lib/config";
import CustomLink from "../../../components/link/link";
// import CircularProgressbar from "../../../components/loader/circular-loader";
import RatingBar from "../../rating/bar-rating";
import { likeDislikeReview, reportReview } from "../../../services/post-review";
import { getRatingType } from "../../../lib/ratings/getRatingType";
import { isUserLoggedIn } from "../../../lib/user-actions/isUserLoggedIn";
import { POST_REVIEW, PRODUCT_REVIEW } from "../../../fixtures/path/path";
import { getPercentageRatio } from "../../../lib/math/getPercentageRatio";

class ProductReviewsMobile extends React.Component {
  state = {
    reportedReviews: {},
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

            if (reviewDataInState[[reviewId]]["disliked"]) {
              reviewDataInState[[reviewId]]["disLikes"] =
                reviewDataInState[[reviewId]]["disLikes"] - 1;
              reviewDataInState[[reviewId]]["disliked"] = false;
            }
          }
          break;
      }

      this.setState({ reviewDataInState: reviewDataInState });
      1;
      likeDislikeReview(payload)
        .then((data) => {})
        .catch((err) => {});
    } else {
      this.props.handleAuthOpen();
    }
  };

  componentDidMount = () => {
    this.props.onRef ? this.props.onRef(this) : "";
    this.createReviewDataInState();
  };

  // Go to All Review Page
  handleReview = () => {
    window.location.href = `/${PRODUCT_REVIEW}?pid=${this.props.pid}&cpid=${this.props.cpid}`;
  };

  render() {
    const { reviewData, preventReviewPagination, locale } = this.props;
    const { TotalStarRating, TotalNoOfReviews, attributeRating, penCount } =
      reviewData;
    const { reviewDataInState, reportedReviews } = this.state;

    const isReviewAvailable =
      reviewData && reviewData.userReviews ? reviewData.userReviews.length : 0;

    return (
      <Wrapper>
        <div className="col-12 userRatingSec px-0">
          <div className="px-0 py-4 ProductMoreDetail border-bottom">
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
                    {reviewData.TotalNoOfRatings} {locale?.locale} &{" "}
                    {reviewData.TotalNoOfReviews} {locale?.Reviewss}
                  </p>
                </div>
              </div>
              <div className="col-8">
                <RatingBar reviewData={reviewData} />
              </div>
            </div>

            {/* <div> */}
            <div className="col mt-3">
              <div className="row">
                {attributeRating && attributeRating.length > 0
                  ? attributeRating.map((attrb, ettrbIndex) => (
                      <div
                        className="col-auto"
                        key={"attr-rating-" + ettrbIndex}
                      >
                        <CircularProgressbar
                          value={getPercentageRatio(5, attrb.TotalStarRating)}
                          text={`${convertToFloat(attrb.rating, 2)}`}
                          styles={buildStyles({
                            // pathColor: `rgba(62, 152, 199, ${30 / 100})`
                          })}
                          strokeWidth={7}
                        ></CircularProgressbar>

                        <p className="m-0 rating_name text-center attrRatingName">
                          {attrb.attributeName}
                        </p>
                      </div>
                    ))
                  : ""}
              </div>
              {/* </div> */}
            </div>
          </div>

          {/* User Comments */}
          {reviewData &&
          reviewData.userReviews &&
          reviewData.userReviews.length > 0
            ? reviewData.userReviews.map((data, index) => (
                <div
                  key={index}
                  className="px-0 py-3"
                  style={{ borderBottom: "0.2px solid rgb(224, 224, 224)" }}
                >
                  <div className="pb-3">
                    <span
                      className={`m-0 user_review  ${getRatingType(
                        data.rating
                      )}`}
                    >
                      {convertToFloat(data.rating, 1)}
                      <img
                        src={Ecom_Star}
                        width="10px"
                        height="15px"
                        className="ml-2 pb-1"
                        alt=""
                      />
                    </span>
                    <span className="user_cmt ml-3">{data.reviewTitle} </span>
                  </div>
                  <p className="m-0 userReviewDesc">{data.reviewDesc} </p>

                  {data && data.images && data.images.length > 0 ? (
                    <div className="d-flex py-2">
                      {data.images.map((data, index) => (
                        <div key={index}>
                          <img
                            className="mr-2"
                            src={data}
                            width="45px"
                            height="45px"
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
                      className="row align-items-center"
                      style={{ color: "#969696", fontSize: "14px" }}
                    >
                      <div className="pl-0 col-6 review_uname">
                        <span>{data.name} ,</span>
                        <span className="mx-1">{data.timestamp}</span>
                      </div>

                      <div className="pr-0 col-6 text-right reviewActions">
                        <a
                          onClick={this.handleLikeDislike.bind(
                            this,
                            1,
                            data.reviewId
                          )}
                        >
                          <span className="ratingIcon">
                            {reviewDataInState &&
                            reviewDataInState[data.reviewId] &&
                            reviewDataInState[data.reviewId].liked ? (
                              <img src={THUMBUP} alt=""/>
                            ) : (
                              <img src={THUMBUP_GREY} alt=""/>
                            )}
                            <span className="ml-2">
                              {reviewDataInState
                                ? reviewDataInState[data.reviewId]["likes"]
                                : ""}
                            </span>
                          </span>
                        </a>

                        <a
                          onClick={this.handleLikeDislike.bind(
                            this,
                            0,
                            data.reviewId
                          )}
                        >
                          <span className="ratingIcon">
                            {reviewDataInState &&
                            reviewDataInState[data.reviewId] &&
                            reviewDataInState[data.reviewId].disliked ? (
                              <img src={NOTHUMBUP_THEME} alt=""/>
                            ) : (
                              <img src={NOTHUMBUP} alt=""/>
                            )}
                            <span className="ml-2">
                              {reviewDataInState
                                ? reviewDataInState[data.reviewId]["disLikes"]
                                : ""}
                            </span>
                          </span>
                        </a>

                        {/* {reportedReviews[data.reviewId] ? (
                          <a
                            onClick={this.handleReportReview.bind(
                              this,
                              data.reviewId
                            )}
                            className="report-abuse"
                            style={{ color: THEME_COLOR }}
                          >
                            Reported Abuse
                          </a>
                        ) : (
                          <a
                            onClick={this.handleReportReview.bind(
                              this,
                              data.reviewId
                            )}
                            className="report-abuse"
                          >
                            Report Abuse
                          </a>
                        )} */}
                      </div>
                    </div>
                  </div>
                </div>
              ))
            : " "}

          {/* {preventReviewPagination || penCount <= isReviewAvailable ? (
            ""
          ) : (
            <p className="full_review" onClick={this.handleReview}>
              See All {reviewData && reviewData.penCount} review(s) {">"}
            </p>
          )} */}

          {isReviewAvailable > 0 ? (
            <p className="full_review" onClick={this.handleReview}>
              {locale?.Seeall} {reviewData && reviewData.penCount} {locale?.Reviewss} {">"}
            </p>
          ) : (
            ""
          )}
        </div>

        <style jsx>
          {`
            .user_cmt {
              // font-weight: 500;
              font-size: 15px;
              color: ${BLACK_COLOR};
              text-transform: capitalize;
            }
            .ratingIcon {
              padding: 4px 6px;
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

            .ProductMoreDetail > ul > li {
              color: #7d7d7d;
              //font-weight: 600;
              letter-spacing: 0.3px;
              font-size: 16px;
              line-height: 1.6;
            }

            .userRatingSec :global(.reviewActions a) {
              font-size: 13px;
            }

            .userRatingSec :global(.reviewActions img) {
              height: 13px;
            }

            .userRatingSec :global(.reviewActions .report-abuse) {
              margin-left: 15px;
            }

            :global(.attrRatingName) {
              font-size: 12px;
              margin: 4px 0 !important;
            }

            .user_review {
              background: green;
              color: #fff;
              font-size: 12px;
              padding: 5px 8px;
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

            :global(.ratingCategory) {
              font-size: 12px !important;
            }

            :global(.side) {
              margin-right: 10px !important;
              font-size: 12px !important;
            }

            :global(.middle) {
              width: 60% !important;
            }

            .userReviewDesc {
              font-size: 14px;
            }

            .review_uname {
              font-size: 10px;
              text-transform: capitalize;
            }
          `}
        </style>
      </Wrapper>
    );
  }
}

export default ProductReviewsMobile;
