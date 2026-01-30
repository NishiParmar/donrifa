// Main React Components
import React from "react";
import _JSXStyle from "styled-jsx/style";

// Wrapper Components
import Wrapper from "../../hoc/wrapper";

// Img && Color
import { BG_IMG, DESK_LOGO, THEME_COLOR } from "../../lib/config";

// Imported Components
import SearchBar from "./SearchBar";
import Service from "./Services";
import Cities from "./Citi";

class Banner extends React.Component {
  render() {
    const { cities } = this.props;

    return (
      <Wrapper>
        <div className="row align-items-center justify-content-end bannerSec">
          <a href="/">
            <img src={DESK_LOGO} className="logoImg" alt=""/>
          </a>

          <div className="col">
            <img src={"/images/landing/mobile-ill.png"} className="mobile-image" alt="" />
            <Service />
          </div>

          <div className="col-xl-6 col-lg-8 px-lg-5">
            {/* Banner Module */}
            <h1 className="mb-lg-4 pb-2 mainHeaing font-weight-bold">
              We Provide Service <span className="baseClr">Whenever</span> and from
              <span className="baseClr"> Wherever</span> you Desire
            </h1>

            {/* SearchBar Module */}
            <div className="form-group align-items-center mb-lg-4 mb-3 ">
              <SearchBar />
            </div>

            {/* Cities Module */}
            <h5 className="subHeader">Popular cities we deliver</h5>
            <Cities cities={cities} />
          </div>
        </div>

        <style jsx>
          {`
            .bannerSec {
              // height: 570px;
              background-position: center bottom;
              background-repeat: no-repeat;
              background-size: cover;
              // background-image: url('${BG_IMG}');
              position: relative;
              background: #F7FAFF;
            }

            :global(.mobile-image){
              display: block;
              margin: 55px auto;
              margin-bottom: 20px;
              width: 50%;
            }

            .logoImg {
              position: absolute;
              z-index: 1;
              top: 20px;
              right: 50px;
              wisth: 150px;
              cursor: pointer;
            }

            .baseClr {
              color: ${THEME_COLOR};
            }

            .subHeader {
              color: #9FAAB7;
              margin-bottom: 20px;
              font-size: 15px;
            }

            .mainHeaing{                
              font-size: 34px;
              margin-top: 60px;
            }
          `}
        </style>
      </Wrapper>
    );
  }
}

export default Banner;
