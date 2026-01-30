import React from "react";
import _JSXStyle from "styled-jsx/style";
import {
  Back_Ground_Img,
  website_logo
} from "../../lib/config";
import SearchBar from "../pedijasearchbar/searchbar";
import Cities from "../cities/cities";

class Banner extends React.Component {
  render() {
    return (
      <>
        <div className="row align-items-center justify-content-end bannerSec">
          <img src={website_logo} className="logoImg" alt="" />
          <div className="col-xl-6 col-lg-8 px-lg-5">
            <h1 className="mb-lg-4 pb-2 mainHeaing font-weight-bold">
              We Provide Service <span className="baseClr">Whenever</span> and
              from
              <span className="baseClr"> Wherever</span> you Desire
            </h1>
            <div className="form-group align-items-center mb-lg-4 mb-3 ">
              <SearchBar />
            </div>
            <h5 className="subHeader">Popular cities we deliver</h5>
            <Cities cities={this.props.cities} />
          </div>
        </div>
        <style jsx>
          {`
            .bannerSec {
              height: 570px;
              background-position: center bottom;
              background-repeat: no-repeat;
              background-size: cover;
              background-image: url("${Back_Ground_Img}");
              position: relative;
            }
            .logoImg {
              position: absolute;
              z-index: 1;
              top: 10px;
              right: 20px;
              width: 150px;
              cursor: pointer;
            }
            .baseClr {
              color: #541871;
            }
            .subHeader {
              color: #9faab7;
              margin-bottom: 15px;
              font-size: 15px;
            }
            .mainHeaing {
              font-size: 34px;
            }
            .noData {
              background: darkgrey;
              width: 100%;
              height: 100px;
              color: white;
            }
          `}
        </style>
      </>
    );
  }
}

export default Banner;
