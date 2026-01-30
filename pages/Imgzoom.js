import React, { Component } from "react";

// Wrapper Components
import Wrapper from "../hoc/wrapper";

// Resusble Components
import CustomSlider from "../components/slider/slider";

// Assets && Color
import { CROSS, PLACE_HOLDER } from "../lib/config";

let mobileSettings = {
  slidesToShow: 1,
  dots: true,
  lazyLoad: true,
  initialSlide: 0,
  infinite: true,
  // autoplay: true,
  speed: 500,
  slidesToScroll: 1,
  adaptiveHeight: true,
  arrows: true,
};

function Imgzoom(props) {
  const { ProductData } = props;

  return (
    <Wrapper>
      {/* Header Module */}
      <div className="col-12 pt-3 text-left">
        <img
          src={CROSS}
          onClick={props.onClose("top", false)}
          width="20px"
          alt=""
        ></img>
      </div>

      {/* Body Module */}
      <div className="col-12 Section slider_btn">
        <CustomSlider settings={mobileSettings}>
          {ProductData && ProductData.images
            ? ProductData.images.map((item, index) => (
                <div key={index}>
                  <img
                    src={item.large || item.medium}
                    alt={item.altText}
                    height="100%"
                    width="100%"
                    className="product_slider"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = PLACE_HOLDER;
                    }}
                  />
                </div>
              ))
            : ""}
        </CustomSlider>
      </div>

      <style>{`
            .product_slider {
              object-fit: cover;
              height: 450px;
            }

            .Section {
              width: 100vw;
              height: 100vh;
              margin-top: 20px;
            }                             
          `}</style>
    </Wrapper>
  );
}

export default Imgzoom;
