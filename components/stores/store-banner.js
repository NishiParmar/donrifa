// Main react Components
import React from "react";
import _JSXStyle from "styled-jsx/style";
import Router from "next/router";

// Wrapper Components
import Wrapper from "../../hoc/wrapper";


// Services Components
import { getCookie, setCookie } from "../../lib/session";

// Imported Components
import CustomSlider from "../../components/slider/slider";
import MobileLoader from "../../containers/mobile-progress/mobile-loader";
import { isFoodFlow } from "../../lib/flow-manager/flow-detection";

let mobileSettings = {
  slidesToShow: 1.5,
  dots: false,
  lazyLoad: true,
  initialSlide: 0,
  infinite: false,
  // autoplay: true,
  speed: 500,
  slidesToScroll: 1,
};

class StoreBanner extends React.Component {
  state = {
    loading: false,
    isRestaurant: isFoodFlow(),
  };

  // Banner Click
  handleOffer = (banner) => {
    this.setState(
      {
        loading: true,
      },
      () => {
        setCookie("storeid", banner.offerId);
        if(this.state.isRestaurant){
          Router.push(
            `/food/${getCookie("ucity")}/${getCookie("service")}/${banner.offerId}`
          );
        } else {
          Router.push(
            `/stores/${getCookie("ucity")}/${getCookie("service")}/${banner.offerId}`
          );
        }
      }
    );
  };

  render() {
    const { storeData } = this.props;
    return (
      <Wrapper>
        {this.state.loading && (
          <div className="mobile-loader-container">
            <MobileLoader />{" "}
          </div>
        )}
        <div className={`row m-0 py-1 pl-3 offerImg ${this.state.isRestaurant ? "" : "pt-3"}`}>
          <CustomSlider settings={mobileSettings}>
            {storeData &&
              storeData.offerData &&
              storeData.offerData.map((banner, index) => (
                <div className="col-auto banner pl-0 pr-2">
                  <img
                    key={"banner" + index}
                    src={banner.images.mobile}
                    className="slideClass"
                    width="185px"
                    height="auto"
                    alt=""
                    onClick={() => this.handleOffer(banner)}
                  />
                </div>
              ))}
          </CustomSlider>
        </div>
        <style jsx>{`
          .slideClass {
            height: 100%;
            width: 100%;
            border-radius: 5px;
          }
          .customBorder4 {
            border-top: 2px solid #e8e8e8;
          }
          :global(.slick-slider) {
            width: 100% !important;
          }
          // :global(.offerImg .slick-slide) {
          //   // width: 230px!important;
          // }
          :global(.offerImg > div > button) {
            display: none !important;
          }
        `}</style>
      </Wrapper>
    );
  }
}

export default StoreBanner;
