// Main React Components
import React from "react";
import _JSXStyle from "styled-jsx/style";

// Wrapper Components
import Wrapper from "../../hoc/wrapper";

// Img && color
import { ExpertsHands, HAND_CLOCK, HOME_CLOCK, HOME_PLAY_STORE, QualityIcon } from "../../lib/config";

class SubFooter extends React.Component {
  render() {
    return (
      <Wrapper>
        <div className="row m-0 mb-md-5 mb-4 subFooterBakground">
          <div className="container">
            <div className="row m-0 justify-content-center">
              <div className="col-12 px-2 pl-1 col-md-4 col-sm-4">
                <div className="row align-items-center">
                  <div className="col-12 text-center pr-0">
                    <img src={HAND_CLOCK} width="140" height="140" alt="ExpertsHands" />
                  </div>
                  <div className="col-8 offset-2 text-center">
                    <h6 className="mb-0 font-weight-bold clock text-uppercase">GENUINE PRODUCTS</h6>
                    <span className="rareDesc">We curate the best direct to consumer brands in the market</span>
                  </div>
                </div>
              </div>

              <div className="col-12 px-2 col-md-4 col-sm-4">
                <div className="row align-items-center">
                  <div className="col-12 text-center pr-0">
                    <img src={QualityIcon} width="140" height="140" alt="100Quality" />
                  </div>
                  <div className="col-8 offset-2 text-center">
                    <h6 className="mb-0 font-weight-bold clock text-uppercase">SUSTAINABLE LIVING</h6>
                    <span className="rareDesc">All our products are developed with sustainability in mind</span>
                  </div>
                </div>
              </div>

              <div className="col-12 px-2 pr-1 col-md-4 col-sm-4">
                <div className="row align-items-center">
                  <div className="col-12 text-center pr-0">
                    <img src={ExpertsHands} width="140" height="140" alt="handCLock" />
                  </div>
                  <div className="col-8 offset-2 text-center">
                    <h6 className="mb-0 font-weight-bold clock text-uppercase">QUICK SHIPPING</h6>
                    <span className="rareDesc">We try to get you your order in time every time</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <style jsx>{`
          .subFooterBakground {
            background-color: #ffffff;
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

          .clock {
            font-size: 13px;
          }

          .linkHeading {
            color: #000000;
            font-size: 13px;
            margin-bottom: 15px;
          }
        `}</style>
      </Wrapper>
    );
  }
}

export default SubFooter;
