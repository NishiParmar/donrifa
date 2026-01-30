import React from "react";
import _JSXStyle from "styled-jsx/style";

import Wrapper from "../../hoc/wrapper";

import { dummyBanners } from "../../fixtures/banners";
import CustomSlider from "../../components/slider/slider";

// import "../../public/scss/banner.scss";

let mobileSettings = {
  slidesToShow: 1.2,
  dots: false,
  lazyLoad: true,
  initialSlide: 1,
  infinite: true,
  autoplay: true,
  speed: 500
};

const MobileBanner = props => {
  const { banners } = props;
  return (
    <Wrapper>
      <div className="col-12 bannerSection px-0 py-3">
        {/* Re-Usable Slider Component, Passing the slides as a children to it. */}
        <CustomSlider settings={mobileSettings}>
          {banners &&
            banners.map((item, key) => (
              <img
                key={"banner-desk-" + key}
                // src={"/images/dummy/banners/11.png"}
                src={item.imageMobile}
                alt={item.alt}
                width="100%"
                height="150px"
                className="bannerImage"
              />
            ))}
        </CustomSlider>
      </div>

      <style jsx>{``}</style>
    </Wrapper>
  );
};

export default MobileBanner;
