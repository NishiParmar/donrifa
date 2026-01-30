// Main React Components
import React from "react";
import Wrapper from "../../hoc/wrapper";
import _JSXStyle from "styled-jsx/style";

// Imported Components
import CustomSlider from "../../components/slider/slider";
import { parseStringToHtml } from "../../lib/parsers/html-parser";

// Img && Color
import { BLACK_COLOR, FONT_FAMILY, WHITE_COLOR } from "../../lib/config";

let WebSettings = {
  slidesToShow: 4,
  autoplay: true,
  dots: false,
  lazyLoad: true,
  initialSlide: 1,
  infinite: true,
  speed: 500,
};

let OfferArray = [
  {
    Image: "https://cdn.shoppd.net/FileData/0/0/1635313382262.png",
  },
  {
    Image: "https://cdn.shoppd.net/FileData/0/0/1635313401817.png",
  },
  {
    Image: "https://cdn.shoppd.net/FileData/0/0/1635313414918.png",
  },
  {
    Image: "https://cdn.shoppd.net/FileData/0/0/1635313426473.png",
  },
  {
    Image: "https://cdn.shoppd.net/FileData/0/0/1635313382262.png",
  },
  {
    Image: "https://cdn.shoppd.net/FileData/0/0/1635313401817.png",
  },
];

const OfferIndex = (props) => {
  const { offerData } = props;
  let header = offerData && offerData.data && offerData.data[0];

  return (
    <Wrapper>
      <div className="offer_container">
        {/* Header Module */}
        <div className="row justify-content-center py-3">
          <div className="col-12 d-flex justify-content-center">
            <div className="col-11 main_header">
              <h1>{header?.title}</h1>
              <p>{parseStringToHtml(header?.description)}</p>
            </div>
          </div>
        </div>

        {/* Body Module */}
        <div className="col-12">
          <div className="offer_img">
            <img src="https://cdn.shoppd.net/FileData/0/0/1635312684893.png" alt=""/>
          </div>

          <div className="row py-4">
            <div className="col-6 offer_img">
              <img src="https://cdn.shoppd.net/FileData/0/0/1635312987981.png" alt=""/>
            </div>
            <div className="col-6 offer_img">
              <img src="https://cdn.shoppd.net/FileData/0/0/1635313007268.png" alt=""/>
            </div>
          </div>

          <div className="row pb-4">
            <div className="col-4 offer_img">
              <img src="https://cdn.shoppd.net/FileData/0/0/1635313115613.png" alt=""/>
            </div>
            <div className="col-4 offer_img">
              <img src="https://cdn.shoppd.net/FileData/0/0/1635313128094.png" alt=""/>
            </div>
            <div className="col-4 offer_img">
              <img src="https://cdn.shoppd.net/FileData/0/0/1635313141134.png" alt=""/>
            </div>
          </div>

          <div className="slick_offerArrow pb-4">
            <CustomSlider settings={WebSettings}>
              {OfferArray &&
                OfferArray.map((item, key) => (
                  <a key={"offer-desk-" + key} target="_blank">
                    <img
                      src={item.Image}
                      alt="Offer-Image"
                      width="100%"
                      className="pr-3"
                      height="100%"
                    />
                  </a>
                ))}
            </CustomSlider>
          </div>

          <div className="offer_img">
            <img src="https://cdn.shoppd.net/FileData/0/0/1635312684893.png" alt=""/>
          </div>

          <div className="row pt-4 pb-5">
            <div className="col-6 offer_img">
              <img src="https://cdn.shoppd.net/FileData/0/0/1635314032138.png" alt=""/>
              <h5>MOISTURIZER 60% OFF</h5>
              <p>
                Establishments primarily engaged in the retail sale of a general
                line of women
              </p>
              <button>Shop</button>
            </div>
            <div className="col-6 offer_img">
              <img src="https://cdn.shoppd.net/FileData/0/0/1635314044239.png" alt=""/>
              <h5>MOISTURIZER 60% OFF</h5>
              <p>
                Establishments primarily engaged in the retail sale of a general
                line of women
              </p>
              <button>Shop</button>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        :global(.slick_offerArrow > div > .slick-prev) {
          background: ${WHITE_COLOR};
          border-radius: 50%;
          height: 54px;
          width: 54px;
          right: 5px;
          left: 5px;
        }

        :global(.slick_offerArrow > div > .slick-next) {
          background: ${WHITE_COLOR};
          border-radius: 50%;
          height: 54px;
          width: 54px;
          right: 20px;
        }

        :global(.slick_offerArrow > div > .slick-prev:before) {
          color: ${BLACK_COLOR} !important;
          border-bottom: 3px solid;
          border-left: 3px solid;
          transform: rotate(45deg);
          left: 22px;
          width: 15px;
          height: 15px;
          position: absolute;
          top: 21px;
          content: "" !important;
          opacity: inherit !important;
        }

        :global(.slick_offerArrow > div > .slick-next:before) {
          color: ${BLACK_COLOR} !important;
          border-bottom: 3px solid;
          border-left: 3px solid;
          transform: rotate(-135deg);
          right: 23px;
          width: 15px;
          height: 15px;
          position: absolute;
          top: 20px;
          content: "" !important;
          opacity: inherit !important;
        }

        .offer_img img {
          width: 100%;
          height: 450px;
          border-radius: 20px;
          cursor: pointer;
        }

        .offer_img h5 {
          margin-top: 10px;
          font-size: 17px;
        }

        .offer_img p {
          font-size: 13px;
        }

        .offer_img button {
          border: 1px solid ${BLACK_COLOR};
          background: ${WHITE_COLOR};
          width: 30%;
          height: 40px;
          border-radius: 20px;
          font-size: 14px;
        }

        .main_header h1 {
          font-size: 25px;
          // font-weight: 500;
          font-family: ${FONT_FAMILY};
        }

        .main_header p {
          font-size: 13px;
        }

        .offer_container {
          padding-top: 133px;
        }
      `}</style>
    </Wrapper>
  );
};

export default OfferIndex;
