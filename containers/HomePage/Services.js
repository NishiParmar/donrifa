// Main React Components
import React from "react";
import _JSXStyle from "styled-jsx/style";

// Wrapper Components
import Wrapper from "../../hoc/wrapper";

// Img && Color
import { HOME_ADS, HOME_PLAY_STORE, HOME_APP_STORE } from "../../lib/config";

class Service extends React.Component {
  render() {
    return (
      <Wrapper>
        <div className="row mb-md-5 mb-4 serviceBackground">
          <div className="container position-relative">
            <h2 className="font-weight-bold heading">
            Medicine in Your <br />
              <span className="baseClr font-weight-bold">Pocket</span>
            </h2>

            {/* Logo Module */}
            <div className="app-container mt-3">
              <div className="col-auto px-0">
                <a href="https://play.google.com/store/apps" target="_blank">
                  <img src={HOME_APP_STORE} className="appLogos" alt="appstore-icon" />
                </a>
              </div>
              <div className="col-auto">
                <a href="https://www.apple.com/in/ios/app-store/" target="_blank">
                  <img src={HOME_PLAY_STORE} className="appLogos" alt="appstore-icon" />
                </a>
              </div>
            </div>

            {/* Right Side Ad Img Module */}
            {/* <img src={HOME_ADS} className="adsImg" /> */}
          </div>
        </div>

        <style jsx>
          {`
            // .serviceBackground {
            //   background-color: #f7faff;
            // }

            .heading{
              width: 50%;
              margin: 0 auto;
            }

            .app-container{
              display: flex;
              margin: 0 auto;
              width: 50%;
            }

            .baseClr {
              color: #16B59D;
            }

            .adsImg {
              position: absolute;
              z-index: 1;
              top: -70px;
              right: 0;
              width: 330px;
            }

            .appLogos {
              width: 100px;
              // height: 30px;
            }
          `}
        </style>
      </Wrapper>
    );
  }
}

export default Service;
