import React from "react";
import _JSXStyle from "styled-jsx/style";

import Wrapper from "../../hoc/wrapper";
import { getPercentageRatio } from "../../lib/math/getPercentageRatio";

const RatingBar = (props) => {
  const {
    FiveStarRating,
    FourStartRating,
    ThreeStarRating,
    TwoStarRating,
    OneStarRating,
    TotalNoOfRatings,
  } = props.reviewData || [];

  return (
    <Wrapper>
      <div className="col-12">
        <div className="row">
          <div className="side">
            <div className="ratingCategory">
              5 <i className="fa fa-star" />
            </div>
          </div>
          <div className="middle">
            <div className="bar-container">
              <div
                className="bar-5 commonBar"
                style={{
                  width: `${getPercentageRatio(
                    TotalNoOfRatings,
                    FiveStarRating
                  )}%`,
                }}
              />
            </div>
          </div>
          <div className="side right">
            <div>{FiveStarRating}</div>
          </div>
          <div className="side">
            <div className="ratingCategory">
              4 <i className="fa fa-star" />
            </div>
          </div>
          <div className="middle">
            <div className="bar-container">
              <div
                className="bar-4 commonBar"
                style={{
                  width:
                    getPercentageRatio(TotalNoOfRatings, FourStartRating) + "%",
                }}
              />
            </div>
          </div>
          <div className="side right">
            <div>{FourStartRating}</div>
          </div>
          <div className="side">
            <div className="ratingCategory">
              3 <i className="fa fa-star" />
            </div>
          </div>
          <div className="middle">
            <div className="bar-container">
              <div
                className="bar-3 commonBar"
                style={{
                  width:
                    getPercentageRatio(TotalNoOfRatings, ThreeStarRating) + "%",
                }}
              />
            </div>
          </div>
          <div className="side right">
            <div>{ThreeStarRating}</div>
          </div>
          <div className="side">
            <div className="ratingCategory">
              2 <i className="fa fa-star" />
            </div>
          </div>
          <div className="middle">
            <div className="bar-container">
              <div
                className="bar-2 commonBar"
                style={{
                  width:
                    getPercentageRatio(TotalNoOfRatings, TwoStarRating) + "%",
                }}
              />
            </div>
          </div>
          <div className="side right">
            <div>{TwoStarRating}</div>
          </div>
          <div className="side">
            <div className="ratingCategory">
              1 <i className="fa fa-star" />
            </div>
          </div>
          <div className="middle">
            <div className="bar-container">
              <div
                className="bar-1 commonBar"
                style={{
                  width:
                    getPercentageRatio(TotalNoOfRatings, OneStarRating) + "%",
                }}
              />
            </div>
          </div>
          <div className="side right">
            <div>{OneStarRating}</div>
          </div>
        </div>
      </div>

      <style jsx>
        {`
          .ratingCategory {
            font-size: ${props.fontSize ? props.fontSize : "14px"};
            text-align: center;
            justify-content: center;
            align-items: center;
          }

          /* Three column layout */
          .side {
            float: left;
            width: 15%;
            margin-top: ${props.marginTop ? props.marginTop : "10px"};
          }

          .middle {
            margin-top: ${props.marginTop ? props.marginTop : "10px"};
            float: left;
            width: ${props.ratinglineWidth ? props.ratinglineWidth : "70%"};
            display: flex;
            align-items: center;
          }

          /* Place text to the right */
          .right {
            text-align: center;
          }

          /* Clear floats after the columns */
          .row:after {
            content: "";
            display: table;
            clear: both;
          }

          /* The bar container */
          .bar-container {
            width: 100%;
            background-color: #f1f1f1;
            text-align: center;
            color: white;
          }

          .commonBar {
            border-radius: 3px;
            display: flex;
            align-items: center;
            height: 6px !important;
          }

          /* Individual bars */
          .bar-5 {
            // width: 60%;
            height: 5px;
            background-color: #4caf50;
          }
          .bar-4 {
            width: 30%;
            height: 5px;
            background-color: #2196f3;
          }
          .bar-3 {
            width: 10%;
            height: 5px;
            background-color: #00bcd4;
          }
          .bar-2 {
            width: 4%;
            height: 5px;
            background-color: #ff9800;
          }
          .bar-1 {
            width: 15%;
            height: 5px;
            background-color: #f44336;
          }

          /* Responsive layout - make the columns stack on top of each other instead of next to each other */
          @media (max-width: 400px) {
            // .side,
            // .middle {
            //   width: 100%;
            // }
            .right {
              // display: none;
            }
          }
        `}
      </style>
    </Wrapper>
  );
};

export default RatingBar;
