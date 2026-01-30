// Main react Components
import React from "react";
import _JSXStyle from "styled-jsx/style";

// Imported Components
import Cities from "../cities/cities";
import SearchBar from "../pedijasearchbar/searchbar";

// Img && Color
import {
  FONT_FAMILY,
  newBannerImage,
  Shoppd_Icon_Home,
} from "../../lib/config";
import Wrapper from "../../hoc/wrapper";

export default function NewBanner(props) {
  return (
    <Wrapper>
      <div className="row align-items-center justify-content-end bannerSec ">
        <div className="col-xl-6 col-lg-8 px-lg-5 banner_height">
          <h1 className="mb-lg-4 pb-2 lineHeight">
            <span>
              <img
                src={Shoppd_Icon_Home}
                width="28%"
                className="mb-1 mr-3"
                alt="Pedija"
              />
            </span>
            <span className="baseClr">GO LOCAL</span> - Shop From Stores Around
            You
          </h1>

          {/* Search Bar Module */}
          <SearchBar serachBarLength={true} roadyo={true}/>

          <h5 className="subHeader customTxtClr my-3">
            Popular cities we deliver
          </h5>

          {/* Cities Module */}
          <Cities cities={props.cities} nav={true} alignment={true} />
        </div>
      </div>

      <style jsx>
        {`
          .nav-link {
            color: black;
          }
          .customTxtClr {
            color: #000 !important;
          }
          .Icon {
            position: absolute;
            z-index: 1;
            top: 0px;
            right: 0px;
            width: 150px;
          }
          .Icon:hover {
            cursor: pointer;
            -webkit-transform: scale(1.1);
            -ms-transform: scale(1.1);
            transform: scale(1.1);
            -webkit-transition: 0.3s;
            transition: 0.3s;
          }
          .banner_height {
            padding-top: 35px;
          }
          .lineHeight {
            font-family: ${FONT_FAMILY};
            font-size: 34px;
            //font-weight: 600;
            line-height: 1.4;
          }
          .bannerSec {
            poition: relative;
            height: 600px;
            background-position: center left;
            background-repeat: no-repeat;
            background-size: contain;
            position: relative;
            background-color: #eff3fd;
            background-image: url(${newBannerImage});
          }
          .baseClr {
            color: #541871;
            // border-bottom: 2px solid #ffcd00 !important;
          }
          #bannerUL li {
            flex-basis: 30%;
          }
          #bannerUL li a {
            opacity: 0.8;
            //font-weight: 600;
          }
          .subHeader {
            color: #9faab7;
          }
          .searchBox {
            height: 52px;
            border-radius: 2px;
            padding-bottom: 10px !important;
            border: none !important;
          }
          .location-img {
            position: absolute;
            right: 15px;
            padding: 0;
            z-index: 1;
            top: 50%;
            transform: translateY(-50%);
            cursor: pointer;
          }
          .logoImg {
            position: absolute;
            z-index: 1;
            top: 20px;
            right: 50px;
            cursor: pointer;
          }
        `}
      </style>
    </Wrapper>
  );
}
