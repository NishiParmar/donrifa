import React from "react";

import {
  newAboutTimeIcon,
  newAboutExpertIcon,
  newAboutQualityIcon,
} from "../../lib/config";
import _JSXStyle from "styled-jsx/style";

class About extends React.Component {
  state = {};

  render() {
    return (
      <>
        <div className="row mb-md-5 mb-4  bg-color">
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-md-4 col-lg-3 col-sm-4">
                <div className="row">
                  <div className="col-12 mb-3 text-center">
                    <img
                      src={newAboutTimeIcon}
                      className="commImgRad commImgRadImg1"
                      width="35"
                      alt=""
                    />
                  </div>
                  <div className="col text-center">
                    <h6 className="mb-2">Save Time</h6>
                    <span className="rareDesc w-175">
                      Order with just a few clicks on your smart phone
                    </span>
                  </div>
                </div>
              </div>
              <div className="col-md-4 col-lg-3 col-sm-4">
                <div className="row">
                  <div className="col-12 mb-3 text-center">
                    <img
                      src={newAboutExpertIcon}
                      className="commImgRad commImgRadImg2"
                      width="35"
                      alt=""
                    />
                  </div>
                  <div className="col text-center">
                    <h6 className="mb-2">In Experts Hands</h6>
                    <span className="rareDesc w-175">
                      Get only genuine products verified by our experts
                    </span>
                  </div>
                </div>
              </div>
              <div className="col-md-4 col-lg-3 col-sm-4">
                <div className="row">
                  <div className="col-12 mb-3 text-center">
                    <img
                      src={newAboutQualityIcon}
                      className="commImgRad commImgRadImg3"
                      width="35"
                      alt=""
                    />
                  </div>
                  <div className="col text-center">
                    <h6 className="mb-2">100% Quality</h6>
                    <span className="rareDesc w-175">
                      Our verified shoppers will do all the shopping for you so
                      rest assured you are in trained expert hands
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <style jsx>
          {`
            .container {
              /* max-width: 1080px; */
              max-width: 1200px;
              position: relative;
            }
            @media (min-width: 992px) and (max-width: 1199.98px) {
              .container {
                /* max-width: 860px; */
                max-width: 100%;
              }
            }
            @media (min-width: 576px) and (max-width: 991.98px) {
              .container {
                max-width: 860px;
              }
            }
            .commImgRad {
              width: 50px;
              padding: 10px;
              border-radius: 50%;
              height: 50px;
            }
            .commImgRadImg1 {
              background: #ffecfc !important;
            }
            .commImgRadImg2 {
              background: #eef5ff !important;
            }
            .commImgRadImg3 {
              background: #dfffde !important;
            }
            .rareDesc {
              color: #9faab7;
              font-size: 12px;
            }
            .rareDesc i {
              font-size: 9px;
              color: #474747;
              opacity: 0.8;
            }
          `}
        </style>
      </>
    );
  }
}

export default About;
