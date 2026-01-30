import React from "react";
import _JSXStyle from "styled-jsx/style";
import Wrapper from "../../hoc/wrapper";
import Router from "next/router";
import { getCookie, setCookie } from "../../lib/session";
import CustomSlider from "../slider/slider";
const offerSettings = {
  dots: false,
  infinite: false,
  arrows: true,
  speed: 500,
  slidesToShow: 3.2,
  slidesToScroll: 1,
  responsive: [
    {
      breakpoint: 1240,
      settings: {
        slidesToShow: 4,
        slidesToScroll: 4,
        infinite: false,
      },
    },
  ],
  responsive: [
    {
      breakpoint: 1000,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 3,
        infinite: false,
      },
    },
  ],
  responsive: [
    {
      breakpoint: 500,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 2,
        infinite: false,
      },
    },
  ],
};
class Banner extends React.Component {
  handleOffer = (store) => {
    setCookie("storeid", store.offerId);
    Router.push(
      `/stores/${getCookie("ucity")}/${getCookie("service")}/${store.offerId}`
    );
  };

  render() {
    const { storeData } = this.props;

    return (
      <Wrapper>
        <div className="row" style={{ marginBottom: "30px" }}>
          {storeData && storeData.offerData && storeData.offerData.length > 0 && (
            <div className="container">
              <div className="row categoriesRow basePadding p-0 m-0">
                <CustomSlider settings={offerSettings}>
                  {storeData.offerData.map((store) => (
                    <div
                      className="bannerImage p-2"
                      onClick={() => this.handleOffer(store)}
                    >
                      <img
                        src={store.webimages.image}
                        // width="100%"
                        className="catImg"
                        alt=""
                      />
                    </div>
                  ))}
                </CustomSlider>
              </div>
            </div>
          )}
        </div>
        <style jsx>{`
          :global(.basePadding .slick-next) {
            right: -20px;
          }
      
          :global(.basePadding .slick-prev) {
            left: -20px;
          }
          .container .catImg {
            vertical-align: middle;
            cursor: pointer;
            width: 100%;
            height: 180px;
            border-radius: 10px;
          }
          // .catImg:hover {
          //   transform: scale(1.05);
          //   border-radius: 10px;
          // }
          .itemTxtSec {
            position: absolute;
            padding: 0 15px;
            bottom: 0;
            width: 100%;
            z-index: 2;
            cursor: pointer;
          }
          .bg-shadow {
            background: linear-gradient(to top, #000000c7, rgba(255, 0, 0, 0));
          }
          .itemTitle {
            color: #fff;
            margin-bottom: 5px;
          }
          .itemDesc {
            color: #fff;
            line-height: 1.2;
            font-size: 11px;
            margin-bottom: 0px;
            text-transform: capitalize;
          }
          .container {
            max-width: 1250px;
            position: relative;
          }
          :global(.slick-slider) {
            width: 100% !important;
          }
          @media (min-width: 992px) and (max-width: 1199.98px) {
            .container {
              max-width: 100%;
            }
          }
          @media (min-width: 576px) and (max-width: 991.98px) {
            .container {
              max-width: 860px;
            }
          }
        `}</style>
      </Wrapper>
    );
  }
}

export default Banner;
